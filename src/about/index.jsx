import React from 'react';
import CrewTrail from './CrewTrail';
import '../home/Home.css';

// A word with a comic sticker stuck onto it (white die-cut edge + hard shadow).
// Intro: nothing until `appearAt`, then it lands with its top-right corner peeled back and is smoothed flat
// by `stuckAt`. After that: hover peels the edge nearest the cursor, press-and-drag lifts it and moves it,
// and on release it stays put for 2s, then slides back onto its word.
//
// Peel geometry: a fold line with unit normal n at offset c (box px, y down). Points with p·n > c are peeled
// and mirrored across the line, p' = (I − 2nnᵀ)p + 2c·n, i.e. CSS matrix(1−2nx², −2nxny, −2nxny, 1−2ny², 2c·nx, 2c·ny).
const START_PEEL = 0.55; // share of the sticker still peeled when it lands
const HOVER_PEEL = 0.25;
const PRESS_PEEL = 0.4;
const HOLD_AFTER_DROP = 2000;
const RETURN_MS = 650;
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const pt = (x, y) => `${x}px ${y}px`;

const Sticker = ({ src, appearAt = 1000, stuckAt = 3000, className = '', children }) => {
  const boxRef = React.useRef(null);
  const flatRef = React.useRef(null);
  const flapRef = React.useRef(null);
  const flapShapeRef = React.useRef(null);

  React.useEffect(() => {
    const box = boxRef.current;
    const flat = flatRef.current;
    const flap = flapRef.current;
    const flapShape = flapShapeRef.current;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const s = {
      start: performance.now(),
      live: false, // intro finished: interactive
      peel: 0, peelTarget: 0,
      dir: -Math.PI / 4, dirTarget: -Math.PI / 4, // angle of n; −45° peels the top-right corner
      lift: 0, liftTarget: 0,
      x: 0, y: 0,
      drag: null, back: null,
      last: 0,
    };
    let raf = 0;
    let cancelled = false;
    let holdTimer = 0;

    const drawPeel = (peel, dir) => {
      if (peel < 0.002) {
        flat.style.clipPath = '';
        flap.style.display = 'none';
        return;
      }
      const W = box.offsetWidth;
      const H = box.offsetHeight;
      const nx = Math.cos(dir);
      const ny = Math.sin(dir);
      const proj = [0, W * nx, H * ny, W * nx + H * ny];
      const lo = Math.min(...proj);
      const hi = Math.max(...proj);
      const c = hi - peel * (hi - lo); // fold line offset
      const L = 4 * (W + H);
      const qx = c * nx;
      const qy = c * ny;
      const tx = -ny * L;
      const ty = nx * L;
      const a = pt(qx - tx, qy - ty);
      const b = pt(qx + tx, qy + ty);
      flat.style.clipPath = `polygon(${a}, ${b}, ${pt(qx + tx - nx * L, qy + ty - ny * L)}, ${pt(qx - tx - nx * L, qy - ty - ny * L)})`;
      flapShape.style.clipPath = `polygon(${a}, ${b}, ${pt(qx + tx + nx * L, qy + ty + ny * L)}, ${pt(qx - tx + nx * L, qy - ty + ny * L)})`;
      flap.style.display = 'block';
      flap.style.transform = `matrix(${1 - 2 * nx * nx}, ${-2 * nx * ny}, ${-2 * nx * ny}, ${1 - 2 * ny * ny}, ${2 * c * nx}, ${2 * c * ny})`;
    };

    const frame = (now) => {
      raf = 0;
      if (cancelled) return;
      const dt = s.last ? Math.min((now - s.last) / 1000, 1 / 20) : 1 / 60;
      s.last = now;
      const t = now - s.start;
      let landScale = 1;

      if (!s.live) {
        if (t < appearAt) {
          raf = requestAnimationFrame(frame);
          return;
        }
        if (t >= stuckAt) {
          goLive();
        } else {
          const land = Math.min((t - appearAt) / 350, 1);
          box.style.opacity = String(land);
          landScale = 1.12 - 0.12 * ease(land);
          const hold = appearAt + 450;
          s.peel = START_PEEL * (1 - (t < hold ? 0 : ease((t - hold) / (stuckAt - hold))));
        }
      } else {
        const k = 1 - Math.exp(-dt / 0.09);
        s.peel += (s.peelTarget - s.peel) * k;
        s.lift += (s.liftTarget - s.lift) * k;
        s.dir += Math.atan2(Math.sin(s.dirTarget - s.dir), Math.cos(s.dirTarget - s.dir)) * (1 - Math.exp(-dt / 0.12));
        if (s.back) {
          const r = Math.min((now - s.back.t0) / RETURN_MS, 1);
          const e = ease(r);
          s.x = s.back.x * (1 - e);
          s.y = s.back.y * (1 - e);
          if (r >= 1) {
            s.back = null;
            box.style.zIndex = '';
          }
        }
      }

      box.style.translate = `${s.x}px ${s.y}px`;
      box.style.scale = String(landScale * (1 + 0.08 * s.lift));
      drawPeel(s.peel, s.dir);

      const busy = !s.live || s.drag || s.back
        || Math.abs(s.peel - s.peelTarget) > 0.001 || Math.abs(s.lift - s.liftTarget) > 0.001;
      if (busy) raf = requestAnimationFrame(frame);
      else s.last = 0;
    };
    const wake = () => {
      if (!raf && !cancelled) raf = requestAnimationFrame(frame);
    };

    function goLive() {
      s.live = true;
      s.peel = 0;
      box.style.opacity = '1';
      box.style.pointerEvents = 'auto';
    }

    // ── interaction (only once stuck) ──
    const aimAt = (e) => {
      const r = box.getBoundingClientRect();
      const vx = e.clientX - (r.left + r.width / 2);
      const vy = e.clientY - (r.top + r.height / 2);
      if (Math.hypot(vx, vy) > 4) s.dirTarget = Math.atan2(vy, vx);
    };
    const onEnter = (e) => {
      if (!s.live) return;
      aimAt(e);
      if (!s.drag) s.peelTarget = HOVER_PEEL;
      wake();
    };
    const onMove = (e) => {
      if (!s.live) return;
      if (s.drag) {
        s.x = e.clientX - s.drag.dx;
        s.y = e.clientY - s.drag.dy;
      } else {
        aimAt(e);
        s.peelTarget = HOVER_PEEL;
      }
      wake();
    };
    const onLeave = () => {
      if (!s.drag) s.peelTarget = 0;
      wake();
    };
    const onDown = (e) => {
      if (!s.live || e.button !== 0) return;
      e.preventDefault();
      clearTimeout(holdTimer);
      s.back = null;
      try { box.setPointerCapture(e.pointerId); } catch { /* pointer already gone */ }
      s.drag = { id: e.pointerId, dx: e.clientX - s.x, dy: e.clientY - s.y };
      aimAt(e);
      s.peelTarget = PRESS_PEEL;
      s.liftTarget = 1;
      box.style.zIndex = '30';
      box.style.cursor = 'grabbing';
      wake();
    };
    const onUp = (e) => {
      if (!s.drag || s.drag.id !== e.pointerId) return;
      s.drag = null;
      s.liftTarget = 0;
      s.peelTarget = e.pointerType === 'mouse' && box.matches(':hover') ? HOVER_PEEL : 0;
      box.style.cursor = '';
      if (s.x || s.y) {
        holdTimer = setTimeout(() => {
          s.back = { x: s.x, y: s.y, t0: performance.now() };
          wake();
        }, HOLD_AFTER_DROP);
      }
      wake();
    };

    box.addEventListener('pointerenter', onEnter);
    box.addEventListener('pointermove', onMove);
    box.addEventListener('pointerleave', onLeave);
    box.addEventListener('pointerdown', onDown);
    box.addEventListener('pointerup', onUp);
    box.addEventListener('pointercancel', onUp);

    // Intro is timed from mount; the timer guarantees the stuck state even if frames are throttled (background tab)
    const liveTimer = setTimeout(() => { if (!s.live) { goLive(); wake(); } }, reduce ? 0 : stuckAt + 50);
    if (reduce) goLive();
    else wake();

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      clearTimeout(liveTimer);
      clearTimeout(holdTimer);
      box.removeEventListener('pointerenter', onEnter);
      box.removeEventListener('pointermove', onMove);
      box.removeEventListener('pointerleave', onLeave);
      box.removeEventListener('pointerdown', onDown);
      box.removeEventListener('pointerup', onUp);
      box.removeEventListener('pointercancel', onUp);
    };
  }, [appearAt, stuckAt]);

  return (
    <span className="relative inline-block whitespace-nowrap">
      {children}
      <span
        ref={boxRef}
        aria-hidden="true"
        className={`pointer-events-none absolute z-10 cursor-grab touch-none select-none opacity-0 ${className}`}
      >
        <img
          ref={flatRef}
          src={src}
          alt=""
          draggable="false"
          className="pointer-events-none block h-auto w-full max-w-none [filter:drop-shadow(3px_0_0_#fff)_drop-shadow(-3px_0_0_#fff)_drop-shadow(0_3px_0_#fff)_drop-shadow(0_-3px_0_#fff)_drop-shadow(5px_6px_0_rgba(24,8,56,0.35))]"
        />
        {/* Peeled part: the sticker's grey back, mirrored over the fold, casting a soft shadow */}
        <span ref={flapRef} className="pointer-events-none absolute inset-0 hidden origin-top-left [filter:drop-shadow(0_3px_4px_rgba(24,8,56,0.45))]">
          <span
            ref={flapShapeRef}
            className="absolute inset-0 bg-[linear-gradient(to_top_right,#a1a1aa,#e4e4e7_35%,#f4f4f5)]"
            style={{ maskImage: `url("${src}")`, WebkitMaskImage: `url("${src}")`, maskSize: '100% 100%', WebkitMaskSize: '100% 100%' }}
          />
        </span>
      </span>
    </span>
  );
};

