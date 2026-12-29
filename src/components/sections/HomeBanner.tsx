'use client';

import React, { useCallback, useEffect, useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { site } from '@/lib/site';
import { useReducedMotion } from '@/lib/useReducedMotion';
import HeroAurora from '@/components/canvas/HeroAurora';
import HalftonePortrait from '@/components/canvas/HalftonePortrait';

const HERO_NAV = [
  { name: 'HOME', target: 'top' },
  { name: 'ABOUT', target: 'about' },
  { name: 'SERVICES', target: 'services' },
  { name: 'PROJECTS', target: 'projects' },
  { name: 'CONTACT', target: 'contact' },
] as const;

const BRAND_LETTERS = 'ABDUL RAHMAN ANAS'.split('');

const HomeBanner = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const portraitInnerRef = useRef<HTMLDivElement>(null);
  const scanlineRef = useRef<HTMLDivElement>(null);
  const introOverlayRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const handleScroll = useCallback((id: string) => {
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  // Subtle mouse-driven parallax/tilt (desktop fine pointers only)
  useEffect(() => {
    if (reduced) return;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    const section = sectionRef.current;
    const inner = portraitInnerRef.current;
    if (!section || !inner) return;

    const xTo = gsap.quickTo(inner, 'x', { duration: 0.7, ease: 'power3.out' });
    const yTo = gsap.quickTo(inner, 'y', { duration: 0.7, ease: 'power3.out' });
    const rotXTo = gsap.quickTo(inner, 'rotationX', { duration: 0.7, ease: 'power3.out' });
    const rotYTo = gsap.quickTo(inner, 'rotationY', { duration: 0.7, ease: 'power3.out' });

    const onMove = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      xTo(nx * 18);
      yTo(ny * 12);
      rotYTo(nx * 5);
      rotXTo(-ny * 4);
    };

    const onLeave = () => {
      xTo(0);
      yTo(0);
      rotXTo(0);
      rotYTo(0);
    };

    section.addEventListener('pointermove', onMove, { passive: true });
    section.addEventListener('pointerleave', onLeave);
    return () => {
      section.removeEventListener('pointermove', onMove);
      section.removeEventListener('pointerleave', onLeave);
    };
  }, [reduced]);

  // Kinetic intro + vertical clip-path portrait wipe (GPU-only)
  useGSAP(
    () => {
      if (reduced) {
        gsap.set(introOverlayRef.current, { display: 'none' });
        gsap.set(portraitWrapRef.current, { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 });
        gsap.set('.hero-editorial-item, .hero-metallic-word', { yPercent: 0, y: 0, opacity: 1 });
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      // Initial states
      gsap.set('.intro-letter', { yPercent: 115, opacity: 0 });
      gsap.set(portraitWrapRef.current, { clipPath: 'inset(100% 0% 0% 0%)', opacity: 1 });
      gsap.set(scanlineRef.current, { yPercent: 0, opacity: 0 });
      gsap.set('.hero-metallic-word', { yPercent: 26, opacity: 0 });
      gsap.set('.hero-editorial-item', { y: 18, opacity: 0 });

      // 1. Letter-by-letter masked upward slide for brand name
      tl.to('.intro-letter', {
        yPercent: 0,
        opacity: 1,
        duration: 0.75,
        stagger: 0.025,
      })
        .to(
          '.intro-letter',
          {
            yPercent: -115,
            opacity: 0,
            duration: 0.55,
            stagger: 0.014,
            ease: 'power3.in',
          },
          '+=0.35'
        )
        .to(
          introOverlayRef.current,
          {
            opacity: 0,
            duration: 0.4,
            ease: 'power2.out',
            onComplete: () => {
              if (introOverlayRef.current) {
                introOverlayRef.current.style.display = 'none';
              }
            },
          },
          '-=0.2'
        )
        // 2. Portrait vertical clip-path wipe + scanline sweep (slowed for a smoother reveal)
        .to(
          portraitWrapRef.current,
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.85,
            ease: 'power2.inOut',
          },
          '-=0.25'
        )
        .fromTo(
          scanlineRef.current,
          { yPercent: 1000, opacity: 0.9 },
          {
            yPercent: -100,
            opacity: 0,
            duration: 1.85,
            ease: 'power2.inOut',
          },
          '<'
        )
        // 3. Overlapping metallic PORTFOLIO headline
        .to(
          '.hero-metallic-word',
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power4.out',
          },
          '-=0.65'
        )
        // 4. Corner editorial UI (wordmark, 5 nav links, bottom-left role, bottom-right pill CTA)
        .to(
          '.hero-editorial-item',
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.05,
            ease: 'power3.out',
          },
          '-=0.55'
        );
    },
    { scope: sectionRef, dependencies: [reduced] }
  );

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative w-full min-h-[100svh] bg-[#0A0A0C] text-[#F3F4F6] overflow-hidden flex flex-col justify-between"
    >
      {/* Existing 3D/Aurora background kept intact behind the monochrome editorial layer */}
      <div className="pointer-events-none absolute inset-0 opacity-20 mix-blend-screen">
        <HeroAurora />
      </div>

      {/* Subtle dark vignette for high-contrast editorial depth (no heavy blur) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(255,255,255,0.06)_0%,rgba(10,10,12,0.72)_58%,rgba(10,10,12,0.98)_100%)]"
      />

      {/* Kinetic Intro Overlay: letter-by-letter masked upward slide */}
      <div
        ref={introOverlayRef}
        aria-hidden="true"
        className="fixed inset-0 z-50 bg-[#0A0A0C] flex items-center justify-center px-6"
      >
        <div className="flex flex-wrap justify-center items-center gap-x-[0.08em] font-display font-semibold uppercase tracking-[0.22em] text-[clamp(1.1rem,3.4vw,2.6rem)] text-white">
          {BRAND_LETTERS.map((ch, idx) => (
            <span key={idx} className="inline-block overflow-hidden">
              <span className="intro-letter inline-block will-change-transform">
                {ch === ' ' ? '\u00A0' : ch}
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* Top Editorial Bar: Wordmark top-left + 5 nav links top-right */}
      <header className="relative z-30 w-full flex items-center justify-between px-5 sm:px-8 md:px-12 pt-5 sm:pt-7">
        <button
          type="button"
          onClick={() => handleScroll('top')}
          className="hero-editorial-item font-mono text-[10px] sm:text-xs uppercase tracking-[0.24em] text-white/90 hover:text-white transition-colors whitespace-nowrap"
        >
          Abdul Rahman Anas
        </button>

        <nav aria-label="Primary hero navigation" className="hidden md:flex items-center gap-6 lg:gap-8">
          {HERO_NAV.map((item) => (
            <button
              key={item.name}
              type="button"
              onClick={() => handleScroll(item.target)}
              className="hero-editorial-item font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-300 hover:text-white transition-colors"
            >
              {item.name}
            </button>
          ))}
        </nav>
      </header>

      {/* Center Stage: Halftone Canvas Portrait + Overlapping Metallic PORTFOLIO */}
      <div className="relative z-10 flex-1 w-full flex items-center justify-center px-4 sm:px-8 pt-4 pb-6 md:pb-2 [perspective:1200px]">
        <div className="relative w-full max-w-[1160px] flex items-center justify-center">
          {/* Portrait container with clip-path wipe & parallax */}
          <div
            ref={portraitWrapRef}
            className="relative z-10 w-[min(78vw,340px)] sm:w-[min(60vw,420px)] md:w-[min(44vw,470px)] aspect-[3/4] will-change-[clip-path,transform]"
          >
            <div
              ref={portraitInnerRef}
              className="relative w-full h-full will-change-transform [transform-style:preserve-3d]"
            >
              <HalftonePortrait
                src="/proffession-abdul.jpeg"
                alt="High-contrast monochrome halftone portrait of Abdul Rahman Anas"
              />
            </div>

            {/* Crisp vertical scanline sweeping during reveal */}
            <div
              ref={scanlineRef}
              aria-hidden="true"
              className="pointer-events-none absolute left-0 right-0 top-0 h-[2px] bg-white/80 opacity-0 will-change-transform"
            />
          </div>

          {/* Oversized Metallic Headline overlapping the lower third of the portrait */}
          <h1
            aria-label="Abdul Rahman Anas Portfolio"
            className="hero-metallic-word pointer-events-none select-none absolute z-20 bottom-[6%] sm:bottom-[5%] md:bottom-[4%] left-1/2 -translate-x-1/2 whitespace-nowrap font-display font-extrabold uppercase tracking-[-0.04em] leading-[0.88] text-[clamp(3.1rem,13.5vw,12rem)] will-change-transform"
            style={{
              backgroundImage: 'linear-gradient(180deg, #FFFFFF 0%, #9CA3AF 55%, #374151 100%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
              WebkitTextFillColor: 'transparent',
            }}
          >
            PORTFOLIO
          </h1>
        </div>
      </div>

      {/* Bottom Editorial Bar: Name + Role bottom-left, Contact Pill bottom-right */}
      <footer className="relative z-30 w-full flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 px-5 sm:px-8 md:px-12 pb-6 sm:pb-8">
        <div className="hero-editorial-item space-y-1">
          <p className="font-display text-sm sm:text-base font-medium tracking-wide text-white">
            {site.name}
          </p>
          <p className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.18em] text-neutral-400">
            3D Web Developer · AI Agent &amp; Automation
          </p>
        </div>

        <button
          type="button"
          onClick={() => handleScroll('contact')}
          className="hero-editorial-item inline-flex items-center justify-center rounded-full bg-white text-[#0A0A0C] hover:bg-neutral-200 transition-colors px-6 sm:px-7 py-2.5 sm:py-3 font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] shadow-[0_8px_30px_rgba(255,255,255,0.12)]"
        >
          Contact
        </button>
      </footer>
    </section>
  );
};

export default HomeBanner;
