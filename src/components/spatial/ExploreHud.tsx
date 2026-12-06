'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { SPATIAL_WAYPOINTS } from './spatialConfig';
import { useSpatial } from './SpatialContext';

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

  return (
    <>
      {/* Desktop right-edge Spatial Waypoint Rail */}
      <aside
        aria-label="Spatial navigation waypoints"
        className={`fixed right-4 xl:right-6 top-1/2 -translate-y-1/2 z-30 hidden lg:flex flex-col items-center gap-2.5 transition-all duration-500 ${
          exploreMode ? 'opacity-100' : 'opacity-70 hover:opacity-100'
        }`}
      >
        <div className="relative flex flex-col items-center gap-2 py-3 px-2 rounded-full border border-white/[0.07] bg-[#06090e]/60 backdrop-blur-xl shadow-2xl">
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
                {/* Hover tooltip */}
                <span className="pointer-events-none absolute right-10 px-2.5 py-1 rounded-md bg-[#080c12]/95 border border-white/10 font-mono text-[10px] tracking-[0.15em] uppercase text-white/80 whitespace-nowrap opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shadow-lg">
                  {wp.label}
                </span>

                {/* Waypoint dot */}
                <span
                  className="block rounded-full transition-all duration-300"
                  style={{
                    width: isActive ? '9px' : '5px',
                    height: isActive ? '9px' : '5px',
                    backgroundColor: isActive ? wp.accent : 'rgba(255,255,255,0.28)',
                    boxShadow: isActive ? `0 0 12px ${wp.accent}` : 'none',
                  }}
                />
              </button>
            );
          })}
        </div>
      </aside>

      {/* Interactive 3D Explore Mode Control Dock */}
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
            {/* Subtle interactive hint */}
            <p className="mb-2.5 font-mono text-[10px] tracking-[0.16em] uppercase text-white/45 text-center px-3 py-1 rounded-full bg-black/40 backdrop-blur-md border border-white/[0.06]">
              Drag to orbit · Scroll or pinch to zoom · Tap substrate to seed life
            </p>

            {/* Primary glass dock */}
            <div
              className="pointer-events-auto w-full max-w-2xl rounded-2xl border bg-[#06090e]/80 backdrop-blur-2xl shadow-[0_16px_60px_rgba(0,0,0,0.65)] px-3.5 py-3 sm:px-5 sm:py-3.5 flex flex-col gap-3"
              style={{ borderColor: `${activeWaypoint.accent}35` }}
            >
              <div className="flex items-center justify-between gap-3">
                {/* Prev / Domain info / Next */}
                <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                  <button
                    type="button"
                    onClick={() => navigateStep(-1)}
                    className="w-9 h-9 shrink-0 rounded-xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.08] text-white/70 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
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
                    <p className="font-mono text-[10px] tracking-wider text-white/45 truncate">
                      {activeWaypoint.subtitle} · GEN {telemetry.generation} ·{' '}
                      {telemetry.aliveCount} LIVE
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => navigateStep(1)}
                    className="w-9 h-9 shrink-0 rounded-xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.08] text-white/70 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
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
                    className="px-3 py-2 rounded-xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.09] font-mono text-[10px] sm:text-xs tracking-wider uppercase text-white/80 hover:text-white transition-all cursor-pointer"
                    title="Trigger Conway rain burst"
                  >
                    Seed
                  </button>
                  <button
                    type="button"
                    onClick={() => setExploreMode(false)}
                    className="px-3.5 py-2 rounded-xl border font-mono text-[10px] sm:text-xs tracking-wider uppercase transition-all cursor-pointer"
                    style={{
                      borderColor: `${activeWaypoint.accent}60`,
                      backgroundColor: `${activeWaypoint.accent}1a`,
                      color: activeWaypoint.accent,
                    }}
                  >
                    Open Page
                  </button>
                </div>
              </div>

              {/* Mobile / Tablet compact waypoint strip */}
              <div className="flex lg:hidden items-center justify-between gap-1 pt-2 border-t border-white/[0.06] overflow-x-auto no-scrollbar">
                {SPATIAL_WAYPOINTS.map((wp, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={wp.id}
                      type="button"
                      onClick={() => navigateToIndex(idx)}
                      className="px-2.5 py-1.5 rounded-lg font-mono text-[10px] tracking-wider uppercase transition-colors whitespace-nowrap cursor-pointer"
                      style={{
                        color: isActive ? wp.accent : 'rgba(255,255,255,0.45)',
                        backgroundColor: isActive ? `${wp.accent}18` : 'transparent',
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
