'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import SectionHeader from '@/components/ui/SectionHeader';
import GlassCard from '@/components/ui/GlassCard';
import TimelineEntry from '@/components/ui/TimelineEntry';
import PagePane from '@/components/ui/PagePane';
import { EDUCATION, SKILLS } from '@/data/content';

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

export default function AboutContent() {
  return (
    <PagePane maxWidth="6xl">
      <section className="section-padding pt-2 sm:pt-4 pb-0">
        <SectionHeader
          kicker="About"
          title="Krishna Patel"
          subtitle="Polymathic serial entrepreneur and published author operating at the intersection of technology, biology, and human systems."
        />
      </section>

      {/* ─── BIO ────────────────────────────────────────────── */}
      <section className="section-padding pt-4 sm:pt-6">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Main bio */}
          <div className="lg:col-span-3">
            <FadeSection>
              <div className="space-y-5 text-sm sm:text-base text-white/65 leading-relaxed font-light">
                <p>
                  Based in Ponderosa, New Mexico, Krishna Patel brings dual expertise in the
                  sciences and the humanities to every venture. With{' '}
                  <span className="text-white/95 font-normal">Summa Cum Laude</span> degrees in
                  both <span className="text-accent">Biochemistry</span> and{' '}
                  <span className="text-accent">English Studies</span> from the University of New
                  Mexico — graduating at the top of both classes independently — his work defies
                  disciplinary boundaries.
                </p>
                <p>
                  He pursued an interdisciplinary{' '}
                  <span className="text-white/95 font-normal">
                    PhD in Mechanical Engineering and Neuroscience
                  </span>{' '}
                  at UNM, researching reservoir computing, synchronization, and chaos theory. This
                  work culminated in the design of the{' '}
                  <span className="text-[#F5A623]">
                    Microtubule Cymatic Analog Reservoir Computer
                  </span>
                  , initially supported by a Department of Defense grant.
                </p>
                <p>
                  He is published in{' '}
                  <span className="text-white/95 italic">Current Biology</span> (2024) for
                  research on stem cell-specific ecdysone signaling and Drosophila sleep
                  homeostasis, and on{' '}
                  <a
                    href="https://engrxiv.org/preprint/view/4530"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent hover:underline underline-offset-4"
                  >
                    engrXiv
                  </a>{' '}
                  for <span className="italic text-white/90">The Master Work Function</span> (427
                  downloads). He is the author of{' '}
                  <span className="text-white/95 font-normal">twenty-four books</span> spanning
                  economics, complex systems, phenomenology, literary fiction, historical mystery,
                  verse epics, and illustrated children&apos;s literature.
                </p>
                <p>
                  As Founder and Chairman of <span className="text-accent">BasaltHQ</span>, he
                  builds production-grade AI agent systems including multi-agent architectures
                  using Microsoft AutoGen, real-time voice AI via WebRTC, and post-quantum security
                  infrastructure through <span className="text-white/95">BasaltAegis</span>. The
                  suite spans eight enterprise applications alongside{' '}
                  <span className="text-white/95">LuminaPMS + Companion</span>, a dual-mode
                  hospitality operating platform for independent and franchised hotels.
                </p>
                <p>
                  His theoretical work — the{' '}
                  <span className="text-white/95 font-normal">Theory of Intentionality</span> —
                  presents a unified cosmological framework positing the universe as a fundamental
                  informational process. The{' '}
                  <span className="text-white/95 font-normal">
                    Dynamic Phenomenology Framework
                  </span>{' '}
                  serves as the binding corporate constitution for BasaltHQ, codified in its
                  Certificate of Incorporation and Bylaws.
                </p>
              </div>
            </FadeSection>
          </div>

          {/* Sidebar: Quick facts + Awards */}
          <div className="lg:col-span-2 space-y-5">
            <FadeSection delay={0.08}>
              <GlassCard hover={false} flat>
                <h2 className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#F5A623]/80 mb-5">
                  At a Glance
                </h2>
                <div className="space-y-4">
                  {[
                    { label: 'Location', value: 'Ponderosa, New Mexico' },
                    {
                      label: 'Email',
                      value: 'krishnapatel@mac.com',
                      href: 'mailto:krishnapatel@mac.com',
                    },
                    {
                      label: 'LinkedIn',
                      value: 'krishna-patel-89039120',
                      href: 'https://www.linkedin.com/in/krishna-patel-89039120/',
                    },
                    {
                      label: 'GitHub',
                      value: 'GenRevo89',
                      href: 'https://github.com/GenRevo89',
                    },
                    { label: 'Publications', value: '24 Books · Current Biology · engrXiv (427 dl)' },
                    { label: 'Ventures Founded', value: '15+' },
                    { label: 'Clearance', value: 'US Citizen, Clearance Eligible' },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 pb-3 border-b border-white/[0.05] last:border-b-0 last:pb-0"
                    >
                      <span className="font-mono text-[10px] tracking-wider uppercase text-white/35 shrink-0">
                        {item.label}
                      </span>
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.href.startsWith('mailto:') ? undefined : '_blank'}
                          rel={item.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                          className="text-sm text-accent/85 hover:text-accent transition-colors break-all sm:text-right"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <span className="text-sm text-white/75 sm:text-right">{item.value}</span>
                      )}
                    </div>
                  ))}
                </div>
              </GlassCard>
            </FadeSection>

            <FadeSection delay={0.14}>
              <GlassCard hover={false} glow flat accentColor="#F5A623">
                <h2 className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#F5A623]/85 mb-4">
                  Awards &amp; Honors
                </h2>
                <div className="space-y-3">
                  {[
                    'Summa Cum Laude — Biochemistry (UNM)',
                    'Summa Cum Laude — English Studies (UNM)',
                    'Richard B. Loftfield Award',
                    'Elsie & James Demas Scholarship',
                    'Top of Graduating Class (×2)',
                  ].map((award) => (
                    <div
                      key={award}
                      className="flex items-start gap-2.5 text-sm text-white/65 font-light"
                    >
                      <span className="text-[#F5A623]/75 mt-1 shrink-0 text-[9px]">◆</span>
                      <span>{award}</span>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </FadeSection>
          </div>
        </div>
      </section>

      {/* ─── EDUCATION ──────────────────────────────────────── */}
      <section className="section-padding border-t border-white/[0.06]">
        <FadeSection>
          <h2 className="font-mono text-xs tracking-[0.2em] uppercase text-[#F5A623]/80 mb-8">
            Education
          </h2>
        </FadeSection>

        <div className="max-w-2xl">
          {EDUCATION.map((edu, i) => (
            <TimelineEntry
              key={edu.degree}
              year={edu.year || ''}
              title={edu.degree}
              subtitle={`${edu.institution} — ${edu.location}`}
              description={
                edu.description || (edu.honors ? edu.honors.join(' · ') : '')
              }
              tags={edu.honors?.map((h) => (h.includes('Summa') ? '★ ' + h : h))}
              accent={edu.honors?.some((h) => h.includes('Summa'))}
              delay={0.04 * i}
            />
          ))}
        </div>
      </section>

      {/* ─── SKILLS ─────────────────────────────────────────── */}
      <section className="section-padding border-t border-white/[0.06]">
        <FadeSection>
          <h2 className="font-mono text-xs tracking-[0.2em] uppercase text-[#F5A623]/80 mb-8">
            Technical Skills
          </h2>
        </FadeSection>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {SKILLS.map((category, i) => (
            <GlassCard key={category.name} delay={0.05 * i} accentColor="#F5A623" flat>
              <h3 className="text-base font-medium text-white/90 mb-5">{category.name}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center justify-center px-3 py-1.5 text-xs font-light rounded-lg border border-white/[0.08] bg-white/[0.025] text-white/65 hover:border-[#F5A623]/40 hover:text-white transition-all duration-200 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* ─── COMMUNITY ──────────────────────────────────────── */}
      <section className="section-padding border-t border-white/[0.06]">
        <FadeSection>
          <h2 className="font-mono text-xs tracking-[0.2em] uppercase text-[#F5A623]/80 mb-8">
            Community &amp; Service
          </h2>
        </FadeSection>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          <GlassCard delay={0.05} accentColor="#3DD8B0" flat>
            <h3 className="text-base font-medium text-white/90 mb-2">
              Southwest Environmental Education Cooperative
            </h3>
            <p className="text-xs text-accent/80 mb-3">Advisory Board &amp; Digital Media</p>
            <p className="text-sm text-white/55 leading-relaxed font-light">
              Regional strategy for environmental literacy and digital media outreach.
            </p>
          </GlassCard>
          <GlassCard delay={0.1} accentColor="#F5A623" flat>
            <h3 className="text-base font-medium text-white/90 mb-2">India Day Albuquerque</h3>
            <p className="text-xs text-[#F5A623]/80 mb-3">Co-Founder / Operations</p>
            <p className="text-sm text-white/55 leading-relaxed font-light">
              Built operational foundation for annual Indian Independence Day celebration.
              Designed sponsorship packets and raised community funding.
            </p>
          </GlassCard>
        </div>
      </section>

      {/* ─── CLOSING STATEMENT ──────────────────────────────── */}
      <section className="section-padding pb-2">
        <div className="w-full max-w-3xl mx-auto flex flex-col items-center text-center">
          <FadeSection className="w-full flex flex-col items-center justify-center text-center">
            <div className="w-2/3 accent-line mb-8" />
            <blockquote className="w-full font-serif text-lg sm:text-xl md:text-2xl font-light text-white/65 leading-relaxed italic text-center px-2">
              &ldquo;Bringing dual expertise in biochemistry and the humanities to create solutions
              that are both technically rigorous and deeply human-centered.&rdquo;
            </blockquote>
            <div className="w-full mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href="mailto:krishnapatel@mac.com"
                className="px-6 py-3 rounded-xl border border-accent/40 bg-accent/10 text-accent text-sm font-light tracking-wide hover:bg-accent/20 hover:border-accent/65 transition-all duration-300"
              >
                Get in Touch
              </a>
              <a
                href="https://www.linkedin.com/in/krishna-patel-89039120/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl border border-white/10 bg-white/[0.02] text-white/65 text-sm font-light tracking-wide hover:text-white hover:border-white/25 hover:bg-white/[0.05] transition-all duration-300"
              >
                LinkedIn ↗
              </a>
            </div>
            <div className="w-2/3 accent-line mt-8" />
          </FadeSection>
        </div>
      </section>
    </PagePane>
  );
}
