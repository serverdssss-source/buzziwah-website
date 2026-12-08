import { useEffect, useRef } from 'react';

const VIDEO_SRC = '/clientlogos/nearby-studio-tour.mp4';
const BILLBOARD_SRC = '/nbs-billboard.webp';
const BILLBOARD_RATIO = 1366 / 768;

// The billboard's screen inside the image, measured in % of the image (so the video stays locked to it
// at every size)
const SCREEN = { left: 19.912, top: 20.182, width: 60.322, height: 55.729 };

const MADE_IN_HOUSE = ['Podcasts', 'Reels', 'Ad films', 'Product shoots', 'Brand films', 'Photo shoots', 'Interviews'];

const clamp01 = (v) => Math.min(Math.max(v, 0), 1);
const smooth = (t) => t * t * (3 - 2 * t);

// Play only while on screen (saves battery/CPU)
const playWhenVisible = (el) => {
  if (!el || el.dataset.watched) return;
  el.dataset.watched = '1';
  const io = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) el.play().catch(() => {});
      else el.pause();
    },
    { threshold: 0.1 }
  );
  io.observe(el);
};

// "Why we win at content": a full-screen billboard scene with the studio video playing on its screen.
// Scrolling (while pinned) shrinks the scene up towards the top, then the copy rises in below it.
const NearbyStudioSection = () => {
  const sectionRef = useRef(null);
  const sceneRef = useRef(null);
  const copyRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;

    const update = () => {
      frame = 0;
      const scene = sceneRef.current;
      const copy = copyRef.current;
      if (!scene || !copy) return;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const pin = section.querySelector('.win-pin');
      const scrollable = pin.offsetHeight - vh;
      const p = reduce ? 1 : clamp01(-pin.getBoundingClientRect().top / Math.max(scrollable, 1));

      // Start: scene covers the screen on landscape, full width on portrait (screen never cropped)
      const portrait = vw < vh;
      // (portrait: zoomed so the screen spans ~90% of the width; only empty wall is cropped)
      const baseW = portrait ? vw / ((SCREEN.width + 6) / 100) : Math.max(vw, vh * BILLBOARD_RATIO);
      // End: smaller, near the top, leaving room for the copy below
      const top = 88;
      // End size: whatever height is left after the copy block (+ gaps), so the text and button always fit
      const gap = 24;
      const room = vh - top - copy.offsetHeight - gap - 28;
      const endW = Math.max(
        Math.min(portrait ? vw * 0.92 : vw * 0.62, room * BILLBOARD_RATIO),
        Math.min(vw * 0.5, 240)
      );
      const shrink = smooth(clamp01(p / 0.55));
      const w = baseW + (endW - baseW) * shrink;
      const startY = (vh - baseW / BILLBOARD_RATIO) / 2;
      const endY = portrait ? top + 10 : top;
      const y = startY + (endY - startY) * shrink;
      scene.style.width = `${w.toFixed(1)}px`;
      scene.style.transform = `translate3d(-50%, ${y.toFixed(1)}px, 0)`;
      scene.style.borderRadius = `${(22 * shrink).toFixed(1)}px`;

      // Copy rises in below the shrunken billboard
      const reveal = smooth(clamp01((p - 0.42) / 0.35));
      copy.style.top = `${(endY + endW / BILLBOARD_RATIO + gap).toFixed(1)}px`;
      copy.style.opacity = reveal.toFixed(3);
      copy.style.transform = `translate3d(-50%, ${((1 - reveal) * 40).toFixed(1)}px, 0)`;
      copy.style.pointerEvents = reveal > 0.5 ? 'auto' : 'none';

      // Dark room around the billboard fades to the site's off-white as it shrinks
      section.style.setProperty('--room', shrink.toFixed(3));
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section ref={sectionRef} className="win-section" aria-labelledby="win-title">
      <style>{`
        .win-section {
          --room: 0;
          position: relative;
          background: #f5f5f5;
        }

        /* tall track; the sticky viewport stays pinned while scrolling through it */
        .win-pin {
          position: relative;
          height: 280vh;
        }

        .win-sticky {
          position: sticky;
          top: 0;
          height: 100vh;
          height: 100svh;
          overflow: hidden;
          background: #14181c;
        }

        /* off-white layer fading in over the dark room as the billboard shrinks */
        .win-sticky::before {
          content: '';
          position: absolute;
          inset: 0;
          background:
            radial-gradient(55% 45% at 50% 30%, rgba(139, 92, 246, 0.14) 0%, rgba(139, 92, 246, 0) 70%),
            linear-gradient(180deg, #f5f5f5 0%, #f8f8f7 55%, #eeeeee 100%);
          opacity: var(--room);
        }

        /* image + video share one box with the image's aspect ratio */
        .win-scene {
          position: absolute;
          top: 0;
          left: 50%;
          aspect-ratio: 1366 / 768;
          overflow: hidden;
          background: #14181c;
          box-shadow: 0 40px 90px -30px rgba(11, 11, 15, calc(0.6 * var(--room)));
          will-change: transform, width;
        }

        .win-scene > img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          display: block;
        }

        .win-screen {
          position: absolute;
          overflow: hidden;
          background: #000;
        }

        .win-screen video {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        /* Editorial copy under the billboard: headline + purple line on the left, body bottom-right */
        .win-copy {
          position: absolute;
          left: 50%;
          width: min(1720px, 90vw);
          color: #0b0b0f;
          text-align: center;
          opacity: 0;
          will-change: transform, opacity;
        }

        .win-title {
          margin: 0;
          font-size: clamp(36px, min(4.6vw, 8vh), 84px);
          line-height: 1;
          letter-spacing: -0.035em;
        }

        /* sized to stay within the width of the headline above */
        .win-sub {
          margin: 6px 0 0;
          font-size: clamp(16px, min(2.15vw, 3.7vh), 40px);
          line-height: 1.15;
          letter-spacing: -0.02em;
          background: linear-gradient(135deg, #8b5cf6 0%, #6d28d9 60%, #5b21b6 100%);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .bg-black .win-title,
        .bg-black .win-sub {
          font-weight: 800 !important;
        }

        .win-body {
          max-width: 760px;
          margin: 22px auto 0;
          font-size: clamp(16px, min(1.55vw, 2.6vh), 26px);
          line-height: 1.3;
          text-align: center;
          color: #0b0b0f;
        }

        /* one line on desktop */
        @media (min-width: 1025px) {
          .win-body {
            max-width: none;
            white-space: nowrap;
          }
        }

        .win-cta-row {
          display: flex;
          justify-content: center;
          margin-top: 18px;
        }

        .win-cta {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 14px 28px;
          border-radius: 999px;
          background: #0b0b0f;
          color: #fff;
          font-size: 15px;
          font-weight: 700;
          text-decoration: none;
          transition: background 0.2s, color 0.2s, gap 0.2s;
        }

        .win-cta:hover {
          background: #adfa3b;
          color: #0b0b0f;
          gap: 14px;
        }

        /* ── Gen Z layer ── */
        .win-hl {
          position: relative;
          z-index: 0;
          background: none;
          color: inherit;
          white-space: nowrap;
        }

        .win-hl::before {
          content: '';
          position: absolute;
          left: -0.05em;
          right: -0.04em;
          bottom: 0.05em;
          height: 0.42em;
          z-index: -1;
          border-radius: 6px;
          background: #adfa3b;
          transform: rotate(-1.5deg);
        }

        /* outline + hard shadow appear as the billboard shrinks into a card */
        .win-scene {
          outline: 2.5px solid rgba(11, 11, 15, var(--room));
          box-shadow: calc(9px * var(--room)) calc(9px * var(--room)) 0 rgba(11, 11, 15, var(--room)) !important;
        }

        .win-cta {
          border: 2.5px solid #0b0b0f !important;
          border-radius: 12px !important;
          background: #8b5cf6 !important;
          color: #fff !important;
          box-shadow: 5px 5px 0 #0b0b0f;
          transition: transform 0.18s ease, box-shadow 0.18s ease !important;
        }

        .win-cta:hover {
          transform: translate(-2px, -2px);
          box-shadow: 7px 7px 0 #0b0b0f;
        }

        .win-cta:active {
          transform: translate(3px, 3px);
          box-shadow: 2px 2px 0 #0b0b0f;
        }

        .win-strip-item i {
          border: 2px solid #fff;
        }

        /* ── Strip of what the studio makes, after the pinned scene ── */
        .win-strip {
          position: relative;
          padding: 18px 0;
          background: #0b0b0f;
          overflow: hidden;
        }

        .win-strip-track {
          display: flex;
          width: max-content;
          animation: win-marquee 26s linear infinite;
        }

        .win-strip-item {
          display: inline-flex;
          align-items: center;
          gap: 26px;
          padding-right: 26px;
          font-size: clamp(22px, 2.4vw, 36px);
          font-weight: 800;
          color: #fff;
          white-space: nowrap;
        }

        .win-strip-item i {
          width: 14px;
          height: 14px;
          border-radius: 50%;
          background: linear-gradient(135deg, #adfa3b, #83cd15);
        }

        .win-strip-item:nth-child(even) {
          color: #8b5cf6;
        }

        @keyframes win-marquee {
          to { transform: translateX(-50%); }
        }

        @media (max-width: 768px) {
          .win-pin {
            height: 240vh;
          }

          .win-title {
            font-size: 7.6vw; /* fits on one line */
            white-space: nowrap;
          }

          .win-sub {
            font-size: 6vw;
          }

          .win-body {
            margin-top: 18px;
            font-size: 16px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .win-strip-track {
            animation: none;
          }
        }
      `}</style>

      <div className="win-pin">
      <div className="win-sticky">
        <div className="win-scene" ref={sceneRef}>
          <img src={BILLBOARD_SRC} alt="" width="1920" height="1079" decoding="async" />
          <div
            className="win-screen"
            style={{
              left: `${SCREEN.left}%`,
              top: `${SCREEN.top}%`,
              width: `${SCREEN.width}%`,
              height: `${SCREEN.height}%`,
            }}
          >
            <video src={VIDEO_SRC} ref={playWhenVisible} loop muted playsInline preload="none" aria-label="Nearby Studio tour" />
          </div>
        </div>

        <div className="win-copy" ref={copyRef}>
          <h2 id="win-title" className="win-title">Why we win at <mark className="win-hl">content.</mark></h2>
          <p className="win-sub">Because it&rsquo;s not outsourced. It&rsquo;s built in-house.</p>
          <p className="win-body">
            With our own studio and production team, we create everything - from podcasts and reels to ads that
            actually perform.
          </p>
          <div className="win-cta-row">
            <a className="win-cta" href="https://nearbystudio.in/" target="_blank" rel="noopener noreferrer">
              Know more about the studio <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
      </div>

      {/* <div className="win-strip" aria-label="What we make in-house">
        <div className="win-strip-track">
          {[0, 1].map((copy) =>
            MADE_IN_HOUSE.map((item) => (
              <span key={`${copy}-${item}`} className="win-strip-item" aria-hidden={copy === 1}>
                {item} <i />
              </span>
            ))
          )}
        </div>
      </div> */}
    </section>
  );
};

export default NearbyStudioSection;
