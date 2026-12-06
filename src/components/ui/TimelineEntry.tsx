'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

interface TimelineEntryProps {
  year: string;
  title: string;
  subtitle?: string;
  description: string;
  tags?: string[];
  accent?: boolean;
  delay?: number;
}

export default function TimelineEntry({
  year,
  title,
  subtitle,
  description,
  tags,
  accent = false,
  delay = 0,
}: TimelineEntryProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.05 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -14 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: Math.min(delay, 0.35), ease: [0.16, 1, 0.3, 1] }}
      className="relative pl-6 sm:pl-9 md:pl-11 pb-9 sm:pb-11 last:pb-0 group"
    >
      {/* Timeline spine */}
      <div className="absolute left-0 top-0 bottom-0 w-px bg-white/[0.08] group-last:bg-gradient-to-b group-last:from-white/[0.08] group-last:to-transparent" />

      {/* Diamond node */}
      <div
        className={`absolute left-0 top-1.5 w-2 h-2 -translate-x-[3.5px] rotate-45 border transition-colors duration-300 ${
          accent
            ? 'border-accent bg-accent/25'
            : 'border-white/25 bg-white/[0.06] group-hover:border-accent group-hover:bg-accent/20'
        }`}
      />

      {/* Year */}
      {year && (
        <span className="font-mono text-[11px] text-white/35 tracking-wider">
          {year}
        </span>
      )}

      {/* Title */}
      <h3 className={`mt-1 text-base sm:text-lg md:text-xl font-medium ${accent ? 'text-accent' : 'text-white/95'}`}>
        {title}
      </h3>

      {/* Subtitle */}
      {subtitle && (
        <p className="mt-1 text-sm text-white/50 italic">{subtitle}</p>
      )}

      {/* Description */}
      {description && (
        <p className="mt-2.5 text-sm sm:text-base text-white/60 leading-relaxed max-w-xl font-light">
          {description}
        </p>
      )}

      {/* Tags */}
      {tags && tags.length > 0 && (
        <div className="mt-3.5 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center justify-center px-3 py-1 text-[10px] font-mono uppercase tracking-wider rounded-full border border-white/[0.09] bg-white/[0.03] text-white/55"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </motion.div>
  );
}
