'use client';

import { useRef, useMemo, useState, useEffect } from 'react';
import { useFrame, ThreeEvent } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import * as THREE from 'three';
import { SPATIAL_WAYPOINTS, SpatialWaypoint } from '@/components/spatial/spatialConfig';
import { useSpatial } from '@/components/spatial/SpatialContext';

interface BeaconProps {
  waypoint: SpatialWaypoint;
  index: number;
  isActive: boolean;
  isNear: boolean;
  exploreMode: boolean;
  reducedMotion: boolean;
  onSelect: (index: number) => void;
}

function DomainSculpture({
  id,
  accent,
  secondaryAccent,
  isActive,
  reducedMotion,
}: {
  id: string;
  accent: string;
  secondaryAccent: string;
  isActive: boolean;
  reducedMotion: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const orbitersRef = useRef<THREE.Group>(null);

  const emissiveIntensity = isActive ? 0.7 : 0.25;
  const wireOpacity = isActive ? 0.42 : 0.14;

  // Precomputed orbital positions for Research (9 Orders of DPF) & Ventures (constellation)
  const dpfNodes = useMemo(
    () =>
      Array.from({ length: 9 }, (_, i) => {
        const angle = (i / 9) * Math.PI * 2;
        const r = 4.6 + (i % 2) * 0.55;
        const y = Math.sin(angle * 2) * 1.1;
        return [Math.cos(angle) * r, y, Math.sin(angle) * r] as [number, number, number];
      }),
    []
  );

  const ventureSatellites = useMemo(
    () =>
      Array.from({ length: 6 }, (_, i) => {
        const angle = (i / 6) * Math.PI * 2;
        const r = 4.4;
        const y = ((i % 3) - 1) * 1.3;
        return [Math.cos(angle) * r, y, Math.sin(angle) * r] as [number, number, number];
      }),
    []
  );

  const codexPlates = useMemo(
    () =>
      Array.from({ length: 8 }, (_, i) => {
        const angle = i * 0.78;
        const y = (i - 3.5) * 0.62;
        return { angle, y };
      }),
    []
  );

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const speed = reducedMotion ? 0.15 : isActive ? 1.0 : 0.35;
    const t = state.clock.elapsedTime;

    if (groupRef.current) {
      groupRef.current.position.y = 4.5 + Math.sin(t * 0.9 * speed) * 0.38;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y += delta * 0.35 * speed;
      innerRef.current.rotation.x += delta * 0.18 * speed;
    }
    if (ringARef.current) {
      ringARef.current.rotation.z += delta * 0.28 * speed;
      ringARef.current.rotation.x += delta * 0.12 * speed;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.y -= delta * 0.32 * speed;
      ringBRef.current.rotation.z -= delta * 0.15 * speed;
    }
    if (orbitersRef.current) {
      orbitersRef.current.rotation.y += delta * 0.24 * speed;
    }
  });

  switch (id) {
    case 'home':
      return (
        <group ref={groupRef} position={[0, 4.5, 0]}>
          <mesh ref={innerRef}>
            <icosahedronGeometry args={[2.1, 1]} />
            <meshStandardMaterial
              color="#0a1214"
              emissive={accent}
              emissiveIntensity={emissiveIntensity * 0.65}
              metalness={0.85}
              roughness={0.2}
              flatShading
            />
          </mesh>
          <mesh scale={1.32} rotation={[0.4, 0.2, 0]}>
            <icosahedronGeometry args={[2.1, 1]} />
            <meshBasicMaterial color={accent} wireframe transparent opacity={wireOpacity} />
          </mesh>
          <mesh ref={ringARef} rotation={[Math.PI / 3, 0.3, 0]}>
            <torusGeometry args={[3.9, 0.035, 12, 64]} />
            <meshBasicMaterial color={accent} transparent opacity={isActive ? 0.5 : 0.16} />
          </mesh>
          <mesh ref={ringBRef} rotation={[-Math.PI / 4, 0.6, 0]}>
            <torusGeometry args={[4.8, 0.025, 12, 64]} />
            <meshBasicMaterial color={secondaryAccent} transparent opacity={isActive ? 0.36 : 0.12} />
          </mesh>
        </group>
      );

    case 'research':
      return (
        <group ref={groupRef} position={[0, 4.5, 0]}>
          {/* Strange attractor / criticality torus knot */}
          <mesh ref={innerRef}>
            <torusKnotGeometry args={[1.65, 0.34, 96, 14, 2, 3]} />
            <meshStandardMaterial
              color="#081316"
              emissive={accent}
              emissiveIntensity={emissiveIntensity * 0.75}
              metalness={0.8}
              roughness={0.22}
              wireframe={!isActive}
            />
          </mesh>
          {/* 9 orbiting nodes — the Nine Orders of Dynamic Phenomenology */}
          <group ref={orbitersRef}>
            {dpfNodes.map((pos, i) => (
              <mesh key={i} position={pos}>
                <octahedronGeometry args={[0.22, 0]} />
                <meshBasicMaterial
                  color={i % 2 === 0 ? accent : secondaryAccent}
                  transparent
                  opacity={isActive ? 0.85 : 0.3}
                />
              </mesh>
            ))}
          </group>
          <mesh ref={ringARef} rotation={[Math.PI / 2.2, 0.2, 0]}>
            <torusGeometry args={[4.8, 0.022, 10, 64]} />
            <meshBasicMaterial color={secondaryAccent} transparent opacity={isActive ? 0.35 : 0.1} />
          </mesh>
        </group>
      );

    case 'ventures':
      return (
        <group ref={groupRef} position={[0, 4.5, 0]}>
          {/* Central constellation monolith */}
          <mesh ref={innerRef}>
            <octahedronGeometry args={[2.3, 0]} />
            <meshStandardMaterial
              color="#0e0a18"
              emissive={accent}
              emissiveIntensity={emissiveIntensity * 0.7}
              metalness={0.85}
              roughness={0.18}
              flatShading
            />
          </mesh>
          <mesh scale={1.25}>
            <octahedronGeometry args={[2.3, 0]} />
            <meshBasicMaterial color={accent} wireframe transparent opacity={wireOpacity} />
          </mesh>
          <group ref={orbitersRef}>
            {ventureSatellites.map((pos, i) => (
              <mesh key={i} position={pos}>
                <icosahedronGeometry args={[0.3, 0]} />
                <meshStandardMaterial
                  color="#11101d"
                  emissive={i % 2 === 0 ? accent : secondaryAccent}
                  emissiveIntensity={isActive ? 0.9 : 0.3}
                  flatShading
                />
              </mesh>
            ))}
          </group>
          <mesh ref={ringARef} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[4.4, 0.028, 10, 64]} />
            <meshBasicMaterial color={accent} transparent opacity={isActive ? 0.4 : 0.14} />
          </mesh>
        </group>
      );

    case 'publications':
      return (
        <group ref={groupRef} position={[0, 4.5, 0]}>
          {/* Spiraling Codex Spire — 8 volumes in golden helix */}
          <group ref={orbitersRef}>
            {codexPlates.map((plate, i) => (
              <group key={i} position={[0, plate.y, 0]} rotation={[0, plate.angle, 0]}>
                <mesh position={[2.2, 0, 0]} rotation={[0.15, 0.25, 0.1]}>
                  <boxGeometry args={[1.5, 0.12, 2.0]} />
                  <meshStandardMaterial
                    color="#151008"
                    emissive={i % 2 === 0 ? accent : secondaryAccent}
                    emissiveIntensity={isActive ? 0.55 : 0.2}
                    metalness={0.75}
                    roughness={0.25}
                  />
                </mesh>
              </group>
            ))}
          </group>
          <mesh ref={innerRef}>
            <cylinderGeometry args={[0.14, 0.14, 5.6, 8]} />
            <meshBasicMaterial color={accent} transparent opacity={isActive ? 0.5 : 0.18} />
          </mesh>
          <mesh ref={ringARef} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[3.9, 0.026, 10, 64]} />
            <meshBasicMaterial color={accent} transparent opacity={isActive ? 0.42 : 0.14} />
          </mesh>
        </group>
      );

    case 'builds':
      return (
        <group ref={groupRef} position={[0, 4.5, 0]}>
          {/* Cymatic Resonance Array */}
          <mesh ref={innerRef}>
            <dodecahedronGeometry args={[1.7, 0]} />
            <meshStandardMaterial
              color="#140910"
              emissive={accent}
              emissiveIntensity={emissiveIntensity * 0.72}
              metalness={0.85}
              roughness={0.2}
              flatShading
            />
          </mesh>
          <mesh ref={ringARef} rotation={[Math.PI / 3, 0, 0]}>
            <torusGeometry args={[3.2, 0.05, 12, 64]} />
            <meshBasicMaterial color={accent} transparent opacity={isActive ? 0.55 : 0.18} />
          </mesh>
          <mesh ref={ringBRef} rotation={[-Math.PI / 3, Math.PI / 4, 0]}>
            <torusGeometry args={[4.3, 0.035, 12, 64]} />
            <meshBasicMaterial color={secondaryAccent} transparent opacity={isActive ? 0.42 : 0.14} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[5.2, 0.02, 10, 64]} />
            <meshBasicMaterial color={accent} transparent opacity={isActive ? 0.25 : 0.08} />
          </mesh>
        </group>
      );

    case 'design':
      return (
        <group ref={groupRef} position={[0, 4.5, 0]}>
          {/* Prismatic Lens */}
          <mesh ref={innerRef}>
            <octahedronGeometry args={[2.0, 1]} />
            <meshStandardMaterial
              color="#07111a"
              emissive={accent}
              emissiveIntensity={emissiveIntensity * 0.65}
              metalness={0.9}
              roughness={0.12}
              flatShading
            />
          </mesh>
          <mesh ref={ringARef}>
            <torusGeometry args={[3.4, 0.04, 12, 6]} />
            <meshBasicMaterial color={accent} transparent opacity={isActive ? 0.52 : 0.18} />
          </mesh>
          <mesh ref={ringBRef} rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[4.4, 0.03, 12, 6]} />
            <meshBasicMaterial color={secondaryAccent} transparent opacity={isActive ? 0.4 : 0.14} />
          </mesh>
        </group>
      );

    default:
      // About — Synthesis Horizon (Dual interlocking rings + glowing core)
      return (
        <group ref={groupRef} position={[0, 4.5, 0]}>
          <mesh ref={innerRef}>
            <icosahedronGeometry args={[1.65, 2]} />
            <meshStandardMaterial
              color="#150d08"
              emissive={accent}
              emissiveIntensity={emissiveIntensity * 0.8}
              metalness={0.8}
              roughness={0.18}
            />
          </mesh>
          <mesh ref={ringARef} rotation={[Math.PI / 4, 0, 0]}>
            <torusGeometry args={[3.5, 0.055, 14, 64]} />
            <meshBasicMaterial color={accent} transparent opacity={isActive ? 0.55 : 0.18} />
          </mesh>
          <mesh ref={ringBRef} rotation={[-Math.PI / 4, Math.PI / 2, 0]}>
            <torusGeometry args={[3.5, 0.055, 14, 64]} />
            <meshBasicMaterial color={secondaryAccent} transparent opacity={isActive ? 0.5 : 0.16} />
          </mesh>
        </group>
      );
  }
}

