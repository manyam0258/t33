'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowRight, ExternalLink } from 'lucide-react';
import SectionEyebrow from '@/components/ui/SectionEyebrow';
import Button from '@/components/ui/Button';
import { useScrollAnimations, useMagneticButtons } from '@/lib/animations';
import { partners, type Partner } from '@/lib/data';

const filterCategories = ['All', 'Furniture', 'Materials', 'Lighting', 'Hardware', 'Outdoor'] as const;

export default function PartnersPage() {
  const [activeFilter, setActiveFilter] = useState<string>('All');

  useScrollAnimations();
  useMagneticButtons();

  const filteredPartners = activeFilter === 'All'
    ? partners
    : partners.filter(p => p.category === activeFilter);

  return (
    <>
      {/* Page Header */}
      <section className="section pt-40 pb-12">
        <div className="section-container">
          <SectionEyebrow number="02" label="OUR PARTNERS" />
          <h1 className="reveal-text text-off-white mb-4"
              style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-h1)', lineHeight: 'var(--leading-tight)' }}>
            Strategic Partners
          </h1>
          <p className="reveal-text text-silver max-w-2xl" style={{ lineHeight: 'var(--leading-relaxed)' }}>
            We represent the world&apos;s most prestigious design brands. Every partnership is built on
            shared values of quality, innovation, and an uncompromising pursuit of excellence.
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="sticky top-[60px] z-50 glass-surface"
               style={{ padding: '1rem var(--section-padding-x)' }}>
        <div className="section-container flex flex-wrap items-center gap-3">
          {filterCategories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2 text-[11px] tracking-[0.15em] uppercase transition-all duration-300 border ${
                activeFilter === cat
                  ? 'bg-accent text-black border-accent'
                  : 'text-silver border-iron hover:border-accent hover:text-accent'
              }`}
              style={{ fontFamily: 'var(--font-body)' }}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Partner Grid */}
      <section className="section">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredPartners.map((partner) => (
              <PartnerCard key={partner.id} partner={partner} />
            ))}
          </div>
          {filteredPartners.length === 0 && (
            <div className="text-center py-20">
              <p className="text-ash text-lg">No partners found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Contact Teaser */}
      <section className="section text-center grain-overlay" style={{ background: 'var(--color-void)' }}>
        <div className="section-inner">
          <h2 className="reveal-text text-off-white mb-6"
              style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-h2)', lineHeight: 'var(--leading-tight)' }}>
            Become a Partner
          </h2>
          <p className="reveal-text text-silver max-w-lg mx-auto mb-10">
            Interested in joining our portfolio? We&apos;re always looking for exceptional brands
            that share our commitment to excellence.
          </p>
          <div className="fade-in-up">
            <Button href="/contact" variant="primary" size="lg">Get in Touch</Button>
          </div>
        </div>
      </section>
    </>
  );
}

function PartnerCard({ partner }: { partner: Partner }) {
  return (
    <div className="group filter-fade" data-category={partner.category.toLowerCase()}>
      <div className="relative aspect-[4/3] overflow-hidden mb-4">
        <Image src={partner.image} alt={partner.name} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
        <div className="absolute top-3 right-3">
          <span className="glass-surface px-3 py-1 text-[9px] tracking-[0.15em] uppercase text-accent"
                style={{ fontFamily: 'var(--font-body)' }}>
            Official Partner
          </span>
        </div>
        <div className="project-card__overlay" />
      </div>
      <h3 className="text-off-white text-lg mb-1 group-hover:text-accent transition-colors"
          style={{ fontFamily: 'var(--font-display)' }}>
        {partner.name}
      </h3>
      <p className="text-accent text-[11px] tracking-[0.1em] uppercase mb-2"
         style={{ fontFamily: 'var(--font-mono)' }}>
        {partner.origin}
      </p>
      <p className="text-silver text-sm mb-3 line-clamp-2" style={{ lineHeight: 'var(--leading-normal)' }}>
        {partner.description}
      </p>
      <span className="inline-flex items-center gap-1 text-accent text-[11px] tracking-[0.1em] uppercase group-hover:text-off-white transition-colors"
            style={{ fontFamily: 'var(--font-body)' }}>
        View Collection <ArrowRight size={12} className="transform group-hover:translate-x-1 transition-transform" />
      </span>
    </div>
  );
}
