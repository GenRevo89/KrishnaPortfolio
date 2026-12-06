'use client';

import { Canvas } from '@react-three/fiber';
import {
  Suspense,
  useState,
  useMemo,
  useSyncExternalStore,
  Component,
  ReactNode,
} from 'react';
import dynamic from 'next/dynamic';
import * as THREE from 'three';
import { useSpatial } from '@/components/spatial/SpatialContext';
import { QUALITY_PRESETS } from '@/components/spatial/spatialConfig';
import ConwayCanvas from './ConwayCanvas';

const ConwayScene = dynamic(() => import('./ConwayScene'), { ssr: false });

const emptySubscribe = () => () => {};

class WebGLErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: ReactNode; children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function checkWebGL2Support(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    return Boolean(gl);
  } catch {
    return false;
  }
}

export default function ConwayBackground() {
  const { qualityTier, exploreMode, isTransitioning, activeWaypoint } = useSpatial();
  const [contextLost, setContextLost] = useState(false);

  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const webglAvailable = useMemo(
    () => (isClient ? checkWebGL2Support() : null),
    [isClient]
  );

  const eventSource = isClient ? document.body : undefined;
  const preset = QUALITY_PRESETS[qualityTier];

  const fallback2D = (
    <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
      <ConwayCanvas />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 45%, transparent 18%, rgba(5, 5, 8, 0.88) 100%)',
        }}
      />
    </div>
  );

  if (webglAvailable === false || contextLost) {
    return fallback2D;
  }

  return (
    <div
      className={`fixed inset-0 z-0 transition-opacity duration-700 ${
        exploreMode
          ? 'pointer-events-auto cursor-grab active:cursor-grabbing touch-none'
          : 'pointer-events-none'
      }`}
      aria-hidden={!exploreMode}
    >
      {/* Atmospheric radial vignette & domain-reactive ambient bloom */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none transition-opacity duration-500"
        style={{
          opacity: exploreMode || isTransitioning ? 0.38 : 0.88,
          background: `
            radial-gradient(ellipse 85% 75% at 50% 42%, transparent 25%, rgba(4, 6, 9, 0.82) 100%),
            radial-gradient(circle at 50% 18%, ${activeWaypoint.accent}14 0%, transparent 55%),
            linear-gradient(to bottom, rgba(4, 6, 9, 0.65) 0%, transparent 18%, transparent 82%, rgba(4, 6, 9, 0.92) 100%)
          `,
        }}
      />

      {webglAvailable && (
        <WebGLErrorBoundary fallback={fallback2D}>
          <Canvas
            dpr={[1, preset.maxDpr]}
            eventSource={exploreMode ? undefined : eventSource}
            eventPrefix="client"
            gl={{
              antialias: qualityTier !== 'balanced',
              alpha: false,
              powerPreference: 'high-performance',
              stencil: false,
              depth: true,
            }}
            camera={{ position: [0, 7.5, 29], fov: 44, near: 0.25, far: 260 }}
            onCreated={({ gl }) => {
              gl.toneMapping = THREE.ACESFilmicToneMapping;
              gl.toneMappingExposure = 1.08;
              const handleLost = (e: Event) => {
                e.preventDefault();
                setContextLost(true);
              };
              const handleRestored = () => {
                setContextLost(false);
              };
              gl.domElement.addEventListener('webglcontextlost', handleLost, false);
              gl.domElement.addEventListener('webglcontextrestored', handleRestored, false);
            }}
          >
            <Suspense fallback={null}>
              <ConwayScene />
            </Suspense>
          </Canvas>
        </WebGLErrorBoundary>
      )}
    </div>
  );
}
