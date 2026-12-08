import { useEffect, useRef } from 'react';
import { FiArrowUpRight } from 'react-icons/fi';

const CARDS = [
  {
    id: 7,
    title: 'Cini Mini 2026',
    tag: 'Film Festival Campaign',
    category: 'branding',
    url: '/case-study/cini-mini',
    img: '/best works/cini_mini_case.webp',
    avatarBg: 'rgba(173, 250, 59, 0.15)',
    avatarColor: '#adfa3b',
    avatarInitials: 'CM',
  },
  {
    id: 1,
    title: 'Aanya Hospital',
    tag: 'Healthcare & Branding',
    category: 'branding',
    url: '/case-study/aanya-hospital',
    img: '/best works/aanya_case.webp',
    avatarBg: 'rgba(173, 250, 59, 0.15)',
    avatarColor: '#adfa3b',
    avatarInitials: 'AH',
  },
  {
    id: 2,
    title: 'Ramesh Aravind',
    tag: 'Celebrity & Social Media',
    category: 'social',
    url: '/case-study/ramesh-arvind',
    img: '/best works/ramesh_case.webp',
    avatarBg: 'rgba(139, 92, 246, 0.22)',
    avatarColor: '#c4b5fd',
    avatarInitials: 'RA',
  },
  {
    id: 3,
    title: 'HearFon Clinic',
    tag: 'Hearing Tech & Production',
    category: 'social',
    url: '/case-study/hearfon',
    img: '/best works/hearfon_case_card.webp',
    avatarBg: 'rgba(173, 250, 59, 0.15)',
    avatarColor: '#adfa3b',
    avatarInitials: 'HF',
  },
  {
    id: 4,
    title: 'WMN Healthcare',
    tag: 'Women Wellness & Digital',
    category: 'growth',
    url: '/case-study/wmn-healthcare',
    img: '/creatives/wmn.webp',
    avatarBg: 'rgba(139, 92, 246, 0.22)',
    avatarColor: '#c4b5fd',
    avatarInitials: 'WM',
  },
  {
    id: 5,
    title: 'Tent Cinema',
    tag: 'Film School & Lead Gen',
    category: 'social',
    url: '/case-study/tent-cinema',
    img: '/best works/tentcinema_card.webp',
    avatarBg: 'rgba(173, 250, 59, 0.15)',
    avatarColor: '#adfa3b',
    avatarInitials: 'TC',
  },
  {
    id: 6,
    title: 'Kovedaa Ayurveda',
    tag: 'Ayurveda & Brand System',
    category: 'branding',
    url: '/case-study/kovedaa',
    img: '/best works/kovedaa_card.webp',
    avatarBg: 'rgba(139, 92, 246, 0.22)',
    avatarColor: '#c4b5fd',
    avatarInitials: 'KV',
  },
];

// Tilts of the cards while they're stacked in the pile (front card first)
const PILE_TILT = [0, -7, 6, -12, 11, -4, 9];

const clamp01 = (v) => Math.min(Math.max(v, 0), 1);
const easeOut = (t) => 1 - Math.pow(1 - t, 3);

const ProjectCard = ({ card, index, cardRef }) => {
  return (
    <a href={card.url} className="lw-card" ref={cardRef}>
      <div className="lw-media">
        <img src={card.img} alt={card.title} loading="lazy" decoding="async" />
      </div>
      <span className="lw-num">{String(index + 1).padStart(2, '0')}</span>
      <span className="lw-arrow" aria-hidden="true">
        <FiArrowUpRight />
      </span>
      <div className="lw-meta">
        <h3 className="lw-title">{card.title}</h3>
      </div>
    </a>
  );
};

