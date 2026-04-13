'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Package, Globe, ShieldCheck, Handshake, MapPin, Phone, Mail, Clock } from 'lucide-react';
import SectionEyebrow from '@/components/ui/SectionEyebrow';
import Button from '@/components/ui/Button';
import { useScrollAnimations, useMagneticButtons } from '@/lib/animations';

const differenceItems = [
  {
    icon: Package,
    title: 'Curated Portfolio',
    description: 'Hand-selected brands that represent the pinnacle of their category. No compromise on quality or provenance.',
  },
  {
    icon: Globe,
    title: 'Global Network',
    description: 'Direct partnerships with manufacturers across Italy, Spain, Switzerland, and beyond. Authentic origin, guaranteed.',
  },
  {
    icon: ShieldCheck,
    title: 'Quality Assurance',
    description: 'Every product inspected, every delivery supervised. Our reputation is built on the standards we maintain.',
  },
  {
    icon: Handshake,
    title: 'Consultative Approach',
    description: 'We don\'t just supply—we consult. Our team works alongside architects and designers to find the perfect solution.',
  },
];

export default function AboutPage() {
  useScrollAnimations();
  useMagneticButtons();

  return (
    <>
      {/* Page Hero */}
      <section className="section pt-40 pb-20">
        <div className="section-container grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <SectionEyebrow number="01" label="ABOUT US" />
            <h1 className="reveal-text text-off-white mb-6"
                style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-h1)', lineHeight: 'var(--leading-tight)' }}>
              Built on Trust.<br />Driven by Excellence.
            </h1>
            <p className="reveal-text text-silver mb-4" style={{ lineHeight: 'var(--leading-relaxed)' }}>
              Founded in Hyderabad&apos;s prestigious Jubilee Hills, T33 Enterprises LLP was
              born from a vision to bridge the gap between the world&apos;s finest design brands
              and India&apos;s most discerning projects.
            </p>
            <p className="reveal-text text-silver" style={{ lineHeight: 'var(--leading-relaxed)' }}>
              What began as a curated selection of Italian furniture has grown into a comprehensive
              design partnership platform, serving architects, interior designers, and developers
              across the subcontinent.
            </p>
          </div>
          <div className="reveal-image relative aspect-[4/5] overflow-hidden">
            <Image src="/images/about/philosophy.png" alt="T33 Enterprises showroom" fill className="object-cover" />
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="section grain-overlay" style={{ background: 'var(--color-void)' }}>
        <div className="section-inner">
          <SectionEyebrow number="02" label="OUR STORY" />
          <div className="max-w-3xl">
            <p className="reveal-text text-smoke text-lg mb-8" style={{ lineHeight: 'var(--leading-relaxed)' }}>
              The story of T33 Enterprises is one of passion meeting precision. In the early years,
              our founders traveled extensively across Europe—visiting factories in Tolentino,
              showrooms in Milano, and quarries in Carrara—to understand the soul of each brand
              they would represent.
            </p>
            <blockquote className="reveal-text my-12 py-8 border-y border-iron">
              <p className="text-accent italic text-center"
                style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.5rem, 3vw, 2.25rem)', lineHeight: 1.3 }}>
                &ldquo;Decades of expertise. One address. We don&apos;t follow trends—we bring
                the world&apos;s finest to your doorstep.&rdquo;
              </p>
            </blockquote>
            <p className="reveal-text text-smoke text-lg mb-8" style={{ lineHeight: 'var(--leading-relaxed)' }}>
              Today, that same hands-on approach defines everything we do. Every brand in our portfolio
              has been personally vetted. Every material sample has been inspected. Every relationship
              is built on mutual respect and shared ambition for excellence.
            </p>
            <p className="reveal-text text-silver" style={{ lineHeight: 'var(--leading-relaxed)' }}>
              From a single partnership to over 30 global brands, from our first project to more than
              200 completed installations, our growth has been organic—fueled by word of mouth and
              the trust of the architectural community.
            </p>
          </div>
        </div>
      </section>

      {/* The T33 Difference */}
      <section className="section">
        <div className="section-container">
          <SectionEyebrow number="03" label="THE DIFFERENCE" />
          <h2 className="reveal-text mb-16"
              style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-h2)' }}>
            Why T33 Enterprises
          </h2>
          <div className="card-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {differenceItems.map((item, i) => (
              <div key={i} className="card-item p-6 border border-iron/30 hover:border-accent/40 transition-colors duration-500">
                <item.icon size={32} className="text-accent mb-5" strokeWidth={1.5} />
                <h3 className="text-off-white text-lg mb-3" style={{ fontFamily: 'var(--font-display)' }}>
                  {item.title}
                </h3>
                <p className="text-silver text-sm" style={{ lineHeight: 'var(--leading-normal)' }}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Presence (Map replacement) */}
      <section className="section" style={{ background: 'var(--color-void)' }}>
        <div className="section-container">
          <SectionEyebrow number="04" label="OUR PRESENCE" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="reveal-text mb-8"
                  style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-h2)' }}>
                Visit Our Studio
              </h2>
              <div className="space-y-6">
                <div className="reveal-text flex items-start gap-4">
                  <MapPin size={20} className="text-accent mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-off-white text-sm font-medium mb-1" style={{ fontFamily: 'var(--font-body)' }}>Address</p>
                    <p className="text-silver text-sm">
                      Flat No. 101, Plot No. 113,<br />
                      10 By Ista Homes, Jubilee Hills,<br />
                      Hyderabad — 500033
                    </p>
                  </div>
                </div>
                <div className="reveal-text flex items-start gap-4">
                  <Phone size={20} className="text-accent mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-off-white text-sm font-medium mb-1" style={{ fontFamily: 'var(--font-body)' }}>Phone</p>
                    <a href="tel:+919876543210" className="text-silver text-sm hover:text-accent transition-colors">+91 98765 43210</a>
                  </div>
                </div>
                <div className="reveal-text flex items-start gap-4">
                  <Mail size={20} className="text-accent mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-off-white text-sm font-medium mb-1" style={{ fontFamily: 'var(--font-body)' }}>Email</p>
                    <a href="mailto:info@t33.co.in" className="text-silver text-sm hover:text-accent transition-colors">info@t33.co.in</a>
                  </div>
                </div>
                <div className="reveal-text flex items-start gap-4">
                  <Clock size={20} className="text-accent mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-off-white text-sm font-medium mb-1" style={{ fontFamily: 'var(--font-body)' }}>Hours</p>
                    <p className="text-silver text-sm">Mon – Sat, 10:00 – 18:00 IST</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="reveal-image relative aspect-video overflow-hidden bg-charcoal flex items-center justify-center">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.4!2d78.4!3d17.43!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDI1JzQ4LjAiTiA3OMKwMjQnMDAuMCJF!5e0!3m2!1sen!2sin!4v1"
                width="100%" height="100%"
                style={{ border: 0, filter: 'invert(0.9) hue-rotate(180deg) saturate(0.3) brightness(0.5)', minHeight: '300px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="T33 Enterprises Location"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Teaser */}
      <section className="section text-center grain-overlay" style={{ background: 'var(--color-black)' }}>
        <div className="section-inner">
          <h2 className="reveal-text text-off-white mb-6"
              style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-h1)', lineHeight: 'var(--leading-tight)' }}>
            Let&apos;s Build Something<br />Remarkable.
          </h2>
          <p className="reveal-text text-silver max-w-lg mx-auto mb-10">
            Reach our team in Hyderabad for partnerships, inquiries, and project consultations.
          </p>
          <div className="fade-in-up">
            <Button href="/contact" variant="primary" size="lg">Start a Conversation</Button>
          </div>
        </div>
      </section>
    </>
  );
}
