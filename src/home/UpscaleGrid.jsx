import { useEffect, useRef } from 'react';
import { CREATIVES as ALL_CREATIVES } from '../creatives';
import { FiArrowRight } from 'react-icons/fi';

const services = [
  {
    id: 1,
    category: 'Brand Architecture & Design',
    title: 'Branding & Visual Identity',
    italicWord: 'outlast',
    headline: 'Built to outlast the moment',
    href: '/branding',
    theme: 'light',
    // branding-kit boards (public/creatives/branding/branding and visuals) instead of social posts
    fan: ['aanya', 'kovedaa', 'mrc', 'nourishing', 'sindoor', 'halloocab'].map((n) => `/creatives/web/branding-kit/${n}.webp`),
    description: 'We build corporate identities, visual language, custom typography systems, and tone of voice frameworks that command authority and turn casual viewers into loyal brand advocates.',
  },
  {
    id: 2,
    category: 'Cinema to Digital Storytelling',
    title: 'Video Production & Ad Films',
    italicWord: 'converts',
    headline: 'Cinema-level storytelling that converts',
    href: '/video-production',
    theme: 'dark',
    // video thumbnails (public/creatives/branding/video production); 5 thumbs, the 6th slot wraps to the first
    fan: ['ff-kumkum', 'wmn', 'hearfon', 'wmn-twins', 'aanya'].map((n) => `/creatives/web/video-thumbs/${n}.webp`),
    description: 'Backed by Sripada Studios, our in-house directors, cinematographers, and editors create scroll-stopping brand films and high-converting performance video commercials.',
  },
  {
    id: 3,
    category: 'Viral Organic Growth',
    title: 'Social Media Management',
    italicWord: 'culture',
    headline: 'Building culture-defining momentum',
    href: '/social-media',
    theme: 'charcoal',
    description: 'Move away from the “post and pray” cycle. We engineer systematic content engines across Instagram, YouTube, and LinkedIn that foster active, highly engaged communities.',
  },
  {
    id: 4,
    category: 'Conversion Copywriting',
    title: 'Content Solutions & Scripts',
    italicWord: 'captivate',
    headline: 'Words crafted to captivate and persuade',
    href: '/content-solution',
    theme: 'purple',
    description: 'Every headline, hook, and script is authored by senior copywriters who understand psychology and retention mechanics. We turn concepts into words that inspire immediate action.',
  },
  {
    id: 5,
    category: 'High-Performance Engineering',
    title: 'Web Design & Development',
    italicWord: 'hyper-growth',
    headline: 'Digital homes engineered for hyper-growth',
    href: '/website-development',
    theme: 'dark',
    // website mockups (public/creatives/web/web mockups + kovedaa-site.webp)
    fan: ['kovedaa', 'aanya', 'mrc', 'ramesh-aravind', 'cini-mini', 'ccc'].map((n) => `/creatives/web/web-thumbs/${n}.webp`),
    description: 'We design and engineer bespoke web apps and storefronts with sub-second load times, fluid micro-interactions, responsive ergonomics, and conversion-optimized architectures.',
  },
  {
    id: 6,
    category: 'Direct-Response Scaling',
    title: 'Performance Marketing',
    italicWord: 'maximum',
    headline: 'Precision funnels tuned for maximum ROAS',
    href: '/performance-marketing',
    theme: 'charcoal',
    description: 'Eliminate wasted ad spend. Our data-driven paid acquisition strategies deploy rigorous creative testing, attribution modeling, and automated optimization to scale revenue profitably.',
  },
  {
    id: 7,
    category: 'Organic Authority & AI Search',
    title: 'SEO & Search Engine Dominance',
    italicWord: 'authority',
    headline: 'Claiming page one with technical authority',
    href: '/seo',
    theme: 'light',
    description: 'Prepare your business for the modern era of AI search (ChatGPT, Gemini, Perplexity) while dominating traditional Google rankings with deep technical audits and authority links.',
  },
  {
    id: 8,
    category: 'Studio Capture & Visuals',
    title: 'Commercial Studio & Photography',
    italicWord: 'perception',
    headline: 'High-fidelity captures that elevate perception',
    href: '/video-production',
    theme: 'purple',
    // Nearby Studio shoots (public/creatives/nbs)
    fan: ['8', '11', 'passion', '6', '2', '3'].map((n) => `/creatives/web/photo-thumbs/nbs-${n}.webp`),
    description: 'Operating out of our dedicated Bengaluru studios, our commercial photographers produce editorial lookbooks, e-commerce cataloging, and premium macro product captures.',
  }
];