function SanctuaryBeacon({
  waypoint,
  index,
  isActive,
  isNear,
  exploreMode,
  reducedMotion,
  onSelect,
}: BeaconProps) {
  const baseRingRef = useRef<THREE.Mesh>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (!exploreMode) {
      document.body.style.cursor = '';
    }
    return () => {
      document.body.style.cursor = '';
    };
  }, [exploreMode]);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const speed = reducedMotion ? 0.15 : isActive ? 0.5 : 0.2;
    if (baseRingRef.current) {
      baseRingRef.current.rotation.z += delta * speed;
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z -= delta * speed * 0.65;
    }
  });

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    if (!exploreMode) return;
    e.stopPropagation();
    onSelect(index);
  };

  const handleOver = (e: ThreeEvent<PointerEvent>) => {
    if (!exploreMode) return;
    e.stopPropagation();
    setHovered(true);
    document.body.style.cursor = 'pointer';
  };

  const handleOut = () => {
    if (hovered) {
      setHovered(false);
      document.body.style.cursor = '';
    }
  };

  const isHovered = exploreMode && hovered;
  const ringOpacity = isHovered ? 0.65 : isActive ? 0.36 : 0.14;

  return (
    <group position={waypoint.position}>
      {/* Interactive hit proxy in Explore Mode */}
      {exploreMode && (
        <mesh
          position={[0, 4.5, 0]}
          onClick={handleClick}
          onPointerOver={handleOver}
          onPointerOut={handleOut}
        >
          <sphereGeometry args={[5.8, 12, 12]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
      )}

      {/* Ground foundation rings anchored into topography */}
      <mesh ref={baseRingRef} position={[0, -2.4, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[5.4, 5.65, 48]} />
        <meshBasicMaterial
          color={waypoint.accent}
          transparent
          opacity={ringOpacity}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
      <mesh ref={outerRingRef} position={[0, -2.42, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[8.8, 8.95, 64]} />
        <meshBasicMaterial
          color={waypoint.secondaryAccent}
          transparent
          opacity={ringOpacity * 0.6}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {/* Architectural vertical foundation struts */}
      {[
        [-5.5, 0],
        [5.5, 0],
        [0, -5.5],
        [0, 5.5],
      ].map(([sx, sz], i) => (
        <mesh key={i} position={[sx, -1.2, sz]}>
          <cylinderGeometry args={[0.025, 0.04, 4.8, 6]} />
          <meshBasicMaterial
            color={waypoint.accent}
            transparent
            opacity={isActive ? 0.24 : 0.09}
            depthWrite={false}
          />
        </mesh>
      ))}

      {/* Subtle central beacon energy column */}
      <mesh position={[0, 1.0, 0]}>
        <cylinderGeometry args={[0.03, 0.18, 6.8, 8]} />
        <meshBasicMaterial
          color={waypoint.accent}
          transparent
          opacity={isHovered ? 0.4 : isActive ? 0.22 : 0.07}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Bespoke kinetic domain sculpture (render detailed geometry for active + nearby sanctuaries) */}
      {isNear ? (
        <DomainSculpture
          id={waypoint.id}
          accent={waypoint.accent}
          secondaryAccent={waypoint.secondaryAccent}
          isActive={isActive}
          reducedMotion={reducedMotion}
        />
      ) : (
        <mesh position={[0, 4.5, 0]}>
          <octahedronGeometry args={[1.9, 0]} />
          <meshBasicMaterial
            color={waypoint.accent}
            wireframe
            transparent
            opacity={0.18}
          />
        </mesh>
      )}
    </group>
  );
}

export default function DomainBeacons() {
  const { activeIndex, exploreMode, reducedMotion, navigateToIndex } = useSpatial();

  // Build smooth CatmullRom spline connecting all 7 domain sanctuaries
  const { splinePoints, splineColors, curve } = useMemo(() => {
    const pts = SPATIAL_WAYPOINTS.map(
      (w) => new THREE.Vector3(w.position[0], w.position[1] - 1.2, w.position[2])
    );
    const c = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.45);
    const sampled = c.getPoints(160);

    const colors: THREE.Color[] = [];
    const tmpA = new THREE.Color();
    const tmpB = new THREE.Color();
    const segCount = SPATIAL_WAYPOINTS.length - 1;
    for (let i = 0; i < sampled.length; i++) {
      const u = i / (sampled.length - 1);
      const scaled = u * segCount;
      const segIdx = Math.min(segCount - 1, Math.floor(scaled));
      const localT = scaled - segIdx;
      tmpA.set(SPATIAL_WAYPOINTS[segIdx].accent);
      tmpB.set(SPATIAL_WAYPOINTS[segIdx + 1].accent);
      colors.push(tmpA.clone().lerp(tmpB, localT));
    }

    return {
      splinePoints: sampled.map((p) => [p.x, p.y, p.z] as [number, number, number]),
      splineColors: colors,
      curve: c,
    };
  }, []);

  // Luminous pulse beads gliding smoothly along the neural corridor spline
  const pulseBeadsRef = useRef<THREE.InstancedMesh>(null);
  const PULSE_COUNT = 18;
  const pulseScratch = useMemo(
    () => ({
      dummy: new THREE.Object3D(),
      point: new THREE.Vector3(),
      color: new THREE.Color(),
    }),
    []
  );

  useFrame((state) => {
    const mesh = pulseBeadsRef.current;
    if (!mesh) return;
    const t = state.clock.elapsedTime * (reducedMotion ? 0.008 : 0.032);

    for (let i = 0; i < PULSE_COUNT; i++) {
      const u = (i / PULSE_COUNT + t) % 1;
      curve.getPointAt(u, pulseScratch.point);
      pulseScratch.dummy.position.copy(pulseScratch.point);
      const pulseScale = 0.7 + 0.35 * Math.sin(u * Math.PI * 14);
      pulseScratch.dummy.scale.setScalar(pulseScale);
      pulseScratch.dummy.updateMatrix();
      mesh.setMatrixAt(i, pulseScratch.dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <group>
      {/* Glowing neural spline pathway linking all 7 sanctuaries */}
      <Line
        points={splinePoints}
        vertexColors={splineColors}
        lineWidth={1.2}
        transparent
        opacity={0.28}
      />

      {/* Traveling light pulses along the corridor */}
      <instancedMesh ref={pulseBeadsRef} args={[undefined, undefined, PULSE_COUNT]} frustumCulled={false}>
        <sphereGeometry args={[0.16, 8, 8]} />
        <meshBasicMaterial
          color="#7ef2d4"
          transparent
          opacity={0.75}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </instancedMesh>

      {/* Seven Domain Sanctuaries */}
      {SPATIAL_WAYPOINTS.map((wp, idx) => (
        <SanctuaryBeacon
          key={wp.id}
          waypoint={wp}
          index={idx}
          isActive={idx === activeIndex}
          isNear={Math.abs(idx - activeIndex) <= 2}
          exploreMode={exploreMode}
          reducedMotion={reducedMotion}
          onSelect={navigateToIndex}
        />
      ))}
    </group>
  );
}
