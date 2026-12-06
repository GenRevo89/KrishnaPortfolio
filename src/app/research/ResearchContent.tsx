'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import SectionHeader from '@/components/ui/SectionHeader';
import GlassCard from '@/components/ui/GlassCard';
import PagePane from '@/components/ui/PagePane';
import MediaModal from '@/components/ui/MediaModal';
import { DPF_ORDERS, ACADEMIC_ENTRIES, DPFOrder } from '@/data/content';

function FadeSection({
  children,
  className = '',
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.05 });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 18 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function ResearchContent() {
  const [selectedOrder, setSelectedOrder] = useState<DPFOrder | null>(null);

  return (
    <PagePane maxWidth="5xl">
      {/* ─── HERO BANNER ────────────────────────────────────── */}
      <section className="section-padding pt-2 sm:pt-4 pb-0">
        <SectionHeader
          kicker="Research"
          title="The Informational Universe"
          subtitle="A unified framework positing that reality is fundamentally informational — and that agency, meaning, and consciousness emerge at criticality."
        />
      </section>

      {/* ─── THEORY OF INTENTIONALITY ───────────────────────── */}
      <section className="section-padding pt-4 sm:pt-6">
        <FadeSection>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-2 h-2 bg-accent rotate-45 shrink-0" />
            <h2 className="font-serif text-2xl sm:text-3xl font-light text-white/95">
              Theory of Intentionality
            </h2>
          </div>
          <p className="text-sm sm:text-base text-white/60 leading-relaxed max-w-3xl mb-8">
            A 171-page manuscript presenting a unified cosmological, physical, and philosophical
            framework. ToI posits the universe as a fundamental informational process evolving
            toward agency through criticality and phase transitions.
          </p>
        </FadeSection>

        {/* Postulates */}
        <FadeSection delay={0.05}>
          <h3 className="font-mono text-[11px] tracking-[0.2em] uppercase text-accent/80 mb-5">
            Fundamental Postulates
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {[
              {
                num: 'I',
                title: 'Informational Ontology',
                text: 'Reality is fundamentally informational. All entities — matter, energy, space, time — are emergent patterns in an underlying informational substrate.',
              },
              {
                num: 'II',
                title: 'Criticality Attractor',
                text: 'Complex systems with threshold dynamics and dissipation naturally evolve toward the critical state. Criticality is a universal attractor.',
              },
              {
                num: 'III',
                title: 'Phase Transition Genesis',
                text: 'Qualitative novelty — structure, life, mind — arises only at singularities where continuous descriptions break down.',
              },
              {
                num: 'IV',
                title: 'Chimeric Phase Creativity',
                text: 'The edge of chaos is the locus of creativity, maintained by Gödelian dynamics that prevent equilibrium and generate power laws.',
              },
              {
                num: 'V',
                title: 'Intentionality Emergence',
                text: 'At sufficient criticality, Intentionality emerges as a comparable contribution to dynamics alongside traditional causality.',
              },
            ].map((p, i) => (
              <GlassCard key={p.num} delay={0.04 * i} accentColor="#3DD8B0" flat>
                <div className="flex items-start gap-4">
                  <span className="font-serif text-2xl text-accent/55 font-light mt-0.5 shrink-0">
                    {p.num}
                  </span>
                  <div className="min-w-0">
                    <h4 className="text-white/90 font-medium mb-2.5">{p.title}</h4>
                    <p className="text-sm text-white/55 leading-relaxed font-light">
                      {p.text}
                    </p>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </FadeSection>

        {/* Master Equations */}
        <FadeSection delay={0.05} className="mt-12 sm:mt-16">
          <h3 className="font-mono text-[11px] tracking-[0.2em] uppercase text-accent/80 mb-5">
            Master Equations
          </h3>
          <div className="space-y-4">
            {[
              {
                label: 'Information Conservation',
                eq: 'd/dt ( Φ + Σ + I_matter ) = 0',
                desc: 'Total cosmic information is conserved; evolution transforms Pure Information into Structured Information.',
              },
              {
                label: 'Intentionality Emergence',
                eq: 'I(S) = θ(ξ − ξ_c) · ∇_goal F[S]',
                desc: 'Intentionality emerges when correlation length ξ exceeds threshold ξ_c.',
              },
              {
                label: 'Causal-Intentional Balance',
                eq: 'dS/dt = (1 − α)C(S) + α·I(S)',
                desc: 'System trajectory is a weighted sum of causation C and purposeful intentionality I.',
              },
              {
                label: 'The Gödelian Engine',
                eq: 'dG/dt = ε Σ_k λ_k |G_k⟩⟨G_k| · ρ_system',
                desc: 'Ensures the system remains incomplete and exploratory, preventing equilibrium.',
              },
            ].map((eq, i) => (
              <GlassCard key={eq.label} delay={0.04 * i} accentColor="#22D3EE" flat>
                <div className="flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-6">
                  <div className="shrink-0 max-w-full">
                    <span className="block font-mono text-[10px] tracking-wider uppercase text-accent/70 mb-2">
                      {eq.label}
                    </span>
                    <div className="font-mono text-xs sm:text-sm md:text-base text-white/90 bg-accent/[0.06] border border-accent/20 rounded-xl px-4 py-2.5 overflow-x-auto max-w-full whitespace-nowrap">
                      {eq.eq}
                    </div>
                  </div>
                  <p className="text-sm text-white/55 leading-relaxed font-light">
                    {eq.desc}
                  </p>
                </div>
              </GlassCard>
            ))}
          </div>
        </FadeSection>

        {/* Dark Sector */}
        <FadeSection delay={0.05} className="mt-12 sm:mt-16">
          <h3 className="font-mono text-[11px] tracking-[0.2em] uppercase text-accent/80 mb-5">
            The Informational Dark Sector
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <GlassCard glow flat accentColor="#8B5CF6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-3 h-3 rounded-full bg-gradient-to-br from-indigo-400 to-violet-600 shrink-0" />
                <h4 className="text-white/90 font-medium">Dark Energy as Pure Information (Φ)</h4>
              </div>
              <p className="text-sm text-white/55 leading-relaxed font-light">
                The unstructured potential of the vacuum. Represents the possibility space of the
                universe and drives expansion by creating new informational capacity.
              </p>
            </GlassCard>
            <GlassCard glow flat accentColor="#F59E0B">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-3 h-3 rounded-full bg-gradient-to-br from-amber-400 to-orange-600 shrink-0" />
                <h4 className="text-white/90 font-medium">Dark Matter as Primitive Information (Σ)</h4>
              </div>
              <p className="text-sm text-white/55 leading-relaxed font-light">
                The structured, correlated memory of cosmic history. Acts as informational
                scaffolding that directs the formation of visible structure.
              </p>
            </GlassCard>
          </div>
        </FadeSection>
      </section>

      {/* ─── DYNAMIC PHENOMENOLOGY FRAMEWORK ────────────────── */}
      <section className="section-padding border-t border-white/[0.06]">
        <FadeSection>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-2 h-2 bg-[#EC4899] rotate-45 shrink-0" />
            <h2 className="font-serif text-2xl sm:text-3xl font-light text-white/95">
              Dynamic Phenomenology
            </h2>
          </div>
          <p className="text-sm sm:text-base text-white/60 leading-relaxed max-w-3xl mb-8 sm:mb-10">
            A nine-order architecture mapping kinematic derivatives to philosophical, mathematical,
            and operational domains. Serves as the binding corporate constitution for BasaltHQ Inc.
          </p>
        </FadeSection>

        {/* Nine Orders */}
        <div className="space-y-4 sm:space-y-5">
          {DPF_ORDERS.map((order, i) => (
            <GlassCard
              key={order.order}
              delay={0.03 * i}
              accentColor="#EC4899"
              className="group"
              onClick={() => setSelectedOrder(order)}
              flat
            >
              <div className="flex flex-col md:flex-row gap-5 md:gap-8">
                {/* Order number */}
                <div className="shrink-0 flex md:flex-col items-baseline md:items-start gap-3 md:gap-1.5">
                  <span className="font-serif text-3xl sm:text-4xl md:text-5xl text-accent/45 font-light leading-none">
                    {order.order}
                  </span>
                  <span className="font-mono text-[10px] tracking-wider uppercase text-white/40">
                    {order.derivative}
                  </span>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5 sm:gap-3.5 mb-2.5">
                    <h3 className="text-lg sm:text-xl md:text-2xl text-white/95 font-medium tracking-wide">
                      {order.name}
                    </h3>
                    {order.japanese && (
                      <span className="text-lg sm:text-xl font-serif text-accent/75 font-light">
                        {order.japanese}
                      </span>
                    )}
                    <span className="inline-flex items-center justify-center px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest border border-accent/25 text-accent/85 bg-accent/10 sm:ml-auto md:ml-0">
                      {order.theme}
                    </span>
                  </div>
                  <p className="text-sm sm:text-base text-white/65 leading-relaxed italic mb-3">
                    &ldquo;{order.philosophy}&rdquo;
                  </p>
                  <p className="text-sm text-white/55 leading-relaxed font-light">
                    {order.principle}
                  </p>
                </div>

                {/* Note image */}
                {order.image && (
                  <div className="shrink-0 w-full h-44 sm:w-32 sm:h-32 md:w-36 md:h-36 rounded-xl overflow-hidden border border-white/10 opacity-85 group-hover:opacity-100 transition-all duration-500 shadow-lg">
                    <img
                      src={order.image}
                      alt={`${order.name} notes`}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                )}
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* ─── RESERVOIR COMPUTER ─────────────────────────────── */}
      <section className="section-padding border-t border-white/[0.06]">
        <FadeSection>
          <div className="flex items-center gap-3 mb-5">
            <div className="w-2 h-2 bg-[#F59E0B] rotate-45 shrink-0" />
            <h2 className="font-serif text-2xl sm:text-3xl font-light text-white/95">
              Microtubule Cymatic Analog Reservoir Computer
            </h2>
          </div>
        </FadeSection>

        <GlassCard delay={0.05} glow flat accentColor="#F59E0B">
          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <span className="inline-flex items-center justify-center px-3 py-1.5 rounded-lg text-[10px] font-mono uppercase tracking-wider bg-[#F59E0B]/15 text-[#F59E0B] border border-[#F59E0B]/30">
              DoD Grant
            </span>
            <span className="inline-flex items-center justify-center px-3 py-1.5 rounded-lg text-[10px] font-mono uppercase tracking-wider bg-accent/15 text-accent border border-accent/30">
              Active Research
            </span>
          </div>
          <p className="text-sm sm:text-base text-white/65 leading-relaxed mb-6 max-w-3xl font-light">
            A novel unconventional computing architecture inspired by biological cytoskeletal
            dynamics. This project bridges Mechanical Engineering and Neuroscience, positing that
            the brain&apos;s information processing may rely on cymatic resonance within the
            microtubule network.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
            {[
              { label: 'Domain', value: 'Unconventional Computing / Reservoir Computing' },
              { label: 'Foundation', value: 'Synchronization Theory & Chaos Theory' },
              { label: 'Status', value: 'Simulation → Physical Prototype' },
            ].map((item) => (
              <div
                key={item.label}
                className="p-4 rounded-xl bg-white/[0.025] border border-white/[0.06]"
              >
                <span className="font-mono text-[10px] tracking-wider uppercase text-white/35 block mb-1.5">
                  {item.label}
                </span>
                <span className="text-sm text-white/80 font-light">{item.value}</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </section>

      {/* ─── PUBLICATIONS & PRESENTATIONS ───────────────────── */}
      <section className="section-padding border-t border-white/[0.06] pb-2">
        <FadeSection>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-2 h-2 bg-[#0EA5E9] rotate-45 shrink-0" />
            <h2 className="font-serif text-2xl sm:text-3xl font-light text-white/95">
              Academic Publications &amp; Presentations
            </h2>
          </div>
        </FadeSection>

        <div className="space-y-4">
          {ACADEMIC_ENTRIES.map((entry, i) => (
            <GlassCard
              key={entry.title}
              delay={0.04 * i}
              accentColor={entry.type === 'publication' ? '#F59E0B' : '#0EA5E9'}
              flat
            >
              <div className="flex flex-col">
                <div className="flex flex-wrap items-center gap-2.5 mb-2.5">
                  <span
                    className={`px-3 py-1 rounded-md text-[10px] font-mono uppercase tracking-wider border ${
                      entry.type === 'publication'
                        ? 'bg-[#F59E0B]/15 text-[#F59E0B] border-[#F59E0B]/30'
                        : entry.type === 'lecture'
                        ? 'bg-accent/15 text-accent border-accent/30'
                        : 'bg-white/[0.04] text-white/55 border-white/10'
                    }`}
                  >
                    {entry.type}
                  </span>
                  {entry.highlightMetric && (
                    <span className="px-3 py-1 rounded-md text-[10px] font-mono uppercase tracking-wider bg-accent/15 text-accent border border-accent/35">
                      {entry.highlightMetric}
                    </span>
                  )}
                  <span className="font-mono text-[11px] text-white/40">{entry.date}</span>
                </div>
                <h3
                  className={`text-base sm:text-lg font-medium mb-1.5 ${
                    entry.type === 'publication' ? 'text-[#FBBF24]' : 'text-white/90'
                  }`}
                >
                  {entry.title}
                </h3>
                {entry.authors && (
                  <p className="text-xs text-white/45 font-mono mb-1.5">{entry.authors}</p>
                )}
                <p className="text-sm text-white/50 italic">{entry.venue}</p>
                {entry.description && (
                  <p className="mt-2.5 text-sm text-white/60 leading-relaxed font-light">
                    {entry.description}
                  </p>
                )}
                {(entry.link || entry.doi || entry.pdfUrl) && (
                  <div className="mt-3.5 flex flex-wrap items-center gap-4">
                    {(entry.link || entry.doi) && (
                      <a
                        href={entry.link || `https://doi.org/${entry.doi}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-accent/85 hover:text-accent transition-colors"
                      >
                        {entry.venue.includes('engrXiv')
                          ? `Read on engrXiv (${entry.downloads} Downloads) ↗`
                          : entry.link
                          ? 'View Publication ↗'
                          : `DOI: ${entry.doi} ↗`}
                      </a>
                    )}
                    {entry.pdfUrl && (
                      <a
                        href={entry.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-white/60 hover:text-white transition-colors"
                      >
                        Direct PDF ↗
                      </a>
                    )}
                    {entry.doi && (
                      <span className="font-mono text-[11px] text-white/35">
                        DOI: {entry.doi}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* DPF Detail Modal */}
      {selectedOrder && (
        <MediaModal
          isOpen={!!selectedOrder}
          onClose={() => setSelectedOrder(null)}
          title={`Order ${selectedOrder.order}: ${selectedOrder.name}`}
          subtitle={`${selectedOrder.derivative} — ${selectedOrder.theme}`}
          description={selectedOrder.principle}
          details={[
            `Philosophy: ${selectedOrder.philosophy}`,
            `Practical: ${selectedOrder.practical}`,
          ]}
          media={selectedOrder.image ? [{ type: 'image' as const, src: selectedOrder.image }] : []}
          color="#EC4899"
        />
      )}
    </PagePane>
  );
}
