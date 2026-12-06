'use client';

import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';
import SectionHeader from '@/components/ui/SectionHeader';
import GlassCard from '@/components/ui/GlassCard';
import PagePane from '@/components/ui/PagePane';
import MediaModal, { MediaItem } from '@/components/ui/MediaModal';
import { BUILDS } from '@/data/content';

const CATEGORY_COLORS: Record<string, string> = {
  Neuroscience: '#3DD8B0',
  'Lab Engineering': '#0EA5E9',
  Agriculture: '#10B981',
  'Unconventional Computing': '#F59E0B',
};

const BUILD_FILTERS = [
  'All',
  'Neuroscience',
  'Lab Engineering',
  'Agriculture',
  'Unconventional Computing',
] as const;
type BuildFilter = (typeof BUILD_FILTERS)[number];

function buildMedia(build: (typeof BUILDS)[number]): MediaItem[] {
  const items: MediaItem[] = [];
  if (build.images) {
    build.images.forEach((src) => items.push({ type: 'image', src }));
  }
  if (build.videos) {
    build.videos.forEach((src) => items.push({ type: 'video', src }));
  }
  return items;
}

export default function BuildsContent() {
  const [selected, setSelected] = useState<(typeof BUILDS)[number] | null>(null);
  const [filter, setFilter] = useState<BuildFilter>('All');

  const filtered =
    filter === 'All' ? BUILDS : BUILDS.filter((b) => b.category === filter);

  return (
    <PagePane maxWidth="5xl">
      <section className="section-padding pt-2 sm:pt-4 pb-0">
        <SectionHeader
          kicker="Builds"
          title="Hardware & Lab Engineering"
          subtitle="From Drosophila sleep-tracking arrays to hydroponic grows and unconventional computing prototypes — hands-on engineering across domains."
        />

        {/* Category filter tabs */}
        <div className="flex flex-wrap gap-2 mb-6 sm:mb-8">
          {BUILD_FILTERS.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-3.5 sm:px-4 py-2 rounded-lg font-mono text-[10px] sm:text-[11px] tracking-wider uppercase transition-all duration-200 border cursor-pointer ${
                  active
                    ? 'border-[#EC4899]/50 bg-[#EC4899]/15 text-[#f472b6]'
                    : 'border-white/[0.07] bg-white/[0.02] text-white/45 hover:text-white/80 hover:border-white/15'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </section>

      {/* ─── BUILDS GRID ────────────────────────────────────── */}
      <section className="section-padding pt-2 pb-2">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-7">
          <AnimatePresence mode="popLayout">
            {filtered.map((build, i) => {
              const color = CATEGORY_COLORS[build.category] || '#3DD8B0';
              const isHeroSpan = filter === 'All' && i === 0;
              const mediaCount =
                (build.images?.length || 0) + (build.videos?.length || 0);

              return (
                <motion.div
                  key={build.title}
                  layout
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.32, delay: Math.min(i * 0.04, 0.2) }}
                  className={`h-full ${isHeroSpan ? 'lg:col-span-2' : ''}`}
                >
                  <GlassCard
                    delay={0}
                    accentColor={color}
                    className="group h-full"
                    onClick={() => setSelected(build)}
                    flat
                  >
                    <div className="h-full flex flex-col">
                      {/* Image / Video Preview */}
                      {build.images && build.images.length > 0 ? (
                        <div className="relative w-full aspect-[16/9] sm:aspect-[2/1] rounded-xl overflow-hidden border border-white/[0.08] bg-black/30">
                          <img
                            src={build.images[0]}
                            alt={build.title}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                          {mediaCount > 0 && (
                            <div className="absolute bottom-3 left-3 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/65 backdrop-blur-md border border-white/15">
                              <svg
                                width="10"
                                height="10"
                                viewBox="0 0 10 10"
                                fill="white"
                                fillOpacity="0.75"
                                aria-hidden="true"
                              >
                                <rect x="0" y="0" width="4" height="4" rx="0.5" />
                                <rect x="6" y="0" width="4" height="4" rx="0.5" />
                                <rect x="0" y="6" width="4" height="4" rx="0.5" />
                                <rect x="6" y="6" width="4" height="4" rx="0.5" />
                              </svg>
                              <span className="text-[10px] font-mono text-white/80">
                                {mediaCount}
                              </span>
                            </div>
                          )}
                        </div>
                      ) : build.videos && build.videos.length > 0 ? (
                        <div className="relative w-full aspect-[16/9] sm:aspect-[2/1] rounded-xl overflow-hidden border border-white/[0.08] bg-black/40">
                          <video
                            src={build.videos[0]}
                            muted
                            playsInline
                            preload="metadata"
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-12 h-12 rounded-full bg-black/60 backdrop-blur-md border border-white/25 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                              <svg
                                width="16"
                                height="16"
                                viewBox="0 0 16 16"
                                fill="white"
                                fillOpacity="0.85"
                                aria-hidden="true"
                              >
                                <path d="M4 2l10 6-10 6V2z" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <ImagePlaceholder build={build} color={color} />
                      )}

                      {/* Category + Title */}
                      <div className="mt-5 sm:mt-6 flex flex-wrap items-center gap-3 mb-3">
                        <span
                          className="inline-flex items-center justify-center px-3 py-1 text-[10px] font-mono uppercase tracking-wider rounded-full border"
                          style={{
                            borderColor: `${color}40`,
                            color,
                            backgroundColor: `${color}14`,
                          }}
                        >
                          {build.category}
                        </span>
                      </div>

                      <h2 className="font-serif text-xl sm:text-2xl font-light text-white/95 mb-3">
                        {build.title}
                      </h2>

                      <p className="text-sm text-white/60 leading-relaxed mb-6 max-w-2xl font-light flex-1">
                        {build.description}
                      </p>

                      {/* Specs */}
                      <div
                        className={`grid gap-2.5 ${
                          isHeroSpan ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'
                        }`}
                      >
                        {build.specs.map((spec) => (
                          <div
                            key={spec}
                            className="flex items-start gap-2.5 text-sm text-white/55 font-light"
                          >
                            <span
                              className="mt-2 w-1.5 h-1.5 rounded-full shrink-0"
                              style={{ backgroundColor: `${color}99` }}
                            />
                            <span>{spec}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </section>

      {/* Detail Modal */}
      {selected && (
        <MediaModal
          isOpen={!!selected}
          onClose={() => setSelected(null)}
          title={selected.title}
          subtitle={selected.category}
          description={selected.description}
          details={selected.specs}
          media={buildMedia(selected)}
          color={CATEGORY_COLORS[selected.category] || '#3DD8B0'}
        />
      )}
    </PagePane>
  );
}

/** Generative placeholder for build images — a unique pattern per build */
function ImagePlaceholder({
  build,
  color,
}: {
  build: (typeof BUILDS)[number];
  color: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.05 });

  const hash = build.title.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
  const cells: boolean[] = [];
  for (let i = 0; i < 64; i++) {
    cells.push(((hash * (i + 7) * 31) % 100) < 35);
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.98 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5 }}
      className="relative w-full aspect-[16/9] sm:aspect-[2/1] rounded-xl overflow-hidden border border-white/[0.06] bg-white/[0.015]"
    >
      <div className="absolute inset-0 grid grid-cols-16 grid-rows-4 gap-[1px] p-4 opacity-35">
        {cells.map((alive, i) => (
          <div
            key={i}
            className="rounded-[1px] transition-all duration-1000"
            style={{
              backgroundColor: alive ? `${color}45` : 'transparent',
              boxShadow: alive ? `0 0 6px ${color}25` : 'none',
            }}
          />
        ))}
      </div>

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <div
            className="w-12 h-12 mx-auto mb-3 rounded-xl border flex items-center justify-center"
            style={{ borderColor: `${color}30`, backgroundColor: `${color}12` }}
          >
            <span className="text-lg" style={{ color }}>
              ⬡
            </span>
          </div>
          <p
            className="font-mono text-[10px] tracking-widest uppercase"
            style={{ color: `${color}99` }}
          >
            {build.category}
          </p>
        </div>
      </div>

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `linear-gradient(135deg, ${color}08 0%, transparent 50%, ${color}05 100%)`,
        }}
      />
    </motion.div>
  );
}