// "Mindset & Collaboration" as a die-cut text sticker: bubbly stacked letters on a cream backing that follows
// their shape, a white cut edge, a hard shadow, plus smiley + flower doodles. The backing, edge and shadow are
// the same shapes (<use>) drawn with ever thicker round strokes underneath, so the cut line hugs the letters.
const Smiley = ({ x, y, r = 17 }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill="#adfa3b" stroke="#0b0b0f" strokeWidth="2.5" />
    <ellipse cx={-r * 0.33} cy={-r * 0.22} rx="2" ry="3.2" fill="#0b0b0f" />
    <ellipse cx={r * 0.33} cy={-r * 0.22} rx="2" ry="3.2" fill="#0b0b0f" />
    <path d={`M ${-r * 0.55} ${r * 0.12} Q 0 ${r * 0.75} ${r * 0.55} ${r * 0.12}`} fill="none" stroke="#0b0b0f" strokeWidth="2.5" strokeLinecap="round" />
  </g>
);
const Flower = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`} stroke="#0b0b0f" strokeWidth="2.2">
    {[0, 60, 120, 180, 240, 300].map((deg) => (
      <ellipse key={deg} cx="0" cy="-9" rx="5.5" ry="8.5" fill="#fff" transform={`rotate(${deg})`} />
    ))}
    <circle r="4.5" fill="#8b5cf6" />
  </g>
);

const MindsetSticker = ({ className = '' }) => {
  const ref = React.useRef(null);
  const [slapped, setSlapped] = React.useState(false);
  const [fontReady, setFontReady] = React.useState(false);

  // Load the bubbly sticker font (Bagel Fat One, subset to these letters, 2KB) and redraw once it is in
  React.useEffect(() => {
    let alive = true;
    if (typeof FontFace === 'undefined') return undefined;
    new FontFace('Bagel Sticker', 'url(/fonts/bagel-fat-one-sticker.woff2)')
      .load()
      .then((face) => {
        document.fonts.add(face);
        if (alive) setFontReady(true);
      })
      .catch(() => {});
    return () => { alive = false; };
  }, []);

  // Slap onto the screen once it is well inside the viewport (not while the hero is still being read)
  React.useEffect(() => {
    const el = ref.current;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setSlapped(true);
        observer.disconnect();
      }
    }, { threshold: 1, rootMargin: '0px 0px -20% 0px' });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <span ref={ref} className={className} data-font={fontReady ? 'ready' : 'loading'}>
      <svg
        viewBox="0 0 400 236"
        role="img"
        aria-label="Mindset and Collaboration"
        className={`block w-full overflow-visible [rotate:-12deg] ${slapped ? 'animate-slap motion-reduce:animate-none' : 'opacity-0 motion-reduce:opacity-100'}`}
      >
        <defs>
          <g id="mc-shape" fontFamily="'Bagel Sticker', system-ui, sans-serif" textAnchor="middle">
            <text x="200" y="78" fontSize="72">MINDSET</text>
            <rect x="100" y="98" width="200" height="46" rx="23" />
            <text x="200" y="140" fontSize="56">&amp;</text>
            <text x="200" y="200" fontSize="44">COLLABORATION</text>
          </g>
        </defs>
        {/* hard shadow, white cut edge, cream backing */}
        <use href="#mc-shape" transform="translate(5 6)" fill="#0b0b0f" stroke="#0b0b0f" strokeWidth="50" strokeLinejoin="round" />
        <use href="#mc-shape" fill="#fff" stroke="#fff" strokeWidth="50" strokeLinejoin="round" />
        <use href="#mc-shape" fill="#fbf6e4" stroke="#fbf6e4" strokeWidth="36" strokeLinejoin="round" />
        {/* artwork */}
        <g fontFamily="'Bagel Sticker', system-ui, sans-serif" textAnchor="middle" fill="#6d28d9">
          <text x="200" y="78" fontSize="72">MINDSET</text>
          <text x="200" y="140" fontSize="56" fill="#0b0b0f">&amp;</text>
          <text x="200" y="200" fontSize="44">COLLABORATION</text>
        </g>
        <Smiley x={122} y={121} />
        <Flower x={280} y={121} />
      </svg>
    </span>
  );
};

// "Creative Thinking meets Technical Precision": light homepage-style section (off-white, black type,
// brand purple/lime, black outlines + hard shadows). Switches the navbar to its dark logo while it sits under it.
const MINDSETS = [
  {
    sticker: { src: '/comic/sticker-thunder-bolt.webp', place: '-left-10 -top-14', size: 'left-0 top-0 w-[54px] rotate-[22deg]' },
    title: 'Breaking Patterns',
    desc: 'Some minds break patterns. They explore, disrupt, and bring pure creative energy.',
    note: 'bg-white', // white sticky note
    place: '-rotate-6 sm:translate-y-2',
    hover: 'hover:shadow-[8px_8px_0_#2e1065]',
  },
  {
    title: 'Building Systems',
    desc: 'Some build systems. They structure, scale, and deliver technical precision.',
    note: 'bg-[#e6fbc4]', // light lime sticky note
    place: 'rotate-[5deg] sm:-ml-8 sm:translate-y-8 max-sm:mt-4',
    hover: 'hover:shadow-[8px_8px_0_#83cd15]',
  },
];

const CreativeSection = () => {
  return (
    <section
      className="relative w-full overflow-hidden bg-[#8b5cf6] px-6 pt-[clamp(28px,3.5vw,44px)] pb-[clamp(60px,7vw,84px)] max-sm:px-4 font-['Geom','Montserrat',sans-serif] text-white"
    >
      <div className="mx-auto flex max-w-4xl flex-col items-center pt-[clamp(64px,7vw,92px)] text-center">
        <h2 className="m-0 font-bold leading-[1.04] tracking-[-0.02em] text-[length:clamp(36px,5.2vw,72px)] [text-shadow:4px_4px_0_#0b0b0f]">
          <span className="relative inline-block">
            {/* slapped on to the upper-left of "Creative", overlapping it just a little */}
            <MindsetSticker className="absolute -left-[1.45em] -top-[1.05em] z-10 block w-[2.6em] [text-shadow:none] max-sm:-left-[0.5em] max-sm:-top-[1.5em] max-sm:w-[2.3em]" />
            Creative
          </span>{' '}
          Thinking
          <br />
          <span className="text-[#2e1065] [text-shadow:none]">meets Technical Precision</span>
        </h2>
        <p className="mt-5 max-w-3xl text-[length:clamp(16px,1.5vw,20px)] leading-relaxed text-white/85">
          Our dreamers chase the idea nobody&rsquo;s tried.
          <br />
          Our builders make sure it works, scales and shows up in your numbers.
          <br />
          <span className="font-bold text-white">You get both in every project.</span>
        </p>

        {/* Sticky notes slapped on the board, overlapping */}
        <div className="mt-[clamp(36px,4vw,52px)] flex w-full flex-col items-center sm:flex-row sm:items-start sm:justify-center">
          {MINDSETS.map((m) => (
            <div
              key={m.title}
              className={`group relative w-full max-w-[300px] ${m.place} rounded-[6px] border-[2.5px] border-[#0b0b0f] ${m.note} p-6 pt-10 text-left text-[#0b0b0f] shadow-[6px_6px_0_#0b0b0f] transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:rotate-0 ${m.hover}`}
            >
              {/* tape strip */}
              <span aria-hidden="true" className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 -rotate-3 border-2 border-[#0b0b0f]/20 bg-white/70" />
              {/* die-cut sticker on the note's corner: peels on hover and can be dragged, like the hero stickers */}
              {m.sticker && (
                <span className={`absolute z-[3] ${m.sticker.place}`}>
                  <Sticker src={m.sticker.src} appearAt={0} stuckAt={700} className={m.sticker.size} />
                </span>
              )}
              <h3 className="m-0 text-[22px] font-bold leading-tight">{m.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#4e4e63]">{m.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const About = () => {
  const [selectedMember, setSelectedMember] = React.useState(null);

  return (
    <>
      {/* ── FONTS & STYLES ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&display=swap');

      `}</style>

      {/* ── HERO: purple gradient, white type with hard shadow, comic stickers stuck onto key words ── */}
      <section className="relative w-full overflow-hidden pt-[118px] pb-14 max-sm:pt-[100px] max-sm:pb-10 bg-[linear-gradient(180deg,#a784ec_0%,#9767f2_45%,#8b5cf6_100%)]">
        <div className="relative z-[5] mx-auto max-w-[1080px] px-6 max-sm:px-4 text-white">
          <div className="flex flex-col items-center">
            <h1 className="m-0 text-center font-['Geom','Montserrat',sans-serif] font-bold leading-[1.05] tracking-[-0.02em] text-[length:clamp(40px,6vw,84px)] [text-shadow:4px_4px_0_#0b0b0f]">
              <span className="sr-only">About Buzziwah: </span>
              Behind the Buzz
            </h1>
          </div>

          <div className="mt-[clamp(28px,4vw,48px)] space-y-[0.85em] text-center font-['Geom','Montserrat',sans-serif] leading-[1.32] text-[length:clamp(18px,2vw,30px)]">
            <p className="m-0">
              Buzziwah is the evolved, Gen Z–driven digital marketing{' '}
              <Sticker src="/comic/sticker-biceps.webp" appearAt={1000} stuckAt={3000} className="left-[40%] -top-[0.95em] w-[1.85em] rotate-[8deg]">arm</Sticker>{' '}
              of
              <br />
              Sripada Studios.
            </p>
            <p className="m-0">
              Backed by a strong talent pool and in-house{' '}
              <Sticker src="/comic/sticker-camera.webp" appearAt={1150} stuckAt={3150} className="-left-[0.7em] -top-[0.95em] w-[1.6em] -rotate-[10deg]">studio</Sticker>{' '}
              capabilities, we combine creative storytelling with technical precision to{' '}
              build brands that grow.
            </p>
            <p className="m-0">
              Rooted in{' '}
              <Sticker src="/comic/sticker-vidhana-soudha.webp" appearAt={1300} stuckAt={3300} className="left-[10%] -top-[1.25em] w-[2.3em] -rotate-[4deg]">Bengaluru</Sticker>,
              {' '}we bring a regional edge with a fresh, fast-moving approach to digital marketing.
            </p>
          </div>
        </div>
      </section>

      <CreativeSection />

      <CrewTrail />

      {/* ── PARENT COMPANY: one job, send people to sripadastudios.com. Full-bleed brand purple, lime ticker, centred CTA ── */}
      <section className="relative w-full overflow-hidden bg-[#8b5cf6] font-['Geom','Montserrat',sans-serif] text-white">
        {/* lime ticker */}
        <div aria-hidden="true" className="-mx-4 -rotate-[1.5deg] border-y-[3px] border-[#0b0b0f] bg-[#adfa3b] py-2.5 text-[length:clamp(13px,1.2vw,16px)] font-bold uppercase tracking-[0.16em] text-[#0b0b0f] mt-8">
          <div className="flex w-max animate-aaaa-scroll whitespace-nowrap">
            <span className="mx-6">Film production</span><span aria-hidden="true">✦</span><span className="mx-6">Studio shoots</span><span aria-hidden="true">✦</span><span className="mx-6">Storytelling at scale</span><span aria-hidden="true">✦</span><span className="mx-6">Sripada Studios</span><span aria-hidden="true">✦</span><span className="mx-6">Film production</span><span aria-hidden="true">✦</span><span className="mx-6">Studio shoots</span><span aria-hidden="true">✦</span><span className="mx-6">Storytelling at scale</span><span aria-hidden="true">✦</span><span className="mx-6">Sripada Studios</span><span aria-hidden="true">✦</span><span className="mx-6">Film production</span><span aria-hidden="true">✦</span><span className="mx-6">Studio shoots</span><span aria-hidden="true">✦</span><span className="mx-6">Storytelling at scale</span><span aria-hidden="true">✦</span><span className="mx-6">Sripada Studios</span><span aria-hidden="true">✦</span><span className="mx-6">Film production</span><span aria-hidden="true">✦</span><span className="mx-6">Studio shoots</span><span aria-hidden="true">✦</span><span className="mx-6">Storytelling at scale</span><span aria-hidden="true">✦</span><span className="mx-6">Sripada Studios</span><span aria-hidden="true">✦</span>
          </div>
        </div>

        <a
          href="https://sripadastudios.com"
          target="_blank"
          rel="noopener noreferrer"
          className="group mx-auto block max-w-5xl px-6 pb-[clamp(64px,8vw,110px)] pt-[clamp(48px,6vw,80px)] text-center text-white no-underline max-sm:px-4"
        >
          <div>
            <span className="inline-block -rotate-2 rounded-full border-[3px] border-[#0b0b0f] bg-white px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.18em] text-[#0b0b0f] shadow-[3px_3px_0_#0b0b0f]">
              ✦ Our parent company
            </span>
            <h2 className="m-0 mt-6 font-bold leading-[0.95] tracking-[-0.03em]">
              <span className="block text-[length:clamp(24px,3vw,40px)] text-[#2e1065]">Backed by</span>
              <span className="mt-1 block text-[length:clamp(48px,8.5vw,120px)] [text-shadow:5px_5px_0_#0b0b0f]">
                Sripada Studios
              </span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-[length:clamp(16px,1.4vw,19px)] leading-relaxed text-white/90">
              Buzziwah is the digital marketing arm of Sripada Studios, the team behind our film production,
              studio shoots and storytelling.
              <br />
              <span className="font-bold text-white">See where the magic starts.</span>
            </p>
            <span className="mt-8 inline-flex items-center gap-3 rounded-full border-[3px] border-[#0b0b0f] bg-[#adfa3b] px-7 py-3.5 text-[14px] font-bold uppercase tracking-[0.12em] text-[#0b0b0f] shadow-[5px_5px_0_#0b0b0f] transition-[transform,box-shadow] duration-150 group-hover:-translate-y-0.5 group-hover:shadow-[7px_7px_0_#0b0b0f] group-active:translate-x-[4px] group-active:translate-y-[4px] group-active:shadow-none">
              Visit sripadastudios.com
              <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
            </span>
          </div>

        </a>
      </section>

    </>
  );
};

export default About;
