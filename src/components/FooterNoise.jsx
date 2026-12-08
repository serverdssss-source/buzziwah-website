import { useEffect, useRef } from 'react';

const PHRASE = 'BUZZ • WAHH • ';

// Looping ribbons the words travel along (viewBox 900 × 640). `band` is the ribbon colour under the text,
// `fill`/`stroke` the letters, `speed` how fast the words run (units per second; negative = backwards).
const RIBBONS = [
  {
    d: 'M -80 690 C 120 520, 40 300, 220 190 C 400 80, 640 140, 640 300 C 640 450, 450 470, 420 360 C 390 250, 560 140, 720 120 C 840 105, 930 40, 980 -60',
    band: '#2a0f5c',
    fill: '#ffffff',
    stroke: '#2a0f5c',
    size: 62,
    speed: 70,
  },
  {
    d: 'M 980 560 C 820 600, 720 520, 700 420 C 680 300, 540 250, 430 300 C 300 360, 260 520, 120 560 C 40 585, -40 560, -100 520',
    band: '#adfa3b',
    fill: '#0b0b0f',
    stroke: '#adfa3b',
    size: 50,
    speed: -55,
  },
  {
    d: 'M 260 -60 C 300 80, 200 160, 120 250 C 40 340, 60 470, 180 520 C 300 570, 360 690, 330 760',
    band: '#8b5cf6',
    fill: '#adfa3b',
    stroke: '#5b21b6',
    size: 44,
    speed: 45,
  },
];

// Footer banner: "BUZZ • WAHH" running along thick looping ribbons (text on a path), beside the footer CTA.
const FooterNoise = () => {
  const wrapRef = useRef(null);
  const textRefs = useRef([]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // One repeat of the phrase is the loop distance; measured with the same font the SVG uses
    const ctx = document.createElement('canvas').getContext('2d');
    const cycles = RIBBONS.map((r) => {
      ctx.font = `900 ${r.size}px Geom, sans-serif`;
      return ctx.measureText(PHRASE).width + PHRASE.length * r.size * 0.02; // + letter-spacing
    });
    const offsets = cycles.map(() => 0);
    let frame = 0;
    let last = performance.now();
    let visible = false;

    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      textRefs.current.forEach((tp, i) => {
        if (!tp || !cycles[i]) return;
        offsets[i] = (offsets[i] + RIBBONS[i].speed * dt) % cycles[i];
        // keep the start offset in [-cycle, 0] so the path is always fully covered
        const o = offsets[i] > 0 ? offsets[i] - cycles[i] : offsets[i];
        tp.setAttribute('startOffset', o.toFixed(1));
      });
      frame = visible ? requestAnimationFrame(tick) : 0;
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame && !reduce) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    });
    io.observe(wrap);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="fn-banner" ref={wrapRef}>
      <style>{`
        .fn-banner {
          position: relative;
          display: grid;
          grid-template-columns: 0.8fr 1.2fr;
          min-height: 520px;
          margin: 0 0 56px;
          border-radius: 28px;
          overflow: hidden;
          background: #8b5cf6;
          color: #0b0b0f;
        }

        .fn-copy {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 26px;
          padding: 56px 0 56px 56px;
        }

        /* full wordmark; the homepage's 3D arrow lands on the arrow in its "W" (see ArrowJourney.jsx) */
        .fn-copy img {
          width: min(320px, 100%);
          height: auto;
        }

        .fn-title {
          margin: 0;
          font-size: clamp(44px, 5vw, 84px);
          font-weight: 900;
          line-height: 0.9;
          letter-spacing: -0.03em;
          text-transform: uppercase;
          color: #f2f2f2;
        }

        .fn-cta {
          align-self: flex-start;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 15px 28px;
          border-radius: 999px;
          background: #8b5cf6;
          color: #ffffff;
          font-size: 15px;
          font-weight: 700;
          text-decoration: none;
          border: 2.5px solid #0b0b0f;
          box-shadow: 4px 4px 0px #0b0b0f;
          transition: transform 0.18s ease, box-shadow 0.18s ease;
        }

        .fn-cta:hover {
          transform: translate(-2px, -2px);
          box-shadow: 6px 6px 0px #0b0b0f;
        }

        .fn-cta:active {
          transform: translate(2px, 2px);
          box-shadow: 2px 2px 0px #0b0b0f;
        }

        .fn-art {
          position: relative;
          background: #1b0a3f;
          clip-path: polygon(14% 0, 100% 0, 100% 100%, 0 100%);
        }

        .fn-art svg {
          position: absolute;
          inset: -6% -4% -6% -14%;
          width: 118%;
          height: 112%;
        }

        .fn-art text {
          font-weight: 900;
          letter-spacing: 0.02em;
          paint-order: stroke fill;
          stroke-linejoin: round;
        }

        @media (max-width: 900px) {
          .fn-banner {
            grid-template-columns: 1fr;
            min-height: 0;
            border-radius: 20px;
          }

          .fn-copy {
            padding: 36px 24px 20px;
            gap: 18px;
          }

          .fn-copy img {
            width: 220px;
          }

          .fn-title {
            font-size: 12vw;
          }

          .fn-art {
            height: 380px;
            clip-path: polygon(0 10%, 100% 0, 100% 100%, 0 100%);
          }

          .fn-art svg {
            inset: -4% -30%;
            width: 160%;
            height: 108%;
          }
        }
      `}</style>

      <div className="fn-copy">
        <a href="/" aria-label="Buzziwah home">
          <img className="fn-logo" src="/buzziwah-logo-wordmark.webp" alt="Buzziwah" width="1200" height="298" />
        </a>
        <p className="fn-title">
          Ready to
          <br />
          make some
          <br />
          buzz?
        </p>
        <a className="fn-cta" href="/contact">
          Get started →
        </a>
      </div>

      <div className="fn-art" aria-hidden="true">
        <svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice">
          <defs>
            {RIBBONS.map((r, i) => (
              <path key={i} id={`fn-path-${i}`} d={r.d} />
            ))}
          </defs>
          {RIBBONS.map((r, i) => (
            <g key={i}>
              {/* the ribbon: a thick stroke along the path, with a dark edge */}
              <path d={r.d} fill="none" stroke="#0b0b0f" strokeWidth={r.size * 1.5 + 10} strokeLinecap="round" />
              <path d={r.d} fill="none" stroke={r.band} strokeWidth={r.size * 1.5} strokeLinecap="round" />
              <text
                fontSize={r.size}
                fill={r.fill}
                stroke={r.stroke}
                strokeWidth={r.size * 0.22}
                dy={r.size * 0.36}
              >
                <textPath
                  href={`#fn-path-${i}`}
                  startOffset="0"
                  ref={(el) => {
                    textRefs.current[i] = el;
                  }}
                >
                  {PHRASE.repeat(12)}
                </textPath>
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
};

export default FooterNoise;
