import { useEffect, useRef, useState } from 'react';
import HeroRibbon from './HeroRibbon';

// Ring-chain geometry in 1/1000 em, for Montserrat (ascent 0.968, cap height 0.70) at line-height 0.84
const CHAIN = (() => {
  const lineHeight = 840;
  const baseline = (lineHeight - 1219) / 2 + 968;
  const capH = 700;
  return { rowH: lineHeight, capTop: baseline - capH, capH, gap: lineHeight - capH, rx: 300, ry: 225 };
})();

const HEADLINE = [
  ['WE’RE THE PE', 'PLE'],
  ['WH', ' THINK SHARP'],
  ['AND M', 'VE WITH SWAG.'],
];

// The O column as a stack of half rings: a ∪ hanging from the top of each line and a ∩ standing on its
// bottom, plus one spare ∪ waiting below the last line. Each loop the stack rises one slot (the top ∪
// leaves the frame, the spare slides in) and then every half spins 180°, which restores the pattern.
const HALVES = (() => {
  const { rowH, capTop, capH, gap, ry } = CHAIN;
  const halves = [];
  for (let i = 0; i <= HEADLINE.length; i++) {
    const top = i * rowH + capTop;
    // ∪ at a line's top rises across the gap into the bottom slot of the line above
    halves.push({ y: top, cup: true, rise: -(gap + ry) });
    // ∩ at a line's bottom rises to the top slot of the same line
    if (i < HEADLINE.length) halves.push({ y: top + capH, cup: false, rise: -(capH - ry) });
  }
  return halves;
})();

const Hero = () => {
  const sectionRef = useRef(null);
  const progress = useRef(0);
  const reelRef = useRef(null);
  const [reel, setReel] = useState(null); // the <video>, once mounted (shared with the 3D ribbon)
  // The showreel only plays near the end of the spiral, so it starts downloading on the first scroll
  // (or touch/key), or 2s after the page has loaded, instead of competing with the first paint.
  const [reelSrc, setReelSrc] = useState(null);
  useEffect(() => {
    const EVENTS = ['scroll', 'wheel', 'touchstart', 'keydown'];
    let timer;
    const go = () => {
      setReelSrc('/showreel-hero.mp4');
      cleanup();
    };
    const idle = () => { timer = setTimeout(go, 2000); };
    const cleanup = () => {
      clearTimeout(timer);
      EVENTS.forEach((e) => window.removeEventListener(e, go));
      window.removeEventListener('load', idle);
    };
    EVENTS.forEach((e) => window.addEventListener(e, go, { passive: true, once: true }));
    if (document.readyState === 'complete') idle();
    else window.addEventListener('load', idle, { once: true });
    return cleanup;
  }, []);

  // Scroll progress through the pinned hero (0..1) drives the ribbon of creatives
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const update = () => {
      const section = sectionRef.current;
      const scrollable = section.offsetHeight - window.innerHeight;
      progress.current = reduceMotion ? 0.35 : Math.min(Math.max(-section.getBoundingClientRect().top / scrollable, 0), 1);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    // "hero" is a marker class: Home observes it to switch the navbar to its light-background style
    <section className="hero relative w-full h-[380vh]" ref={sectionRef}>
      <div className="sticky top-0 w-full h-svh min-h-[560px] overflow-hidden [background:radial-gradient(60%_55%_at_50%_50%,#ffffff_0%,rgba(255,255,255,0)_70%),linear-gradient(180deg,#f5f5f5_0%,#f8f8f7_55%,#eeeeee_100%)]">
        <HeroRibbon progress={progress} video={reel} reelEl={reelRef} />
        {/* sticker tag beside the headline */}
        <span
          className="absolute left-[6vw] bottom-[10vh] z-[3] px-4 py-[9px] border-[2.5px] border-[#0b0b0f] rounded-full bg-[#adfa3b] text-[#0b0b0f] text-sm font-bold -rotate-6 shadow-[4px_4px_0_#0b0b0f] animate-hero-bob motion-reduce:animate-none max-[768px]:left-[18px] max-[768px]:bottom-[8vh] max-[768px]:text-xs"
          aria-hidden="true"
        >
          scroll for the good stuff ↓
        </span>
        {/* Showreel: plays on the last card of the spiral, then this element grows it to full screen */}
        <video
          /* Positioned and sized every frame by HeroRibbon.jsx; hidden until the takeover starts */
          className="absolute top-0 left-0 z-[3] w-0 h-0 object-cover bg-black opacity-0 pointer-events-none [will-change:transform,width,height]"
          ref={(el) => {
            reelRef.current = el;
            if (el && el !== reel) setReel(el);
          }}
          src={reelSrc || undefined}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-label="Buzziwah showreel"
        />
        <h1 className="absolute z-[1] top-1/2 right-[5%] m-0 -translate-y-1/2 text-[#8b5cf6] max-[768px]:right-1/2 max-[768px]:translate-x-1/2">
          <span className="sr-only">
            Buzziwah, a digital marketing agency in Bengaluru: We&rsquo;re the people who think sharp and move with swag.
          </span>
          {/* Lines are aligned on their O; the O's are a stack of half rings that rises and spins on a loop */}
          {/* Three lines on a shared grid (before | O | after) so every O sits in one column */}
          <span
            className="[--o:0.88em] grid grid-cols-[auto_var(--o)_auto] font-['Geom',sans-serif] text-[length:clamp(20px,5.3vw,76px)] !font-semibold leading-[0.84] tracking-[-0.015em] whitespace-pre uppercase"
            aria-hidden="true"
          >
            {HEADLINE.map(([before, after], i) => (
              <span className="contents" key={i}>
                <span className="col-start-1 justify-self-end" style={{ gridRow: i + 1 }}>{before}</span>
                <span className="col-start-3 justify-self-start" style={{ gridRow: i + 1 }}>{after}</span>
              </span>
            ))}
            <svg
              className="col-start-2 row-[1/4] w-full h-full overflow-visible fill-none stroke-current stroke-[165] [stroke-linecap:butt]"
              viewBox={`0 0 880 ${CHAIN.rowH * HEADLINE.length}`} preserveAspectRatio="none">
              <defs>
                {/* Halves only show inside the letter bands, so they vanish crossing a gap or leaving the top */}
                <clipPath id="hero-o-clip">
                  {HEADLINE.map((_, i) => (
                    <rect key={i} x="-100" y={i * CHAIN.rowH + CHAIN.capTop} width="1080" height={CHAIN.capH} />
                  ))}
                </clipPath>
              </defs>
              <g clipPath="url(#hero-o-clip)">
                {HALVES.map(({ y, cup, rise }, k) => (
                  <path
                    key={k}
                    className="[transform-box:fill-box] origin-center animate-hero-o-cycle motion-reduce:animate-none"
                    style={{ '--rise': `${rise}px` }}
                    d={`M ${440 - CHAIN.rx} ${y} A ${CHAIN.rx} ${CHAIN.ry} 0 0 ${cup ? 0 : 1} ${440 + CHAIN.rx} ${y}`}
                  />
                ))}
              </g>
            </svg>
          </span>
        </h1>
      </div>
    </section>
  );
};

export default Hero;
