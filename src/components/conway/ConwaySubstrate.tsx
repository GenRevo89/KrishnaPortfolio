'use client';

import { useRef, useMemo, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { dampC } from 'maath/easing';
import { pickRandomPattern } from './patterns';
import {
  sampleTerrainHeight,
  CONWAY_POINTS_VERTEX_SHADER,
  CONWAY_POINTS_FRAGMENT_SHADER,
  CONTOUR_TERRAIN_VERTEX_SHADER,
  CONTOUR_TERRAIN_FRAGMENT_SHADER,
  RAIN_DROP_VERTEX_SHADER,
  RAIN_DROP_FRAGMENT_SHADER,
} from './shaders';
import { useSpatial } from '@/components/spatial/SpatialContext';
import { QUALITY_PRESETS } from '@/components/spatial/spatialConfig';

interface RainDrop {
  active: boolean;
  worldX: number;
  worldZ: number;
  y: number;
  speed: number;
  hueOffset: number;
}

interface ConwaySimBuffers {
  gridSize: number;
  current: Uint8Array;
  next: Uint8Array;
  energy: Float32Array;
  birth: Float32Array;
  phase: Float32Array;
  tempEnergy: Float32Array;
  tempBirth: Float32Array;
  texData: Uint8Array;
  texture: THREE.DataTexture;
  generation: number;
  aliveCount: number;
}

const MAX_RIPPLES = 6;

function createSimulation(gridSize: number): ConwaySimBuffers {
  const count = gridSize * gridSize;
  const texData = new Uint8Array(count * 4);
  const current = new Uint8Array(count);
  const next = new Uint8Array(count);
  const energy = new Float32Array(count);
  const birth = new Float32Array(count);
  const phase = new Float32Array(count);
  const tempEnergy = new Float32Array(count);
  const tempBirth = new Float32Array(count);

  let aliveCount = 0;
  for (let i = 0; i < count; i++) {
    const a = Math.random() < 0.065 ? 1 : 0;
    current[i] = a;
    energy[i] = a ? 0.85 : 0;
    phase[i] = Math.random();
    if (a) aliveCount++;
  }

  // Seed initial living clusters near center
  const half = Math.floor(gridSize / 2);
  for (let k = 0; k < 8; k++) {
    const pattern = pickRandomPattern();
    const ox = half + Math.floor((Math.random() - 0.5) * gridSize * 0.45);
    const oz = half + Math.floor((Math.random() - 0.5) * gridSize * 0.45);
    for (let pz = 0; pz < pattern.length; pz++) {
      for (let px = 0; px < pattern[pz].length; px++) {
        if (pattern[pz][px]) {
          const gx = ox + px;
          const gz = oz + pz;
          if (gx >= 0 && gx < gridSize && gz >= 0 && gz < gridSize) {
            const idx = gz * gridSize + gx;
            current[idx] = 1;
            energy[idx] = 1.0;
            birth[idx] = 1.0;
          }
        }
      }
    }
  }

  for (let i = 0; i < count; i++) {
    const o = i * 4;
    texData[o] = (energy[i] * 255) | 0;
    texData[o + 1] = (birth[i] * 255) | 0;
    texData[o + 2] = (phase[i] * 255) | 0;
    texData[o + 3] = 255;
  }

  const texture = new THREE.DataTexture(
    texData,
    gridSize,
    gridSize,
    THREE.RGBAFormat,
    THREE.UnsignedByteType
  );
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearFilter;
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.needsUpdate = true;

  return {
    gridSize,
    current,
    next,
    energy,
    birth,
    phase,
    tempEnergy,
    tempBirth,
    texData,
    texture,
    generation: 0,
    aliveCount,
  };
}

export default function ConwaySubstrate() {
  const {
    activeWaypoint,
    qualityTier,
    reducedMotion,
    exploreMode,
    isTransitioning,
    updateTelemetry,
    seedBurstCount,
    rippleQueueRef,
  } = useSpatial();

  const preset = QUALITY_PRESETS[qualityTier];
  const gridSize = preset.gridSize;
  const spacing = preset.spacing;
  const maxDrops = preset.maxDrops;
  const fieldRadius = gridSize * spacing * 0.5;

  const { gl, camera, pointer } = useThree();

  const substrateGroupRef = useRef<THREE.Group>(null);
  const rainMeshRef = useRef<THREE.InstancedMesh>(null);

  // Reusable scratch state — ZERO per-frame allocations!
  const scratch = useMemo(
    () => ({
      dummy: new THREE.Object3D(),
      color: new THREE.Color(),
      primary: new THREE.Color('#3DD8B0'),
      secondary: new THREE.Color('#0EA5E9'),
      targetPrimary: new THREE.Color('#3DD8B0'),
      targetSecondary: new THREE.Color('#0EA5E9'),
      primaryHsl: { h: 0, s: 0, l: 0 },
      raycaster: new THREE.Raycaster(),
      ndc: new THREE.Vector2(),
      groundPlane: new THREE.Plane(new THREE.Vector3(0, 1, 0), 0),
      hitPoint: new THREE.Vector3(),
      prevCamPos: new THREE.Vector3(),
      ripples: Array.from({ length: MAX_RIPPLES }, () => new THREE.Vector4(0, 0, -100, 0)),
      rippleCursor: 0,
      snapCellX: 0,
      snapCellZ: 0,
      initializedSnap: false,
      time: 0,
      lastTickTime: 0,
      lastTelemetryTime: 0,
      lastHoverSpawnTime: 0,
      lastSeedBurstSeen: 0,
      flightBoost: 0,
      pointerActive: 0,
      pointerWorldX: 0,
      pointerWorldZ: 0,
    }),
    []
  );

  // Sync target accent colors on route change
  useEffect(() => {
    scratch.targetPrimary.set(activeWaypoint.accent);
    scratch.targetSecondary.set(activeWaypoint.secondaryAccent);
  }, [activeWaypoint.accent, activeWaypoint.secondaryAccent, scratch]);

  // Simulation buffers + DataTexture (pure creation in useMemo, disposed in useEffect)
  const sim = useMemo(() => createSimulation(gridSize), [gridSize]);

  useEffect(() => {
    return () => {
      sim.texture.dispose();
    };
  }, [sim]);

  // Rain drop pool + immediate GPU buffer init (ensures instanceColor exists on frame 0)
  const dropsRef = useRef<RainDrop[]>([]);
  useEffect(() => {
    dropsRef.current = Array.from({ length: maxDrops }, () => ({
      active: false,
      worldX: 0,
      worldZ: 0,
      y: -1000,
      speed: 9,
      hueOffset: 0,
    }));

    const rainMesh = rainMeshRef.current;
    if (rainMesh) {
      scratch.dummy.position.set(0, -1000, 0);
      scratch.dummy.scale.set(0.001, 0.001, 0.001);
      scratch.dummy.updateMatrix();
      for (let i = 0; i < maxDrops; i++) {
        rainMesh.setMatrixAt(i, scratch.dummy.matrix);
        rainMesh.setColorAt(i, scratch.primary);
      }
      rainMesh.instanceMatrix.needsUpdate = true;
      if (rainMesh.instanceColor) rainMesh.instanceColor.needsUpdate = true;
    }
  }, [maxDrops, scratch]);

  // Point-cloud lattice geometry (1 vertex per Conway cell)
  const pointsGeometry = useMemo(() => {
    const count = gridSize * gridSize;
    const positions = new Float32Array(count * 3);
    const uvs = new Float32Array(count * 2);

    let p = 0;
    let u = 0;
    const half = (gridSize - 1) * 0.5;
    for (let z = 0; z < gridSize; z++) {
      const vz = (z + 0.5) / gridSize;
      const pz = (z - half) * spacing;
      for (let x = 0; x < gridSize; x++) {
        positions[p++] = (x - half) * spacing;
        positions[p++] = 0;
        positions[p++] = pz;

        uvs[u++] = (x + 0.5) / gridSize;
        uvs[u++] = vz;
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aGridUv', new THREE.BufferAttribute(uvs, 2));
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), fieldRadius * 2.0);
    return geo;
  }, [gridSize, spacing, fieldRadius]);

  useEffect(() => {
    return () => {
      pointsGeometry.dispose();
    };
  }, [pointsGeometry]);

  // Contour topographic mesh geometry
  const contourGeometry = useMemo(() => {
    const size = gridSize * spacing;
    const geo = new THREE.PlaneGeometry(size, size, preset.wireSegments, preset.wireSegments);
    geo.rotateX(-Math.PI / 2);
    const uvAttr = geo.attributes.uv;
    for (let i = 0; i < uvAttr.count; i++) {
      uvAttr.setY(i, 1.0 - uvAttr.getY(i));
    }
    uvAttr.needsUpdate = true;
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), fieldRadius * 2.0);
    return geo;
  }, [gridSize, spacing, preset.wireSegments, fieldRadius]);

  useEffect(() => {
    return () => {
      contourGeometry.dispose();
    };
  }, [contourGeometry]);

  // Tapered crystalline raindrop streak geometry (ultra low-poly: 36 tris)
  const rainGeometry = useMemo(() => {
    const geo = new THREE.ConeGeometry(0.055, 1.15, 6, 1, false);
    geo.translate(0, 0.52, 0);
    return geo;
  }, []);

  useEffect(() => {
    return () => {
      rainGeometry.dispose();
    };
  }, [rainGeometry]);

  // Custom GPU ShaderMaterials
  const pointsMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: CONWAY_POINTS_VERTEX_SHADER,
        fragmentShader: CONWAY_POINTS_FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uPixelRatio: { value: 1 },
          uFieldRadius: { value: fieldRadius },
          uSnapOffset: { value: new THREE.Vector2(0, 0) },
          uPointerWorld: { value: new THREE.Vector3(0, 0, 0) },
          uRipples: { value: scratch.ripples },
          uStateTex: { value: sim.texture },
          uPrimaryColor: { value: scratch.primary },
          uSecondaryColor: { value: scratch.secondary },
          uFlightBoost: { value: 0 },
        },
      }),
    [fieldRadius, sim.texture, scratch]
  );

  const contourMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: CONTOUR_TERRAIN_VERTEX_SHADER,
        fragmentShader: CONTOUR_TERRAIN_FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uFieldRadius: { value: fieldRadius },
          uSnapOffset: { value: new THREE.Vector2(0, 0) },
          uPointerWorld: { value: new THREE.Vector3(0, 0, 0) },
          uRipples: { value: scratch.ripples },
          uStateTex: { value: sim.texture },
          uPrimaryColor: { value: scratch.primary },
          uSecondaryColor: { value: scratch.secondary },
        },
      }),
    [fieldRadius, sim.texture, scratch]
  );

  const rainMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: RAIN_DROP_VERTEX_SHADER,
        fragmentShader: RAIN_DROP_FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    []
  );

  useEffect(() => {
    return () => {
      pointsMaterial.dispose();
      contourMaterial.dispose();
      rainMaterial.dispose();
    };
  }, [pointsMaterial, contourMaterial, rainMaterial]);

  // Listen to pointer clicks directly on canvas when in Explore Mode
  useEffect(() => {
    const domEl = gl.domElement;
    let downX = 0;
    let downY = 0;

    const onPointerDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!exploreMode) return;
      const moved = Math.hypot(e.clientX - downX, e.clientY - downY);
      if (moved > 8) return;

      const rect = domEl.getBoundingClientRect();
      const ndcX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ndcY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);

      scratch.ndc.set(ndcX, ndcY);
      scratch.raycaster.setFromCamera(scratch.ndc, camera);
      if (scratch.raycaster.ray.intersectPlane(scratch.groundPlane, scratch.hitPoint)) {
        rippleQueueRef.current.push({
          x: scratch.hitPoint.x,
          z: scratch.hitPoint.z,
          seedPattern: true,
        });
      }
    };

    domEl.addEventListener('pointerdown', onPointerDown);
    domEl.addEventListener('pointerup', onPointerUp);
    return () => {
      domEl.removeEventListener('pointerdown', onPointerDown);
      domEl.removeEventListener('pointerup', onPointerUp);
    };
  }, [gl, camera, exploreMode, rippleQueueRef, scratch]);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const timeScale = reducedMotion ? 0.28 : 1.0;
    scratch.time += delta * timeScale;
    const t = scratch.time;

    const gs = sim.gridSize;

    const triggerImpact = (
      worldX: number,
      worldZ: number,
      strength: number,
      seedPattern: boolean
    ) => {
      const idx = scratch.rippleCursor % MAX_RIPPLES;
      scratch.rippleCursor++;
      scratch.ripples[idx].set(worldX, worldZ, t, strength);

      if (!seedPattern) return;

      const snapX = scratch.snapCellX * spacing;
      const snapZ = scratch.snapCellZ * spacing;
      const half = (gs - 1) * 0.5;
      const gxCenter = Math.round((worldX - snapX) / spacing + half);
      const gzCenter = Math.round((worldZ - snapZ) / spacing + half);

      const pattern = pickRandomPattern();
      const ph = pattern.length;
      const pw = pattern[0].length;
      const startX = gxCenter - Math.floor(pw / 2);
      const startZ = gzCenter - Math.floor(ph / 2);

      for (let pz = 0; pz < ph; pz++) {
        for (let px = 0; px < pw; px++) {
          if (pattern[pz][px]) {
            const gx = startX + px;
            const gz = startZ + pz;
            if (gx >= 1 && gx < gs - 1 && gz >= 1 && gz < gs - 1) {
              const cellIdx = gz * gs + gx;
              sim.current[cellIdx] = 1;
              sim.energy[cellIdx] = 1.0;
              sim.birth[cellIdx] = 1.0;
            }
          }
        }
      }
    };

    const spawnDrop = (
      drop: RainDrop,
      centerX: number,
      centerZ: number,
      tightRadius = false
    ) => {
      const spread = tightRadius ? fieldRadius * 0.38 : fieldRadius * 0.68;
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.sqrt(Math.random()) * spread;
      drop.active = true;
      drop.worldX = centerX + Math.cos(angle) * radius;
      drop.worldZ = centerZ + Math.sin(angle) * radius;
      drop.y = 14 + Math.random() * 14;
      drop.speed = 9.5 + Math.random() * 7.5;
      drop.hueOffset = (Math.random() - 0.5) * 0.14;
    };

    // 1. Smoothly damp domain accent colors
    dampC(scratch.primary, scratch.targetPrimary, 0.45, delta);
    dampC(scratch.secondary, scratch.targetSecondary, 0.45, delta);

    // 2. Compute camera travel speed for cinematic flight glow
    const camSpeed = camera.position.distanceTo(scratch.prevCamPos) / Math.max(delta, 0.001);
    scratch.prevCamPos.copy(camera.position);
    const targetBoost = Math.min(1.0, (isTransitioning ? 0.55 : 0) + camSpeed * 0.012);
    scratch.flightBoost += (targetBoost - scratch.flightBoost) * Math.min(1, delta * 4);

    // 3. Anchor infinite substrate centered ahead of camera, snapped to exact grid multiples
    const anchorCenterX = camera.position.x;
    const anchorCenterZ = camera.position.z - 22;
    const nextSnapCellX = Math.round(anchorCenterX / spacing);
    const nextSnapCellZ = Math.round(anchorCenterZ / spacing);

    if (!scratch.initializedSnap) {
      scratch.snapCellX = nextSnapCellX;
      scratch.snapCellZ = nextSnapCellZ;
      scratch.initializedSnap = true;
    } else if (nextSnapCellX !== scratch.snapCellX || nextSnapCellZ !== scratch.snapCellZ) {
      const dx = nextSnapCellX - scratch.snapCellX;
      const dz = nextSnapCellZ - scratch.snapCellZ;
      scratch.snapCellX = nextSnapCellX;
      scratch.snapCellZ = nextSnapCellZ;

      if (Math.abs(dx) >= gs || Math.abs(dz) >= gs) {
        for (let i = 0; i < gs * gs; i++) {
          const a = Math.random() < 0.055 ? 1 : 0;
          sim.current[i] = a;
          sim.energy[i] = a ? 0.65 : 0;
          sim.birth[i] = 0;
        }
      } else {
        sim.tempEnergy.set(sim.energy);
        sim.tempBirth.set(sim.birth);
        for (let z = 0; z < gs; z++) {
          const srcZ = z + dz;
          for (let x = 0; x < gs; x++) {
            const srcX = x + dx;
            const dstIdx = z * gs + x;
            if (srcX >= 0 && srcX < gs && srcZ >= 0 && srcZ < gs) {
              const srcIdx = srcZ * gs + srcX;
              sim.next[dstIdx] = sim.current[srcIdx];
              sim.energy[dstIdx] = sim.tempEnergy[srcIdx];
              sim.birth[dstIdx] = sim.tempBirth[srcIdx];
            } else {
              const seed = Math.random() < 0.04 ? 1 : 0;
              sim.next[dstIdx] = seed;
              sim.energy[dstIdx] = seed ? 0.5 : 0;
              sim.birth[dstIdx] = 0;
            }
          }
        }
        sim.current.set(sim.next);
      }
    }

    const snapX = scratch.snapCellX * spacing;
    const snapZ = scratch.snapCellZ * spacing;

    if (substrateGroupRef.current) {
      substrateGroupRef.current.position.set(snapX, 0, snapZ);
    }

    // 4. Raycast pointer onto horizontal plane for real 3D magnetic wake
    const pointerInside = Math.abs(pointer.x) <= 0.99 && Math.abs(pointer.y) <= 0.99;
    if (pointerInside && !reducedMotion) {
      scratch.raycaster.setFromCamera(pointer, camera);
      const hit = scratch.raycaster.ray.intersectPlane(scratch.groundPlane, scratch.hitPoint);
      if (hit && scratch.hitPoint.distanceTo(camera.position) < fieldRadius * 1.4) {
        scratch.pointerWorldX +=
          (scratch.hitPoint.x - scratch.pointerWorldX) * Math.min(1, delta * 12);
        scratch.pointerWorldZ +=
          (scratch.hitPoint.z - scratch.pointerWorldZ) * Math.min(1, delta * 12);
        scratch.pointerActive +=
          ((exploreMode ? 1.0 : 0.65) - scratch.pointerActive) * Math.min(1, delta * 8);

        if (exploreMode && t - scratch.lastHoverSpawnTime > 0.75) {
          scratch.lastHoverSpawnTime = t;
          triggerImpact(scratch.pointerWorldX, scratch.pointerWorldZ, 0.55, true);
        }
      } else {
        scratch.pointerActive += (0 - scratch.pointerActive) * Math.min(1, delta * 6);
      }
    } else {
      scratch.pointerActive += (0 - scratch.pointerActive) * Math.min(1, delta * 6);
    }

    // 5. Drain queued external ripples
    while (rippleQueueRef.current.length > 0) {
      const evt = rippleQueueRef.current.shift()!;
      triggerImpact(evt.x, evt.z, 1.0, evt.seedPattern);
    }

    // 6. Seed Burst trigger (from HUD button)
    if (seedBurstCount !== scratch.lastSeedBurstSeen) {
      scratch.lastSeedBurstSeen = seedBurstCount;
      const drops = dropsRef.current;
      let spawned = 0;
      for (let i = 0; i < drops.length && spawned < 18; i++) {
        if (!drops[i].active) {
          spawnDrop(drops[i], activeWaypoint.position[0], activeWaypoint.position[2], true);
          drops[i].y = 9 + Math.random() * 10;
          spawned++;
        }
      }
      triggerImpact(activeWaypoint.position[0], activeWaypoint.position[2], 1.15, true);
    }

    // 7. Raindrop physics & splash seeding
    const drops = dropsRef.current;
    const rainMesh = rainMeshRef.current;
    const spawnChance = reducedMotion ? 0.08 : isTransitioning ? 0.55 : 0.34;
    if (Math.random() < spawnChance) {
      for (let i = 0; i < drops.length; i++) {
        if (!drops[i].active) {
          spawnDrop(drops[i], snapX, snapZ, false);
          break;
        }
      }
    }

    if (rainMesh) {
      scratch.primary.getHSL(scratch.primaryHsl);

      for (let i = 0; i < drops.length; i++) {
        const d = drops[i];
        if (d.active) {
          d.y -= d.speed * delta * timeScale;
          const surfaceY = sampleTerrainHeight(d.worldX, d.worldZ, t);

          if (d.y <= surfaceY) {
            d.active = false;
            triggerImpact(d.worldX, d.worldZ, 0.72, true);
            scratch.dummy.position.set(0, -1000, 0);
            scratch.dummy.scale.set(0.001, 0.001, 0.001);
          } else {
            scratch.dummy.position.set(d.worldX, d.y, d.worldZ);
            scratch.dummy.scale.set(1, 0.9 + d.speed * 0.045, 1);
            scratch.color.setHSL(
              (scratch.primaryHsl.h + d.hueOffset + 1) % 1,
              Math.min(1, scratch.primaryHsl.s * 1.08),
              0.65
            );
            rainMesh.setColorAt(i, scratch.color);
          }
        } else {
          scratch.dummy.position.set(0, -1000, 0);
          scratch.dummy.scale.set(0.001, 0.001, 0.001);
        }
        scratch.dummy.updateMatrix();
        rainMesh.setMatrixAt(i, scratch.dummy.matrix);
      }

      rainMesh.instanceMatrix.needsUpdate = true;
      if (rainMesh.instanceColor) rainMesh.instanceColor.needsUpdate = true;
    }

    // 8. Conway's Game of Life discrete step (~8.5 Hz)
    const tickInterval = reducedMotion ? 0.28 : 0.12;
    if (t - scratch.lastTickTime >= tickInterval) {
      scratch.lastTickTime = t;
      sim.generation++;

      const cur = sim.current;
      const nxt = sim.next;
      const decayChance = isTransitioning ? 0.04 : 0.0015;
      let alive = 0;

      for (let z = 0; z < gs; z++) {
        const rowOffset = z * gs;
        for (let x = 0; x < gs; x++) {
          const idx = rowOffset + x;
          if (Math.random() < decayChance) {
            nxt[idx] = 0;
            continue;
          }

          let neighbors = 0;
          if (z > 0) {
            const up = rowOffset - gs;
            if (x > 0) neighbors += cur[up + x - 1];
            neighbors += cur[up + x];
            if (x < gs - 1) neighbors += cur[up + x + 1];
          }
          if (x > 0) neighbors += cur[rowOffset + x - 1];
          if (x < gs - 1) neighbors += cur[rowOffset + x + 1];
          if (z < gs - 1) {
            const dn = rowOffset + gs;
            if (x > 0) neighbors += cur[dn + x - 1];
            neighbors += cur[dn + x];
            if (x < gs - 1) neighbors += cur[dn + x + 1];
          }

          const wasAlive = cur[idx];
          const isNowAlive = wasAlive
            ? neighbors === 2 || neighbors === 3
              ? 1
              : 0
            : neighbors === 3
            ? 1
            : 0;

          nxt[idx] = isNowAlive;
          if (isNowAlive) {
            alive++;
            if (!wasAlive) {
              sim.birth[idx] = 1.0;
            }
          }
        }
      }

      cur.set(nxt);
      sim.aliveCount = alive;

      if (alive < gs * 0.9) {
        triggerImpact(
          snapX + (Math.random() - 0.5) * fieldRadius * 0.8,
          snapZ + (Math.random() - 0.5) * fieldRadius * 0.8,
          0.5,
          true
        );
      }
    }

    // 9. Smooth per-frame temporal energy & birth-flash persistence → GPU DataTexture
    const energyFade = Math.exp(-delta * 3.8);
    const birthFade = Math.exp(-delta * 6.5);
    const total = gs * gs;
    const cur = sim.current;
    const energy = sim.energy;
    const birth = sim.birth;
    const phase = sim.phase;
    const texData = sim.texData;

    for (let i = 0; i < total; i++) {
      if (cur[i]) {
        energy[i] = energy[i] + (1.0 - energy[i]) * Math.min(1, delta * 14);
      } else {
        energy[i] *= energyFade;
        if (energy[i] < 0.004) energy[i] = 0;
      }
      birth[i] *= birthFade;
      if (birth[i] < 0.004) birth[i] = 0;

      const o = i * 4;
      texData[o] = (energy[i] * 255) | 0;
      texData[o + 1] = (birth[i] * 255) | 0;
      texData[o + 2] = (phase[i] * 255) | 0;
      texData[o + 3] = 255;
    }
    sim.texture.needsUpdate = true;

    // 10. Push lightweight uniforms to GPU shaders
    const dpr = gl.getPixelRatio();
    pointsMaterial.uniforms.uTime.value = t;
    pointsMaterial.uniforms.uPixelRatio.value = dpr;
    pointsMaterial.uniforms.uSnapOffset.value.set(snapX, snapZ);
    pointsMaterial.uniforms.uPointerWorld.value.set(
      scratch.pointerWorldX,
      scratch.pointerWorldZ,
      scratch.pointerActive
    );
    pointsMaterial.uniforms.uFlightBoost.value = scratch.flightBoost;

    contourMaterial.uniforms.uTime.value = t;
    contourMaterial.uniforms.uSnapOffset.value.set(snapX, snapZ);
    contourMaterial.uniforms.uPointerWorld.value.set(
      scratch.pointerWorldX,
      scratch.pointerWorldZ,
      scratch.pointerActive
    );

    // 11. Throttled 1Hz telemetry update for HUD / Footer
    if (t - scratch.lastTelemetryTime >= 1.0) {
      scratch.lastTelemetryTime = t;
      updateTelemetry({
        gridSize: gs,
        generation: sim.generation,
        aliveCount: sim.aliveCount,
      });
    }
  });

  return (
    <group>
      {/* Infinite world-snapped topological Conway substrate */}
      <group ref={substrateGroupRef}>
        <mesh geometry={contourGeometry} material={contourMaterial} frustumCulled={false} />
        <points geometry={pointsGeometry} material={pointsMaterial} frustumCulled={false} />
      </group>

      {/* Luminous Data Rain streaks */}
      <instancedMesh
        key={maxDrops}
        ref={rainMeshRef}
        args={[rainGeometry, rainMaterial, maxDrops]}
        frustumCulled={false}
      />
    </group>
  );
}
