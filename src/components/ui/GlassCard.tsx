'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, ReactNode, MouseEvent, CSSProperties } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  hover?: boolean;
  glow?: boolean;
  flat?: boolean;
  compact?: boolean;
  themed?: boolean;
  accentColor?: string;
  secondaryAccent?: string;
  id?: string;
  onClick?: () => void;
}

type ThemedCardStyle = CSSProperties & {
  '--card-bg'?: string;
  '--card-bg-hover'?: string;
  '--card-border'?: string;
  '--card-border-hover'?: string;
  '--card-rim'?: string;
  '--card-rim-hover'?: string;
  '--card-shadow'?: string;
  '--card-glow'?: string;
  '--card-ring-hover'?: string;
};

export default function GlassCard({
  children,
  className = '',
  delay = 0,
  hover = true,
  glow = false,
  flat = false,
  compact = false,
  themed = false,
  accentColor,
  secondaryAccent,
  id,
  onClick,
}: GlassCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.05 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!hover || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    ref.current.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  const isThemed = Boolean(themed && accentColor);
  const secondary = secondaryAccent || accentColor;

  const themedStyle: ThemedCardStyle | undefined = isThemed
    ? {
        '--card-bg': `linear-gradient(155deg, ${accentColor}12 0%, rgba(9, 13, 19, 0.76) 46%, ${secondary}0a 100%)`,
        '--card-bg-hover': `linear-gradient(155deg, ${accentColor}1d 0%, rgba(11, 16, 24, 0.84) 48%, ${secondary}14 100%)`,
        '--card-border': `${accentColor}30`,
        '--card-border-hover': `${accentColor}75`,
        '--card-rim': `${accentColor}26`,
        '--card-rim-hover': `${accentColor}52`,
        '--card-shadow': `${accentColor}1c`,
        '--card-glow': `${accentColor}38`,
        '--card-ring-hover': `${accentColor}22`,
      }
    : undefined;

  return (
    <motion.div
      ref={ref}
      id={id}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.55,
        delay: Math.min(delay, 0.4),
        ease: [0.16, 1, 0.3, 1],
      }}
      onMouseMove={handleMouseMove}
      onClick={onClick}
      style={themedStyle}
      className={`
        group/card relative overflow-hidden rounded-2xl
        ${compact ? 'p-5 sm:p-6' : 'p-5 sm:p-7 md:p-8'}
        ${isThemed ? 'glass-themed' : flat ? 'glass-card' : 'glass'}
        ${hover ? 'glass-hover' : ''}
        ${glow ? 'animate-border-glow' : ''}
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
    >
      {/* Brand ambient corner glow for themed cards */}
      {isThemed && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-24 w-64 h-64 rounded-full blur-3xl opacity-30 group-hover/card:opacity-55 transition-opacity duration-500"
            style={{ background: accentColor }}
          />
          {secondaryAccent && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-28 -right-24 w-56 h-56 rounded-full blur-3xl opacity-20 group-hover/card:opacity-40 transition-opacity duration-500"
              style={{ background: secondaryAccent }}
            />
          )}
        </>
      )}

      {/* Pointer-tracking radial spotlight (GPU-composited, zero React state) */}
      {hover && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 group-hover/card:opacity-100 transition-opacity duration-500"
          style={{
            background: `radial-gradient(380px circle at var(--mx, 50%) var(--my, 50%), ${
              accentColor ? `${accentColor}${isThemed ? '28' : '1c'}` : 'rgba(61, 216, 176, 0.11)'
            }, transparent 65%)`,
          }}
        />
      )}

      {/* Subtle top specular hairline */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-0 left-0 right-0 transition-opacity duration-300 ${
          isThemed ? 'h-[1.5px] opacity-75 group-hover/card:opacity-100' : 'h-px'
        }`}
        style={
          isThemed
            ? {
                background: `linear-gradient(90deg, transparent 5%, ${accentColor}cc 45%, ${secondary}99 65%, transparent 95%)`,
              }
            : {
                background:
                  'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.11), transparent)',
              }
        }
      />

      <div className="relative z-[1] h-full">{children}</div>
    </motion.div>
  );
}
