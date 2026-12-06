'use client';

import { useRef, useEffect, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { damp, damp3 } from 'maath/easing';
import { useSpatial } from '@/components/spatial/SpatialContext';

/** Quintic smoothstep: zero velocity & zero acceleration at start and end */
function smootherstep(x: number): number {
  const t = Math.max(0, Math.min(1, x));
  return t * t * t * (t * (t * 6 - 15) + 10);
}

/** Quadratic Bezier evaluation without allocating new Vector3s */
function evalQuadBezier(
  out: THREE.Vector3,
  p0: THREE.Vector3,
  p1: THREE.Vector3,
  p2: THREE.Vector3,
  t: number
) {
  const inv = 1 - t;
  const a = inv * inv;
  const b = 2 * inv * t;
  const c = t * t;
  out.set(
    a * p0.x + b * p1.x + c * p2.x,
    a * p0.y + b * p1.y + c * p2.y,
    a * p0.z + b * p1.z + c * p2.z
  );
}

export default function CameraRig() {
  const { camera, size, gl, pointer } = useThree();
  const {
    activeWaypoint,
    activeIndex,
    flightId,
    notifyFlightArrived,
    exploreMode,
    reducedMotion,
    scrollRef,
    enqueueRipple,
  } = useSpatial();

  const initializedRef = useRef(false);
  const sizeRef = useRef(size);
  useEffect(() => {
    sizeRef.current = size;
  }, [size]);

  // Flight trajectory state (pre-allocated vectors — ZERO allocations in useFrame)
  const flight = useMemo(
    () => ({
      active: false,
      elapsed: 0,
      duration: 0.95,
      flightId: 1,
      arrivalSignaled: false,
      arrivalRippled: false,
      startPos: new THREE.Vector3(),
      midPos: new THREE.Vector3(),
      endPos: new THREE.Vector3(),
      startLook: new THREE.Vector3(),
      endLook: new THREE.Vector3(),
      currentLook: new THREE.Vector3(),
      desiredPos: new THREE.Vector3(),
      desiredLook: new THREE.Vector3(),
      prevIndex: activeIndex,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  // Explore Mode smooth spherical orbit & zoom state
  const orbit = useRef({
    targetYaw: 0,
    targetPitch: 0,
    targetZoom: 0,
    yaw: 0,
    pitch: 0,
    zoom: 0,
    dragging: false,
    lastX: 0,
    lastY: 0,
    pinchDist: 0,
  });

  // Compute aspect-responsive base camera framing for any waypoint
  const computeFraming = (
    wpPos: [number, number, number],
    wpCamOffset: [number, number, number],
    wpLookOffset: [number, number, number],
    aspect: number,
    outPos: THREE.Vector3,
    outLook: THREE.Vector3
  ): number => {
    const isPortrait = aspect < 0.85;
    const isTablet = aspect >= 0.85 && aspect < 1.25;
    const isUltrawide = aspect >= 2.0;

    const baseFov = isPortrait ? 52 : isTablet ? 47 : isUltrawide ? 40 : 44;
    const distScale = isPortrait ? 1.2 : isTablet ? 1.08 : isUltrawide ? 0.94 : 1.0;
    const liftOffset = isPortrait ? 1.4 : 0;

    outPos.set(
      wpPos[0] + wpCamOffset[0] * (isPortrait ? 0.35 : 1),
      wpPos[1] + wpCamOffset[1] + liftOffset,
      wpPos[2] + wpCamOffset[2] * distScale
    );
    outLook.set(
      wpPos[0] + wpLookOffset[0],
      wpPos[1] + wpLookOffset[1] + (isPortrait ? 0.6 : 0),
      wpPos[2] + wpLookOffset[2]
    );
    return baseFov;
  };

  // Trigger opening descent on first mount, and curved camera flight ONLY when flightId / route changes
  useEffect(() => {
    const currentSize = sizeRef.current;
    const aspect = currentSize.width / Math.max(1, currentSize.height);
    const targetPos = new THREE.Vector3();
    const targetLook = new THREE.Vector3();
    const baseFov = computeFraming(
      activeWaypoint.position,
      activeWaypoint.cameraOffset,
      activeWaypoint.lookOffset,
      aspect,
      targetPos,
      targetLook
    );

    if (!initializedRef.current) {
      initializedRef.current = true;
      flight.prevIndex = activeIndex;
      flight.flightId = flightId;

      if (reducedMotion) {
        camera.position.copy(targetPos);
        flight.currentLook.copy(targetLook);
        camera.lookAt(flight.currentLook);
        if (camera instanceof THREE.PerspectiveCamera) {
          camera.fov = baseFov;
          camera.updateProjectionMatrix();
        }
        flight.active = false;
        flight.arrivalSignaled = true;
        notifyFlightArrived(flightId);
        return;
      }

      // Graceful opening descent over the waking Conway substrate into the first sanctuary
      flight.startPos.set(targetPos.x, targetPos.y + 7.5, targetPos.z + 16);
      flight.endPos.copy(targetPos);
      flight.midPos.set(targetPos.x + 2.5, targetPos.y + 5.0, targetPos.z + 8.5);
      flight.startLook.set(targetLook.x, targetLook.y - 1.2, targetLook.z - 6);
      flight.endLook.copy(targetLook);
      flight.currentLook.copy(flight.startLook);

      camera.position.copy(flight.startPos);
      camera.lookAt(flight.currentLook);
      if (camera instanceof THREE.PerspectiveCamera) {
        camera.fov = baseFov + 4;
        camera.updateProjectionMatrix();
      }

      flight.elapsed = 0;
      flight.duration = 0.72;
      flight.active = true;
      flight.arrivalSignaled = false;
      flight.arrivalRippled = false;
      return;
    }

    // Reset Explore Mode manual orbit offsets gracefully on route flight
    orbit.current.targetYaw = 0;
    orbit.current.targetPitch = 0;
    orbit.current.targetZoom = 0;

    const stepDiff = Math.max(1, Math.abs(activeIndex - flight.prevIndex));
    flight.prevIndex = activeIndex;
    flight.flightId = flightId;

    if (reducedMotion) {
      camera.position.copy(targetPos);
      flight.currentLook.copy(targetLook);
      camera.lookAt(flight.currentLook);
      flight.active = false;
      flight.arrivalSignaled = true;
      notifyFlightArrived(flightId);
      return;
    }

    flight.startPos.copy(camera.position);
    flight.endPos.copy(targetPos);
    flight.startLook.copy(flight.currentLook);
    flight.endLook.copy(targetLook);

    // Graceful elevated banking arc over the Conway substrate (zero pendulum wobble!)
    const chordDist = flight.startPos.distanceTo(flight.endPos);
    const lift = Math.min(18, 6.8 + chordDist * 0.032);
    const bankDir = activeIndex % 2 === 0 ? 1 : -1;
    const bank = Math.min(18, chordDist * 0.055) * bankDir;

    flight.midPos.set(
      (flight.startPos.x + flight.endPos.x) * 0.5 + bank,
      Math.max(flight.startPos.y, flight.endPos.y) + lift,
      (flight.startPos.z + flight.endPos.z) * 0.5
    );

    flight.elapsed = 0;
    flight.duration = Math.min(1.28, 0.84 + stepDiff * 0.09);
    flight.active = true;
    flight.arrivalSignaled = false;
    flight.arrivalRippled = false;
  }, [activeWaypoint, activeIndex, flightId, reducedMotion, camera, flight, notifyFlightArrived]);

  // Interactive pointer drag & wheel / pinch controls in Explore Mode
  useEffect(() => {
    if (!exploreMode) {
      orbit.current.targetYaw = 0;
      orbit.current.targetPitch = 0;
      orbit.current.targetZoom = 0;
      orbit.current.dragging = false;
      return;
    }

    const dom = gl.domElement;

    const onPointerDown = (e: PointerEvent) => {
      orbit.current.dragging = true;
      orbit.current.lastX = e.clientX;
      orbit.current.lastY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!orbit.current.dragging) return;
      const dx = e.clientX - orbit.current.lastX;
      const dy = e.clientY - orbit.current.lastY;
      orbit.current.lastX = e.clientX;
      orbit.current.lastY = e.clientY;

      orbit.current.targetYaw = Math.max(
        -1.35,
        Math.min(1.35, orbit.current.targetYaw - dx * 0.005)
      );
      orbit.current.targetPitch = Math.max(
        -0.25,
        Math.min(0.65, orbit.current.targetPitch + dy * 0.004)
      );
    };

    const onPointerUp = () => {
      orbit.current.dragging = false;
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      orbit.current.targetZoom = Math.max(
        -12,
        Math.min(18, orbit.current.targetZoom + e.deltaY * 0.015)
      );
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 2) {
        orbit.current.dragging = false;
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        orbit.current.pinchDist = Math.hypot(dx, dy);
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 2) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        const dist = Math.hypot(dx, dy);
        if (orbit.current.pinchDist > 0) {
          const delta = orbit.current.pinchDist - dist;
          orbit.current.targetZoom = Math.max(
            -12,
            Math.min(18, orbit.current.targetZoom + delta * 0.06)
          );
        }
        orbit.current.pinchDist = dist;
      }
    };

    const onTouchEnd = () => {
      orbit.current.pinchDist = 0;
    };

    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    dom.addEventListener('wheel', onWheel, { passive: false });
    dom.addEventListener('touchstart', onTouchStart, { passive: true });
    dom.addEventListener('touchmove', onTouchMove, { passive: true });
    dom.addEventListener('touchend', onTouchEnd, { passive: true });

    return () => {
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      dom.removeEventListener('wheel', onWheel);
      dom.removeEventListener('touchstart', onTouchStart);
      dom.removeEventListener('touchmove', onTouchMove);
      dom.removeEventListener('touchend', onTouchEnd);
    };
  }, [exploreMode, gl]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const aspect = size.width / Math.max(1, size.height);
    const t = state.clock.elapsedTime;

    const baseFov = computeFraming(
      activeWaypoint.position,
      activeWaypoint.cameraOffset,
      activeWaypoint.lookOffset,
      aspect,
      flight.desiredPos,
      flight.desiredLook
    );

    // Smoothly damp Explore Mode orbit offsets
    damp(orbit.current, 'yaw', orbit.current.targetYaw, 0.24, delta);
    damp(orbit.current, 'pitch', orbit.current.targetPitch, 0.24, delta);
    damp(orbit.current, 'zoom', orbit.current.targetZoom, 0.26, delta);

    let targetFov = baseFov;

    if (flight.active) {
      flight.elapsed += delta;
      const linearT = Math.min(1, flight.elapsed / flight.duration);
      const eased = smootherstep(linearT);

      // Keep endpoint synced if viewport resized mid-flight
      flight.endPos.copy(flight.desiredPos);
      flight.endLook.copy(flight.desiredLook);

      evalQuadBezier(
        flight.desiredPos,
        flight.startPos,
        flight.midPos,
        flight.endPos,
        eased
      );
      flight.desiredLook.lerpVectors(flight.startLook, flight.endLook, eased);

      // Subtle cinematic FOV swell during flight apex
      if (!reducedMotion) {
        targetFov = baseFov + Math.sin(eased * Math.PI) * 5.6;
      }

      // Trigger arrival shockwave bloom right beneath the approaching sanctuary
      if (!flight.arrivalRippled && linearT >= 0.8) {
        flight.arrivalRippled = true;
        enqueueRipple(activeWaypoint.position[0], activeWaypoint.position[2], true);
      }

      // Signal page materialization ONLY once the 3D camera has essentially arrived
      if (!flight.arrivalSignaled && linearT >= 0.88) {
        flight.arrivalSignaled = true;
        notifyFlightArrived(flight.flightId);
      }

      damp3(camera.position, flight.desiredPos, 0.09, delta);
      damp3(flight.currentLook, flight.desiredLook, 0.09, delta);

      if (linearT >= 1) {
        flight.active = false;
        if (!flight.arrivalSignaled) {
          flight.arrivalSignaled = true;
          notifyFlightArrived(flight.flightId);
        }
      }
    } else {
      // Poised framing + scroll parallax + subtle pointer/ambient motion + Explore Mode orbit
      const scrollProgress = scrollRef.current.progress;
      const baseRadius = Math.hypot(
        flight.desiredPos.x - flight.desiredLook.x,
        flight.desiredPos.z - flight.desiredLook.z
      );
      const baseAngle = Math.atan2(
        flight.desiredPos.x - flight.desiredLook.x,
        flight.desiredPos.z - flight.desiredLook.z
      );

      const scrollAngle = reducedMotion ? 0 : (scrollProgress - 0.5) * 0.22;
      const pointerYaw = reducedMotion || exploreMode ? 0 : pointer.x * 0.085;
      const pointerPitch = reducedMotion || exploreMode ? 0 : pointer.y * 0.65;
      const ambientDrift = reducedMotion ? 0 : Math.sin(t * 0.35) * 0.03;

      const totalAngle = baseAngle + scrollAngle + pointerYaw + orbit.current.yaw + ambientDrift;
      const totalRadius = Math.max(13, baseRadius + orbit.current.zoom - scrollProgress * 2.2);
      const totalElevation =
        flight.desiredPos.y +
        orbit.current.pitch * 14 -
        scrollProgress * 1.4 +
        pointerPitch +
        (reducedMotion ? 0 : Math.cos(t * 0.42) * 0.3);

      flight.desiredPos.set(
        flight.desiredLook.x + Math.sin(totalAngle) * totalRadius,
        Math.max(activeWaypoint.position[1] + 2.5, totalElevation),
        flight.desiredLook.z + Math.cos(totalAngle) * totalRadius
      );

      damp3(camera.position, flight.desiredPos, 0.34, delta);
      damp3(flight.currentLook, flight.desiredLook, 0.32, delta);
    }

    camera.lookAt(flight.currentLook);

    if (camera instanceof THREE.PerspectiveCamera) {
      if (Math.abs(camera.fov - targetFov) > 0.02) {
        damp(camera, 'fov', targetFov, 0.2, delta);
        camera.updateProjectionMatrix();
      }
    }
  });

  return null;
}
