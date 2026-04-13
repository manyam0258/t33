'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/partners', label: 'Partners' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/insights', label: 'Insights' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 80);
      setHidden(currentY > lastScrollY && currentY > 200);
      setLastScrollY(currentY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <>
      <nav
        id="navbar"
        className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${
          scrolled ? 'glass-surface py-3' : 'py-5 bg-transparent'
        } ${hidden && !mobileOpen ? '-translate-y-full' : 'translate-y-0'}`}
      >
        <div className="max-w-[var(--container-max)] mx-auto flex items-center justify-between"
             style={{ padding: '0 var(--section-padding-x)' }}>
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 z-[101]">
            <span className="font-[var(--font-display)] text-xl md:text-2xl tracking-[0.05em]"
                  style={{ fontFamily: 'var(--font-display)' }}>
              <span className="text-accent font-semibold">T33</span>
              <span className="text-off-white font-light ml-2 hidden sm:inline">Enterprises</span>
            </span>
          </Link>

          {/* Desktop nav links */}
          <ul className="hidden lg:flex items-center gap-8">
            {navLinks.map(link => (
              <li key={link.href} className="nav-item">
                <Link
                  href={link.href}
                  className={`nav-link text-[11px] font-medium tracking-[0.2em] uppercase transition-colors duration-300 ${
                    pathname === link.href ? 'text-accent active' : 'text-silver hover:text-off-white'
                  }`}
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <Link
            href="/contact"
            className="hidden lg:inline-flex items-center justify-center border border-accent text-accent
                       text-[11px] font-medium tracking-[0.2em] uppercase px-6 py-2.5
                       hover:bg-accent hover:text-black transition-all duration-300"
            style={{ fontFamily: 'var(--font-body)' }}
            data-magnetic="true"
          >
            Enquire
          </Link>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden z-[101] text-off-white p-2"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      <div className={`mobile-menu ${mobileOpen ? 'open' : ''}`}>
        <ul className="flex flex-col items-center gap-6">
          {navLinks.map((link, i) => (
            <li key={link.href} style={{ transitionDelay: `${i * 0.05}s` }}>
              <Link
                href={link.href}
                className={`text-2xl tracking-[0.1em] transition-colors duration-300 ${
                  pathname === link.href ? 'text-accent' : 'text-off-white hover:text-accent'
                }`}
                style={{ fontFamily: 'var(--font-display)' }}
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/contact"
              className="mt-4 inline-flex items-center justify-center border border-accent text-accent
                         text-[11px] font-medium tracking-[0.2em] uppercase px-8 py-3
                         hover:bg-accent hover:text-black transition-all duration-300"
              style={{ fontFamily: 'var(--font-body)' }}
              onClick={() => setMobileOpen(false)}
            >
              Enquire Now
            </Link>
          </li>
        </ul>
      </div>
    </>
  );
}
