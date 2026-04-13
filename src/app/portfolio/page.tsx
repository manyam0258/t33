'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import SectionEyebrow from '@/components/ui/SectionEyebrow';
import Button from '@/components/ui/Button';
import { useScrollAnimations, useMagneticButtons } from '@/lib/animations';
import { projects } from '@/lib/data';

export default function PortfolioPage() {
  useScrollAnimations();
  useMagneticButtons();

  return (
    <>
      {/* Page Header */}
      <section className="section pt-40 pb-12">
        <div className="section-container">
          <SectionEyebrow number="03" label="THE PORTFOLIO" />
          <h1 className="reveal-text text-off-white"
              style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-h1)', lineHeight: 'var(--leading-tight)' }}>
            Projects &amp; Portfolio
          </h1>
        </div>
      </section>

      {/* Project Grid — Masonry-like layout */}
      <section className="section pt-0">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project, i) => {
              // Alternate between tall and wide aspect ratios for masonry feel
              const isWide = i % 3 === 0;
              return (
                <div
                  key={project.id}
                  className={`card-item project-card group relative overflow-hidden ${isWide ? 'md:col-span-2 aspect-[21/9]' : 'aspect-[4/3]'}`}
                  data-cursor="expand"
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="project-card__image object-cover"
                  />
                  <div className="project-card__overlay" />
                  <div className="project-card__meta absolute bottom-0 left-0 right-0 p-6 md:p-8">
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <span className="text-accent text-[10px] tracking-[0.15em] uppercase"
                            style={{ fontFamily: 'var(--font-mono)' }}>
                        {project.clientType}
                      </span>
                      <span className="text-ash text-[10px]">·</span>
                      <span className="text-ash text-[10px]" style={{ fontFamily: 'var(--font-mono)' }}>
                        {project.year}
                      </span>
                    </div>
                    <h3 className="text-off-white mb-1"
                        style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-h3)' }}>
                      {project.title}
                    </h3>
                    <p className="text-silver text-sm mb-2">{project.location}</p>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {project.scope.map(s => (
                        <span key={s} className="text-[9px] tracking-[0.1em] uppercase text-ash border border-iron px-2 py-0.5"
                              style={{ fontFamily: 'var(--font-body)' }}>
                          {s}
                        </span>
                      ))}
                    </div>
                    <p className="text-ash text-sm line-clamp-2 max-w-lg">{project.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Teaser */}
      <section className="section text-center grain-overlay" style={{ background: 'var(--color-void)' }}>
        <div className="section-inner">
          <h2 className="reveal-text text-off-white mb-6"
              style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-h2)', lineHeight: 'var(--leading-tight)' }}>
            Have a Project in Mind?
          </h2>
          <p className="reveal-text text-silver max-w-lg mx-auto mb-10">
            Let&apos;s discuss how our portfolio of world-class brands can elevate your next project.
          </p>
          <div className="fade-in-up">
            <Button href="/contact" variant="primary" size="lg">Start a Conversation</Button>
          </div>
        </div>
      </section>
    </>
  );
}
