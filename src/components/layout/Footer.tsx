'use client';

import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/partners', label: 'Partners' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/insights', label: 'Insights' },
  { href: '/contact', label: 'Contact' },
];

export default function Footer() {
  return (
    <footer className="relative" style={{ background: 'var(--color-void)' }}>
      {/* Gold line */}
      <div className="w-full h-px" style={{ background: 'var(--color-accent)' }} />

      <div className="section-container" style={{ padding: 'var(--section-padding-y) var(--section-padding-x)' }}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Col 1: Brand */}
          <div>
            <Link href="/" className="inline-block mb-4">
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', letterSpacing: '0.05em' }}>
                <span className="text-accent font-semibold">T33</span>
                <span className="text-off-white font-light ml-2">Enterprises</span>
              </span>
            </Link>
            <p className="text-silver text-sm leading-relaxed max-w-xs">
              Hyderabad&apos;s premier high-end industrial trade and design partner.
              Curating the extraordinary since establishment.
            </p>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 className="text-[11px] font-medium tracking-[0.2em] uppercase text-accent mb-6"
                style={{ fontFamily: 'var(--font-body)' }}>
              Navigation
            </h4>
            <ul className="flex flex-col gap-3">
              {navLinks.map(link => (
                <li key={link.href}>
                  <Link href={link.href}
                        className="text-silver hover:text-off-white transition-colors duration-300 text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Contact */}
          <div>
            <h4 className="text-[11px] font-medium tracking-[0.2em] uppercase text-accent mb-6"
                style={{ fontFamily: 'var(--font-body)' }}>
              Contact
            </h4>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3 text-silver text-sm">
                <MapPin size={16} className="text-accent mt-0.5 flex-shrink-0" />
                <span>Flat No. 101, Plot No. 113,<br />10 By Ista Homes, Jubilee Hills,<br />Hyderabad — 500033</span>
              </li>
              <li className="flex items-center gap-3 text-silver text-sm">
                <Mail size={16} className="text-accent flex-shrink-0" />
                <a href="mailto:info@t33.co.in" className="hover:text-off-white transition-colors">
                  info@t33.co.in
                </a>
              </li>
              <li className="flex items-center gap-3 text-silver text-sm">
                <Phone size={16} className="text-accent flex-shrink-0" />
                <a href="tel:+919876543210" className="hover:text-off-white transition-colors">
                  +91 98765 43210
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Newsletter */}
          <div>
            <h4 className="text-[11px] font-medium tracking-[0.2em] uppercase text-accent mb-6"
                style={{ fontFamily: 'var(--font-body)' }}>
              Stay Informed
            </h4>
            <p className="text-silver text-sm mb-4">Stay ahead of design trends and partner updates.</p>
            <form className="flex" onSubmit={e => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 bg-transparent border border-iron text-off-white text-sm px-4 py-2.5
                           focus:border-accent outline-none transition-colors"
                style={{ fontFamily: 'var(--font-body)' }}
              />
              <button
                type="submit"
                className="bg-accent text-black text-[10px] font-medium tracking-[0.15em] uppercase px-5 py-2.5
                           hover:bg-off-white transition-colors duration-300"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="w-full h-px" style={{ background: 'var(--color-iron)' }} />
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-ash text-[11px]"
           style={{ padding: '1.5rem var(--section-padding-x)', maxWidth: 'var(--container-max)', margin: '0 auto' }}>
        <span>© {new Date().getFullYear()} T33 Enterprises LLP. All rights reserved.</span>
        <div className="flex gap-6">
          <Link href="#" className="hover:text-silver transition-colors">Privacy Policy</Link>
          <Link href="#" className="hover:text-silver transition-colors">Terms of Use</Link>
        </div>
      </div>
    </footer>
  );
}
