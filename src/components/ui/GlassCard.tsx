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
  '--rim-accent'?: string;
  '--rim-accent-2'?: string;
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
  const effectiveAccent = accentColor || '#3DD8B0';
  const effectiveSecondary = secondaryAccent || effectiveAccent;

  const cardStyle: ThemedCardStyle = isThemed
    ? {
        '--card-bg': `linear-gradient(155deg, rgba(255, 255, 255, 0.09) 0%, ${effectiveAccent}18 22%, rgba(8, 12, 19, 0.56) 58%, ${effectiveSecondary}10 100%)`,
        '--card-bg-hover': `linear-gradient(155deg, rgba(255, 255, 255, 0.13) 0%, ${effectiveAccent}26 24%, rgba(10, 15, 24, 0.64) 60%, ${effectiveSecondary}1a 100%)`,
        '--card-border': `${effectiveAccent}3b`,
        '--card-border-hover': `${effectiveAccent}85`,
        '--card-rim': `${effectiveAccent}42`,
        '--card-rim-hover': `${effectiveAccent}70`,
        '--card-shadow': `${effectiveAccent}24`,
        '--card-glow': `${effectiveAccent}45`,
        '--card-ring-hover': `${effectiveAccent}28`,
        '--rim-accent': effectiveAccent,
        '--rim-accent-2': effectiveSecondary,
      }
    : {
        '--rim-accent': effectiveAccent,
        '--rim-accent-2': effectiveSecondary,
      };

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
      style={cardStyle}
      className={`
        group/card liquid-rim relative overflow-hidden rounded-2xl
        ${compact ? 'p-5 sm:p-6' : 'p-5 sm:p-7 md:p-8'}
        ${isThemed ? 'glass-themed' : flat ? 'glass-card' : 'glass'}
        ${hover ? 'glass-hover' : ''}
        ${glow ? 'animate-border-glow' : ''}
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
    >
      {/* Convex top liquid dome sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 rounded-t-2xl"
        style={{
          background:
            'linear-gradient(180deg, rgba(255, 255, 255, 0.09) 0%, rgba(255, 255, 255, 0.02) 38%, transparent 100%)',
        }}
      />

      {/* Brand ambient caustic pools for themed cards */}
      {isThemed && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-20 w-64 h-64 rounded-full blur-3xl opacity-30 group-hover/card:opacity-55 transition-opacity duration-500"
            style={{ background: effectiveAccent }}
          />
          {secondaryAccent && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-28 -right-24 w-56 h-56 rounded-full blur-3xl opacity-22 group-hover/card:opacity-42 transition-opacity duration-500"
              style={{ background: secondaryAccent }}
            />
          )}
        </>
      )}

      {/* Cursor-refracted Fresnel rim illumination */}
      {hover && (
        <div
          aria-hidden="true"
          className="liquid-edge-glow"
          style={{
            background: `radial-gradient(240px circle at var(--mx, 50%) var(--my, 50%), rgba(255, 255, 255, 0.78) 0%, ${effectiveAccent}cc 32%, ${effectiveSecondary}66 58%, transparent 78%)`,
          }}
        />
      )}

      {/* Dual-layer pointer-tracking optical reflection + chromatic caustic */}
      {hover && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 group-hover/card:opacity-100 transition-opacity duration-400"
            style={{
              background: `radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), ${effectiveAccent}${
                isThemed ? '2a' : '1d'
              }, transparent 66%)`,
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 group-hover/card:opacity-100 transition-opacity duration-300"
            style={{
              background:
                'radial-gradient(150px circle at var(--mx, 50%) var(--my, 50%), rgba(255, 255, 255, 0.14), transparent 65%)',
            }}
          />
        </>
      )}

      {/* Curved upper lip specular glint */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-0 left-0 right-0 transition-opacity duration-300 ${
          isThemed ? 'h-[1.5px] opacity-85 group-hover/card:opacity-100' : 'h-px opacity-75 group-hover/card:opacity-100'
        }`}
        style={{
          background: isThemed
            ? `linear-gradient(90deg, transparent 4%, rgba(255, 255, 255, 0.52) 26%, ${effectiveAccent}dd 50%, ${effectiveSecondary}99 74%, transparent 96%)`
            : `linear-gradient(90deg, transparent 6%, rgba(255, 255, 255, 0.36) 35%, ${effectiveAccent}80 62%, transparent 94%)`,
        }}
      />

      <div className="relative z-[1] h-full">{children}</div>
    </motion.div>
  );
}
