'use client';

import { useState, type MouseEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeader from '@/components/ui/SectionHeader';
import GlassCard from '@/components/ui/GlassCard';
import TimelineEntry from '@/components/ui/TimelineEntry';
import PagePane from '@/components/ui/PagePane';
import MediaModal from '@/components/ui/MediaModal';
import {
  VENTURES,
  BASALT_SUITE_APPS,
  MEDIA_ENTRIES,
  Venture,
  BasaltSuiteApp,
} from '@/data/content';

const VENTURE_FILTERS = ['all', 'tech', 'science', 'agriculture', 'energy'] as const;
type VentureFilter = (typeof VENTURE_FILTERS)[number];

const FILTER_LABELS: Record<VentureFilter, string> = {
  all: 'All',
  tech: 'Tech & Web3',
  science: 'Science',
  agriculture: 'Agriculture',
  energy: 'Energy',
};

interface ModalSelection {
  title: string;
  subtitle: string;
  description: string;
  details: string[];
  tags: string[];
  medallion?: string;
  link?: string;
  linkLabel?: string;
  accent: string;
}

export default function VenturesContent() {
  const [selected, setSelected] = useState<ModalSelection | null>(null);
  const [filter, setFilter] = useState<VentureFilter>('all');

  const featured = VENTURES.filter((v) => v.featured);
  const others = VENTURES.filter(
    (v) => !v.featured && (filter === 'all' || v.category === filter)
  );

  const openVentureModal = (v: Venture) => {
    setSelected({
      title: v.name,
      subtitle: `${v.role} · ${v.period}`,
      description: v.description,
      details: v.details,
      tags: v.tags,
      medallion: v.image,
      link: v.link,
      linkLabel: 'Visit Site',
      accent: v.accent,
    });
  };

  const openBasaltAppModal = (app: BasaltSuiteApp) => {
    setSelected({
      title: app.name,
      subtitle: `BasaltHQ Suite · ${app.tagline}`,
      description: app.description,
      details: app.details,
      tags: app.tags,
      medallion: app.shield,
      link: app.url,
      linkLabel: `Launch ${app.name}`,
      accent: app.accent,
    });
  };

  const scrollToBasaltSuite = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const el = document.getElementById('basalt-suite');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <PagePane maxWidth="6xl">
      <section className="section-padding pt-2 sm:pt-4 pb-0">
        <SectionHeader
          kicker="Ventures"
          title="Building Across Domains"
          subtitle="Serial founder spanning AI enterprise suites, hospitality platforms, post-quantum security, neuroscience instrumentation, renewable energy, agriculture, and media production."
        />
      </section>

      {/* ─── FEATURED VENTURES ──────────────────────────────── */}
      <section className="section-padding pt-4 sm:pt-6">
        <div className="space-y-5 sm:space-y-6">
          {featured.map((venture, i) => {
            const isBasaltHQ = venture.name === 'BasaltHQ';
            const isLumina = venture.name.startsWith('LuminaPMS');
            return (
              <GlassCard
                key={venture.name}
                delay={0.05 * i}
                accentColor={venture.accent}
                secondaryAccent={venture.secondaryAccent}
                themed
                onClick={() => openVentureModal(venture)}
              >
                {/* Header with company-themed medallion */}
                <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-6 mb-5 sm:mb-6">
                  {venture.image && (
                    <div
                      className={`shrink-0 w-16 h-16 sm:w-20 sm:h-20 overflow-hidden border flex items-center justify-center transition-transform duration-300 group-hover/card:scale-105 ${
                        isLumina ? 'rounded-2xl p-1' : isBasaltHQ ? 'rounded-2xl p-2' : 'rounded-full p-1.5'
                      }`}
                      style={{
                        borderColor: `${venture.accent}4d`,
                        background: `radial-gradient(circle at 35% 30%, ${venture.accent}22, rgba(7, 10, 15, 0.85))`,
                        boxShadow: `0 0 28px ${venture.accent}24`,
                      }}
                    >
                      <img
                        src={venture.image}
                        alt={venture.name}
                        className={`w-full h-full object-contain ${isLumina ? 'rounded-xl' : ''}`}
                        loading="lazy"
                      />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2.5">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h2 className="font-serif text-2xl sm:text-3xl font-light text-white/95">
                            {venture.name}
                          </h2>
                          {isLumina && (
                            <span
                              className="inline-flex items-center px-2.5 py-0.5 rounded-full font-mono text-[9px] tracking-[0.14em] uppercase border"
                              style={{
                                borderColor: `${venture.accent}55`,
                                backgroundColor: `${venture.accent}1a`,
                                color: venture.secondaryAccent || venture.accent,
                              }}
                            >
                              Standalone + Companion
                            </span>
                          )}
                          {isBasaltHQ && (
                            <button
                              type="button"
                              onClick={scrollToBasaltSuite}
                              className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-mono text-[9px] tracking-[0.14em] uppercase border transition-colors cursor-pointer"
                              style={{
                                borderColor: `${venture.secondaryAccent || venture.accent}55`,
                                backgroundColor: `${venture.secondaryAccent || venture.accent}18`,
                                color: venture.secondaryAccent || venture.accent,
                              }}
                            >
                              <span>8 Suite Apps</span>
                              <span aria-hidden="true">↓</span>
                            </button>
                          )}
                        </div>
                        <p
                          className="text-sm font-light mt-1"
                          style={{ color: venture.accent }}
                        >
                          {venture.role}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2.5 sm:text-right">
                        <span className="font-mono text-[10px] tracking-wider text-white/50">
                          {venture.period}
                        </span>
                        <span className="font-mono text-[10px] text-white/35">
                          {venture.location}
                        </span>
                        {venture.link && (
                          <a
                            href={venture.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border font-mono text-[9px] tracking-[0.14em] uppercase transition-colors hover:brightness-125"
                            style={{
                              borderColor: `${venture.accent}40`,
                              backgroundColor: `${venture.accent}12`,
                              color: venture.accent,
                            }}
                          >
                            <span>Site</span>
                            <span aria-hidden="true">↗</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm sm:text-base text-white/70 leading-relaxed mb-6 max-w-3xl font-light">
                  {venture.description}
                </p>

                {/* Details */}
                {venture.details.length > 0 && (
                  <div className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-3">
                    {venture.details.map((detail) => (
                      <div
                        key={detail}
                        className="flex items-start gap-2.5 text-sm text-white/60 leading-relaxed font-light"
                      >
                        <span
                          className="mt-1 shrink-0 text-[9px]"
                          style={{ color: venture.accent }}
                        >
                          ◆
                        </span>
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Footer: Brand-tinted Tags + Inspect cue */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-white/[0.06]">
                  <div className="flex flex-wrap gap-2 pt-2">
                    {venture.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center justify-center px-3 py-1 text-[10px] font-mono uppercase tracking-wider rounded-full border text-white/70"
                        style={{
                          borderColor: `${venture.accent}30`,
                          backgroundColor: `${venture.accent}10`,
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span
                    className="font-mono text-[10px] tracking-[0.18em] uppercase pt-2 transition-transform duration-300 group-hover/card:translate-x-0.5"
                    style={{ color: venture.accent }}
                  >
                    Details →
                  </span>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </section>

      {/* ─── BASALTHQ PRODUCT SUITE (8 INDIVIDUAL APPS) ──────── */}
      <section
        id="basalt-suite"
        className="section-padding border-t border-white/[0.06] scroll-mt-24"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div className="flex items-start gap-4">
            <div
              className="shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-2xl border p-1.5 flex items-center justify-center"
              style={{
                borderColor: '#119DFF4d',
                background:
                  'radial-gradient(circle at 30% 25%, rgba(17, 157, 255, 0.22), rgba(255, 107, 0, 0.12) 70%, rgba(7, 10, 15, 0.9))',
                boxShadow: '0 0 26px rgba(17, 157, 255, 0.2)',
              }}
            >
              <img
                src="/images/basalthq/shields/hq.png"
                alt="BasaltHQ"
                className="w-full h-full object-contain"
                loading="lazy"
              />
            </div>
            <div>
              <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#58ADFF] mb-1.5">
                BasaltHQ Ecosystem · 8 Applications
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-light text-white/95">
                The BasaltHQ Product Suite
              </h2>
              <p className="text-sm text-white/55 font-light mt-1.5 max-w-2xl">
                Purpose-built enterprise modules engineered under one architecture and protected
                end-to-end by BasaltAegis v9.0.
              </p>
            </div>
          </div>

          <a
            href="https://basalthq.com"
            target="_blank"
            rel="noopener noreferrer"
            className="self-start md:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#119DFF]/40 bg-[#119DFF]/10 text-[#58ADFF] hover:bg-[#119DFF]/20 hover:border-[#119DFF]/70 font-mono text-[10px] tracking-[0.16em] uppercase transition-all shrink-0"
          >
            <span>basalthq.com</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {BASALT_SUITE_APPS.map((app, i) => {
            const isAegis = app.id === 'aegis';
            return (
              <GlassCard
                key={app.id}
                delay={0.04 * i}
                accentColor={app.accent}
                secondaryAccent={app.secondaryAccent}
                themed
                compact
                onClick={() => openBasaltAppModal(app)}
                className="h-full"
              >
                <div className="flex flex-col h-full">
                  {/* Top row: Basalt shield + badge / external launch */}
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="relative shrink-0 w-12 h-12 sm:w-13 sm:h-13 flex items-center justify-center">
                      <img
                        src={app.shield}
                        alt={app.name}
                        className="w-full h-full object-contain transition-transform duration-300 group-hover/card:scale-110"
                        style={{
                          filter: `drop-shadow(0 0 12px ${app.accent}52)`,
                        }}
                        loading="lazy"
                      />
                    </div>

                    <div className="flex items-center gap-1.5">
                      {app.badge && (
                        <span
                          className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full font-mono text-[9px] tracking-[0.12em] uppercase border"
                          style={{
                            borderColor: `${app.accent}66`,
                            backgroundColor: `${app.accent}1c`,
                            color: app.accent,
                          }}
                        >
                          {isAegis && (
                            <span
                              className="w-1.5 h-1.5 rounded-full animate-pulse"
                              style={{ backgroundColor: app.accent }}
                            />
                          )}
                          {app.badge}
                        </span>
                      )}
                      <a
                        href={app.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`Open ${app.name}`}
                        className="w-8 h-8 rounded-lg border flex items-center justify-center text-xs transition-all hover:scale-105"
                        style={{
                          borderColor: `${app.accent}35`,
                          backgroundColor: `${app.accent}12`,
                          color: app.accent,
                        }}
                      >
                        ↗
                      </a>
                    </div>
                  </div>

                  {/* Basalt Split Wordmark + Kicker */}
                  <div className="mb-2.5">
                    <p
                      className="font-mono text-[9px] tracking-[0.2em] uppercase mb-1 opacity-85"
                      style={{ color: app.accent }}
                    >
                      {app.kicker}
                    </p>
                    <h3 className="font-mono text-base sm:text-lg tracking-[0.06em] uppercase leading-tight">
                      <span className="text-white/85 font-light">BASALT</span>
                      <span className="font-semibold" style={{ color: app.accent }}>
                        {app.suffix}
                      </span>
                    </h3>
                  </div>

                  {/* Concise Description */}
                  <p className="text-xs sm:text-[13px] text-white/60 leading-relaxed font-light mb-4 flex-1">
                    {app.description}
                  </p>

                  {/* Tags + Inspect Footer */}
                  <div className="pt-3 border-t border-white/[0.06] space-y-3">
                    <div className="flex flex-wrap gap-1.5">
                      {app.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center px-2 py-0.5 text-[9px] font-mono uppercase tracking-wider rounded border text-white/65"
                          style={{
                            borderColor: `${app.accent}2d`,
                            backgroundColor: `${app.accent}0f`,
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between text-[10px] font-mono tracking-[0.14em] uppercase">
                      <span className="text-white/35 truncate">
                        {app.url.replace('https://', '')}
                      </span>
                      <span
                        className="shrink-0 transition-transform duration-300 group-hover/card:translate-x-0.5"
                        style={{ color: app.accent }}
                      >
                        Specs →
                      </span>
                    </div>
                  </div>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </section>

      {/* ─── ADDITIONAL VENTURES ────────────────────────────── */}
      <section className="section-padding border-t border-white/[0.06]">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-7 sm:mb-9">
          <div>
            <h2 className="font-mono text-xs tracking-[0.2em] uppercase text-white/55">
              Additional Ventures &amp; TUC Subsidiaries
            </h2>
            <p className="text-xs text-white/40 font-light mt-1">
              Each venture styled to its company palette — click any card for technical scope.
            </p>
          </div>

          {/* Liquid Glass Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {VENTURE_FILTERS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`liquid-pill px-4 py-2 rounded-full font-mono text-[10px] tracking-wider uppercase cursor-pointer ${
                    active ? 'text-white' : 'text-white/55 hover:text-white/90'
                  }`}
                  style={
                    active
                      ? {
                          borderColor: 'rgba(139, 92, 246, 0.65)',
                          background:
                            'linear-gradient(180deg, rgba(255,255,255,0.18) 0%, rgba(139,92,246,0.28) 55%, rgba(139,92,246,0.14) 100%)',
                          boxShadow:
                            'inset 0 1px 0 rgba(255,255,255,0.45), 0 8px 22px -8px rgba(139,92,246,0.55)',
                        }
                      : undefined
                  }
                >
                  {FILTER_LABELS[cat]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          <AnimatePresence mode="popLayout">
            {others.map((venture, i) => (
              <motion.div
                key={venture.name}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.3, delay: Math.min(i * 0.03, 0.2) }}
                className="h-full"
              >
                <GlassCard
                  delay={0}
                  accentColor={venture.accent}
                  secondaryAccent={venture.secondaryAccent}
                  themed
                  className="h-full"
                  onClick={() => openVentureModal(venture)}
                >
                  <div className="flex flex-col h-full">
                    <div className="flex items-start gap-4 mb-4">
                      {venture.image && (
                        <div
                          className="shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden border p-1 flex items-center justify-center transition-transform duration-300 group-hover/card:scale-105"
                          style={{
                            borderColor: `${venture.accent}4d`,
                            background: `radial-gradient(circle at 35% 30%, ${venture.accent}20, rgba(7, 10, 15, 0.85))`,
                            boxShadow: `0 0 20px ${venture.accent}22`,
                          }}
                        >
                          <img
                            src={venture.image}
                            alt={venture.name}
                            className="w-full h-full object-contain"
                            loading="lazy"
                          />
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <h3 className="text-base sm:text-lg font-medium text-white/95">
                            {venture.name}
                          </h3>
                          <span className="font-mono text-[10px] text-white/40 shrink-0">
                            {venture.period}
                          </span>
                        </div>
                        <p
                          className="text-xs mt-1 font-light"
                          style={{ color: venture.accent }}
                        >
                          {venture.role}
                        </p>
                      </div>
                    </div>

                    <p className="text-sm text-white/60 leading-relaxed mb-5 font-light flex-1">
                      {venture.description}
                    </p>

                    <div className="flex items-center justify-between gap-3 pt-2 border-t border-white/[0.06]">
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {venture.tags.slice(0, 4).map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center justify-center px-2.5 py-1 text-[9px] font-mono uppercase tracking-wider rounded-md border text-white/65"
                            style={{
                              borderColor: `${venture.accent}2d`,
                              backgroundColor: `${venture.accent}0e`,
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <span
                        className="font-mono text-[10px] tracking-[0.14em] uppercase pt-2 shrink-0 opacity-80 group-hover/card:opacity-100"
                        style={{ color: venture.accent }}
                      >
                        →
                      </span>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* ─── FILM & MEDIA ───────────────────────────────────── */}
      <section className="section-padding border-t border-white/[0.06] pb-2">
        <h2 className="font-mono text-xs tracking-[0.2em] uppercase text-white/50 mb-8">
          Film, Media &amp; Production
        </h2>
        <div>
          {MEDIA_ENTRIES.map((entry, i) => (
            <TimelineEntry
              key={entry.name}
              year={entry.period}
              title={entry.name}
              subtitle={`${entry.role} — ${entry.location}`}
              description={entry.description}
              delay={0.04 * i}
            />
          ))}
        </div>
      </section>

      {/* Company-Themed Detail Modal */}
      {selected && (
        <MediaModal
          isOpen={!!selected}
          onClose={() => setSelected(null)}
          title={selected.title}
          subtitle={selected.subtitle}
          description={selected.description}
          details={selected.details}
          tags={selected.tags}
          media={[]}
          medallion={selected.medallion}
          link={selected.link}
          linkLabel={selected.linkLabel}
          color={selected.accent}
        />
      )}
    </PagePane>
  );
}
