'use client';

import { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Sparkles, PerformanceMonitor, AdaptiveDpr } from '@react-three/drei';
import * as THREE from 'three';
import { dampC } from 'maath/easing';
import ConwaySubstrate from './ConwaySubstrate';
import DomainBeacons from './DomainBeacons';
import CameraRig from './CameraRig';
import { useSpatial } from '@/components/spatial/SpatialContext';
import { QUALITY_PRESETS, QualityTier } from '@/components/spatial/spatialConfig';

function AtmosphereAndLighting() {
  const { scene, camera } = useThree();
  const { activeWaypoint, qualityTier, reducedMotion } = useSpatial();

  const keyLightRef = useRef<THREE.PointLight>(null);
  const rimLightRef = useRef<THREE.PointLight>(null);
  const sparklesGroupRef = useRef<THREE.Group>(null);

  const colors = useMemo(
    () => ({
      bg: new THREE.Color(activeWaypoint.fogTint),
      targetBg: new THREE.Color(activeWaypoint.fogTint),
      accent: new THREE.Color(activeWaypoint.accent),
      targetAccent: new THREE.Color(activeWaypoint.accent),
      secondary: new THREE.Color(activeWaypoint.secondaryAccent),
      targetSecondary: new THREE.Color(activeWaypoint.secondaryAccent),
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const preset = QUALITY_PRESETS[qualityTier];

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;

    colors.targetBg.set(activeWaypoint.fogTint);
    colors.targetAccent.set(activeWaypoint.accent);
    colors.targetSecondary.set(activeWaypoint.secondaryAccent);

    dampC(colors.bg, colors.targetBg, 0.6, delta);
    dampC(colors.accent, colors.targetAccent, 0.5, delta);
    dampC(colors.secondary, colors.targetSecondary, 0.5, delta);

    if (scene.background instanceof THREE.Color) {
      scene.background.copy(colors.bg);
    }
    if (scene.fog instanceof THREE.FogExp2) {
      scene.fog.color.copy(colors.bg);
    }

    const wp = activeWaypoint.position;
    if (keyLightRef.current) {
      keyLightRef.current.color.copy(colors.accent);
      keyLightRef.current.position.set(
        wp[0] + Math.sin(t * 0.4) * 10,
        wp[1] + 10,
        wp[2] + Math.cos(t * 0.4) * 10
      );
    }
    if (rimLightRef.current) {
      rimLightRef.current.color.copy(colors.secondary);
      rimLightRef.current.position.set(
        wp[0] - Math.sin(t * 0.32) * 12,
        wp[1] + 6,
        wp[2] - Math.cos(t * 0.32) * 12
      );
    }

    if (sparklesGroupRef.current) {
      sparklesGroupRef.current.position.set(
        camera.position.x,
        camera.position.y - 2,
        camera.position.z - 22
      );
    }
  });

  return (
    <>
      <color attach="background" args={['#050809']} />
      <fogExp2 attach="fog" args={['#050809', 0.0155]} />
      <ambientLight intensity={0.42} />
      <directionalLight position={[18, 28, 16]} intensity={0.65} color="#d9f4ff" />
      <pointLight ref={keyLightRef} intensity={42} distance={55} decay={2} />
      <pointLight ref={rimLightRef} intensity={28} distance={50} decay={2} />

      <group ref={sparklesGroupRef}>
        <Sparkles
          key={preset.sparkleCount}
          count={preset.sparkleCount}
          scale={[56, 22, 56]}
          size={1.6}
          speed={reducedMotion ? 0.05 : 0.28}
          opacity={0.35}
          color={activeWaypoint.accent}
        />
      </group>
    </>
  );
}

export default function ConwayScene() {
  const { qualityTier, setQualityTier } = useSpatial();

  const handleDecline = () => {
    const next: QualityTier = qualityTier === 'ultra' ? 'high' : 'balanced';
    if (next !== qualityTier) {
      setQualityTier(next);
    }
  };

  return (
    <>
      <PerformanceMonitor onDecline={handleDecline} flipflops={2} />
      <AdaptiveDpr pixelated={false} />
      <AtmosphereAndLighting />
      <CameraRig />
      <ConwaySubstrate />
      <DomainBeacons />
    </>
  );
}