// Creatives shown fanning out of each card's folder (rotated per service so each card differs)
const CREATIVES = ALL_CREATIVES.map((c) => c.web);
// Fan angles (degrees around the arc pivot): colour creatives, then grey "ghost" pages at the tail
const FAN_ANGLES = [20, 38, 56, 74, 92, 110];
const GHOST_ANGLES = [120, 127, 134];

// Each card's tilt when it sits in the centre of the screen (alternating, like a dropped stack)
const targetTilts = [-7, 6, -5, 7, -6, 5, -7, 6];

// Scroll timeline of the pinned section: cards stream through until CARDS_END, then the last card lifts
// away while "Wahhh.." glides in along the bottom from WAH_START.
const CARDS_END = 0.88;
const WAH_START = 0.78;
const WAH_WORD = 'Wahhhhh....';

const UpscaleGrid = () => {
  const sectionRef = useRef(null);
  const streamRef = useRef(null);
  const cardRefs = useRef([]);
  const wahRef = useRef(null);
  const wahTarget = useRef(0);
  const wahShown = useRef(0);
  const wahFrame = useRef(0);

  useEffect(() => {
    let frame = 0;

    // Eased glide for the word: moves a share of the remaining distance each frame (no jumps on wheel steps)
    const glideWah = () => {
      wahFrame.current = 0;
      const el = wahRef.current;
      if (!el) return;
      const target = wahTarget.current;
      wahShown.current += (target - wahShown.current) * 0.09;
      if (Math.abs(target - wahShown.current) < 0.0005) wahShown.current = target;
      const t = wahShown.current;
      const ease = 1 - Math.pow(1 - t, 3);
      const vw = window.innerWidth;
      const endX = (vw - el.offsetWidth) / 2;
      const x = vw + (endX - vw) * ease;
      el.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;
      el.style.opacity = t > 0.001 ? '1' : '0';
      // The SERVICES backdrop fades away as the word arrives, so "Wahhh.." sits on clean white
      const backdrop = sectionRef.current && sectionRef.current.querySelector('.services-giant-watermark');
      if (backdrop) backdrop.style.opacity = (0.12 * (1 - Math.min(t * 1.6, 1))).toFixed(3);
      if (wahShown.current !== target) wahFrame.current = requestAnimationFrame(glideWah);
    };
    const kickWah = () => {
      if (!wahFrame.current) wahFrame.current = requestAnimationFrame(glideWah);
    };


    // Writes transforms straight to the DOM (no React re-render per scroll frame)
    const update = () => {
      frame = 0;
      const section = sectionRef.current;
      const stream = streamRef.current;
      if (!section || !stream) return;

      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      const scrollableDistance = section.offsetHeight - vh;
      if (scrollableDistance <= 0) return;

      const progress = Math.min(Math.max(-rect.top / scrollableDistance, 0), 1);
      const cards = cardRefs.current;
      const first = cards[0];
      const last = cards[services.length - 1];
      if (!first || !last) return;

      // First card centred at the start, last card centred at CARDS_END, then the stack lifts up and away
      const startY = (vh - first.offsetHeight) / 2 - first.offsetTop;
      const endY = (vh - last.offsetHeight) / 2 - last.offsetTop;
      const cardP = Math.min(progress / CARDS_END, 1);
      const exitP = Math.max((progress - CARDS_END) / (1 - CARDS_END), 0);
      const y = startY + cardP * (endY - startY) - exitP * vh * 0.22;
      stream.style.transform = `translate3d(-50%, ${y.toFixed(1)}px, 0)`;

      // "Wahhh.." target position; the glide itself runs in its own eased loop (below)
      wahTarget.current = Math.min(Math.max((progress - WAH_START) / (1 - WAH_START), 0), 1);
      kickWah();

      // As a card nears the centre it swings into its tilt, grows a little and comes to the front;
      // away from the centre it leans the other way, so the stack keeps shifting while scrolling
      const vCenter = vh / 2;
      cards.forEach((el, idx) => {
        if (!el) return;
        const cardCenter = y + el.offsetTop + el.offsetHeight / 2;
        const signed = (cardCenter - vCenter) / (vh * 0.6);
        const proximity = Math.max(1 - Math.min(Math.abs(signed), 1), 0);
        const eased = Math.sin((proximity * Math.PI) / 2);
        const target = targetTilts[idx % targetTilts.length];
        const tilt = -target * 0.45 + target * 1.45 * eased;
        const scale = 0.94 + 0.08 * eased;
        const drift = signed * 40 * Math.sign(target);
        el.style.transform = `translate3d(${drift.toFixed(1)}px, 0, 0) rotate(${tilt.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        el.style.zIndex = String(10 + Math.round(eased * 20));
        el.classList.toggle('in-center', proximity > 0.6);
        // The folder fans its pages out as the card reaches the centre
        const fan = Math.min(eased * 1.35, 1);
        el.style.setProperty('--fan', (fan * fan * (3 - 2 * fan)).toFixed(3));
      });
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(wahFrame.current);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section className="pinned-services-deck" ref={sectionRef}>
      <style>{`
        .pinned-services-deck {
          position: relative;
          width: 100%;
          /* Extended scroll distance so every card is comfortably viewed in the center */
          height: 680vh;
          background: #ffffff;
        }

        .services-sticky-viewport {
          position: sticky;
          top: 0;
          width: 100%;
          height: 100vh;
          height: 100svh;
          background: #ffffff;
          overflow: hidden;
          color: #000000;
          font-family: 'DM Sans', sans-serif;
        }

        /* ── Huge stacked "SERVICES" watermark behind the cards ── */
        .services-giant-watermark {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          pointer-events: none;
          user-select: none;
          z-index: 1;
          overflow: hidden;
          opacity: 0.12;
        }

        .bg-black .watermark-word {
          font-family: 'Anton', 'Impact', sans-serif !important;
        }

        .watermark-word {
          font-size: clamp(100px, 22vw, 380px);
          font-weight: 400;
          line-height: 0.86;
          letter-spacing: 0.01em;
          transform: scaleY(1.08);
          transform-origin: center;
          color: #121212;
          text-transform: uppercase;
          white-space: nowrap;
          text-align: center;
          width: 100%;
        }

        /* ── Centre track: cards stacked one below another, overlapping ── */
        .cards-stream-container {
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          z-index: 10;
          width: 100%;
          max-width: 760px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0;
          will-change: transform;
          padding: 0 20px;
        }

        .stream-service-card {
          position: relative;
          width: 100%;
          border-radius: 22px;
          padding: 52px 56px 46px;
          margin-top: -70px; /* cards overlap like a dropped stack */
          box-shadow:
            0 24px 60px -15px rgba(0, 0, 0, 0.28),
            0 0 1px 1px rgba(0, 0, 0, 0.08);
          cursor: pointer;
          transform-origin: center center;
          will-change: transform;
          transition: box-shadow 0.3s ease;
        }

        .stream-service-card.in-center {
          box-shadow:
            0 36px 90px -15px rgba(0, 0, 0, 0.42),
            0 0 1px 1px rgba(0, 0, 0, 0.15);
        }

        /* Card themes — brand palette only.
           Primary #8b5cf6 #adfa3b #8888a8 · Secondary #6d28d9 #83cd15 #0b0b0f · Tertiary #5b21b6 #76b813 #4e4e63 */

        /* 1. Deep violet (Branding, SEO) */
        .card-theme-light {
          background:
            radial-gradient(120% 90% at 85% 15%, rgba(139, 92, 246, 0.75) 0%, rgba(139, 92, 246, 0) 60%),
            linear-gradient(150deg, #6d28d9 0%, #5b21b6 55%, #0b0b0f 140%);
          color: #ffffff;
          border: 1px solid rgba(139, 92, 246, 0.45);
          --folder-back: #5b21b6;
          --folder-front: #8b5cf6;
          --ghost: rgba(255, 255, 255, 0.25);
          --label: #ffffff;
        }
        .card-theme-light .service-kicker,
        .card-theme-light .service-num { color: #adfa3b; }
        .card-theme-light .service-main-title { color: #ffffff; }
        .card-theme-light .service-headline-kicker { color: #adfa3b; }
        .card-theme-light .service-desc { color: #ffffff; opacity: 0.82; }
        .card-theme-light .service-cta-btn { background: #ffffff; color: #5b21b6; }
        .card-theme-light .service-cta-btn:hover { background: #adfa3b; color: #0b0b0f; }

        /* 2. Black */
        .card-theme-dark {
          background: linear-gradient(150deg, #0b0b0f 0%, #0b0b0f 45%, #4e4e63 130%);
          color: #ffffff;
          border: 1px solid rgba(136, 136, 168, 0.25);
          --folder-back: #4e4e63;
          --folder-front: #8888a8;
          --ghost: rgba(136, 136, 168, 0.4);
          --label: #ffffff;
        }
        .card-theme-dark .service-kicker,
        .card-theme-dark .service-num { color: #adfa3b; }
        .card-theme-dark .service-main-title { color: #ffffff; }
        .card-theme-dark .service-headline-kicker { color: #adfa3b; }
        .card-theme-dark .service-desc { color: #8888a8; }
        .card-theme-dark .service-cta-btn { background: linear-gradient(135deg, #adfa3b, #83cd15); color: #0b0b0f; }
        .card-theme-dark .service-cta-btn:hover { background: #ffffff; }

        /* 3. Soft white-grey (Social Media, Performance) */
        .card-theme-charcoal {
          background: linear-gradient(150deg, #ffffff 0%, #eeeef3 50%, #d6d6e2 100%);
          color: #0b0b0f;
          border: 1px solid rgba(136, 136, 168, 0.3);
          --folder-back: #8888a8;
          --folder-front: #c4c4d4;
          --ghost: rgba(136, 136, 168, 0.4);
          --label: #4e4e63;
        }
        .card-theme-charcoal .service-kicker,
        .card-theme-charcoal .service-num { color: #6d28d9; }
        .card-theme-charcoal .service-main-title { color: #0b0b0f; }
        .card-theme-charcoal .service-headline-kicker { color: #6d28d9; }
        .card-theme-charcoal .service-desc { color: #4e4e63; }
        .card-theme-charcoal .service-cta-btn { background: linear-gradient(135deg, #8b5cf6, #6d28d9); color: #ffffff; }
        .card-theme-charcoal .service-cta-btn:hover { background: #0b0b0f; color: #adfa3b; }

        /* 4. Purple */
        .card-theme-purple {
          background: linear-gradient(135deg, #8b5cf6 0%, #6d28d9 55%, #5b21b6 100%);
          color: #ffffff;
          border: 1px solid rgba(255, 255, 255, 0.16);
          --folder-back: #5b21b6;
          --folder-front: #8b5cf6;
          --ghost: rgba(255, 255, 255, 0.28);
          --label: #ffffff;
        }
        .card-theme-purple .service-kicker,
        .card-theme-purple .service-num { color: #adfa3b; }
        .card-theme-purple .service-main-title { color: #ffffff; }
        .card-theme-purple .service-headline-kicker { color: #adfa3b; }
        .card-theme-purple .service-desc { color: #ffffff; opacity: 0.85; }
        .card-theme-purple .service-cta-btn { background: linear-gradient(135deg, #adfa3b, #83cd15); color: #0b0b0f; }
        .card-theme-purple .service-cta-btn:hover { background: #0b0b0f; color: #adfa3b; }

        /* Card Header Meta */
        .service-card-meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 22px;
        }

        .service-meta-left {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .service-num {
          font-family: 'Syne', sans-serif;
          font-size: 19px;
          font-weight: 800;
        }

        .service-kicker {
          font-family: 'Geom', sans-serif;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.22em;
          text-transform: uppercase;
        }

        .service-category-badge {
          font-size: 11px;
          font-weight: 700;
          padding: 6px 14px;
          border-radius: 999px;
        }

        /* Card Main Typography */
        .service-main-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(2rem, 3.8vw, 3rem);
          font-weight: 900;
          letter-spacing: -0.025em;
          line-height: 1.15;
          margin: 0 0 10px;
        }

        .service-headline-kicker {
          font-family: 'Georgia', serif;
          font-style: italic;
          font-size: clamp(1.15rem, 2vw, 1.4rem);
          margin: 0 0 20px;
          font-weight: 400;
        }

        .service-desc {
          font-size: 15px;
          line-height: 1.65;
          margin: 0 0 32px;
          max-width: 560px;
        }

        /* Card Footer */
        .service-card-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 18px;
        }

        .service-cta-btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 12px 24px;
          border-radius: 999px;
          font-size: 14px;
          font-weight: 700;
          text-decoration: none;
          transition: all 0.25s ease;
        }

        .service-cta-btn svg {
          transition: transform 0.25s ease;
        }

        .service-cta-btn:hover svg {
          transform: translateX(4px);
        }

        .service-card-brand-tag {
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        /* ── Folder + fan composition inside each card ── */
        .stream-service-card {
          min-height: 470px;
          overflow: hidden;
        }

        .svc-copy {
          position: relative;
          z-index: 2;
          width: 44%;
        }

        .svc-copy .service-desc {
          font-size: 13.5px;
          margin: 0 0 22px;
        }

        .svc-copy .service-headline-kicker {
          font-size: 1.05rem;
          margin-bottom: 12px;
        }

        /* the whole folder + pages composition, scaled down to sit beside the text */
        .svc-fan {
          position: absolute;
          right: 4px;
          top: 96px;
          width: 440px;
          height: 430px;
          z-index: 1;
          transform: scale(0.74);
          transform-origin: top right;
        }

        .svc-folder-back,
        .svc-folder-front {
          position: absolute;
          left: 20px;
          width: 158px;
          border-radius: 14px;
        }

        .svc-folder-back {
          top: 70px;
          height: 120px;
          background: var(--folder-back);
          z-index: 0;
        }

        .svc-folder-back::before {
          content: '';
          position: absolute;
          left: 0;
          top: -16px;
          width: 64px;
          height: 30px;
          border-radius: 10px 10px 0 0;
          background: var(--folder-back);
        }

        .svc-folder-front {
          top: 92px;
          height: 98px;
          background: var(--folder-front);
          z-index: 40;
        }

        .svc-cursor {
          position: absolute;
          left: 150px;
          top: 160px;
          width: 30px;
          z-index: 41;
        }

        .svc-folder-label {
          position: absolute;
          left: 30px;
          top: 204px;
          font-size: 13px;
          font-weight: 600;
          color: var(--label);
          white-space: nowrap;
          z-index: 41;
        }

        /* Pages start tucked in the folder and swing out around a pivot below-right of it */
        .svc-page {
          position: absolute;
          left: 40px;
          top: 58px;
          width: 118px;
          height: 148px;
          border-radius: 12px;
          overflow: hidden;
          background: #ddd;
          box-shadow: 0 10px 22px -10px rgba(0, 0, 0, 0.5);
          transform-origin: 169px 264px;
          transform: rotate(calc(var(--a) * var(--fan, 0)));
          will-change: transform;
        }

        .svc-page img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .svc-page-ghost {
          background: var(--ghost);
          box-shadow: 0 6px 14px -8px rgba(0, 0, 0, 0.35);
        }

        .stream-service-card .service-main-title {
          margin: 0 0 10px;
          font-size: clamp(1.8rem, 2.8vw, 2.4rem);
          line-height: 1.05;
        }

        @media (max-width: 768px) {
          .stream-service-card {
            min-height: 0;
            display: flex;
            flex-direction: column;
          }

          .svc-copy {
            order: 3;
            width: auto;
          }

          .svc-fan {
            order: 2;
            position: relative;
            right: auto;
            top: auto;
            margin: -10px 0 -170px -30px;
            transform: scale(0.6);
            transform-origin: top left;
          }

          .stream-service-card .service-main-title {
            font-size: 1.8rem;
          }
        }

        /* "Wahhh…" line along the bottom of the pinned services screen */
        .services-wah {
          position: absolute;
          left: 0;
          bottom: 4vh;
          z-index: 40;
          display: flex;
          align-items: baseline;
          white-space: nowrap;
          pointer-events: none;
          opacity: 0;
          will-change: transform;
          font-size: clamp(72px, 12vw, 190px);
          font-weight: 800;
          line-height: 1;
          letter-spacing: -0.03em;
        }

        .bg-black .services-wah,
        .bg-black .services-wah * {
          font-weight: 800 !important;
        }

        .services-wah span {
          display: inline-block;
          background: linear-gradient(180deg, #adfa3b 0%, #83cd15 55%, #76b813 100%);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        /* Mobile Ergonomics */
        @media (max-width: 768px) {
          .cards-stream-container {
            max-width: 92vw;
            padding: 0 10px;
          }

          .stream-service-card {
            padding: 30px 24px 28px;
            border-radius: 18px;
            margin-top: -40px;
          }

          .service-main-title {
            font-size: 1.85rem;
          }

          .service-headline-kicker {
            font-size: 1.1rem;
          }

          .service-desc {
            font-size: 14px;
            margin-bottom: 24px;
          }
        }
      `}</style>

      <div className="services-sticky-viewport">
        {/* Background: stacked giant "SERVICES" words */}
        <div className="services-giant-watermark" aria-hidden="true">
          {Array.from({ length: 14 }).map((_, i) => (
            <div key={i} className="watermark-word">
              SERVICES
            </div>
          ))}
        </div>

        {/* Cards stacked one below another, tilting as they pass the centre */}
        <div className="services-wah" ref={wahRef} aria-hidden="true">
          <span>{WAH_WORD}</span>
        </div>

        <div className="cards-stream-container" ref={streamRef}>
          {services.map((s, idx) => (
            <article
              key={s.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              className={`stream-service-card card-theme-${s.theme}`}
              onClick={() => {
                window.location.href = s.href;
              }}
            >
              <div className="service-card-meta">
                <div className="service-meta-left">
                  <span className="service-num">{s.num}</span>
                  <span className="service-kicker">{s.category}</span>
                </div>
              </div>

              <div className="svc-copy">
                <h3 className="service-main-title">{s.title}</h3>
                <p className="service-headline-kicker">“{s.headline}”</p>
                <p className="service-desc">{s.description}</p>
                <a href={s.href} className="service-cta-btn" onClick={(e) => e.stopPropagation()}>
                  <span>Explore Service</span>
                  <FiArrowRight />
                </a>
              </div>

              {/* Folder with this service's work fanning out along an arc */}
              <div className="svc-fan" aria-hidden="true">
                <div className="svc-folder-back" />
                {GHOST_ANGLES.map((a, k) => (
                  <div key={`g${k}`} className="svc-page svc-page-ghost" style={{ '--a': `${a}deg`, zIndex: 3 - k }} />
                ))}
                {FAN_ANGLES.map((a, k) => (
                  <div key={k} className="svc-page" style={{ '--a': `${a}deg`, zIndex: 20 - k }}>
                    <img src={s.fan?.[k % s.fan.length] || CREATIVES[(idx * FAN_ANGLES.length + k) % CREATIVES.length]} alt="" loading="lazy" decoding="async" />
                  </div>
                ))}
                <div className="svc-folder-front" />
                <svg className="svc-cursor" viewBox="0 0 24 24">
                  <path d="M4 2 L4 19 L8.5 15 L11.5 22 L14.5 20.7 L11.6 14 L18 14 Z" fill="#fff" stroke="#111" strokeWidth="1.4" strokeLinejoin="round" />
                </svg>
                <span className="svc-folder-label">{s.href.replace('/', '')}-folio</span>
              </div>

            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UpscaleGrid;
