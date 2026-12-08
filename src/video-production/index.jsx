/* eslint-disable react/prop-types */
import { useRef, useState, useEffect } from 'react';

// Video Production page, following the content plan:
// Production Solutions hero (showreel) → Making Content Look Right → In-House Studio (Nearby Studio)
// → Production by Buzziwah (work showcase).

/* ══════════════════════════════════════════════════════
   SHARED STYLE (matches the homepage, About and Case Studies pages:
   brand purple, black outlines with hard shadows, dark pill labels, stickers)
══════════════════════════════════════════════════════ */
const CARD = 'rounded-[clamp(20px,2.4vw,30px)] border-2 border-[#0b0b0f] shadow-[8px_8px_0_#0b0b0f]';

// small dark pill label (like the client pills on Case Studies)
const Pill = ({ children, className = '' }) => (
  <span className={`inline-block rounded-full bg-[#2e1065] px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-white ${className}`}>
    {children}
  </span>
);

// tilted sticker with outline + hard shadow
const Sticker = ({ children, className = '' }) => (
  <span className={`inline-block rounded-full border-2 border-[#0b0b0f] px-3.5 py-1 text-[12px] font-extrabold uppercase tracking-[0.12em] shadow-[3px_3px_0_#0b0b0f] ${className}`}>
    {children}
  </span>
);

const H2 = ({ children, className = '' }) => (
  <h2 className={`m-0 text-[length:clamp(34px,5vw,72px)] font-extrabold leading-[0.95] tracking-[-0.04em] ${className}`}>{children}</h2>
);

/* ══════════════════════════════════════════════════════
   1. HERO SECTION — Banner + Showreel
══════════════════════════════════════════════════════ */
/* ══════════════════════════════════════════════════════
   1. HERO
══════════════════════════════════════════════════════ */
const VPHeroSection = () => {
  const ref = useRef(null);
  // white photo: dark navbar logo while the hero sits under the navbar
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => document.body.classList.toggle('nav-on-light', e.isIntersecting), {
      rootMargin: '0px 0px -90% 0px',
    });
    io.observe(ref.current);
    return () => {
      io.disconnect();
      document.body.classList.remove('nav-on-light');
    };
  }, []);

  return (
    <section ref={ref} className="relative overflow-hidden bg-[#dfdddd] pt-[clamp(96px,8vw,124px)] text-center text-[#0b0b0f]">
      <div className="relative z-10 px-[5vw]">
        <h1 className="m-0 mt-5 text-[length:clamp(34px,6vw,96px)] font-extrabold uppercase leading-[0.9] tracking-[-0.045em]">
          <span className="sr-only">Video Production Agency in Bengaluru: </span>
          <span className="block">Content is king.</span>
          <span className="block text-[#8b5cf6]">Production is crown.</span>
        </h1>
        <p className="mx-auto mb-0 mt-5 max-w-[620px] text-[length:clamp(15px,1.4vw,19px)] font-medium leading-relaxed text-[#4e4e63]">
          Combine creative direction with strong execution so every piece of content looks right, feels right, and works right.
        </p>
      </div>
      {/* full-width studio photo below the text; its plain top wall slides up behind the text and fades into the
          section colour, so the set itself is never covered */}
      <img
        src="/video-production/hero-studio-new.webp"
        alt="Buzziwah podcast and video studio set"
        width="1536"
        height="1024"
        fetchPriority="high"
        className="relative z-0 -mt-[clamp(10px,2vw,32px)] block h-auto w-full object-cover object-[50%_66%] [mask-image:linear-gradient(to_bottom,transparent,#000_22%)] sm:aspect-[5/2] max-sm:-mt-6"
      />
    </section>
  );
};

/* ══════════════════════════════════════════════════════
   1b. SHOWREEL — centred in a brand-purple band between the hero and the next section
══════════════════════════════════════════════════════ */
const SHOWREEL_ID = 'NgMFaxvs5rE';

// one giant line of text, repeated and drifting sideways behind the video
const BigLine = ({ text, className = '', reverse = false }) => (
  <div aria-hidden="true" className={`flex w-max whitespace-nowrap ${className}`} style={{ animation: `vp-drift 38s linear infinite${reverse ? ' reverse' : ''}` }}>
    {[0, 1].map((k) => (
      <span key={k} className="pr-[0.4em]">
        {text} {text} {text}
      </span>
    ))}
  </div>
);

// send a command to the YouTube player inside the iframe (needs enablejsapi=1)
const ytCommand = (iframe, func) => iframe?.contentWindow?.postMessage(JSON.stringify({ event: 'command', func, args: [] }), '*');

