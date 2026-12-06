'use client';

import type { CSSProperties } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SPATIAL_WAYPOINTS } from './spatialConfig';
import { useSpatial } from './SpatialContext';

type RimStyle = CSSProperties & {
  '--rim-accent'?: string;
  '--rim-accent-2'?: string;
};

export default function ExploreHud() {
  const {
    activeWaypoint,
    activeIndex,
    exploreMode,
    setExploreMode,
    navigateToIndex,
    navigateStep,
    triggerSeedBurst,
    telemetry,
  } = useSpatial();

  const rimStyle: RimStyle = {
    '--rim-accent': activeWaypoint.accent,
    '--rim-accent-2': activeWaypoint.secondaryAccent,
  };

  return (
    <>
      {/* Desktop right-edge Liquid Glass Mercury Waypoint Rail */}
      <aside
        aria-label="Spatial navigation waypoints"
        className={`fixed right-4 xl:right-6 top-1/2 -translate-y-1/2 z-30 hidden lg:flex flex-col items-center gap-2.5 transition-all duration-500 ${
          exploreMode ? 'opacity-100' : 'opacity-80 hover:opacity-100'
        }`}
      >
        <div
          style={rimStyle}
          className="liquid-capsule liquid-rim relative flex flex-col items-center gap-2 py-3.5 px-2 rounded-full"
        >
          {/* Vertical liquid specular ridge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-3 bottom-3 left-[3px] w-px rounded-full bg-gradient-to-b from-white/40 via-white/10 to-transparent"
          />

          {SPATIAL_WAYPOINTS.map((wp, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={wp.id}
                type="button"
                onClick={() => navigateToIndex(idx)}
                className="group relative flex items-center justify-center w-7 h-7 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/40"
                aria-label={`Navigate to ${wp.label}`}
                aria-current={isActive ? 'page' : undefined}
              >
                {/* Refractive Liquid Glass Tooltip */}
                <span className="liquid-capsule pointer-events-none absolute right-10 px-3 py-1 rounded-full font-mono text-[10px] tracking-[0.16em] uppercase text-white/90 whitespace-nowrap opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200">
                  {wp.label}
                </span>

                {/* Glowing suspended droplet dot */}
                <span
                  className="block rounded-full transition-all duration-300"
                  style={{
                    width: isActive ? '10px' : '5px',
                    height: isActive ? '10px' : '5px',
                    background: isActive
                      ? `radial-gradient(circle at 35% 30%, #ffffff, ${wp.accent} 62%)`
                      : 'rgba(255, 255, 255, 0.34)',
                    boxShadow: isActive ? `0 0 14px ${wp.accent}` : 'none',
                  }}
                />
              </button>
            );
          })}
        </div>
      </aside>

      {/* Interactive 3D Explore Mode Liquid Glass Control Dock */}
      <AnimatePresence>
        {exploreMode && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-0 left-0 right-0 z-40 pointer-events-none flex flex-col items-center px-3 sm:px-6"
            style={{ paddingBottom: 'max(1rem, env(safe-area-inset-bottom))' }}
          >
            {/* Subtle interactive hint pill */}
            <p className="liquid-capsule mb-2.5 font-mono text-[10px] tracking-[0.16em] uppercase text-white/60 text-center px-3.5 py-1.5 rounded-full">
              Drag to orbit · Scroll or pinch to zoom · Tap substrate to seed life
            </p>

            {/* Primary sculpted liquid glass dock */}
            <div
              className="liquid-capsule liquid-rim pointer-events-auto relative w-full max-w-2xl rounded-3xl overflow-hidden px-4 py-3.5 sm:px-5 sm:py-4 flex flex-col gap-3"
              style={rimStyle}
            >
              {/* Top specular lip */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-6 top-0 h-[1.5px]"
                style={{
                  background: `linear-gradient(90deg, transparent, rgba(255,255,255,0.55) 28%, ${activeWaypoint.accent}cc 52%, transparent)`,
                }}
              />

              <div className="relative z-[1] flex items-center justify-between gap-3">
                {/* Prev / Domain info / Next */}
                <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                  <button
                    type="button"
                    onClick={() => navigateStep(-1)}
                    className="liquid-pill w-9 h-9 shrink-0 rounded-full text-white/80 hover:text-white flex items-center justify-center cursor-pointer"
                    aria-label="Previous 3D sanctuary"
                  >
                    ←
                  </button>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className="text-xs shrink-0"
                        style={{ color: activeWaypoint.accent }}
                      >
                        {activeWaypoint.icon}
                      </span>
                      <span className="font-serif text-sm sm:text-base text-white/95 truncate">
                        {activeWaypoint.title}
                      </span>
                    </div>
                    <p className="font-mono text-[10px] tracking-wider text-white/50 truncate">
                      {activeWaypoint.subtitle} · GEN {telemetry.generation} ·{' '}
                      {telemetry.aliveCount} LIVE
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => navigateStep(1)}
                    className="liquid-pill w-9 h-9 shrink-0 rounded-full text-white/80 hover:text-white flex items-center justify-center cursor-pointer"
                    aria-label="Next 3D sanctuary"
                  >
                    →
                  </button>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={triggerSeedBurst}
                    className="liquid-pill px-3.5 py-2 rounded-full font-mono text-[10px] sm:text-xs tracking-wider uppercase text-white/85 hover:text-white cursor-pointer"
                    title="Trigger Conway rain burst"
                  >
                    Seed
                  </button>
                  <button
                    type="button"
                    onClick={() => setExploreMode(false)}
                    className="liquid-pill px-4 py-2 rounded-full font-mono text-[10px] sm:text-xs tracking-wider uppercase cursor-pointer"
                    style={{
                      borderColor: `${activeWaypoint.accent}75`,
                      background: `linear-gradient(180deg, rgba(255,255,255,0.18) 0%, ${activeWaypoint.accent}2e 55%, ${activeWaypoint.accent}18 100%)`,
                      color: '#ffffff',
                      boxShadow: `inset 0 1px 0 rgba(255,255,255,0.45), 0 8px 22px -6px ${activeWaypoint.accent}55`,
                    }}
                  >
                    Open Page
                  </button>
                </div>
              </div>

              {/* Mobile / Tablet compact waypoint strip */}
              <div className="relative z-[1] flex lg:hidden items-center justify-between gap-1 pt-2.5 border-t border-white/[0.08] overflow-x-auto no-scrollbar">
                {SPATIAL_WAYPOINTS.map((wp, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={wp.id}
                      type="button"
                      onClick={() => navigateToIndex(idx)}
                      className="px-2.5 py-1.5 rounded-full font-mono text-[10px] tracking-wider uppercase transition-all whitespace-nowrap cursor-pointer border"
                      style={{
                        color: isActive ? '#ffffff' : 'rgba(255, 255, 255, 0.5)',
                        borderColor: isActive ? `${wp.accent}55` : 'transparent',
                        backgroundColor: isActive ? `${wp.accent}24` : 'transparent',
                      }}
                    >
                      {wp.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
