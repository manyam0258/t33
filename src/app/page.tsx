'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowDown } from 'lucide-react';
import SectionEyebrow from '@/components/ui/SectionEyebrow';
import Button from '@/components/ui/Button';
import { useScrollAnimations, useMagneticButtons } from '@/lib/animations';
import { partners, projects, newsItems } from '@/lib/data';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { number: 12, suffix: '+', label: 'Years of Excellence' },
  { number: 200, suffix: '+', label: 'Projects Delivered' },
  { number: 30, suffix: '+', label: 'Global Partner Brands' },
  { number: 500, suffix: '+', label: 'Satisfied Clients' },
];

const categories = [
  { name: 'Luxury Furniture', image: '/images/categories/furniture.png', href: '/partners?cat=furniture' },
  { name: 'Surface Materials', image: '/images/categories/materials.png', href: '/partners?cat=materials' },
  { name: 'Lighting & Ambience', image: '/images/categories/lighting.png', href: '/partners?cat=lighting' },
  { name: 'Architectural Hardware', image: '/images/categories/hardware.png', href: '/partners?cat=hardware' },
];

export default function HomePage() {
  const heroRef = useRef<HTMLElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  useScrollAnimations();
  useMagneticButtons();

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero text animation
      const tl = gsap.timeline({ delay: 0.3 });

      tl.from('.hero-eyebrow', { y: 20, opacity: 0, duration: 0.8, ease: 'power3.out' })
        .from('.hero-heading', { y: 60, opacity: 0, duration: 1.2, ease: 'power3.out' }, '-=0.4')
        .from('.hero-sub', { y: 30, opacity: 0, duration: 0.8, ease: 'power3.out' }, '-=0.6')
        .from('.hero-cta', { y: 20, opacity: 0, stagger: 0.1, duration: 0.6, ease: 'power3.out' }, '-=0.4')
        .from('.scroll-indicator', { opacity: 0, duration: 0.6 }, '-=0.2');

      // Hide scroll indicator after first scroll
      ScrollTrigger.create({
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        onLeave: () => {
          gsap.to('.scroll-indicator', { opacity: 0, duration: 0.3 });
        },
        onEnterBack: () => {
          gsap.to('.scroll-indicator', { opacity: 1, duration: 0.3 });
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero/hero-bg.png"
            alt="T33 Enterprises luxury showroom"
            fill
            className="object-cover"
            priority
            quality={90}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/30" />
        </div>

        {/* Hero content */}
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <p className="hero-eyebrow text-accent uppercase tracking-[0.3em] mb-6"
             style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-label)' }}>
            Hyderabad&apos;s Pinnacle of Industrial Trade
          </p>
          <h1 className="hero-heading text-off-white mb-6"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'var(--text-hero)',
                lineHeight: 'var(--leading-tight)',
                letterSpacing: 'var(--tracking-tight)',
              }}>
            Where Architecture<br />Meets Excellence.
          </h1>
          <p className="hero-sub text-silver max-w-lg mx-auto mb-10"
             style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', lineHeight: 'var(--leading-normal)' }}>
            T33 Enterprises LLP connects discerning architects, designers, and
            developers with the world&apos;s finest material and furniture brands.
          </p>
          <div className="hero-cta flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href="/portfolio" variant="outline" size="md">Explore Portfolio</Button>
            <Link href="/partners" className="hero-cta text-accent flex items-center gap-2 text-sm tracking-[0.1em] uppercase hover:text-off-white transition-colors"
                  style={{ fontFamily: 'var(--font-body)' }}>
              Our Partners <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div ref={scrollIndicatorRef} className="scroll-indicator absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
          <span className="text-ash text-[10px] tracking-[0.3em] uppercase"
                style={{ fontFamily: 'var(--font-mono)' }}>Scroll</span>
          <div className="scroll-indicator-line w-px h-8 bg-accent" />
          <ArrowDown size={14} className="text-accent animate-bounce" />
        </div>
      </section>

      {/* ===== STATS BAR ===== */}
      <section className="relative" style={{ background: 'var(--color-void)' }}>
        <div className="w-full h-px bg-accent" />
        <div className="section-container grid grid-cols-2 md:grid-cols-4 gap-8"
             style={{ padding: 'clamp(2.5rem, 5vw, 4rem) var(--section-padding-x)' }}>
          {stats.map((stat, i) => (
            <div key={i} className="text-center fade-in-up">
              <div className="flex items-baseline justify-center gap-1">
                <span className="text-off-white"
                      data-count={stat.number}
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
                        fontWeight: 300,
                        lineHeight: 1,
                      }}>
                  0
                </span>
                <span className="text-accent" style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.5rem, 3vw, 2.5rem)' }}>
                  {stat.suffix}
                </span>
              </div>
              <p className="text-ash text-[11px] tracking-[0.2em] uppercase mt-3"
                 style={{ fontFamily: 'var(--font-body)' }}>
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== PHILOSOPHY SECTION ===== */}
      <section className="section grain-overlay">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-3">
              <SectionEyebrow number="01" label="OUR STORY" />
              <h2 className="reveal-text mb-8"
                  style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-h2)', letterSpacing: 'var(--tracking-normal)' }}>
                A Legacy of Refined Commerce
              </h2>
              <p className="reveal-text text-silver mb-6" style={{ lineHeight: 'var(--leading-relaxed)' }}>
                For over a decade, T33 Enterprises LLP has served as the definitive bridge between
                the world&apos;s most prestigious design houses and India&apos;s most ambitious
                architectural projects. From our base in Hyderabad&apos;s Jubilee Hills, we curate
                collections that transform spaces from ordinary to extraordinary.
              </p>
              <p className="reveal-text text-silver" style={{ lineHeight: 'var(--leading-relaxed)' }}>
                Every partnership we forge, every material we source, and every project we contribute
                to reflects our unwavering commitment to quality without compromise. We don&apos;t
                merely supply—we consult, curate, and deliver excellence.
              </p>
              {/* Pull Quote */}
              <blockquote className="reveal-text mt-10 pl-6 border-l-2 border-accent">
                <p className="text-accent italic"
                   style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.25rem, 2vw, 1.75rem)', lineHeight: 1.4 }}>
                  &ldquo;We curate the extraordinary for those who demand nothing less.&rdquo;
                </p>
              </blockquote>
            </div>
            <div className="lg:col-span-2">
              <div className="reveal-image relative aspect-[3/4] overflow-hidden" data-parallax="0.2">
                <Image
                  src="/images/about/philosophy.png"
                  alt="T33 Enterprises architectural interior"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FEATURED CATEGORIES ===== */}
      <section className="section" style={{ background: 'var(--color-void)' }}>
        <div className="section-container">
          <SectionEyebrow number="02" label="OUR PARTNERS" />
          <h2 className="reveal-text mb-12"
              style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-h2)' }}>
            Curated Collections
          </h2>
          <div className="card-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.map((cat, i) => (
              <Link key={i} href={cat.href} className="card-item project-card group relative aspect-[3/4] overflow-hidden block" data-cursor="expand">
                <Image src={cat.image} alt={cat.name} fill className="project-card__image object-cover" />
                <div className="project-card__overlay" />
                <div className="project-card__meta absolute bottom-0 left-0 right-0 p-6">
                  <span className="text-accent text-[10px] tracking-[0.2em] uppercase mb-2 block"
                        style={{ fontFamily: 'var(--font-mono)' }}>
                    Collection
                  </span>
                  <h3 className="text-off-white text-xl" style={{ fontFamily: 'var(--font-display)' }}>
                    {cat.name}
                  </h3>
                  <ArrowRight size={16} className="text-accent mt-3 transform group-hover:translate-x-2 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PARTNER MARQUEE ===== */}
      <section className="section overflow-hidden" style={{ background: 'var(--color-black)', padding: 'clamp(3rem, 6vw, 6rem) 0' }}>
        <div className="section-container mb-10" style={{ padding: '0 var(--section-padding-x)' }}>
          <SectionEyebrow number="03" label="TRUSTED PARTNERS" />
          <h2 className="reveal-text"
              style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-h3)' }}>
            Trusted Worldwide. Chosen for Excellence.
          </h2>
        </div>
        <div className="relative overflow-hidden">
          <div className="marquee-track py-6 items-center">
            {[...partners.filter(p => p.featured), ...partners.filter(p => p.featured)].map((partner, i) => (
              <div key={i} className="flex-shrink-0 flex items-center justify-center h-12 min-w-[160px] px-4">
                <span className="partner-logo text-silver text-lg tracking-[0.1em] whitespace-nowrap font-light hover:text-accent transition-colors"
                      style={{ fontFamily: 'var(--font-display)' }}>
                  {partner.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURED PROJECT ===== */}
      <section className="section grain-overlay">
        <div className="section-container">
          <SectionEyebrow number="04" label="THE PORTFOLIO" />
          {/* Featured project hero */}
          <div className="reveal-image relative aspect-[21/9] overflow-hidden mb-6">
            <Image
              src={projects[0].image}
              alt={projects[0].title}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
              <div className="glass-surface inline-block p-6 md:p-8 max-w-lg">
                <span className="text-accent text-[10px] tracking-[0.2em] uppercase mb-2 block"
                      style={{ fontFamily: 'var(--font-mono)' }}>
                  Featured Project
                </span>
                <h3 className="text-off-white mb-2"
                    style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-h3)' }}>
                  {projects[0].title}
                </h3>
                <p className="text-silver text-sm mb-1">{projects[0].location} · {projects[0].year}</p>
                <p className="text-ash text-sm mb-4 line-clamp-2">{projects[0].description}</p>
                <Link href="/portfolio" className="text-accent text-[11px] tracking-[0.15em] uppercase flex items-center gap-2 hover:text-off-white transition-colors"
                      style={{ fontFamily: 'var(--font-body)' }}>
                  View Project <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>

          {/* 3-column project grid */}
          <div className="card-grid grid grid-cols-1 md:grid-cols-3 gap-4">
            {projects.filter(p => p.featured).slice(0, 3).map((project) => (
              <Link key={project.id} href="/portfolio" className="card-item project-card group relative aspect-[4/3] overflow-hidden block">
                <Image src={project.image} alt={project.title} fill className="project-card__image object-cover" />
                <div className="project-card__overlay" />
                <div className="project-card__meta absolute bottom-0 left-0 right-0 p-5">
                  <span className="text-accent text-[10px] tracking-[0.15em] uppercase"
                        style={{ fontFamily: 'var(--font-mono)' }}>
                    {project.clientType}
                  </span>
                  <h4 className="text-off-white text-lg mt-1" style={{ fontFamily: 'var(--font-display)' }}>
                    {project.title}
                  </h4>
                  <p className="text-ash text-xs mt-1">{project.location} · {project.year}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== NEWS PREVIEW ===== */}
      <section className="section" style={{ background: 'var(--color-void)' }}>
        <div className="section-container">
          <div className="flex items-end justify-between mb-12">
            <div>
              <SectionEyebrow number="05" label="INSIGHTS" />
              <h2 className="reveal-text"
                  style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-h2)' }}>
                Latest Insights
              </h2>
            </div>
            <Link href="/insights" className="hidden md:flex items-center gap-2 text-accent text-[11px] tracking-[0.15em] uppercase hover:text-off-white transition-colors"
                  style={{ fontFamily: 'var(--font-body)' }}>
              All Insights <ArrowRight size={14} />
            </Link>
          </div>
          <div className="card-grid grid grid-cols-1 md:grid-cols-3 gap-6">
            {newsItems.slice(0, 3).map((item) => (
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
                <h4 className="text-off-white mb-2 group-hover:text-accent transition-colors"
                    style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-h4)' }}>
                  {item.title}
                </h4>
                <p className="text-silver text-sm line-clamp-2 mb-3">{item.excerpt}</p>
                <Link href="/insights" className="text-accent text-[11px] tracking-[0.1em] uppercase flex items-center gap-1 hover:text-off-white transition-colors"
                      style={{ fontFamily: 'var(--font-body)' }}>
                  Read more <ArrowRight size={12} />
                </Link>
              </article>
            ))}
          </div>
          <div className="md:hidden mt-8 text-center">
            <Button href="/insights" variant="outline" size="sm">All Insights</Button>
          </div>
        </div>
      </section>

      {/* ===== CONTACT TEASER ===== */}
      <section className="section text-center grain-overlay" style={{ background: 'var(--color-black)' }}>
        <div className="section-inner">
          <h2 className="reveal-text text-off-white mb-6"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'var(--text-h1)',
                lineHeight: 'var(--leading-tight)',
              }}>
            Let&apos;s Build Something<br />Remarkable.
          </h2>
          <p className="reveal-text text-silver max-w-lg mx-auto mb-10">
            Reach our team in Hyderabad for partnerships, inquiries, and project consultations.
          </p>
          <div className="fade-in-up">
            <Button href="/contact" variant="primary" size="lg">
              Start a Conversation
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
