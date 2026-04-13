'use client';
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useScrollAnimations() {
  useEffect(() => {
    // Small delay for DOM to settle
    const ctx = gsap.context(() => {
      // --- TEXT REVEAL (Slide up) ---
      gsap.utils.toArray<HTMLElement>('.reveal-text').forEach(el => {
        gsap.from(el, {
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            end: 'top 50%',
            toggleActions: 'play none none reverse',
          },
          y: 60,
          opacity: 0,
          duration: 1.0,
          ease: 'power3.out',
        });
      });

      // --- IMAGE REVEAL (Clip-path wipe) ---
      gsap.utils.toArray<HTMLElement>('.reveal-image').forEach(el => {
        gsap.from(el, {
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            toggleActions: 'play none none none',
          },
          clipPath: 'inset(100% 0% 0% 0%)',
          duration: 1.4,
          ease: 'cubic-bezier(0.76, 0, 0.24, 1)',
        });
      });

      // --- CARD GRID STAGGER ---
      gsap.utils.toArray<HTMLElement>('.card-grid').forEach(grid => {
        const cards = grid.querySelectorAll<HTMLElement>('.card-item');
        gsap.from(cards, {
          scrollTrigger: {
            trigger: grid,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
          y: 80,
          opacity: 0,
          stagger: 0.1,
          duration: 1.0,
          ease: 'power3.out',
        });
      });

      // --- PARALLAX ---
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach(el => {
        const speed = parseFloat(el.dataset.parallax || '0.3');
        gsap.to(el, {
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
          y: () => el.offsetHeight * speed * -1,
          ease: 'none',
        });
      });

      // --- NUMBER COUNTER ---
      gsap.utils.toArray<HTMLElement>('[data-count]').forEach(el => {
        const target = parseInt(el.dataset.count || '0');
        gsap.from({ val: 0 }, {
          scrollTrigger: { trigger: el, start: 'top 80%' },
          val: target,
          duration: 1.8,
          ease: 'power3.out',
          onUpdate: function () {
            el.textContent = Math.round(this.targets()[0].val).toLocaleString();
          }
        });
      });

      // --- LINE DRAW ---
      gsap.utils.toArray<HTMLElement>('.line-draw').forEach(el => {
        gsap.from(el, {
          scrollTrigger: { trigger: el, start: 'top 90%' },
          scaleX: 0,
          transformOrigin: 'left center',
          duration: 1.4,
          ease: 'power3.out',
        });
      });

      // --- FADE IN UP (generic) ---
      gsap.utils.toArray<HTMLElement>('.fade-in-up').forEach(el => {
        gsap.from(el, {
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            toggleActions: 'play none none reverse',
          },
          y: 40,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
        });
      });
    });

    return () => ctx.revert();
  }, []);
}

export function useMagneticButtons() {
  useEffect(() => {
    const buttons = document.querySelectorAll<HTMLElement>('[data-magnetic]');
    const handlers = new Map<HTMLElement, { move: (e: MouseEvent) => void; leave: () => void }>();

    buttons.forEach(btn => {
      const move = (e: MouseEvent) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        gsap.to(btn, { x: x * 0.25, y: y * 0.25, duration: 0.4, ease: 'power3.out' });
      };
      const leave = () => {
        gsap.to(btn, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.5)' });
      };

      btn.addEventListener('mousemove', move);
      btn.addEventListener('mouseleave', leave);
      handlers.set(btn, { move, leave });
    });

    return () => {
      handlers.forEach(({ move, leave }, btn) => {
        btn.removeEventListener('mousemove', move);
        btn.removeEventListener('mouseleave', leave);
      });
    };
  }, []);
}
