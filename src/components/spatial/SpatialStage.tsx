'use client';

import { ReactNode } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import { useSpatial } from './SpatialContext';

export default function SpatialStage({ children }: { children: ReactNode }) {
  const {
    activeWaypoint,
    travelDirection,
    flightId,
    stagePhase,
    exploreMode,
    reducedMotion,
  } = useSpatial();

  const isFlying = stagePhase === 'flying';
  const showContent = stagePhase === 'arrived' && !exploreMode;

  const initialVariant = reducedMotion
    ? { opacity: 0 }
    : {
        opacity: 0,
        y: travelDirection > 0 ? 32 : -24,
        scale: travelDirection > 0 ? 0.96 : 1.025,
        filter: 'blur(8px)',
      };

  const animateVariant = reducedMotion
    ? { opacity: 1 }
    : {
        opacity: 1,
        y: 0,
        scale: 1,
        filter: 'blur(0px)',
      };

  return (
    <MotionConfig reducedMotion="user">
      {/* Main synchronized content viewport — stays retracted during 3D flight, materializes on arrival */}
      <main
        className={`relative z-10 flex-1 w-full min-h-0 flex flex-col transition-opacity duration-300 ${
          showContent ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none select-none'
        }`}
        aria-hidden={!showContent}
      >
        <div
          className="relative w-full h-full flex-1 min-h-0 flex flex-col"
          style={{ perspective: '1400px' }}
        >
          {showContent && (
            <motion.div
              key={`${activeWaypoint.path}-${flightId}`}
              initial={initialVariant}
              animate={animateVariant}
              transition={{
                duration: reducedMotion ? 0.18 : 0.58,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="w-full h-full flex-1 min-h-0 flex flex-col will-change-transform"
            >
              {children}
            </motion.div>
          )}
        </div>
      </main>

      {/* Unobstructed 3D Flight Telemetry Pill while soaring between sanctuaries */}
      <AnimatePresence>
        {isFlying && !exploreMode && (
          <motion.div
            key={`flight-${flightId}`}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-40 pointer-events-none px-4"
            style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
          >
            <div
              className="flex flex-col items-center gap-1.5 px-5 py-2.5 rounded-2xl border bg-[#06090e]/75 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.6)]"
              style={{ borderColor: `${activeWaypoint.accent}45` }}
            >
              <div className="flex items-center gap-2.5">
                <span
                  className="w-2 h-2 rounded-full animate-pulse shrink-0"
                  style={{
                    backgroundColor: activeWaypoint.accent,
                    boxShadow: `0 0 10px ${activeWaypoint.accent}`,
                  }}
                />
                <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-white/90 whitespace-nowrap">
                  {activeWaypoint.icon}&nbsp;&nbsp;{activeWaypoint.label}
                </span>
              </div>
              <span className="font-mono text-[9px] tracking-[0.16em] uppercase text-white/45 whitespace-nowrap">
                {activeWaypoint.title}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