// "Look what we did.": the case studies start as a tilted pile on the left and fan out along an arc as
// the section scrolls into view (no pinning, no extra scroll).
export default function SmoothScrollHero() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    let shown = null;

    const render = () => {
      frame = 0;
      const stage = stageRef.current;
      const cards = cardRefs.current;
      if (!stage || !cards[0]) return;
      const vh = window.innerHeight;
      const top = stage.getBoundingClientRect().top;
      // Pile while the section comes in; fans out as it reaches the top of the screen
      const target = reduce ? 1 : clamp01((vh * 0.45 - top) / (vh * 0.45));
      shown = shown === null ? target : shown + (target - shown) * 0.14;

      const w = stage.clientWidth;
      const h = stage.clientHeight;
      const narrow = w < 768;
      const cw = cards[0].offsetWidth;
      const ch = cards[0].offsetHeight;
      const n = cards.length;
      const fromDeg = narrow ? -50 : -57;
      const toDeg = narrow ? 125 : 78; // stops before the bottom edge so the last card isn't clipped
      let pileX = w * 0.2;
      let pileY = h * 0.42;
      // Arc: a wide oval that sweeps up from the left, over the top and down the right side (like a dealt
      // deck), spread across the full width so each card's title stays clear of its neighbour, while the
      // bottom-left corner stays clear for the title
      let R = w * 0.39;
      let Ry = h * 0.56;
      let cx = w * 0.5;
      let cy = h * 0.84;
      if (narrow) {
        // Phones: fit an upright oval exactly into the band between the intro/button and the title.
        // pad = half a card's rotated footprint, so no card crosses the band edges or the screen sides.
        const side = stage.querySelector('.lw-side');
        const title = stage.querySelector('.lw-title-main');
        const bandTop = side.offsetTop + side.offsetHeight + 12;
        const bandBottom = title.offsetTop - 8;
        const padX = cw * 0.68;
        const padY = ch * 0.62;
        const sinMin = Math.sin((fromDeg * Math.PI) / 180); // leftmost reach
        const cosMax = -Math.cos((toDeg * Math.PI) / 180); // lowest reach (below centre)
        R = (w - 2 * padX) / (1 - sinMin);
        cx = padX - sinMin * R;
        Ry = Math.max((bandBottom - bandTop - 2 * padY) / (1 + cosMax), 40);
        cy = bandTop + padY + Ry;
        pileX = w * 0.32;
        pileY = cy - Ry * 0.3;
      }

      cards.forEach((el, i) => {
        if (!el) return;
        const local = easeOut(clamp01(shown * 1.35 - (i / n) * 0.35));
        const deg = fromDeg + ((toDeg - fromDeg) * i) / (n - 1);
        const rad = (deg * Math.PI) / 180;
        const ax = cx + Math.sin(rad) * R;
        const ay = cy - Math.cos(rad) * Ry;
        const px = pileX;
        const py = pileY;
        const x = px + (ax - px) * local;
        const y = py + (ay - py) * local;
        // cards lean along the sweep, but less than the arc angle so they stay readable
        const rot = PILE_TILT[i % PILE_TILT.length] * (1 - local) + deg * 0.45 * local;
        el.style.transform = `translate3d(${(x - cw / 2).toFixed(1)}px, ${(y - ch / 2).toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${(0.92 + 0.08 * local).toFixed(3)})`;
        el.style.zIndex = String(n - i); // same stacking as the pile: card 01 on top, each next one behind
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
    <section id="projects" ref={sectionRef} className="shuffle-cards-section lw-section" aria-labelledby="lw-title">
      <style>{`
        .lw-section {
          position: relative;
          background: #8b5cf6;
          color: #fff;
          overflow: hidden;
        }

        .lw-stage {
          position: relative;
          height: 100vh;
          height: 100svh;
          min-height: 640px;
        }

        /* Intro + CTA, top right */
        .lw-side {
          position: absolute;
          top: 110px;
          right: 5vw;
          z-index: 30;
          max-width: 360px;
          text-align: right;
        }

        .lw-intro {
          margin: 0 0 18px;
          font-size: 16px;
          line-height: 1.55;
          color: rgba(255, 255, 255, 0.9);
        }

        .lw-all {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 14px 26px;
          border-radius: 999px;
          background: #0b0b0f;
          color: #fff;
          font-size: 14px;
          font-weight: 700;
          text-decoration: none;
          transition: background 0.2s, color 0.2s, gap 0.2s;
        }

        .lw-all:hover {
          background: #adfa3b;
          color: #0b0b0f;
          gap: 14px;
        }

        /* Big title, bottom left */
        .lw-title-main {
          position: absolute;
          left: 4vw;
          bottom: 4vh;
          z-index: 0;
          margin: 0;
          /* both lines the same size: "Look what" in white, "we did" in lime */
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          font-size: clamp(43px, 6vw, 106px);
          line-height: 0.95;
          letter-spacing: -0.04em;
          color: #fff;
        }

        .lw-small {
          margin: 0;
        }

        .bg-black .lw-title-main,
        .bg-black .lw-title-main * {
          font-weight: 800 !important;
        }

        .lw-accent {
          color: #adfa3b;
        }

        .lw-card {
          position: absolute;
          top: 0;
          left: 0;
          display: block;
          width: clamp(170px, 14vw, 240px);
          aspect-ratio: 4 / 5;
          border-radius: 18px;
          overflow: hidden;
          background: #e6e2ee;
          color: #fff;
          text-decoration: none;
          box-shadow: 0 22px 44px -20px rgba(40, 20, 73, 0.6), 0 0 0 1px rgba(255, 255, 255, 0.12);
          will-change: transform;
          transition: box-shadow 0.3s ease;
        }

        .lw-card:hover {
          box-shadow: 0 30px 56px -18px rgba(40, 20, 73, 0.75);
        }

        .lw-media,
        .lw-media img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .lw-media img {
          transition: transform 0.9s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .lw-card:hover .lw-media img {
          transform: scale(1.05);
        }

        .lw-media::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(11, 11, 15, 0) 50%, rgba(11, 11, 15, 0.8) 100%);
        }

        .lw-num {
          position: absolute;
          top: 14px;
          left: 16px;
          padding: 5px 10px;
          border-radius: 999px;
          background: #fff;
          color: #0b0b0f;
          font-size: 12px;
          font-weight: 700;
        }

        .lw-arrow {
          position: absolute;
          bottom: 14px;
          right: 14px;
          z-index: 2;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          background: #adfa3b;
          color: #0b0b0f;
          font-size: 18px;
          transition: transform 0.3s ease, background 0.2s, color 0.2s;
        }

        .lw-card:hover .lw-arrow {
          transform: rotate(45deg);
          background: #8b5cf6;
          color: #fff;
        }

        .lw-meta {
          position: absolute;
          left: 18px;
          right: 62px; /* room for the arrow in the bottom-right corner */
          bottom: 16px;
        }


        .lw-title {
          margin: 0;
          font-size: clamp(19px, 1.6vw, 26px);
          line-height: 1.05;
          letter-spacing: -0.02em;
        }

        .bg-black .lw-title {
          font-weight: 800 !important;
        }

        /* ── Gen Z layer ── */

        .lw-all {
          border: 2.5px solid #0b0b0f;
          border-radius: 12px;
          background: #adfa3b;
          color: #0b0b0f;
          box-shadow: 5px 5px 0 #0b0b0f;
          transition: transform 0.18s ease, box-shadow 0.18s ease;
        }

        .lw-all:hover {
          background: #adfa3b;
          color: #0b0b0f;
          transform: translate(-2px, -2px);
          box-shadow: 7px 7px 0 #0b0b0f;
        }

        .lw-all:active {
          transform: translate(3px, 3px);
          box-shadow: 2px 2px 0 #0b0b0f;
        }

        /* "we did" as a black-outlined lime sticker word */
        .lw-accent {
          -webkit-text-stroke: 2px #0b0b0f;
          paint-order: stroke fill;
          text-shadow: 5px 5px 0 #0b0b0f;
        }

        @media (max-width: 768px) {
          .lw-stage {
            min-height: 700px;
          }

          .lw-side {
            top: 92px;
            left: 5vw;
            right: 5vw;
            max-width: none;
          }

          .lw-intro {
            font-size: 14px;
          }

          .lw-card {
            width: min(27vw, 150px);
            border-radius: 12px;
          }

          .lw-num {
            display: none;
          }

          .lw-meta {
            left: 10px;
            right: 42px;
            bottom: 10px;
          }

          .lw-title {
            font-size: 14px;
          }

          .lw-arrow {
            right: 8px;
            bottom: 8px;
            width: 28px;
            height: 28px;
            font-size: 13px;
          }

          .lw-title-main {
            font-size: 12.6vw;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .lw-media img,
          .lw-arrow {
            transition: none;
          }
        }
      `}</style>

      <div className="lw-stage" ref={stageRef}>
        <div className="lw-side">
          <p className="lw-intro">
            Brands we&rsquo;ve built, campaigns we&rsquo;ve shot and growth we&rsquo;ve driven — hover a project to see
            it move.
          </p>
          <a className="lw-all" href="/case-studies">
            View all case studies <FiArrowUpRight />
          </a>
        </div>

        {CARDS.map((card, i) => (
          <ProjectCard
            key={card.id}
            card={card}
            index={i}
            cardRef={(el) => {
              cardRefs.current[i] = el;
            }}
          />
        ))}

        <h2 id="lw-title" className="lw-title-main">
          <span className="lw-small">Look what</span>
          <span className="lw-accent">we did</span>
        </h2>
      </div>
    </section>
  );
}
