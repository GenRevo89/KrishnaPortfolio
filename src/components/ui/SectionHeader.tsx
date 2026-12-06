'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { useSpatial } from '@/components/spatial/SpatialContext';

interface SectionHeaderProps {
  kicker?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export default function SectionHeader({
  kicker,
  title,
  subtitle,
  align = 'left',
  className = '',
}: SectionHeaderProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.05 });
  const { activeWaypoint } = useSpatial();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 18 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className={`mb-10 sm:mb-14 md:mb-16 ${align === 'center' ? 'text-center' : ''} ${className}`}
    >
      {kicker && (
        <span
          className="micro-kicker block mb-3 sm:mb-4 tracking-[0.25em]"
          style={{ color: activeWaypoint.accent }}
        >
          {kicker}
        </span>
      )}
      <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light tracking-tight leading-[1.1] text-white/95">
        {title}
      </h1>
      {subtitle && (
        <p
          className={`mt-4 sm:mt-5 text-white/55 text-base sm:text-lg md:text-xl max-w-2xl leading-relaxed font-light ${
            align === 'center' ? 'mx-auto' : ''
          }`}
        >
          {subtitle}
        </p>
      )}
      {/* Decorative accent geometry */}
      <div className={`mt-6 sm:mt-8 flex items-center gap-3 ${align === 'center' ? 'justify-center' : ''}`}>
        <div className="w-8 h-px" style={{ backgroundColor: activeWaypoint.accent }} />
        <div
          className="w-2 h-2 border rotate-45"
          style={{ borderColor: activeWaypoint.accent }}
        />
        <div
          className="w-16 h-px"
          style={{
            background: `linear-gradient(90deg, ${activeWaypoint.accent}, transparent)`,
          }}
        />
      </div>
    </motion.div>
  );
}
