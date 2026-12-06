'use client';

import { useState, useEffect, type CSSProperties } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SPATIAL_WAYPOINTS, normalizePathname } from '@/components/spatial/spatialConfig';
import { useSpatial } from '@/components/spatial/SpatialContext';

type RimStyle = CSSProperties & {
  '--rim-accent'?: string;
  '--rim-accent-2'?: string;
};

export default function Navigation() {
  const pathname = normalizePathname(usePathname());
  const {
    activeWaypoint,
    isScrolled,
    exploreMode,
    toggleExploreMode,
    setExploreMode,
    progressBarRef,
  } = useSpatial();
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const mobileOpen = mobileOpenPath === pathname;

  // Close mobile drawer on Escape
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpenPath(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const capsuleStyle: RimStyle = {
    '--rim-accent': activeWaypoint.accent,
    '--rim-accent-2': activeWaypoint.secondaryAccent,
  };

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 pointer-events-none px-3 sm:px-6 lg:px-10 transition-all duration-500"
        style={{
          paddingTop: 'max(0.65rem, env(safe-area-inset-top))',
        }}
      >
        {/* Sculpted Floating Liquid Glass Capsule */}
        <div
          style={capsuleStyle}
          className={`pointer-events-auto liquid-capsule liquid-rim relative mx-auto max-w-6xl rounded-2xl sm:rounded-full overflow-hidden transition-all duration-500 ${
            isScrolled && !exploreMode
              ? 'shadow-[0_20px_54px_-16px_rgba(0,0,0,0.85)]'
              : 'shadow-[0_14px_40px_-14px_rgba(0,0,0,0.68)]'
          }`}
        >
          {/* Curved glass meniscus sheen along upper inner arc */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 top-0 h-[1.5px] rounded-full opacity-90"
            style={{
              background: `linear-gradient(90deg, transparent 4%, rgba(255, 255, 255, 0.55) 26%, ${activeWaypoint.accent}cc 50%, ${activeWaypoint.secondaryAccent}99 74%, transparent 96%)`,
            }}
          />

          {/* Subtle ambient domain refraction pool inside capsule */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 w-80 h-20 rounded-full blur-2xl opacity-25 transition-colors duration-700"
            style={{ background: activeWaypoint.accent }}
          />

          <div className="relative z-[1] h-14 sm:h-[60px] px-3.5 sm:px-5 lg:px-6 flex items-center justify-between gap-3">
            {/* Logo */}
            <Link
              href="/"
              onClick={() => setExploreMode(false)}
              className="relative group flex items-center gap-2.5 sm:gap-3 shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/30 rounded-full py-1 px-1"
            >
              {/* KP monogram as Conway block pattern */}
              <div className="w-7 h-7 sm:w-7.5 sm:h-7.5 grid grid-cols-3 grid-rows-3 gap-[2px] group-hover:scale-105 transition-transform duration-300">
                <div
                  className="rounded-[1.5px] transition-colors duration-500"
                  style={{ backgroundColor: `${activeWaypoint.accent}e6` }}
                />
                <div
                  className="rounded-[1.5px] transition-colors duration-500"
                  style={{ backgroundColor: `${activeWaypoint.accent}aa` }}
                />
                <div className="bg-transparent" />
                <div
                  className="rounded-[1.5px] transition-colors duration-500"
                  style={{ backgroundColor: `${activeWaypoint.accent}aa` }}
                />
                <div
                  className="rounded-[1.5px] transition-colors duration-500"
                  style={{ backgroundColor: `${activeWaypoint.accent}70` }}
                />
                <div
                  className="rounded-[1.5px] transition-colors duration-500"
                  style={{ backgroundColor: `${activeWaypoint.accent}e6` }}
                />
                <div className="bg-transparent" />
                <div
                  className="rounded-[1.5px] transition-colors duration-500"
                  style={{ backgroundColor: `${activeWaypoint.accent}aa` }}
                />
                <div
                  className="rounded-[1.5px] transition-colors duration-500"
                  style={{ backgroundColor: `${activeWaypoint.accent}70` }}
                />
              </div>

              <div className="flex items-center gap-2">
                <span className="font-serif text-base sm:text-[17px] tracking-wide text-white/95">
                  Krishna Patel
                </span>
                <span
                  className="hidden sm:inline-block w-1.5 h-1.5 rounded-full transition-colors duration-500"
                  style={{
                    backgroundColor: activeWaypoint.accent,
                    boxShadow: `0 0 10px ${activeWaypoint.accent}`,
                  }}
                />
              </div>
            </Link>

            {/* Desktop Navigation Links inside subtle recessed glass trough */}
            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center gap-0.5 xl:gap-1 p-1 rounded-full border border-white/[0.08] bg-black/20 shadow-[inset_0_1px_4px_rgba(0,0,0,0.45)]"
            >
              {SPATIAL_WAYPOINTS.filter((w) => w.path !== '/').map((wp) => {
                const isActive = pathname === wp.path;
                return (
                  <Link
                    key={wp.path}
                    href={wp.path}
                    onClick={() => {
                      if (exploreMode) setExploreMode(false);
                    }}
                    className={`relative px-3.5 py-1.5 text-[13.5px] font-light tracking-wide transition-colors duration-300 rounded-full cursor-pointer group ${
                      isActive
                        ? 'text-white'
                        : 'text-white/60 hover:text-white/95 hover:bg-white/[0.05]'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="nav-active-pill"
                        className="absolute inset-0 rounded-full border"
                        style={{
                          background: `linear-gradient(180deg, rgba(255, 255, 255, 0.18) 0%, ${wp.accent}26 48%, ${wp.accent}12 100%)`,
                          borderColor: `${wp.accent}55`,
                          boxShadow: `inset 0 1px 0 rgba(255, 255, 255, 0.45), inset 0 -1px 0 ${wp.accent}35, 0 4px 16px -4px ${wp.accent}45`,
                        }}
                        transition={{ type: 'spring', bounce: 0.22, duration: 0.52 }}
                      />
                    )}
                    <span
                      className="relative z-10 transition-colors duration-300"
                      style={isActive ? { color: '#ffffff', textShadow: `0 0 12px ${wp.accent}88` } : undefined}
                    >
                      {wp.label}
                    </span>
                  </Link>
                );
              })}
            </nav>

            {/* Right Controls: Liquid Glass 3D Toggle + Mobile Menu Button */}
            <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
              <button
                type="button"
                onClick={toggleExploreMode}
                className="liquid-pill flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full font-mono text-[10px] sm:text-[11px] tracking-[0.16em] uppercase cursor-pointer"
                style={{
                  borderColor: exploreMode
                    ? `${activeWaypoint.accent}80`
                    : 'rgba(255, 255, 255, 0.16)',
                  background: exploreMode
                    ? `linear-gradient(180deg, rgba(255,255,255,0.18) 0%, ${activeWaypoint.accent}2e 55%, ${activeWaypoint.accent}16 100%)`
                    : undefined,
                  color: exploreMode ? '#ffffff' : 'rgba(255, 255, 255, 0.82)',
                  boxShadow: exploreMode
                    ? `inset 0 1px 0 rgba(255,255,255,0.45), 0 0 22px -4px ${activeWaypoint.accent}66`
                    : undefined,
                }}
                aria-pressed={exploreMode}
                aria-label={exploreMode ? 'Exit 3D Explore Mode' : 'Enter 3D Explore Mode'}
              >
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke={exploreMode ? activeWaypoint.accent : 'currentColor'}
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5 10-5" />
                </svg>
                <span>{exploreMode ? 'Content' : '3D View'}</span>
              </button>

              {/* Mobile Hamburger / Close */}
              <button
                type="button"
                onClick={() => setMobileOpenPath((prev) => (prev === pathname ? null : pathname))}
                className="lg:hidden liquid-pill relative w-10 h-10 rounded-full flex items-center justify-center cursor-pointer"
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileOpen}
              >
                <div
                  className="relative w-4 h-4 flex items-center justify-center"
                  aria-hidden="true"
                >
                  <motion.span
                    initial={false}
                    animate={
                      mobileOpen
                        ? { y: 0, rotate: 45, width: 16 }
                        : { y: -5, rotate: 0, width: 16 }
                    }
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute block h-[1.5px] bg-white/90 rounded-full origin-center"
                  />
                  <motion.span
                    initial={false}
                    animate={
                      mobileOpen
                        ? { opacity: 0, scaleX: 0 }
                        : { opacity: 1, scaleX: 1 }
                    }
                    transition={{ duration: 0.16 }}
                    className="absolute right-0 block w-3 h-[1.5px] bg-white/65 rounded-full origin-right"
                  />
                  <motion.span
                    initial={false}
                    animate={
                      mobileOpen
                        ? { y: 0, rotate: -45, width: 16 }
                        : { y: 5, rotate: 0, width: 16 }
                    }
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute block h-[1.5px] bg-white/90 rounded-full origin-center"
                  />
                </div>
              </button>
            </div>
          </div>

          {/* Luminous Capillary Scroll Progress Tube inside bottom edge */}
          <div className="absolute bottom-0 left-3 right-3 h-[2px] bg-white/[0.04] rounded-full overflow-hidden pointer-events-none">
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left transition-colors duration-500"
              style={{
                transform: 'scaleX(0)',
                background: `linear-gradient(90deg, ${activeWaypoint.accent}, ${activeWaypoint.secondaryAccent})`,
                boxShadow: `0 0 10px ${activeWaypoint.accent}`,
                opacity: exploreMode ? 0 : 0.9,
              }}
            />
          </div>
        </div>
      </header>

      {/* Liquid Glass Mobile Menu Sheet (cleanly docked below floating header capsule) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            {/* Optical Blur Backdrop */}
            <div
              className="absolute inset-0 bg-[#03050a]/65 backdrop-blur-2xl"
              onClick={() => setMobileOpenPath(null)}
            />

            {/* Floating Liquid Glass Sheet positioned cleanly below header capsule */}
            <motion.nav
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ type: 'spring', damping: 28, stiffness: 340 }}
              className="liquid-capsule liquid-rim absolute right-3 sm:right-6 w-[calc(100%-1.5rem)] sm:w-[360px] rounded-3xl overflow-hidden shadow-[0_24px_70px_-14px_rgba(0,0,0,0.88)]"
              style={{
                ...capsuleStyle,
                top: 'calc(max(0.65rem, env(safe-area-inset-top)) + 4.35rem)',
              }}
            >
              {/* Top specular meniscus beam */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-5 top-0 h-[1.5px] z-10"
                style={{
                  background: `linear-gradient(90deg, transparent 4%, rgba(255, 255, 255, 0.52) 26%, ${activeWaypoint.accent}cc 52%, transparent 96%)`,
                }}
              />

              {/* Scrollable interior (auto-fits content without dead empty void) */}
              <div
                className="overflow-y-auto overscroll-y-contain p-5 flex flex-col gap-5"
                style={{
                  maxHeight:
                    'calc(100dvh - max(0.65rem, env(safe-area-inset-top)) - 5.25rem - env(safe-area-inset-bottom))',
                }}
              >
                <div className="flex flex-col gap-1">
                  <p className="font-mono text-[10px] tracking-[0.25em] uppercase text-white/40 mb-1.5 px-2.5">
                    Spatial Domains
                  </p>
                  {SPATIAL_WAYPOINTS.map((wp, i) => {
                    const isActive = pathname === wp.path;
                    return (
                      <motion.div
                        key={wp.path}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.03 + i * 0.025 }}
                      >
                        <Link
                          href={wp.path}
                          onClick={() => {
                            setMobileOpenPath(null);
                            setExploreMode(false);
                          }}
                          className={`flex items-center justify-between gap-3.5 px-3.5 py-2.5 rounded-2xl transition-all duration-200 border ${
                            isActive
                              ? 'text-white'
                              : 'border-transparent text-white/65 hover:text-white hover:bg-white/[0.05]'
                          }`}
                          style={
                            isActive
                              ? {
                                  background: `linear-gradient(150deg, rgba(255,255,255,0.12) 0%, ${wp.accent}20 100%)`,
                                  borderColor: `${wp.accent}4d`,
                                  boxShadow: `inset 0 1px 0 rgba(255,255,255,0.32), 0 8px 24px -10px ${wp.accent}40`,
                                }
                              : undefined
                          }
                        >
                          <div className="flex items-center gap-3.5 min-w-0">
                            <span
                              className="w-4 text-center text-sm shrink-0"
                              style={{ color: isActive ? wp.accent : 'rgba(255,255,255,0.4)' }}
                            >
                              {wp.icon}
                            </span>
                            <div className="min-w-0">
                              <span
                                className="block font-serif text-lg sm:text-xl font-light tracking-wide leading-snug"
                                style={isActive ? { color: wp.accent } : undefined}
                              >
                                {wp.label}
                              </span>
                              <span className="block font-mono text-[9px] tracking-wider text-white/38 truncate">
                                {wp.subtitle}
                              </span>
                            </div>
                          </div>
                          {isActive && (
                            <span
                              className="w-2 h-2 rounded-full shrink-0"
                              style={{
                                backgroundColor: wp.accent,
                                boxShadow: `0 0 12px ${wp.accent}`,
                              }}
                            />
                          )}
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>

                <div className="pt-4 border-t border-white/[0.08]">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpenPath(null);
                      setExploreMode(true);
                    }}
                    className="liquid-pill w-full py-3 px-4 rounded-full font-mono text-xs tracking-[0.18em] uppercase text-white/90 cursor-pointer"
                  >
                    Explore 3D Substrate ↗
                  </button>
                  <p className="mt-3.5 font-mono text-[9.5px] text-white/30 tracking-widest uppercase text-center">
                    Built at the edge of chaos
                  </p>
                </div>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