const VPShowreel = () => {
  const boxRef = useRef(null);
  const frameRef = useRef(null);
  const cursorRef = useRef(null);
  const [mounted, setMounted] = useState(false); // player loads once the section comes near the screen
  const [muted, setMuted] = useState(true);
  const [hover, setHover] = useState(false);
  const [paused, setPaused] = useState(false); // paused by the viewer with the pause button
  const pausedRef = useRef(false);
  pausedRef.current = paused;

  // load the player once the section is near the screen
  useEffect(() => {
    const el = boxRef.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setMounted(true), { rootMargin: '300px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // stop as soon as it scrolls (mostly) off screen; play again when it comes back, unless the viewer paused it
  useEffect(() => {
    const el = boxRef.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) ytCommand(frameRef.current, 'pauseVideo');
        else if (!pausedRef.current) ytCommand(frameRef.current, 'playVideo');
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const togglePause = () => {
    ytCommand(frameRef.current, paused ? 'playVideo' : 'pauseVideo');
    setPaused(!paused);
  };

  const toggleSound = () => {
    ytCommand(frameRef.current, muted ? 'unMute' : 'mute');
    ytCommand(frameRef.current, 'playVideo');
    setPaused(false);
    setMuted(!muted);
  };

  // the circle follows the mouse while it's over the video
  const onMove = (e) => {
    const box = boxRef.current.getBoundingClientRect();
    cursorRef.current.style.transform = `translate(${e.clientX - box.left}px, ${e.clientY - box.top}px) translate(-50%, -50%)`;
  };

  return (
    <section className="relative overflow-hidden bg-[#8b5cf6] py-[clamp(56px,7vw,110px)]">
      <style>{`@keyframes vp-drift { to { transform: translateX(-50%); } }
        @media (prefers-reduced-motion: reduce) { [style*="vp-drift"] { animation: none !important; } }`}</style>

      {/* giant text behind the video */}
      <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-[length:clamp(72px,14vw,220px)] font-extrabold uppercase leading-[0.95] tracking-[-0.05em]">
        <BigLine text="Lights · Camera · Content ✦" className="text-white" />
        <BigLine text="We turn ideas into real marketing output ·" className="text-white/[0.14]" reverse />
      </div>

      {/* the video: plays muted on loop; click for sound */}
      <div className="relative mx-auto w-[min(1000px,70vw)] max-md:w-[88vw]">
        <div
          ref={boxRef}
          onMouseMove={onMove}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          className="relative aspect-video overflow-hidden rounded-[clamp(16px,2vw,28px)] bg-black shadow-[0_40px_80px_-40px_rgba(20,6,50,0.7)] [transform:translateZ(0)] md:cursor-none"
        >
          <img src="/video-production/posters/showreel.webp" alt="" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
          {mounted && (
            <iframe
              ref={frameRef}
              title="Buzziwah showreel"
              src={`https://www.youtube.com/embed/${SHOWREEL_ID}?autoplay=1&mute=1&loop=1&playlist=${SHOWREEL_ID}&controls=0&rel=0&playsinline=1&modestbranding=1&enablejsapi=1`}
              className="absolute left-1/2 top-1/2 h-[112%] w-[112%] -translate-x-1/2 -translate-y-1/2 border-none"
              allow={IFRAME_ALLOW}
            />
          )}
          {/* click layer: toggles sound */}
          <button
            type="button"
            onClick={toggleSound}
            aria-label={muted ? 'Turn the showreel sound on' : 'Mute the showreel'}
            className="absolute inset-0 z-10 border-none bg-transparent p-0 md:cursor-none"
          >
            {/* touch screens: fixed circle in the corner */}
            <span className="absolute bottom-[6%] right-[5%] grid h-14 w-14 place-items-center rounded-full bg-[#0b0b0f] text-white md:hidden">
              {muted ? <SoundOnIcon /> : <MuteIcon />}
            </span>
          </button>
          {/* pause / play */}
          <button
            type="button"
            onClick={togglePause}
            onMouseEnter={() => setHover(false)}
            onMouseLeave={() => setHover(true)}
            aria-label={paused ? 'Play the showreel' : 'Pause the showreel'}
            className="absolute bottom-[clamp(10px,1.6vw,20px)] left-[clamp(10px,1.6vw,20px)] z-30 flex cursor-pointer items-center gap-2 rounded-full border-none bg-black/70 px-4 py-2 text-[12px] font-bold uppercase tracking-[0.1em] text-white backdrop-blur transition-colors hover:bg-[#adfa3b] hover:text-[#0b0b0f]"
          >
            {paused ? (
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
                <path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5z" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
                <rect x="6" y="4.5" width="4" height="15" rx="1" />
                <rect x="14" y="4.5" width="4" height="15" rx="1" />
              </svg>
            )}
            {paused ? 'Play' : 'Pause'}
          </button>
          {/* mouse-following circle */}
          <span
            ref={cursorRef}
            aria-hidden="true"
            className={`pointer-events-none absolute left-0 top-0 z-20 grid h-[84px] w-[84px] place-items-center rounded-full bg-[#0b0b0f] text-white transition-[opacity,scale] duration-200 max-md:hidden ${hover ? 'scale-100 opacity-100' : 'scale-50 opacity-0'}`}
            style={{ transform: 'translate(-200px, -200px)' }}
          >
            {muted ? <SoundOnIcon /> : <MuteIcon />}
          </span>
        </div>
      </div>
    </section>
  );
};

// play triangle placed so its centroid (not its bounding box) sits at the circle's centre
const SoundOnIcon = () => (
  <svg viewBox="0 0 24 24" className="h-[36%] w-[36%] fill-current" aria-hidden="true">
    <path d="M8.5 5.2v13.6a1 1 0 0 0 1.5.86l10.5-6.8a1 1 0 0 0 0-1.72L10 4.34a1 1 0 0 0-1.5.86z" transform="translate(-2.2 0)" />
  </svg>
);
const MuteIcon = () => (
  <svg viewBox="0 0 24 24" className="h-[38%] w-[38%] fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 9.5v5h4l5 4.5v-14l-5 4.5H3z" fill="currentColor" />
    <path d="M16.5 9.5l5 5M21.5 9.5l-5 5" />
  </svg>
);

/* ══════════════════════════════════════════════════════
   2. SERVICES SECTION — Making Content Look Right
══════════════════════════════════════════════════════ */
// Hand-drawn doodles (64x64, loose wobbly strokes) — one per service
const DOODLES = {
  // clapperboard
  film: ['M10 26.5c14-.8 30-.4 44 .6l-.8 25.6c-14 .9-28.6.6-42.6-.4z', 'M10.4 26.2l1.6-9.6c13.4-2.8 27.3-5.2 40.6-6.6l1.4 9.4', 'M20 15.4l5.6 9.8M31.6 13.2l5.4 10.4M43 11.6l5.2 10', 'M16 36.5c9.5-.6 21-.4 31.5.4M16.4 44c7.4-.4 15-.2 22.6.2'],
  // megaphone
  ad: ['M12 27.5c2-.5 4-.6 6-.4l-.4 11.2c-2 .4-4 .2-5.8-.4-1.5-3.3-1.4-7.2.2-10.4z', 'M18 27.2c8.6-3.6 17-8.6 24.6-14.4 1.4 12.6 1.6 25.4.4 38-7.6-5.2-16-9.6-25-12.6', 'M21.4 38.6l3.2 11.6c1.4.8 3.6.6 4.8-.6l-1.6-9.4', 'M49 22.6c2.6-1.4 5-3.2 7-5.4M50.4 32.6c2.8.2 5.4.2 8 0M49.4 42c2.4 1.6 4.6 3.6 6.6 5.8'],
  // phone with play
  reel: ['M21 8.6c7.6-.8 15.2-.6 22.8.4 1.2 15.6 1.4 31.4.4 47-7.8.8-15.6.6-23.4-.4-1.4-15.6-1.4-31.4.2-47z', 'M28.2 26.4c4.4 2 8.6 4.4 12.4 7.2-3.8 2.8-8 5.2-12.4 7.2-.6-4.8-.6-9.6 0-14.4z', 'M29 13.4c2-.2 4-.2 6 0', 'M30.4 50.2c1.2-.4 2.4-.4 3.6 0'],
  // microphone
  mic: ['M25 13.2c3.6-4.8 10.6-4.8 14.2-.2 2.4 6.4 2.4 13.2.2 19.6-3.8 4.2-10.6 4.2-14.4 0-2.4-6.4-2.4-13.2 0-19.4z', 'M18.4 29.4c.4 8.4 6.4 13.8 13.8 14 7.4-.2 13.4-5.8 13.6-14', 'M32.2 43.8l-.2 9.4M23.6 54.2c5.8-.6 11.6-.6 17.2.2', 'M26.4 20.4c3.6-.4 7.4-.4 11 .2M26.2 25.6c3.8-.2 7.6-.2 11.4.2'],
  // camera
  camera: ['M9.6 24c14.8-1.4 29.8-1.6 44.8-.2.8 8.8.8 17.6-.2 26.4-14.8 1.2-29.6 1.2-44.4-.2-1-8.6-1-17.4-.2-26z', 'M23.8 23.4l3.4-7.4c3.6-.6 7.2-.6 10.8.2l3.2 7.4', 'M32.2 29.6c5.4.2 8.8 3.6 8.6 8.2-.2 4.6-3.8 7.6-8.6 7.6-4.8-.2-8.4-3.4-8.4-8 .2-4.4 3.6-7.8 8.4-7.8z', 'M45.4 29c1.4-.2 2.8-.2 4.2.2'],
  // phone with heart
  social: ['M21 8.6c7.6-.8 15.2-.6 22.8.4 1.2 15.6 1.4 31.4.4 47-7.8.8-15.6.6-23.4-.4-1.4-15.6-1.4-31.4.2-47z', 'M32.4 40.6c-4.6-3.4-8.4-6.6-8.2-10.6.2-3.4 4.4-5.2 8-1.6 3.6-3.6 8-1.8 8.2 1.6.2 4-3.6 7.2-8 10.6z', 'M29 13.4c2-.2 4-.2 6 0', 'M46.6 18.4c2.6-1.6 5.4-2.8 8.4-3.4M47.8 26c2.8.2 5.6.6 8.2 1.4'],
  // pen writing a squiggle
  script: ['M38.8 9.8c2.8-1.2 5.8 1.2 6.4 4.2L26.6 41.6l-7.8 3.2 1.2-8.4z', 'M34.6 14.8c2.4.6 4.4 2.2 5.8 4.4', 'M8.6 54.4c4.6-4.8 8.4-.2 12.4-3.8 4.2-3.6 7.6 2.4 12 .2 4.6-2.4 8.2.8 12.4-.6 3-1 6-1.6 9-1.2'],
  // checklist
  plan: ['M15 9.8c11.6-1 23.2-.8 34.6.4.8 14.8.8 29.6-.2 44.4-11.4.8-23 .8-34.4-.2-1-14.8-1-29.8 0-44.6z', 'M20.6 20.4l2.8 3 5-6', 'M32 20.4c4.2-.2 8.6-.2 12.6.2', 'M20.6 31.4l2.8 3 5-6', 'M32 31.6c4.2-.2 8.6-.2 12.6.2', 'M21 43.4c1.6-.2 3.4-.2 5 .2M32 43.2c3-.2 6-.2 9 .2'],
  // scissors cutting a film strip
  edit: ['M14.2 15.2c3.6-1.6 7.4.6 7.6 4.2.2 3.4-3 5.8-6.6 5.2-3.4-.6-4.8-6.8-1-9.4z', 'M14.2 39.4c3.6-1.6 7.4.6 7.6 4.2.2 3.4-3 5.8-6.6 5.2-3.4-.6-4.8-6.8-1-9.4z', 'M20.4 23.6l17.4 11M20.4 41.4l17.6-11.6', 'M38.6 24.4c6-.6 12-.4 17.8.4l-.4 15.4c-6 .6-12 .6-17.8-.2', 'M44.2 24.6l-.4 15.8M50.2 24.8l-.2 15.4'],
  // sparkle swirl
  motion: ['M31.6 9.4c1.4 8 4.8 11.4 12.6 12.8-7.8 1.6-11.2 5-12.6 12.8-1.6-7.8-5-11.2-12.8-12.8 7.8-1.4 11.2-4.8 12.8-12.8z', 'M45.4 37.4c.8 4.4 2.6 6.2 7 7-4.4.8-6.2 2.6-7 7-.8-4.4-2.6-6.2-7-7 4.4-.8 6.2-2.6 7-7z', 'M9.4 50.4c3.4-6.6 9-9.4 14.8-7.4 4 1.4 3.6 6.4-.4 6.6-3.8.2-4.6-5.2.2-8.4'],
};

const SERVICES = [
  { doodle: 'film', text: 'Brand Films & Corporate Videos' },
  { doodle: 'ad', text: 'Ad Films & Performance Creatives' },
  { doodle: 'reel', text: 'Reels & Short-form Content' },
  { doodle: 'mic', text: 'Podcast Production' },
  { doodle: 'camera', text: 'Product & Service Shoots' },
  { doodle: 'social', text: 'Social Media Content Shoots' },
  { doodle: 'script', text: 'Scriptwriting & Creative Direction' },
  { doodle: 'plan', text: 'Shoot Planning & Execution' },
  { doodle: 'edit', text: 'Video Editing & Post-Production' },
  { doodle: 'motion', text: 'Motion Graphics & Visual Enhancements' },
];

// draws itself in (stroke animation) when `drawn` turns true
const Doodle = ({ name, drawn = true, delay = 0, className = '' }) => (
  <svg viewBox="0 0 64 64" className={`fill-none stroke-current ${className}`} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {DOODLES[name].map((d, j) => (
      <path
        key={d}
        d={d}
        pathLength="1"
        strokeDasharray="1"
        style={{ strokeDashoffset: drawn ? 0 : 1, transition: `stroke-dashoffset 700ms ease-out ${drawn ? delay + j * 120 : 0}ms` }}
      />
    ))}
  </svg>
);
// card looks, cycled (like the art cards in the reference: each one its own colour block)
const CASCADE_TONES = [
  'bg-[#2e1065] text-white',
  'bg-[#adfa3b] text-[#0b0b0f]',
  'bg-white text-[#0b0b0f]',
  'bg-[#8b5cf6] text-white',
  'bg-[#f3eeff] text-[#0b0b0f]',
];

// one row of 5 overlapping cards stepping down from top-left to bottom-right.
// Closed: all five stacked in one spot with card 5 in front; open: card 5 leaves first, then 4, 3, 2.
const Cascade = ({ items, offset, open }) => (
  <div className="relative h-[clamp(250px,24vw,330px)]">
    {items.map((sv, i) => {
      const k = i + offset;
      const delay = open ? (items.length - 1 - i) * 110 : i * 50;
      return (
        <div
          key={sv.text}
          className={`group absolute flex aspect-[4/5] w-[clamp(130px,12.5vw,176px)] flex-col justify-between rounded-[clamp(16px,1.6vw,22px)] p-[clamp(12px,1.2vw,16px)] shadow-[0_18px_40px_-18px_rgba(46,16,101,0.55)] ${CASCADE_TONES[k % CASCADE_TONES.length]}`}
          style={{
            left: open ? `${i * 19}%` : '0%',
            top: open ? `${i * 11}%` : '0%',
            zIndex: i + 1, // later cards always in front, so card 5 tops the stack
            rotate: `${k % 2 ? 2 : -2}deg`,
            transition: `left 700ms cubic-bezier(0.22,1,0.36,1) ${delay}ms, top 700ms cubic-bezier(0.22,1,0.36,1) ${delay}ms, translate 300ms, rotate 300ms`,
          }}
        >
          <div className="flex items-start justify-between">
            <Doodle name={sv.doodle} drawn={open} delay={delay + 500} className="h-[clamp(48px,4.6vw,66px)] w-[clamp(48px,4.6vw,66px)]" />
            <span className="text-[11px] font-extrabold tracking-[0.12em] opacity-60">{String(k + 1).padStart(2, '0')}</span>
          </div>
          <span className={`text-[length:clamp(12px,1.05vw,15px)] font-extrabold uppercase leading-[1.1] tracking-[-0.01em] ${i < items.length - 1 ? 'max-w-[72%]' : ''}`}>{sv.text}</span>
        </div>
      );
    })}
  </div>
);

// "What we do": heading on the left, the 10 services as two diagonal rows of cards on the right
const VPServicesSection = () => {
  const cardsRef = useRef(null);
  const [open, setOpen] = useState(false);
  // fan the cards out each time the section comes into view, tuck them back when it leaves
  useEffect(() => {
    const el = cardsRef.current;
    if (!el) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setOpen(true);
      return undefined;
    }
    const io = new IntersectionObserver(([e]) => setOpen(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
  <section className="overflow-hidden bg-[#f5f3ee] px-[5vw] py-[clamp(70px,9vw,130px)] text-[#0b0b0f]">
    <div className="mx-auto grid max-w-[1320px] items-center gap-[clamp(36px,5vw,72px)] lg:grid-cols-[0.8fr_1.2fr]">
      <div>
        <Pill>✦ What we do ✦</Pill>
        <H2 className="mt-5 !text-[length:clamp(40px,5.6vw,84px)] uppercase">
          Making content <span className="text-[#8b5cf6]">look right</span>
        </H2>
        <span className="mt-6 inline-block -rotate-2 rounded-full border-2 border-[#0b0b0f] bg-[#adfa3b] px-4 py-1 text-[13px] font-extrabold uppercase tracking-[0.12em] shadow-[3px_3px_0_#0b0b0f]">
          10 services · one team
        </span>
      </div>
      <div ref={cardsRef} className="flex flex-col gap-[clamp(8px,1.4vw,20px)] max-sm:hidden">
        <Cascade items={SERVICES.slice(0, 5)} offset={0} open={open} />
        <Cascade items={SERVICES.slice(5)} offset={5} open={open} />
      </div>
      {/* phones: a simple 2-column grid */}
      <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 sm:hidden">
        {SERVICES.map((sv, k) => (
          <li key={sv.text} className={`flex flex-col gap-3 rounded-[16px] p-3 shadow-[0_14px_30px_-16px_rgba(46,16,101,0.55)] ${CASCADE_TONES[k % CASCADE_TONES.length]}`}>
            <Doodle name={sv.doodle} className="h-12 w-12" />
            <span className="text-[13px] font-extrabold uppercase leading-tight">{sv.text}</span>
          </li>
        ))}
      </ul>
    </div>
  </section>
  );
};

/* ══════════════════════════════════════════════════════
   3. IN-HOUSE STUDIO — Nearby Studio
══════════════════════════════════════════════════════ */
const STUDIO_USES = ['Model Photoshoots', 'Creative Product Shoots', 'Podcast Setups', 'Green Screen Productions', 'Social Media Content Shoots'];

const VPStudioSection = () => (
  <section className="bg-[#8b5cf6] px-[5vw] py-[clamp(70px,9vw,130px)]">
    <div className="mx-auto grid max-w-[1200px] items-stretch gap-[clamp(16px,2vw,28px)] lg:grid-cols-[1.15fr_1fr]">
      {/* story */}
      <div className={`flex flex-col justify-center bg-[#fbfaff] p-[clamp(24px,3.6vw,56px)] text-[#0b0b0f] ${CARD}`}>
        <Sticker className="w-fit -rotate-2 bg-[#adfa3b]">✦ Infrastructure</Sticker>
        <H2 className="mt-5 uppercase">
          In-house studio, <span className="text-[#8b5cf6]">built</span> to produce
        </H2>
        <p className="mb-0 mt-5 text-[length:clamp(16px,1.4vw,19px)] leading-relaxed text-[#4e4e63]">
          With our in-house studio and production team, backed by strong executional expertise, we turn ideas into real
          marketing output.
        </p>
        <p className="mb-0 mt-4 text-[length:clamp(16px,1.4vw,19px)] leading-relaxed text-[#4e4e63]">
          Operating from a <strong className="text-[#0b0b0f]">600 sq. ft. studio floor by Sripada Studios</strong>, we are
          equipped to handle a wide range of content needs.
        </p>
      </div>

      {/* Nearby Studio */}
      <div className={`flex flex-col gap-6 bg-[#2e1065] p-[clamp(24px,3.6vw,56px)] text-white ${CARD}`}>
        <img src="/clientlogos/Nearby studio_white.webp" alt="Nearby Studio" width="190" height="66" className="block h-auto w-[clamp(140px,14vw,190px)]" />
        <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
          {STUDIO_USES.map((u) => (
            <li key={u} className="flex items-center gap-3 rounded-[14px] bg-white/[0.08] px-4 py-3 text-[15px] font-semibold">
              <span aria-hidden="true" className="text-[#adfa3b]">✓</span>
              {u}
            </li>
          ))}
        </ul>
        <a
          href="https://nearbystudio.in/studios"
          target="_blank"
          rel="noreferrer"
          className="mt-auto block rounded-full border-2 border-[#0b0b0f] bg-[#adfa3b] px-6 py-4 text-center text-[13px] font-extrabold uppercase tracking-[0.12em] text-[#0b0b0f] no-underline shadow-[4px_4px_0_#0b0b0f] transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-white"
        >
          Book Studio Space →
        </a>
      </div>
    </div>
  </section>
);

/* ══════════════════════════════════════════════════════
   4. PRODUCTION BY BUZZIWAH — work showcase
══════════════════════════════════════════════════════ */
const IFRAME_ALLOW = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';

/* Work shown on the monitor. yt = YouTube id(s), mp4 = local video; area = desktop grid placement
   (row-start / col-start / row-end / col-end on a 5-column, 7-row screen grid). */
const IG = 'https://www.instagram.com/reel/';
const WORK = [
  { key: 'title', area: '3/2/4/5' },
  { key: 'aanya', cat: 'Landscape Showcase Videos', title: 'Aanya Hospital', yt: ['9DsV_IDSHvM'], area: '1/2/3/5', wide: true },
  { key: 'ai', cat: 'AI-powered Content Production', title: 'AI Content', mp4: '/SERICES CONTENTS/AI_CONTENT.mp4', poster: 'ai-content', ig: `${IG}DYJLwFPTsm9/`, area: '1/1/4/2' },
  { key: 'explainer', cat: 'Explainer Videos', title: 'Explainers', mp4: '/SERICES CONTENTS/EXPLAINER_REEL.mp4', poster: 'explainer-reel', ig: `${IG}DYewg7PqhXM/`, area: '1/5/4/6' },
  { key: 'lilbeez', cat: 'Podcast Shoots', title: 'LilBeez', yt: ['WtMC0Vj6fYo'], area: '4/1/6/3', wide: true },
  { key: 'youtube', cat: 'YouTube Videos', title: 'Long-form YouTube', yt: ['S4Gp6JwiJWU', 'XT1aAmrhdtk'], area: '4/3/6/5', wide: true },
  { key: 'photo', cat: 'Photoshoots', title: 'Model / Product / Lifestyle', clients: 'Fitness Factory, Kovedaa', mp4: '/SERICES CONTENTS/PHOTOSHOOT_REEL.mp4', poster: 'photoshoot-reel', ig: `${IG}DWDGshoyamF/`, area: '4/5/7/6' },
  { key: 'cta', area: '7/5/8/6' },
  { key: 'ads', cat: 'Ad Films & Performance Creatives', title: 'Ad Films', clients: 'HearFon, Lilbeez', yt: ['XTkG1AfAcP0'], area: '6/1/8/3', wide: true },
  { key: 'bts', cat: 'Social Media Content Shoots', title: 'BTS & Green Screen Productions', mp4: '/clientlogos/nearby-studio-tour.mp4', poster: 'studio-tour-410', area: '6/3/8/5', wide: true },
];

const coverOf = (w) => (w.poster ? `/video-production/posters/${w.poster}.webp` : `https://i.ytimg.com/vi/${w.yt[0]}/hqdefault.jpg`);

// Pop-up player for a tile
const WorkModal = ({ w, onClose }) => {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);
  const portrait = !!w.mp4 && !w.wide;
  return (
    <div role="dialog" aria-modal="true" aria-label={w.title} className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm" onClick={onClose}>
      <div className={`relative w-full ${portrait ? 'max-w-[min(420px,48vh)]' : 'max-w-[1100px]'}`} onClick={(e) => e.stopPropagation()}>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3 text-white">
          <div>
            <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#adfa3b]">{w.cat}</span>
            <span className="block text-[20px] font-extrabold">{w.title}</span>
          </div>
          <div className="flex items-center gap-2">
            {w.yt && w.yt.length > 1 && (
              <div className="flex gap-1 rounded-full border-2 border-white/30 p-1">
                {w.yt.map((id, i) => (
                  <button key={id} type="button" onClick={() => setIdx(i)} className={`rounded-full px-3 py-1 text-[11px] font-extrabold uppercase ${idx === i ? 'bg-[#adfa3b] text-[#0b0b0f]' : 'text-white/80'}`}>
                    Video {i + 1}
                  </button>
                ))}
              </div>
            )}
            {w.ig && (
              <a href={w.ig} target="_blank" rel="noreferrer" className="text-[13px] font-bold text-white underline decoration-2 underline-offset-4">
                Instagram ↗
              </a>
            )}
            <button type="button" onClick={onClose} aria-label="Close" className="grid h-10 w-10 place-items-center rounded-full border-2 border-[#0b0b0f] bg-[#adfa3b] text-[18px] font-bold text-[#0b0b0f]">
              ✕
            </button>
          </div>
        </div>
        <div className={`overflow-hidden rounded-[18px] border-2 border-white/20 bg-black ${portrait ? 'aspect-[9/16]' : 'aspect-video'}`}>
          {w.yt ? (
            <iframe key={w.yt[idx]} title={w.title} src={`https://www.youtube.com/embed/${w.yt[idx]}?autoplay=1&playsinline=1&rel=0`} className="h-full w-full border-none" allow={IFRAME_ALLOW} allowFullScreen />
          ) : (
            <video src={w.mp4} poster={coverOf(w)} className="h-full w-full bg-black object-contain" controls autoPlay playsInline />
          )}
        </div>
      </div>
    </div>
  );
};

/* "Production by Buzziwah": a wall of rounded video covers in five organically placed columns (each column its
   own tile size and starting height). Any tile opens the pop-up player. */
const VIDEOS = WORK.filter((w) => w.title && (w.yt || w.mp4));
const byKey = (k) => VIDEOS.find((w) => w.key === k);
// Every video on the wall appears exactly once (the showreel isn't here: it already plays near the top of the page).
// The two long-form YouTube videos each get their own tile.
const WALL = [
  [byKey('aanya'), byKey('ai')],
  [byKey('explainer'), byKey('lilbeez')],
  [byKey('bts')],
  [{ ...byKey('youtube'), key: 'youtube1', yt: ['S4Gp6JwiJWU'] }, byKey('photo')],
  [byKey('ads'), { ...byKey('youtube'), key: 'youtube2', yt: ['XT1aAmrhdtk'] }],
];
// per column: tile shape and how far down the column starts (organic, uneven placement)
const WALL_COLS = [
  // rise: how far below the column starts (px), delay and duration (ms) of its slide up
  { aspect: 'aspect-[5/7]', top: 'sm:mt-[clamp(80px,15vw,250px)]', rise: 260, delay: 120, dur: 1000 },
  { aspect: 'aspect-[3/4]', top: '', rise: 420, delay: 0, dur: 1150 },
  // the studio-tour video is 60:29 (non-square pixels), so the tile uses that shape
  { aspect: 'aspect-[60/29]', top: 'sm:self-stretch sm:justify-center', rise: 340, delay: 220, dur: 950 },
  { aspect: 'aspect-[3/4]', top: 'sm:mt-[clamp(8px,1.2vw,18px)]', rise: 480, delay: 80, dur: 1250 },
  { aspect: 'aspect-[2/3]', top: 'sm:mt-[clamp(66px,12.6vw,220px)]', rise: 300, delay: 300, dur: 1050 },
];

// cover image; YouTube thumbnails have letterbox bars, so zoom them a little
const Cover = ({ w, className = '' }) => (
  <img src={coverOf(w)} alt="" loading="lazy" decoding="async" className={`h-full w-full object-cover ${w.yt ? 'scale-[1.35]' : ''} ${className}`} />
);

const VPShowcase = () => {
  const [open, setOpen] = useState(null);
  const wallRef = useRef(null);
  const [shown, setShown] = useState(false);
  // columns rise into place each time the wall comes into view
  useEffect(() => {
    const el = wallRef.current;
    if (!el) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(true);
      return undefined;
    }
    const io = new IntersectionObserver(([e]) => setShown(e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);



  return (
    <section className="bg-[#f5f3ee] px-[clamp(12px,3vw,40px)] py-[clamp(70px,9vw,130px)] text-[#0b0b0f]">
      <div className="mx-auto mb-[clamp(28px,3.6vw,48px)] max-w-[1200px] text-center">
        <span className="inline-block rounded-full bg-[#2e1065] px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-white">✦ Our work ✦</span>
        <h2 className="m-0 mt-5 text-[length:clamp(32px,4.6vw,68px)] font-extrabold uppercase leading-[0.95] tracking-[-0.04em]">
          Production by <span className="text-[#8b5cf6]">Buzziwah</span>
        </h2>
      </div>

      {/* the wall: five columns, each with its own tile size and starting height */}
      <div ref={wallRef} className="grid w-full grid-cols-3 items-start gap-[clamp(12px,1.8vw,32px)] sm:grid-cols-[0.78fr_1fr_2.3fr_1.06fr_0.84fr]">
        {WALL.map((col, c) => (
          <div
            key={c}
            className={`relative flex flex-col gap-[clamp(14px,2.4vw,40px)] ${WALL_COLS[c].top} ${c === 0 || c === 4 ? 'max-sm:hidden' : ''}`}
            style={{
              transform: shown ? 'translateY(0)' : `translateY(${WALL_COLS[c].rise}px)`,
              opacity: shown ? 1 : 0,
              transition: `transform ${WALL_COLS[c].dur}ms cubic-bezier(0.22,1,0.36,1) ${shown ? WALL_COLS[c].delay : 0}ms, opacity ${WALL_COLS[c].dur * 0.6}ms ease ${shown ? WALL_COLS[c].delay : 0}ms`,
            }}
          >
            {col.map((w) => (
              <button
                key={w.key}
                type="button"
                onClick={() => setOpen(w)}
                aria-label={`Play: ${w.title}`}
                className={`group relative w-full cursor-pointer overflow-hidden rounded-[clamp(16px,1.8vw,26px)] border-none bg-[#ede9fe] p-0 shadow-[0_14px_30px_-18px_rgba(46,16,101,0.5)] ${WALL_COLS[c].aspect}`}
              >
                <Cover w={w} className="transition-transform duration-500 group-hover:scale-[1.08]" />
                {/* play hint */}
                <span className="absolute bottom-[clamp(8px,1vw,14px)] right-[clamp(8px,1vw,14px)] grid h-[clamp(30px,2.8vw,40px)] w-[clamp(30px,2.8vw,40px)] place-items-center rounded-full bg-[#8b5cf6] text-white shadow-[0_6px_16px_-6px_rgba(46,16,101,0.7)] transition-transform duration-300 group-hover:scale-110">
                  <svg viewBox="0 0 24 24" className="h-[42%] w-[42%] fill-current" aria-hidden="true">
                    <path d="M8.5 5.2v13.6a1 1 0 0 0 1.5.86l10.5-6.8a1 1 0 0 0 0-1.72L10 4.34a1 1 0 0 0-1.5.86z" transform="translate(-2.2 0)" />
                  </svg>
                </span>
              </button>
            ))}
            {c === 2 && (
              <div className="text-center max-sm:hidden sm:absolute sm:inset-x-0 sm:bottom-0">
                <a href="/case-studies" className="inline-flex items-center gap-2 rounded-full bg-[#adfa3b] px-7 py-3.5 text-[13px] font-extrabold uppercase tracking-[0.1em] text-[#0b0b0f] no-underline transition-transform hover:-translate-y-0.5">
                  See case studies ↗
                </a>
              </div>
            )}
          </div>
        ))}
      </div>
      {/* phones: button under the wall */}
      <div className="mt-6 text-center sm:hidden">
        <a href="/case-studies" className="inline-flex items-center gap-2 rounded-full bg-[#adfa3b] px-7 py-3.5 text-[13px] font-extrabold uppercase tracking-[0.1em] text-[#0b0b0f] no-underline">
          See case studies ↗
        </a>
      </div>


      {open && <WorkModal w={open} onClose={() => setOpen(null)} />}
    </section>
  );
};

/* ══════════════════════════════════════════════════════
   PAGE ASSEMBLY
══════════════════════════════════════════════════════ */
const VideoProductionPage = () => (
  <div className="vp-page bg-[#8b5cf6] font-['Geom','Montserrat',sans-serif]">
    <VPHeroSection />
    <VPShowreel />
    <VPServicesSection />
    <VPStudioSection />
    <VPShowcase />
  </div>
);

export default VideoProductionPage;
