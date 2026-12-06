'use client';

import { useRef, useEffect, type CSSProperties } from 'react';
import Link from 'next/link';
import Footer from '@/components/layout/Footer';
import { useSpatial } from '@/components/spatial/SpatialContext';
import { SPATIAL_WAYPOINTS } from '@/components/spatial/spatialConfig';

interface PagePaneProps {
  children: React.ReactNode;
  className?: string;
  maxWidth?: '4xl' | '5xl' | '6xl' | '7xl';
}

type RimStyle = CSSProperties & {
  '--rim-accent'?: string;
  '--rim-accent-2'?: string;
};

export default function PagePane({
  children,
  className = '',
  maxWidth = '6xl',
}: PagePaneProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const { activeWaypoint, activeIndex, reportScroll } = useSpatial();

  const maxWClass = {
    '4xl': 'max-w-4xl',
    '5xl': 'max-w-5xl',
    '6xl': 'max-w-6xl',
    '7xl': 'max-w-7xl',
  }[maxWidth];

  const prevWaypoint =
    activeIndex > 0 ? SPATIAL_WAYPOINTS[activeIndex - 1] : null;
  const nextWaypoint =
    activeIndex < SPATIAL_WAYPOINTS.length - 1
      ? SPATIAL_WAYPOINTS[activeIndex + 1]
      : null;

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    el.scrollTop = 0;
    reportScroll(0, el.scrollHeight, el.clientHeight);
  }, [activeWaypoint.path, reportScroll]);

  const handleScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    reportScroll(el.scrollTop, el.scrollHeight, el.clientHeight);
  };

  const paneStyle: RimStyle = {
    '--rim-accent': activeWaypoint.accent,
    '--rim-accent-2': activeWaypoint.secondaryAccent,
  };

  return (
    <div
      ref={scrollContainerRef}
      onScroll={handleScroll}
      className="w-full flex-1 min-h-0 overflow-y-auto overscroll-y-contain scroll-smooth"
      style={{
        paddingTop: 'calc(5.25rem + env(safe-area-inset-top))',
        paddingBottom: 'calc(2rem + env(safe-area-inset-bottom))',
      }}
    >
      <div className="w-full px-3 sm:px-6 md:px-10 lg:px-14 xl:pr-20">
        <div
          style={paneStyle}
          className={`glass liquid-rim relative mx-auto w-full ${maxWClass} rounded-[26px] sm:rounded-[34px] overflow-hidden ${className}`}
        >
          {/* Ambient drifting liquid caustic pools inside the glass slab */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-36 -left-24 w-[440px] h-[340px] rounded-full blur-[96px] opacity-20 animate-liquid-caustic"
            style={{ background: activeWaypoint.accent }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 right-[-8%] w-[380px] h-[300px] rounded-full blur-[110px] opacity-16 animate-liquid-caustic"
            style={{
              background: activeWaypoint.secondaryAccent,
              animationDelay: '-9s',
            }}
          />

          {/* Curved upper optical meniscus highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-32"
            style={{
              background:
                'linear-gradient(180deg, rgba(255, 255, 255, 0.085) 0%, rgba(255, 255, 255, 0.02) 38%, transparent 100%)',
            }}
          />

          {/* Domain-reactive top specular edge beam */}
          <div
            aria-hidden="true"
            className="absolute top-0 left-0 right-0 h-[1.5px] pointer-events-none"
            style={{
              background: `linear-gradient(90deg, transparent 4%, rgba(255, 255, 255, 0.5) 26%, ${activeWaypoint.accent}cc 50%, ${activeWaypoint.secondaryAccent}99 74%, transparent 96%)`,
            }}
          />

          {/* Responsive interior container */}
          <div className="relative z-[1] px-4 sm:px-8 md:px-12 lg:px-14 py-6 sm:py-10 md:py-12 flex flex-col">
            {children}

            {/* Sequential Spatial Route Navigation */}
            <nav
              aria-label="Adjacent spatial domains"
              className="mt-14 sm:mt-20 pt-8 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4"
            >
              {prevWaypoint ? (
                <Link
                  href={prevWaypoint.path}
                  className="liquid-pill liquid-rim group flex items-center gap-3.5 p-4 rounded-2xl overflow-hidden"
                  style={
                    {
                      '--rim-accent': prevWaypoint.accent,
                      '--rim-accent-2': prevWaypoint.secondaryAccent,
                    } as RimStyle
                  }
                >
                  <span className="text-white/45 group-hover:text-white group-hover:-translate-x-1 transition-all duration-300">
                    ←
                  </span>
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] tracking-[0.18em] uppercase text-white/40">
                      Previous Domain
                    </span>
                    <span className="block font-serif text-base sm:text-lg text-white/90 group-hover:text-white truncate">
                      <span style={{ color: prevWaypoint.accent }}>{prevWaypoint.icon}</span>{' '}
                      {prevWaypoint.label}
                    </span>
                  </div>
                </Link>
              ) : (
                <div className="hidden sm:block" />
              )}

              {nextWaypoint && (
                <Link
                  href={nextWaypoint.path}
                  className="liquid-pill liquid-rim group flex items-center justify-end text-right gap-3.5 p-4 rounded-2xl overflow-hidden"
                  style={
                    {
                      '--rim-accent': nextWaypoint.accent,
                      '--rim-accent-2': nextWaypoint.secondaryAccent,
                    } as RimStyle
                  }
                >
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] tracking-[0.18em] uppercase text-white/40">
                      Next Domain
                    </span>
                    <span className="block font-serif text-base sm:text-lg text-white/90 group-hover:text-white truncate">
                      {nextWaypoint.label}{' '}
                      <span style={{ color: nextWaypoint.accent }}>{nextWaypoint.icon}</span>
                    </span>
                  </div>
                  <span className="text-white/45 group-hover:text-white group-hover:translate-x-1 transition-all duration-300">
                    →
                  </span>
                </Link>
              )}
            </nav>

            <Footer />
          </div>
        </div>
      </div>
    </div>
  );
}
