'use client';

import { useRef, useEffect } from 'react';
import Link from 'next/link';
import Footer from '@/components/layout/Footer';
import { useSpatial } from '@/components/spatial/SpatialContext';
import { SPATIAL_WAYPOINTS } from '@/components/spatial/spatialConfig';

interface PagePaneProps {
  children: React.ReactNode;
  className?: string;
  maxWidth?: '4xl' | '5xl' | '6xl' | '7xl';
}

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

  return (
    <div
      ref={scrollContainerRef}
      onScroll={handleScroll}
      className="w-full flex-1 min-h-0 overflow-y-auto overscroll-y-contain scroll-smooth"
      style={{
        paddingTop: 'calc(4.75rem + env(safe-area-inset-top))',
        paddingBottom: 'calc(1.75rem + env(safe-area-inset-bottom))',
      }}
    >
      <div className="w-full px-3 sm:px-6 md:px-10 lg:px-14 xl:pr-20">
        <div
          className={`glass relative mx-auto w-full ${maxWClass} rounded-2xl sm:rounded-3xl overflow-hidden ${className}`}
        >
          {/* Domain-reactive top specular accent edge */}
          <div
            className="absolute top-0 left-0 right-0 h-px pointer-events-none"
            style={{
              background: `linear-gradient(90deg, transparent 5%, ${activeWaypoint.accent}66 50%, transparent 95%)`,
            }}
          />

          {/* Responsive interior container */}
          <div className="px-4 sm:px-8 md:px-12 lg:px-14 py-6 sm:py-10 md:py-12 flex flex-col">
            {children}

            {/* Sequential Spatial Route Navigation */}
            <nav
              aria-label="Adjacent spatial domains"
              className="mt-14 sm:mt-20 pt-8 border-t border-white/[0.06] grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4"
            >
              {prevWaypoint ? (
                <Link
                  href={prevWaypoint.path}
                  className="group flex items-center gap-3.5 p-4 rounded-2xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.045] hover:border-white/[0.14] transition-all duration-300"
                >
                  <span className="text-white/40 group-hover:text-white group-hover:-translate-x-1 transition-all duration-300">
                    ←
                  </span>
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] tracking-[0.18em] uppercase text-white/35">
                      Previous Domain
                    </span>
                    <span className="block font-serif text-base sm:text-lg text-white/85 group-hover:text-white truncate">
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
                  className="group flex items-center justify-end text-right gap-3.5 p-4 rounded-2xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.045] hover:border-white/[0.14] transition-all duration-300"
                >
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] tracking-[0.18em] uppercase text-white/35">
                      Next Domain
                    </span>
                    <span className="block font-serif text-base sm:text-lg text-white/85 group-hover:text-white truncate">
                      {nextWaypoint.label}{' '}
                      <span style={{ color: nextWaypoint.accent }}>{nextWaypoint.icon}</span>
                    </span>
                  </div>
                  <span className="text-white/40 group-hover:text-white group-hover:translate-x-1 transition-all duration-300">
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
