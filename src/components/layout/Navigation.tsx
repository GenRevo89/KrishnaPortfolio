'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SPATIAL_WAYPOINTS, normalizePathname } from '@/components/spatial/spatialConfig';
import { useSpatial } from '@/components/spatial/SpatialContext';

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

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
          isScrolled && !exploreMode
            ? 'bg-[#05070b]/85 backdrop-blur-xl border-white/[0.08] shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
            : 'bg-gradient-to-b from-[#05070b]/75 via-[#05070b]/35 to-transparent border-transparent'
        }`}
        style={{ paddingTop: 'env(safe-area-inset-top)' }}
      >
        <div
          className="w-full h-16 md:h-[72px] flex items-center justify-between gap-4"
          style={{
            paddingLeft: 'clamp(1rem, 4vw, 3.5rem)',
            paddingRight: 'clamp(1rem, 4vw, 3.5rem)',
          }}
        >
          {/* Logo */}
          <Link
            href="/"
            onClick={() => setExploreMode(false)}
            className="relative group flex items-center gap-3 shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/30 rounded-lg py-1"
          >
            {/* KP monogram as Conway block pattern */}
            <div className="w-7 h-7 sm:w-8 sm:h-8 grid grid-cols-3 grid-rows-3 gap-[2px] group-hover:scale-105 transition-transform duration-300">
              <div
                className="rounded-[1px] transition-colors duration-500"
                style={{ backgroundColor: `${activeWaypoint.accent}cc` }}
              />
              <div
                className="rounded-[1px] transition-colors duration-500"
                style={{ backgroundColor: `${activeWaypoint.accent}99` }}
              />
              <div className="bg-transparent" />
              <div
                className="rounded-[1px] transition-colors duration-500"
                style={{ backgroundColor: `${activeWaypoint.accent}99` }}
              />
              <div
                className="rounded-[1px] transition-colors duration-500"
                style={{ backgroundColor: `${activeWaypoint.accent}66` }}
              />
              <div
                className="rounded-[1px] transition-colors duration-500"
                style={{ backgroundColor: `${activeWaypoint.accent}cc` }}
              />
              <div className="bg-transparent" />
              <div
                className="rounded-[1px] transition-colors duration-500"
                style={{ backgroundColor: `${activeWaypoint.accent}99` }}
              />
              <div
                className="rounded-[1px] transition-colors duration-500"
                style={{ backgroundColor: `${activeWaypoint.accent}66` }}
              />
            </div>

            <div className="flex items-center gap-2">
              <span className="font-serif text-base sm:text-lg tracking-wide text-white/95">
                Krishna Patel
              </span>
              <span
                className="hidden sm:inline-block w-1.5 h-1.5 rounded-full transition-colors duration-500"
                style={{
                  backgroundColor: activeWaypoint.accent,
                  boxShadow: `0 0 8px ${activeWaypoint.accent}`,
                }}
              />
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1 xl:gap-2"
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
                  className={`relative px-3.5 py-2 text-sm font-light tracking-wide transition-colors duration-300 rounded-lg cursor-pointer group ${
                    isActive
                      ? 'text-white'
                      : 'text-white/55 hover:text-white/90 hover:bg-white/[0.04]'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="nav-active-pill"
                      className="absolute inset-0 rounded-lg border"
                      style={{
                        backgroundColor: `${wp.accent}14`,
                        borderColor: `${wp.accent}35`,
                      }}
                      transition={{ type: 'spring', bounce: 0.18, duration: 0.5 }}
                    />
                  )}
                  <span
                    className="relative z-10 transition-colors duration-300"
                    style={isActive ? { color: wp.accent } : undefined}
                  >
                    {wp.label}
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* Right Controls: 3D Explore Mode Toggle + Mobile Menu Button */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={toggleExploreMode}
              className="flex items-center gap-2 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-full border font-mono text-[10px] sm:text-[11px] tracking-[0.16em] uppercase transition-all duration-300 cursor-pointer"
              style={{
                borderColor: exploreMode
                  ? `${activeWaypoint.accent}70`
                  : 'rgba(255,255,255,0.12)',
                backgroundColor: exploreMode
                  ? `${activeWaypoint.accent}1f`
                  : 'rgba(255,255,255,0.03)',
                color: exploreMode ? activeWaypoint.accent : 'rgba(255,255,255,0.72)',
              }}
              aria-pressed={exploreMode}
              aria-label={exploreMode ? 'Exit 3D Explore Mode' : 'Enter 3D Explore Mode'}
            >
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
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

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpenPath((prev) => (prev === pathname ? null : pathname))}
              className="lg:hidden relative w-11 h-11 rounded-xl border border-white/[0.08] bg-white/[0.03] flex items-center justify-center cursor-pointer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              <div className="w-5 flex flex-col items-end gap-1.5">
                <motion.span
                  animate={mobileOpen ? { rotate: 45, y: 5, width: 20 } : { rotate: 0, y: 0, width: 20 }}
                  className="block h-[1.5px] bg-white/80 rounded-full origin-center"
                />
                <motion.span
                  animate={mobileOpen ? { opacity: 0, x: 4 } : { opacity: 1, x: 0 }}
                  className="block w-3.5 h-[1.5px] bg-white/60 rounded-full"
                />
                <motion.span
                  animate={mobileOpen ? { rotate: -45, y: -5, width: 20 } : { rotate: 0, y: 0, width: 20 }}
                  className="block h-[1.5px] bg-white/80 rounded-full origin-center"
                />
              </div>
            </button>
          </div>
        </div>

        {/* Hairline Scroll Reading Progress Bar (zero React rerenders) */}
        <div className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-white/[0.04] overflow-hidden pointer-events-none">
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left transition-colors duration-500"
            style={{
              transform: 'scaleX(0)',
              background: `linear-gradient(90deg, ${activeWaypoint.accent}, ${activeWaypoint.secondaryAccent})`,
              opacity: exploreMode ? 0 : 0.85,
            }}
          />
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-[#04060a]/85 backdrop-blur-2xl"
              onClick={() => setMobileOpenPath(null)}
            />

            {/* Slide-in Drawer */}
            <motion.nav
              aria-label="Mobile navigation"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 32, stiffness: 320 }}
              className="absolute right-0 top-0 bottom-0 w-full max-w-[340px] bg-[#080b10]/95 border-l border-white/[0.08] flex flex-col justify-between px-7 overflow-y-auto"
              style={{
                paddingTop: 'calc(5.5rem + env(safe-area-inset-top))',
                paddingBottom: 'calc(2rem + env(safe-area-inset-bottom))',
              }}
            >
              <div className="flex flex-col gap-1">
                <p className="font-mono text-[10px] tracking-[0.25em] uppercase text-white/30 mb-3 px-2">
                  Spatial Domains
                </p>
                {SPATIAL_WAYPOINTS.map((wp, i) => {
                  const isActive = pathname === wp.path;
                  return (
                    <motion.div
                      key={wp.path}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 + i * 0.035 }}
                    >
                      <Link
                        href={wp.path}
                        onClick={() => {
                          setMobileOpenPath(null);
                          setExploreMode(false);
                        }}
                        className={`flex items-center justify-between gap-4 px-3 py-3.5 rounded-xl transition-all duration-200 ${
                          isActive
                            ? 'bg-white/[0.05] border border-white/[0.08]'
                            : 'text-white/60 hover:text-white hover:bg-white/[0.03]'
                        }`}
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          <span
                            className="text-sm shrink-0"
                            style={{ color: isActive ? wp.accent : 'rgba(255,255,255,0.35)' }}
                          >
                            {wp.icon}
                          </span>
                          <div className="min-w-0">
                            <span
                              className="block font-serif text-xl font-light tracking-wide"
                              style={isActive ? { color: wp.accent } : undefined}
                            >
                              {wp.label}
                            </span>
                            <span className="block font-mono text-[9px] tracking-wider text-white/30 truncate">
                              {wp.subtitle}
                            </span>
                          </div>
                        </div>
                        {isActive && (
                          <span
                            className="w-2 h-2 rounded-full shrink-0"
                            style={{
                              backgroundColor: wp.accent,
                              boxShadow: `0 0 10px ${wp.accent}`,
                            }}
                          />
                        )}
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              <div className="mt-8 pt-6 border-t border-white/[0.06]">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpenPath(null);
                    setExploreMode(true);
                  }}
                  className="w-full py-3 px-4 rounded-xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] font-mono text-xs tracking-[0.18em] uppercase text-white/80 transition-colors cursor-pointer"
                >
                  Explore 3D Substrate ↗
                </button>
                <p className="mt-5 font-mono text-[10px] text-white/25 tracking-widest uppercase text-center">
                  Built at the edge of chaos
                </p>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
