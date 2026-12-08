import { useEffect, useRef } from 'react';

// Exact brand colors derived from the official Buzziwah color palette:
// Primary: #8b5cf6 (Purple), #adfa3b (Neon Lime), #8888a8 (Slate)
// Secondary: #6d28d9 (Deep Purple), #83cd15 (Lime Green), #0b0b0f (Rich Black)
// Tertiary: #5b21b6 (Dark Violet), #76b813 (Olive Lime), #4e4e63 (Dark Slate)
//
// `at` = where the card lands (centre, as a share of the screen from its centre), `r` = landing tilt.
// `mob` = the same for phones. All cards rise in together, diagonally from below the screen, and land as two
// slightly overlapping stacks: 01–03 on the left of the heading, 04–06 on the right.
const GROWTH_PILLARS = [
  {
    num: '01',
    title: 'Brand Visibility',
    desc: 'Build a presence that stays visible across every digital platform your audience uses.',
    bg: '#8b5cf6', // Primary Purple
    textColor: '#ffffff',
    numColor: 'rgba(255, 255, 255, 0.7)',
    descColor: 'rgba(255, 255, 255, 0.88)',
    at: [-0.34, -0.22],
    r: -5,
    mob: [-0.235, -0.02],
  },
  {
    num: '02',
    title: 'Customer Trust',
    desc: 'Create authentic connections that turn first-time visitors into loyal customers.',
    bg: '#6d28d9', // Secondary Deep Purple
    textColor: '#ffffff',
    numColor: 'rgba(255, 255, 255, 0.7)',
    descColor: 'rgba(255, 255, 255, 0.88)',
    at: [-0.31, 0.0],
    r: 3,
    mob: [-0.235, 0.17],
  },
  {
    num: '03',
    title: 'Smart Growth',
    desc: 'Marketing strategies that deliver measurable results and real business growth.',
    bg: '#adfa3b', // Primary Electric Lime
    textColor: '#0b0b0f',
    numColor: 'rgba(11, 11, 15, 0.65)',
    descColor: 'rgba(11, 11, 15, 0.85)',
    at: [-0.34, 0.22],
    r: -3,
    mob: [-0.235, 0.36],
  },
  {
    num: '04',
    title: 'Target Precision',
    desc: 'Reach the right people at the right time with data-driven targeting.',
    bg: '#0b0b0f', // Secondary Rich Black
    textColor: '#ffffff',
    numColor: 'rgba(255, 255, 255, 0.7)',
    descColor: 'rgba(255, 255, 255, 0.88)',
    at: [0.34, -0.22],
    r: 5,
    mob: [0.235, -0.02],
  },
  {
    num: '05',
    title: 'Data Insights',
    desc: 'Make informed decisions backed by analytics, metrics, and proven performance data.',
    bg: '#8888a8', // Primary Slate Lavender
    textColor: '#ffffff',
    numColor: 'rgba(255, 255, 255, 0.75)',
    descColor: 'rgba(255, 255, 255, 0.92)',
    at: [0.31, 0.0],
    r: -3,
    mob: [0.235, 0.17],
  },
  {
    num: '06',
    title: 'Start a project',
    desc: 'Tell us where you want to grow — we’ll map the plan and get moving.',
    href: '/contact',
    bg: 'linear-gradient(150deg, #6d28d9 0%, #5b21b6 100%)',
    textColor: '#ffffff',
    numColor: '#adfa3b',
    descColor: 'rgba(255, 255, 255, 0.88)',
    at: [0.34, 0.22],
    r: 4,
    mob: [0.235, 0.36],
  },
];

const clamp01 = (v) => Math.min(Math.max(v, 0), 1);
const easeOut = (t) => 1 - Math.pow(1 - t, 3);

