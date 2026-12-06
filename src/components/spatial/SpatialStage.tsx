'use client';

import { ReactNode, type CSSProperties } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import { useSpatial } from './SpatialContext';

type RimStyle = CSSProperties & {
  '--rim-accent'?: string;
  '--rim-accent-2'?: string;
};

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
        filter: 'blur(10px)',
      };

  const animateVariant = reducedMotion
    ? { opacity: 1 }
    : {
        opacity: 1,
        y: 0,
        scale: 1,
        filter: 'blur(0px)',
      };

  const pillStyle: RimStyle = {
    '--rim-accent': activeWaypoint.accent,
    '--rim-accent-2': activeWaypoint.secondaryAccent,
  };

  return (
    <MotionConfig reducedMotion="user">
      {/* Main synchronized content viewport — stays retracted during 3D flight, condenses on arrival */}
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
                duration: reducedMotion ? 0.18 : 0.6,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="w-full h-full flex-1 min-h-0 flex flex-col will-change-transform"
            >
              {children}
            </motion.div>
          )}
        </div>
      </main>

      {/* Unobstructed Prismatic Liquid Glass Flight Pill while soaring between sanctuaries */}
      <AnimatePresence>
        {isFlying && !exploreMode && (
          <motion.div
            key={`flight-${flightId}`}
            initial={{ opacity: 0, y: 18, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-40 pointer-events-none px-4"
            style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
          >
            <div
              className="liquid-capsule liquid-rim relative overflow-hidden flex flex-col items-center gap-1 px-6 py-3 rounded-full"
              style={pillStyle}
            >
              {/* Animated refractive light sweep across glass while flying */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 w-24 animate-liquid-sheen"
                style={{
                  background: `linear-gradient(90deg, transparent, rgba(255,255,255,0.22), ${activeWaypoint.accent}38, transparent)`,
                }}
              />
              <div className="relative z-[1] flex items-center gap-2.5">
                <span
                  className="w-2.5 h-2.5 rounded-full animate-pulse shrink-0"
                  style={{
                    background: `radial-gradient(circle at 35% 30%, #ffffff, ${activeWaypoint.accent} 65%)`,
                    boxShadow: `0 0 12px ${activeWaypoint.accent}`,
                  }}
                />
                <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-white/95 whitespace-nowrap">
                  {activeWaypoint.icon}&nbsp;&nbsp;{activeWaypoint.label}
                </span>
              </div>
              <span className="relative z-[1] font-mono text-[9px] tracking-[0.16em] uppercase text-white/55 whitespace-nowrap">
                {activeWaypoint.title}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
