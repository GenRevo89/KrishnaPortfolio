'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { DOMAIN_CARDS } from '@/data/content';
import GlassCard from '@/components/ui/GlassCard';
import PagePane from '@/components/ui/PagePane';
import { useSpatial } from '@/components/spatial/SpatialContext';

export default function HomePage() {
  const { setExploreMode } = useSpatial();

  return (
    <PagePane maxWidth="7xl">
      {/* ─── HERO ─────────────────────────────────────────────── */}
      <section
        id="hero"
        className="relative overflow-hidden py-4 sm:py-8 md:py-12 min-h-[52vh] md:min-h-[58vh] flex items-center"
      >
        {/* Desktop Editorial Portrait — left half with feathered vignette mask */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-y-0 left-0 hidden md:block pointer-events-none"
          style={{
            width: '48%',
            maskImage:
              'linear-gradient(to bottom, black 0%, black 60%, transparent 100%), linear-gradient(to right, black 0%, black 72%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to bottom, black 0%, black 60%, transparent 100%), linear-gradient(to right, black 0%, black 72%, transparent 100%)',
            maskComposite: 'intersect',
            WebkitMaskComposite: 'destination-in',
          }}
        >
          <Image
            src="/images/profilepicture.png"
            alt="Krishna Patel"
            fill
            sizes="(min-width: 768px) 42vw, 100vw"
            className="object-contain object-center"
            priority
          />
        </motion.div>

        {/* Responsive Hero Content Grid */}
        <div className="relative z-10 w-full grid grid-cols-1 md:grid-cols-12 items-center gap-8">
          <div className="hidden md:block md:col-span-5 lg:col-span-6" />

          <div className="md:col-span-7 lg:col-span-6 text-center md:text-left">
            {/* Mobile & Compact Portrait */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className="flex justify-center mb-6 sm:mb-8 md:hidden"
            >
              <div
                className="relative w-44 h-44 sm:w-56 sm:h-56"
                style={{
                  maskImage: 'radial-gradient(circle at 50% 45%, black 55%, transparent 100%)',
                  WebkitMaskImage:
                    'radial-gradient(circle at 50% 45%, black 55%, transparent 100%)',
                }}
              >
                <Image
                  src="/images/profilepicture.png"
                  alt="Krishna Patel"
                  fill
                  sizes="224px"
                  className="object-contain"
                  priority
                />
              </div>
            </motion.div>

            {/* Micro kicker */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12 }}
              className="mb-4 sm:mb-5"
            >
              <span className="font-mono text-[10px] sm:text-xs tracking-[0.28em] uppercase text-white/40">
                ◈&nbsp;&nbsp;The Informational Substrate&nbsp;&nbsp;◈
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.7, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-light tracking-tight leading-[1.06]"
            >
              <span className="text-gradient">Krishna</span>
              <br />
              <span className="text-white/95">Patel</span>
            </motion.h1>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3 }}
              className="mt-5 sm:mt-6 font-mono text-[10px] sm:text-xs md:text-sm tracking-[0.16em] uppercase text-white/55"
            >
              Entrepreneur&ensp;·&ensp;Scientist&ensp;·&ensp;Author&ensp;·&ensp;Builder
            </motion.p>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.4 }}
              className="mt-4 sm:mt-5 text-sm sm:text-base lg:text-lg text-white/55 font-light leading-relaxed max-w-lg mx-auto md:mx-0"
            >
              Building at the intersection of technology, biology, and human systems.
              <br className="hidden sm:block" />{' '}
              <span className="text-white/40">
                Published in <span className="italic text-white/70">Current Biology</span> &amp;{' '}
                <a
                  href="https://engrxiv.org/preprint/view/4530"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent/80 hover:text-accent underline decoration-accent/30 underline-offset-4 transition-colors"
                >
                  engrXiv (427 downloads)
                </a>
                . 24 books. Serial founder.
              </span>
            </motion.p>

            {/* Liquid Glass CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.5 }}
              className="mt-7 sm:mt-9 flex flex-wrap items-center justify-center md:justify-start gap-3"
            >
              <Link
                href="/research"
                className="liquid-pill group px-6 sm:px-7 py-3 sm:py-3.5 rounded-full text-white text-sm font-light tracking-wide inline-flex items-center gap-2"
                style={{
                  borderColor: 'rgba(61, 216, 176, 0.52)',
                  background:
                    'linear-gradient(180deg, rgba(255, 255, 255, 0.16) 0%, rgba(61, 216, 176, 0.24) 55%, rgba(61, 216, 176, 0.1) 100%)',
                  boxShadow:
                    'inset 0 1px 0 rgba(255, 255, 255, 0.45), 0 10px 28px -8px rgba(61, 216, 176, 0.48)',
                }}
              >
                <span>Explore My Work</span>
                <span className="text-accent group-hover:translate-x-1 transition-transform duration-300">
                  →
                </span>
              </Link>
              <Link
                href="/about"
                className="liquid-pill px-6 sm:px-7 py-3 sm:py-3.5 rounded-full text-white/80 hover:text-white text-sm font-light tracking-wide"
              >
                About Me
              </Link>
              <button
                type="button"
                onClick={() => setExploreMode(true)}
                className="liquid-pill px-5 sm:px-6 py-3 sm:py-3.5 rounded-full text-white/70 hover:text-accent text-xs font-mono tracking-[0.16em] uppercase cursor-pointer"
              >
                3D World ↗
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── DOMAIN GRID ──────────────────────────────────────── */}
      <section className="relative z-10 section-padding pb-4">
        <div className="w-full h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent mb-10 sm:mb-14" />

        {/* Section kicker */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10 sm:mb-14"
        >
          <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.3em] uppercase text-white/40">
            Domains of Practice
          </span>
          <div className="mt-4 mx-auto flex items-center justify-center gap-3">
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-accent/40" />
            <div className="w-1.5 h-1.5 border border-accent/40 rotate-45" />
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-accent/40" />
          </div>
        </motion.div>

        {/* Responsive Domain Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {DOMAIN_CARDS.map((card, i) => (
            <GlassCard
              key={card.href}
              delay={0.05 + i * 0.05}
              accentColor={card.accent}
              className="group"
              themed
            >
              <Link href={card.href} className="flex flex-col h-full">
                {/* Liquid Glass Domain Icon Orb */}
                <div
                  className="w-12 h-12 sm:w-13 sm:h-13 rounded-2xl border flex items-center justify-center text-lg sm:text-xl mb-5 sm:mb-6 transition-all duration-500 group-hover:scale-110"
                  style={{
                    borderColor: `${card.accent}52`,
                    color: card.accent,
                    background: `linear-gradient(155deg, rgba(255,255,255,0.16) 0%, ${card.accent}24 55%, ${card.accent}0c 100%)`,
                    boxShadow: `inset 0 1px 0 rgba(255,255,255,0.4), 0 8px 22px -8px ${card.accent}45`,
                  }}
                >
                  {card.icon}
                </div>

                {/* Content */}
                <h2 className="text-lg sm:text-xl font-semibold text-white/95 mb-2 tracking-wide">
                  {card.title}
                </h2>
                <p className="text-sm text-white/50 font-light leading-relaxed flex-1">
                  {card.subtitle}
                </p>

                {/* Arrow */}
                <div
                  className="mt-6 flex items-center gap-3 text-white/25 transition-colors duration-300 group-hover:text-white/85"
                >
                  <div
                    className="w-8 h-px transition-all duration-300 group-hover:w-12"
                    style={{ backgroundColor: card.accent }}
                  />
                  <span
                    className="text-sm group-hover:translate-x-1 transition-transform duration-300"
                    style={{ color: card.accent }}
                  >
                    →
                  </span>
                </div>
              </Link>
            </GlassCard>
          ))}
        </div>

        {/* Philosophy quote */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="w-full max-w-3xl mx-auto flex flex-col items-center mt-14 sm:mt-20 md:mt-24 pt-4"
        >
          <div className="w-2/3 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent mb-8 sm:mb-10" />
          <blockquote className="font-serif text-base sm:text-lg md:text-xl lg:text-2xl font-light text-white/65 leading-relaxed italic text-center px-2 sm:px-6">
            &ldquo;The universe is a fundamental informational process evolving toward states of
            agency and self-awareness through criticality and phase transitions.&rdquo;
          </blockquote>
          <p className="mt-4 sm:mt-5 font-mono text-[10px] tracking-[0.25em] uppercase text-white/35 text-center">
            — Theory of Intentionality
          </p>
          <div className="w-2/3 h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent mt-8 sm:mt-10" />
        </motion.div>
      </section>
    </PagePane>
  );
}
