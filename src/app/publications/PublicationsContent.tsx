'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import SectionHeader from '@/components/ui/SectionHeader';
import GlassCard from '@/components/ui/GlassCard';
import PagePane from '@/components/ui/PagePane';
import MediaModal from '@/components/ui/MediaModal';
import { PUBLICATIONS, ACADEMIC_ENTRIES, Publication } from '@/data/content';

const SERIES_INFO: Record<
  Publication['series'],
  { label: string; shortLabel: string; description: string }
> = {
  'utility-network': {
    label: 'The Utility Network',
    shortLabel: 'Utility Network',
    description:
      'Nine technical treatises and manifestos mapping meaningful human-AI work, neuro-mimetic organizations, dynamic phenomenology, industrial automation, intentionality, and memory.',
  },
  'non-fiction': {
    label: 'Trade Non-Fiction',
    shortLabel: 'Non-Fiction',
    description:
      'Accessible deep dives uniting mathematics, complex systems, classical philosophy, and economic history — from coupled oscillators and AI alignment to the thermodynamics of value.',
  },
  fiction: {
    label: 'Fiction & The Bansi Inquiries',
    shortLabel: 'Fiction',
    description:
      'Five literary novels spanning 10th-century Ellora, 1928 colonial Gujarat, contemporary Varanasi satire, monsoon India road noir, and hard-neurobiology courtroom suspense.',
  },
  meditations: {
    label: 'Meditations Series',
    shortLabel: 'Meditations',
    description:
      'Historical, literary, and cultural monographs examining how poetic and philosophical architecture shapes empire, agency, and modern technology.',
  },
  epic: {
    label: 'Epic Series',
    shortLabel: 'Epic',
    description:
      'Long-form verse epics in the classical tradition — spanning cosmic blank verse in Atlantis and a seven-book modern corporate Ramayana in Contemporanea.',
  },
  childrens: {
    label: "Chandra's Big Wide World",
    shortLabel: "Children's",
    description:
      'Illustrated watercolor read-aloud picture books for ages 0–3 built around early-childhood speech rhythms, playful sound words, and sunrise-to-bedtime journeys across continents.',
  },
  cinema: {
    label: 'Cinema Series',
    shortLabel: 'Cinema',
    description:
      'Translating questions of power, memory, and reckoning into feature-length dramatic screenwriting.',
  },
};

const SERIES_ORDER: Publication['series'][] = [
  'utility-network',
  'non-fiction',
  'fiction',
  'meditations',
  'epic',
  'childrens',
  'cinema',
];
type SeriesFilter = 'all' | Publication['series'];

