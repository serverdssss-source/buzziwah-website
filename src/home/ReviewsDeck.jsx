import { useEffect, useState } from 'react';
import { reviews } from '../WebDevSections/Section9';

// Split a review into a short pull-quote (its first sentence) and the rest
const splitReview = (text) => {
  const m = text.match(/^(.+?[.!?])\s+(.+)$/);
  return m ? { quote: m[1], body: m[2] } : { quote: text, body: '' };
};

// Tilt / offset of the cards stacked behind the front one (depth 1, 2, 3)
const STACK = [
  { r: 0, x: 0, y: 0 },
  { r: -5, x: -18, y: -22 },
  { r: 4, x: 22, y: -10 },
  { r: -8, x: 10, y: 14 },
];

const AUTO_MS = 6500;

// "Our Reviews": a purple panel with a pile of review cards; the front card flies off to reveal the next.
const ReviewsDeck = () => {
  const n = reviews.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const t = setTimeout(() => setActive((a) => (a + 1) % n), AUTO_MS);
    return () => clearTimeout(t);
  }, [active, paused, n]);

  const next = () => setActive((a) => (a + 1) % n);

  return (
    <section className="rv-section" aria-labelledby="rv-title">
      <style>{`
        .rv-section {
          padding: 28px 2vw;
          background: #f5f5f3;
        }

        .rv-panel {
          position: relative;
          min-height: 760px;
          border-radius: 28px;
          overflow: hidden;
          background: #8b5cf6;
          display: grid;
          place-items: center;
          padding: 120px 6vw 90px;
        }

        .rv-label {
          position: absolute;
          top: 34px;
          left: 40px;
          margin: 0;
          color: #fff;
          font-size: 15px;
          font-weight: 600;
          letter-spacing: 0.02em;
        }

        .rv-label b {
          display: block;
          font-size: clamp(30px, 3vw, 46px);
          font-weight: 800;
          letter-spacing: -0.03em;
          line-height: 1;
          margin-top: 4px;
        }

        .rv-stack {
          position: relative;
          width: min(940px, 100%);
          height: 460px;
        }

        .rv-card {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 30px;
          padding: 46px 48px 42px;
          border-radius: 22px;
          background: #fbf9ff;
          color: #5b21b6;
          box-shadow: 0 30px 60px -30px rgba(40, 20, 73, 0.6);
          transition: transform 0.75s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.5s ease;
          will-change: transform, opacity;
        }

        /* cards behind the front one only show their quote peeking out */
        .rv-card .rv-foot {
          transition: opacity 0.4s ease;
        }

        .rv-card[aria-hidden='true'] .rv-foot {
          opacity: 0;
        }

        .rv-card.is-gone {
          transform: translate(-3%, 4%) rotate(-10deg) scale(0.94) !important;
          opacity: 0 !important;
        }

        .rv-quote {
          margin: 0;
          padding-right: 70px;
          font-size: clamp(28px, 3.2vw, 48px);
          font-weight: 800;
          line-height: 1;
          letter-spacing: -0.035em;
          color: #6d28d9;
        }

        /* long quotes get a smaller size so every card keeps the same balance */
        .rv-quote.is-long {
          font-size: clamp(22px, 2.2vw, 32px);
          line-height: 1.12;
        }

        .rv-foot {
          display: grid;
          grid-template-columns: 180px 1fr;
          align-items: start;
          gap: 32px;
        }

        .rv-body {
          padding-top: 18px;
        }

        .rv-person {
          text-align: center;
        }

        .rv-avatar {
          width: 116px;
          height: 116px;
          margin: 0 auto 12px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          background: linear-gradient(150deg, #8b5cf6, #5b21b6);
          color: #adfa3b;
          font-size: 46px;
          font-weight: 800;
          text-transform: uppercase;
        }

        .rv-name {
          margin: 0;
          font-size: 22px;
          font-weight: 800;
          letter-spacing: -0.02em;
          text-transform: capitalize;
        }

        .rv-meta {
          margin: 2px 0 0;
          font-size: 14px;
          color: #8888a8;
        }

        .rv-stars {
          color: #83cd15;
          letter-spacing: 2px;
        }

        .rv-body {
          margin: 0;
          font-size: clamp(17px, 1.6vw, 24px);
          line-height: 1.38;
          color: #4e4e63;
        }

        .rv-next {
          position: absolute;
          top: 150px;
          right: -30px;
          z-index: 20;
          width: 66px;
          height: 66px;
          border: none;
          border-radius: 50%;
          background: #0b0b0f;
          color: #fff;
          font-size: 24px;
          cursor: pointer;
          transition: transform 0.25s ease;
        }

        .rv-next:hover {
          transform: rotate(45deg);
        }

        .rv-ticks {
          position: absolute;
          right: 40px;
          top: 50%;
          display: flex;
          flex-direction: column;
          gap: 10px;
          transform: translateY(-50%);
        }

        .rv-tick {
          width: 16px;
          height: 2px;
          padding: 0;
          border: none;
          background: rgba(255, 255, 255, 0.45);
          cursor: pointer;
          transition: width 0.3s ease, background 0.3s ease;
        }

        .rv-tick.is-on {
          width: 34px;
          background: #fff;
        }

        /* ── Gen Z layer ── */
        .rv-avatar {
          border: 2.5px solid #0b0b0f;
          box-shadow: 4px 4px 0 #0b0b0f;
        }

        .rv-next {
          border: 2.5px solid #0b0b0f;
          background: #adfa3b;
          color: #0b0b0f;
          box-shadow: 4px 4px 0 #0b0b0f;
        }

        .rv-label b {
          display: inline-block;
          margin-top: 8px;
          padding: 4px 14px 8px;
          border: 2.5px solid #0b0b0f;
          border-radius: 14px;
          background: #fff;
          color: #0b0b0f;
          transform: rotate(-2deg);
          box-shadow: 5px 5px 0 #0b0b0f;
        }

        .rv-label {
          color: #fff;
        }

        @media (max-width: 768px) {
          .rv-section {
            padding: 14px 10px;
          }

          .rv-panel {
            min-height: 640px;
            padding: 120px 18px 60px;
            border-radius: 20px;
          }

          .rv-label {
            top: 26px;
            left: 22px;
          }

          .rv-stack {
            height: 470px;
          }

          .rv-card {
            gap: 20px;
            padding: 28px 22px 26px;
          }

          .rv-quote {
            padding-right: 0;
            font-size: 28px;
          }

          .rv-foot {
            grid-template-columns: 1fr;
            gap: 16px;
          }

          .rv-person {
            display: flex;
            align-items: center;
            gap: 12px;
            text-align: left;
          }

          .rv-avatar {
            width: 54px;
            height: 54px;
            margin: 0;
            font-size: 22px;
            flex-shrink: 0;
          }

          .rv-name {
            font-size: 17px;
          }

          .rv-body {
            padding-top: 0;
            font-size: 16px;
          }

          .rv-next {
            top: auto;
            bottom: -24px;
            right: 18px;
            width: 54px;
            height: 54px;
          }

          .rv-ticks {
            display: none;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .rv-card {
            transition: opacity 0.3s ease;
          }
        }
      `}</style>

      <div className="rv-panel" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <p id="rv-title" className="rv-label">
          <b>What clients say</b>
        </p>

        <div className="rv-stack">
          {reviews.map((r, i) => {
            const depth = (i - active + n) % n;
            const gone = depth === n - 1; // the card that just left
            const pos = STACK[depth] || STACK[STACK.length - 1];
            const { quote, body } = splitReview(r.text);
            return (
              <article
                key={r.name + i}
                className={`rv-card ${gone ? 'is-gone' : ''}`}
                aria-hidden={depth !== 0}
                style={{
                  transform: `translate(${pos.x}px, ${pos.y}px) rotate(${pos.r}deg)`,
                  opacity: depth < STACK.length || gone ? 1 : 0,
                  zIndex: gone ? 0 : n - depth,
                }}
              >
                <h3 className={`rv-quote ${quote.length > 60 ? 'is-long' : ''}`}>{quote}</h3>
                <div className="rv-foot">
                  <div className="rv-person">
                    <div className="rv-avatar" aria-hidden="true">
                      {r.handle}
                    </div>
                    <div>
                      <p className="rv-name">{r.name}</p>
                      <p className="rv-meta">
                        <span className="rv-stars" aria-label={`${r.stars} stars`}>
                          {'★'.repeat(r.stars)}
                        </span>{' '}
                        · {r.time}
                      </p>
                    </div>
                  </div>
                  <p className="rv-body">{body || 'Rated us ' + r.stars + ' stars on Google.'}</p>
                </div>
              </article>
            );
          })}
          <button type="button" className="rv-next" onClick={next} aria-label="Next review">
            ↑
          </button>
        </div>

        <div className="rv-ticks" role="tablist" aria-label="Reviews">
          {reviews.map((r, i) => (
            <button
              key={r.name + i}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={`Review ${i + 1}`}
              className={`rv-tick ${i === active ? 'is-on' : ''}`}
              onClick={() => setActive(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsDeck;
