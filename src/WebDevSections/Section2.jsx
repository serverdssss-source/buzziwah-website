/* eslint-disable react/prop-types */
// Two crossing tickers (homepage / branding-page style): purple front strip, deep violet behind
const WORDS = ['We design', 'We develop', 'We promote', 'We grow'];

const Strip = ({ className = '', reverse = false }) => (
  <div className={`absolute -inset-x-6 py-3 shadow-[0_10px_24px_-14px_rgba(46,16,101,0.6)] ${className}`}>
    <div className="flex w-max animate-aaaa-scroll whitespace-nowrap" style={reverse ? { animationDirection: 'reverse' } : undefined}>
      {[0, 1, 2, 3, 4, 5].map((r) =>
        WORDS.map((w) => (
          <span key={`${r}-${w}`} className="flex items-center">
            <span className="mx-6">{w}</span>
            <span className="text-[#adfa3b]">✦</span>
          </span>
        ))
      )}
    </div>
  </div>
);

const Section2 = () => (
  <div
    aria-label="We design, we develop, we promote, we grow"
    className="relative h-[clamp(110px,10vw,150px)] overflow-hidden bg-[#f5f5f3] text-[length:clamp(15px,1.5vw,22px)] font-extrabold uppercase tracking-[0.1em] text-white"
  >
    <Strip className="top-1/2 z-0 -translate-y-1/2 rotate-[3deg] bg-[#5b21b6] text-white/85" reverse />
    <Strip className="top-1/2 z-[1] -translate-y-1/2 -rotate-[2.5deg] bg-[#8b5cf6]" />
  </div>
);

export default Section2;