// "Grow with Buzziwah": the heading sits in the centre of a pinned screen; as you scroll, the pillar cards
// fly up from below the screen on a diagonal, one after another, and land scattered around the heading.
export default function GrowthSection() {
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    const section = sectionRef.current;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    let shown = null;

    const render = () => {
      frame = 0;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const scrollable = section.offsetHeight - vh;
      const target = reduce ? 1 : clamp01(-section.getBoundingClientRect().top / Math.max(scrollable, 1));
      shown = shown === null ? target : shown + (target - shown) * 0.14;
      const portrait = vw < vh;

      // All cards fly in together over the first part of the scroll, then hold
      const fly = easeOut(clamp01(shown / 0.55));

      cardRefs.current.forEach((el, i) => {
        if (!el) return;
        const card = GROWTH_PILLARS[i];
        const [fx, fy] = portrait ? card.mob : card.at;
        const endX = fx * vw;
        const endY = fy * vh;
        // Start below the screen, shifted towards the middle, so each card travels diagonally outwards
        const side = Math.sign(fx);
        const startX = endX - side * vw * 0.28;
        const startY = vh * 0.5 + el.offsetHeight + (i % 3) * 40;
        const x = startX + (endX - startX) * fly;
        const y = startY + (endY - startY) * fly;
        const rot = card.r + side * 22 * (1 - fly);
        el.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg)`;
        el.style.zIndex = String(2 + (i % 3));
      });

      if (Math.abs(target - shown) > 0.001) frame = requestAnimationFrame(render);
    };

    const kick = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };
    render();
    window.addEventListener('scroll', kick, { passive: true });
    window.addEventListener('resize', kick);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', kick);
      window.removeEventListener('resize', kick);
    };
  }, []);

  return (
    <section ref={sectionRef} className="grow-section select-none" aria-labelledby="grow-title">
      <style>{`
        .grow-section {
          position: relative;
          height: 240vh;
          background: #f5f5f3;
        }

        .grow-sticky {
          position: sticky;
          top: 0;
          height: 100vh;
          height: 100svh;
          overflow: hidden;
        }

        .grow-center {
          position: absolute;
          left: 50%;
          top: 50%;
          z-index: 1;
          width: min(560px, 80vw);
          transform: translate(-50%, -50%);
          text-align: center;
        }

        .grow-title {
          margin: 0 0 22px;
          font-size: clamp(54px, 7.6vw, 128px);
          font-weight: 800;
          line-height: 0.92;
          letter-spacing: -0.04em;
          color: #0b0b0f;
        }

        .grow-title span {
          display: block;
        }

        .grow-title .grow-accent {
          color: #6d28d9;
        }

        .grow-lead {
          margin: 0;
          font-size: clamp(16px, 1.35vw, 21px);
          font-weight: 600;
          color: #4e4e63;
        }

        /* Cards are centred on the screen and moved into place by GrowthSection.jsx */
        .grow-card {
          position: absolute;
          left: 50%;
          top: 50%;
          z-index: 2;
          width: clamp(220px, 19vw, 290px);
          padding: 26px 26px 28px;
          border-radius: 20px;
          box-shadow: 0 26px 50px -22px rgba(11, 11, 15, 0.45);
          transform: translate(-50%, -50%) translate3d(0, 120vh, 0);
          will-change: transform;
        }

        .grow-card-cta {
          text-decoration: none;
          cursor: pointer;
        }

        .grow-card-arrow {
          display: inline-block;
          color: #adfa3b;
          transition: transform 0.25s;
        }

        .grow-card-cta:hover .grow-card-arrow {
          transform: translateX(6px);
        }

        .grow-num {
          display: block;
          margin-bottom: 18px;
          font-size: 14px;
          font-weight: 700;
          letter-spacing: 0.1em;
        }

        .grow-card h3 {
          margin: 0 0 12px;
          font-size: clamp(22px, 1.9vw, 28px);
          font-weight: 800;
          line-height: 1.1;
          letter-spacing: -0.02em;
        }

        .grow-card p {
          margin: 0;
          font-size: 14.5px;
          line-height: 1.5;
        }

        /* ── Gen Z layer ── */
        .grow-num {
          display: inline-block;
          padding: 3px 9px;
          border: 2px solid currentColor;
          border-radius: 999px;
        }

        .grow-hl {
          position: relative;
          z-index: 0;
          background: none;
          color: inherit;
        }

        .grow-hl::before {
          content: '';
          position: absolute;
          left: -0.05em;
          right: -0.05em;
          bottom: 0.06em;
          height: 0.4em;
          z-index: -1;
          border-radius: 6px;
          background: #adfa3b;
          transform: rotate(-1.5deg);
        }

        @media (max-width: 768px) {
          .grow-section {
            height: 280vh;
          }

          .grow-center {
            width: 88vw;
            top: 21%;
          }

          .grow-title {
            font-size: 13vw;
            margin-bottom: 14px;
          }

          .grow-lead {
            font-size: 15px;
          }

          .grow-card {
            width: 42vw;
            padding: 14px 14px 16px;
            border-radius: 14px;
          }

          .grow-num {
            margin-bottom: 8px;
            font-size: 11px;
          }

          .grow-card h3 {
            margin-bottom: 6px;
            font-size: 16px;
          }

          .grow-card p {
            font-size: 11.5px;
          }
        }
      `}</style>

      <div className="grow-sticky">
        <div className="grow-center">
          <h2 id="grow-title" className="grow-title">
            <span>Grow</span>
            <span>with</span>
            <span className="grow-accent">
              <mark className="grow-hl">Buzziwah</mark>
            </span>
          </h2>
          <p className="grow-lead">Because &ldquo;trying&rdquo; isn&rsquo;t a growth strategy.</p>
        </div>

        {GROWTH_PILLARS.map((card, i) => {
          const Tag = card.href ? 'a' : 'article';
          return (
            <Tag
              key={card.num}
              href={card.href}
              className={`grow-card ${card.href ? 'grow-card-cta' : ''}`}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              style={{ background: card.bg, color: card.textColor }}
            >
              <span className="grow-num" style={{ color: card.numColor }}>
                {card.num}
              </span>
              <h3>
                {card.title}
                {card.href && <span className="grow-card-arrow" aria-hidden="true"> →</span>}
              </h3>
              <p style={{ color: card.descColor }}>{card.desc}</p>
            </Tag>
          );
        })}
      </div>
    </section>
  );
}
