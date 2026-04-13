'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import SectionEyebrow from '@/components/ui/SectionEyebrow';
import { useScrollAnimations, useMagneticButtons } from '@/lib/animations';
import { newsItems } from '@/lib/data';

export default function InsightsPage() {
  useScrollAnimations();
  useMagneticButtons();

  return (
    <>
      {/* Page Header */}
      <section className="section pt-40 pb-12">
        <div className="section-container">
          <SectionEyebrow number="05" label="INSIGHTS" />
          <h1 className="reveal-text text-off-white mb-4"
              style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-h1)', lineHeight: 'var(--leading-tight)' }}>
            News &amp; Insights
          </h1>
          <p className="reveal-text text-silver max-w-2xl" style={{ lineHeight: 'var(--leading-relaxed)' }}>
            Industry perspectives, design trends, partner updates, and company milestones.
            Stay informed about the world of premium architecture and design.
          </p>
        </div>
      </section>

      {/* Featured Article */}
      <section className="section pt-0">
        <div className="section-container">
          <Link href="#" className="group block">
            <div className="reveal-image relative aspect-[21/9] overflow-hidden mb-6">
              <Image src={newsItems[0].image} alt={newsItems[0].title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
                <div className="flex items-center gap-4 mb-3">
                  <span className="text-ash text-[11px]" style={{ fontFamily: 'var(--font-mono)' }}>
                    {new Date(newsItems[0].date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                  </span>
                  <span className="text-accent text-[10px] tracking-[0.15em] uppercase px-3 py-1 border border-accent/40"
                        style={{ fontFamily: 'var(--font-body)' }}>
                    {newsItems[0].category}
                  </span>
                </div>
                <h2 className="text-off-white group-hover:text-accent transition-colors max-w-2xl"
                    style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-h2)' }}>
                  {newsItems[0].title}
                </h2>
                <p className="text-silver text-sm mt-3 max-w-xl">{newsItems[0].excerpt}</p>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="section" style={{ background: 'var(--color-void)' }}>
        <div className="section-container">
          <div className="card-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {newsItems.slice(1).map((item) => (
              <article key={item.id} className="card-item group">
                <div className="relative aspect-[16/10] overflow-hidden mb-5">
                  <Image src={item.image} alt={item.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="flex items-center gap-4 mb-3">
                  <span className="text-ash text-[11px]" style={{ fontFamily: 'var(--font-mono)' }}>
                    {new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </span>
                  <span className="text-accent text-[10px] tracking-[0.15em] uppercase"
                        style={{ fontFamily: 'var(--font-body)' }}>
                    {item.category}
                  </span>
                </div>
                <h3 className="text-off-white text-lg mb-2 group-hover:text-accent transition-colors"
                    style={{ fontFamily: 'var(--font-display)' }}>
                  {item.title}
                </h3>
                <p className="text-silver text-sm line-clamp-3 mb-4" style={{ lineHeight: 'var(--leading-normal)' }}>
                  {item.excerpt}
                </p>
                <span className="inline-flex items-center gap-1 text-accent text-[11px] tracking-[0.1em] uppercase group-hover:text-off-white transition-colors"
                      style={{ fontFamily: 'var(--font-body)' }}>
                  Read Article <ArrowRight size={12} className="transform group-hover:translate-x-1 transition-transform" />
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