export default function PublicationsContent() {
  const [selected, setSelected] = useState<Publication | null>(null);
  const [activeSeries, setActiveSeries] = useState<SeriesFilter>('all');

  const mwfPreprint = ACADEMIC_ENTRIES.find((e) => e.doi === '10.31224/4530');
  const currentBiologyPaper = ACADEMIC_ENTRIES.find((e) => e.venue === 'Current Biology');

  const visibleSeries =
    activeSeries === 'all' ? SERIES_ORDER : SERIES_ORDER.filter((s) => s === activeSeries);

  return (
    <PagePane maxWidth="5xl">
      <section className="section-padding pt-2 sm:pt-4 pb-0">
        <SectionHeader
          kicker="Publications"
          title="The Written Word"
          subtitle="Twenty-four books across systems science, philosophy, fiction, epic verse, and children's literature — plus a feature screenplay, a peer-reviewed Current Biology paper, and open-access research on engrXiv."
        />

        {/* ─── FEATURED ACADEMIC PREPRINT & JOURNAL SPOTLIGHT ─── */}
        {mwfPreprint && (
          <div className="mb-10 sm:mb-12 space-y-4">
            <GlassCard delay={0.04} glow themed accentColor="#3DD8B0" secondaryAccent="#F59E0B">
              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider bg-accent/15 text-accent border border-accent/35">
                      Featured Preprint · engrXiv
                    </span>
                    <span className="px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider bg-[#F59E0B]/15 text-[#FBBF24] border border-[#F59E0B]/35">
                      {mwfPreprint.downloads} Downloads
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-white/40">
                    DOI: {mwfPreprint.doi} · {mwfPreprint.date}
                  </span>
                </div>

                <div>
                  <h2 className="font-serif text-xl sm:text-2xl font-light text-white/95 leading-snug">
                    {mwfPreprint.title}
                  </h2>
                  <p className="mt-2.5 text-sm text-white/60 leading-relaxed font-light">
                    {mwfPreprint.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={mwfPreprint.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="liquid-pill inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-white font-mono text-[11px] tracking-[0.14em] uppercase"
                    style={{
                      borderColor: 'rgba(61, 216, 176, 0.55)',
                      background:
                        'linear-gradient(180deg, rgba(255,255,255,0.16) 0%, rgba(61,216,176,0.24) 55%, rgba(61,216,176,0.1) 100%)',
                      boxShadow:
                        'inset 0 1px 0 rgba(255,255,255,0.45), 0 10px 24px -10px rgba(61,216,176,0.5)',
                    }}
                  >
                    <span>Read on engrXiv</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                  {mwfPreprint.pdfUrl && (
                    <a
                      href={mwfPreprint.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="liquid-pill inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-white/80 hover:text-white font-mono text-[11px] tracking-[0.14em] uppercase"
                    >
                      <span>Download PDF</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </div>
            </GlassCard>

            {currentBiologyPaper && (
              <div className="glass-card liquid-rim flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 sm:px-5 py-3.5 rounded-2xl overflow-hidden">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#FBBF24]">
                      Peer-Reviewed · Current Biology (2024)
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-white/75 truncate">
                    {currentBiologyPaper.title}
                  </p>
                </div>
                {currentBiologyPaper.link && (
                  <a
                    href={currentBiologyPaper.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 font-mono text-[11px] tracking-wider uppercase text-accent/85 hover:text-accent transition-colors"
                  >
                    View Paper ↗
                  </a>
                )}
              </div>
            )}
          </div>
        )}

        {/* Liquid Glass Series Filter Bar */}
        <div className="flex flex-wrap gap-2 mb-4">
          <button
            type="button"
            onClick={() => setActiveSeries('all')}
            className={`liquid-pill px-4 py-2 rounded-full font-mono text-[10px] sm:text-[11px] tracking-wider uppercase cursor-pointer ${
              activeSeries === 'all' ? 'text-white' : 'text-white/55 hover:text-white/90'
            }`}
            style={
              activeSeries === 'all'
                ? {
                    borderColor: 'rgba(245, 158, 11, 0.65)',
                    background:
                      'linear-gradient(180deg, rgba(255,255,255,0.18) 0%, rgba(245,158,11,0.28) 55%, rgba(245,158,11,0.14) 100%)',
                    boxShadow:
                      'inset 0 1px 0 rgba(255,255,255,0.45), 0 8px 22px -8px rgba(245,158,11,0.52)',
                  }
                : undefined
            }
          >
            All ({PUBLICATIONS.length})
          </button>
          {SERIES_ORDER.map((key) => {
            const active = activeSeries === key;
            const count = PUBLICATIONS.filter((p) => p.series === key).length;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setActiveSeries(key)}
                className={`liquid-pill px-4 py-2 rounded-full font-mono text-[10px] sm:text-[11px] tracking-wider uppercase cursor-pointer ${
                  active ? 'text-white' : 'text-white/55 hover:text-white/90'
                }`}
                style={
                  active
                    ? {
                        borderColor: 'rgba(245, 158, 11, 0.65)',
                        background:
                          'linear-gradient(180deg, rgba(255,255,255,0.18) 0%, rgba(245,158,11,0.28) 55%, rgba(245,158,11,0.14) 100%)',
                        boxShadow:
                          'inset 0 1px 0 rgba(255,255,255,0.45), 0 8px 22px -8px rgba(245,158,11,0.52)',
                      }
                    : undefined
                }
              >
                {SERIES_INFO[key].shortLabel} ({count})
              </button>
            );
          })}
        </div>
      </section>

      {/* ─── SERIES SECTIONS ────────────────────────────────── */}
      {visibleSeries.map((seriesKey, idx) => {
        const info = SERIES_INFO[seriesKey];
        const books = PUBLICATIONS.filter((p) => p.series === seriesKey);
        if (books.length === 0) return null;

        return (
          <SeriesSection
            key={seriesKey}
            info={info}
            books={books}
            isFirst={idx === 0}
            onSelect={setSelected}
          />
        );
      })}

      {/* Detail Modal */}
      {selected && (
        <MediaModal
          isOpen={!!selected}
          onClose={() => setSelected(null)}
          title={selected.title}
          subtitle={selected.subtitle}
          description={selected.description}
          tags={selected.keyConcepts}
          media={selected.cover ? [{ type: 'image' as const, src: selected.cover }] : []}
          color={selected.color}
          link={selected.link}
          linkLabel={selected.linkLabel || 'View Edition'}
          secondaryLink={selected.secondaryLink}
          secondaryLinkLabel={selected.secondaryLinkLabel}
        >
          <div className="text-center">
            <p className="text-[10px] font-mono tracking-[0.2em] text-white/35 uppercase mb-1.5">
              Target Audience
            </p>
            <p className="text-sm text-white/65 font-light">{selected.audience}</p>
          </div>
        </MediaModal>
      )}
    </PagePane>
  );
}

function MonographCoverFallback({ book }: { book: Publication }) {
  return (
    <div
      className="relative w-full aspect-[4/3] sm:aspect-square rounded-xl overflow-hidden mb-5 sm:mb-6 border border-white/[0.08] flex flex-col justify-between p-6"
      style={{
        background: `radial-gradient(circle at 80% 18%, ${book.color}28 0%, rgba(10, 13, 19, 0.96) 65%)`,
      }}
    >
      {/* Subtle geometric hairline lattice */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(${book.color}30 1px, transparent 1px), linear-gradient(90deg, ${book.color}30 1px, transparent 1px)`,
          backgroundSize: '28px 28px',
        }}
      />
      <div className="relative z-10 flex items-center justify-between">
        <span
          className="font-mono text-[9px] tracking-[0.22em] uppercase"
          style={{ color: book.color }}
        >
          The Utility Company
        </span>
        {book.badge && (
          <span className="font-mono text-[9px] tracking-wider uppercase px-2.5 py-1 rounded-full bg-black/45 border border-white/10 text-white/70">
            {book.badge}
          </span>
        )}
      </div>

      <div className="relative z-10 my-auto py-4">
        <div
          className="w-8 h-0.5 mb-3 rounded-full"
          style={{ backgroundColor: book.color }}
        />
        <p className="font-serif text-xl sm:text-2xl font-light text-white/95 leading-tight">
          {book.title}
        </p>
        <p className="mt-2 text-xs text-white/55 italic line-clamp-2">{book.subtitle}</p>
      </div>

      <div className="relative z-10 flex items-center justify-between pt-3 border-t border-white/[0.08]">
        <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-white/45">
          Krishna Patel
        </span>
        <span className="font-mono text-[10px]" style={{ color: `${book.color}cc` }}>
          ◈
        </span>
      </div>
    </div>
  );
}

function SeriesSection({
  info,
  books,
  isFirst,
  onSelect,
}: {
  info: { label: string; description: string };
  books: Publication[];
  isFirst: boolean;
  onSelect: (book: Publication) => void;
}) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.05 });

  return (
    <section
      ref={ref}
      className={`section-padding ${isFirst ? 'pt-6 sm:pt-8' : 'border-t border-white/[0.06]'}`}
    >
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="mb-7 sm:mb-9"
      >
        <h2 className="font-mono text-xs tracking-[0.2em] uppercase text-[#F59E0B]/85 mb-2">
          {info.label}
        </h2>
        <p className="text-sm sm:text-base text-white/55 max-w-2xl leading-relaxed font-light">
          {info.description}
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
        {books.map((book, i) => (
          <GlassCard
            key={book.title}
            delay={0.04 * i}
            accentColor={book.color}
            className="group"
            onClick={() => onSelect(book)}
            flat
          >
            <div className="h-full flex flex-col">
              {/* Book Cover — uniform 1:1 square across all devices with zero title cropping */}
              {book.cover ? (
                <div className="relative w-full aspect-square rounded-xl overflow-hidden mb-5 sm:mb-6 border border-white/[0.08] bg-black/30">
                  <img
                    src={book.cover}
                    alt={book.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none" />
                  {book.badge && (
                    <span
                      className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md border font-mono text-[9px] tracking-wider uppercase text-white/90"
                      style={{ borderColor: `${book.color}55` }}
                    >
                      {book.badge}
                    </span>
                  )}
                </div>
              ) : (
                <MonographCoverFallback book={book} />
              )}

              {/* Color accent bar */}
              <div
                className="w-10 h-1 rounded-full mb-4 transition-all duration-500 group-hover:w-16"
                style={{ backgroundColor: book.color }}
              />

              {/* Title */}
              <h3 className="font-serif text-xl sm:text-2xl font-light text-white/95 mb-2 leading-snug">
                {book.title}
              </h3>
              <p className="text-sm text-white/50 italic mb-4">{book.subtitle}</p>

              {/* Description */}
              <p className="text-sm text-white/60 leading-relaxed mb-5 font-light flex-1">
                {book.description}
              </p>

              {/* Key Concepts */}
              <div className="flex flex-wrap gap-2 mb-4">
                {book.keyConcepts.map((concept) => (
                  <span
                    key={concept}
                    className="inline-flex items-center justify-center px-3 py-1 text-[10px] font-mono uppercase tracking-wider rounded-full border text-white/65"
                    style={{
                      borderColor: `${book.color}35`,
                      backgroundColor: `${book.color}12`,
                    }}
                  >
                    {concept}
                  </span>
                ))}
              </div>

              {/* Audience */}
              <p className="text-[10px] font-mono tracking-wider text-white/35 uppercase">
                For: {book.audience}
              </p>
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
