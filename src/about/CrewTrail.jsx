import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';

// "Meet the Mad Crew": the team laid out along a winding light road (snake: left→right, then right→left, ...).
// Round B/W photos with a brand-coloured shape behind each, name • role underneath. Hovering a face swaps
// in that person's GIF (loaded on first hover only). As you scroll, a curved line draws itself along the
// road from the first person to the last, with a dot at its tip, guiding you through the crew.

const CREW = [
  { name: 'Phani Srivatsa PV', role: 'CEO · Founder & Filmmaker', gif: 'phani/phani.gif', photo: 1 },
  { name: 'Satish MS', role: 'Co-Founder · UX Designer', gif: 'satish/satish.gif', photo: 2 },
  { name: 'Raksha S', role: 'Content Writer Team Lead', gif: 'raksha/raksha.gif', photo: 3 },
  { name: 'Sathwik NJ', role: 'Performance Marketing Lead', gif: 'sathwik/sathwik.gif', photo: 4 },
  { name: 'Goutham Srinag', role: 'Finance Head', gif: 'gauthm/gauthm.gif', photo: 5 },
  { name: 'Manish N', role: 'Photographer', gif: 'manish/manish.gif', photo: 6 },
  { name: 'Vyshnavi AM', role: 'Video Editor', gif: 'vaishnvi/vaishnvi.gif', photo: 7 },
  { name: 'Ashok Kumar S', role: 'Web Dev Team Lead', gif: 'Ashok%20kumar/Ashok%20kumar.gif', photo: 9 },
  { name: 'Nayana CN', role: 'Social Media Executive', gif: 'nayna/nayna.gif', photo: 12 },
  { name: 'Jitendra', role: 'Ad Ops Executive', gif: 'jitendra/jitendra.gif', photo: 13 },
  { name: 'Amitha Shetty', role: 'Designer', gif: 'Amitha/Amitha.gif', photo: 14 },
  { name: 'Varungowda', role: 'Content Writer & Strategist', gif: 'varun/varun.gif', photo: 16 },
].map((m) => ({
  ...m,
  photo: `/crew/crew-${String(m.photo).padStart(2, '0')}.webp`,
  gif: `/Employee Website Shoot/Sorted_Employees/${m.gif}`,
}));

const COLORS = ['#8b5cf6', '#adfa3b', '#2e1065', '#c4b5fd', '#adfa3b', '#8b5cf6'];

// Decorative shapes (100×100 boxes) drawn behind the photos
const SHAPES = [
  // asterisk
  (c) => (
    <g fill={c}>
      {[0, 45, 90, 135].map((d) => <rect key={d} x="39" y="0" width="22" height="100" rx="3" transform={`rotate(${d} 50 50)`} />)}
    </g>
  ),
  // starburst
  (c) => (
    <g stroke={c} strokeWidth="5" strokeLinecap="butt">
      {Array.from({ length: 28 }, (_, i) => {
        const a = (i / 28) * Math.PI * 2;
        return <line key={i} x1={50 + Math.cos(a) * 30} y1={50 + Math.sin(a) * 30} x2={50 + Math.cos(a) * 50} y2={50 + Math.sin(a) * 50} />;
      })}
    </g>
  ),
  // flower
  (c) => (
    <g fill={c}>
      {Array.from({ length: 7 }, (_, i) => {
        const a = (i / 7) * Math.PI * 2;
        return <ellipse key={i} cx={50 + Math.cos(a) * 28} cy={50 + Math.sin(a) * 28} rx="17" ry="22" transform={`rotate(${(a * 180) / Math.PI + 90} ${50 + Math.cos(a) * 28} ${50 + Math.sin(a) * 28})`} />;
      })}
    </g>
  ),
  // half circles
  (c) => (
    <g fill={c}>
      <path d="M0 48 A48 48 0 0 1 48 0 V48 Z" />
      <path d="M100 52 A48 48 0 0 1 52 100 V52 Z" />
      <path d="M52 0 A48 48 0 0 1 100 48 H52 Z" opacity="0.55" />
    </g>
  ),
  // 4-point sparkle
  (c) => <path fill={c} d="M50 0 C54 34 66 46 100 50 C66 54 54 66 50 100 C46 66 34 54 0 50 C34 46 46 34 50 0 Z" />,
];

const Sparkle = ({ className, style, color = '#0b0b0f' }) => (
  <svg viewBox="0 0 100 100" aria-hidden="true" className={className} style={style}>
    <path fill={color} d="M50 0 C54 34 66 46 100 50 C66 54 54 66 50 100 C46 66 34 54 0 50 C34 46 46 34 50 0 Z" />
  </svg>
);

// Smooth curve through points (Catmull-Rom → cubic Bézier)
const smoothPath = (pts) => {
  if (!pts.length) return '';
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] || p2;
    const t = 0.5;
    d += ` C ${p1.x + ((p2.x - p0.x) * t) / 3} ${p1.y + ((p2.y - p0.y) * t) / 3}, ${p2.x - ((p3.x - p1.x) * t) / 3} ${p2.y - ((p3.y - p1.y) * t) / 3}, ${p2.x} ${p2.y}`;
  }
  return d;
};

const layoutFor = (width) => {
  const mobile = width < 640;
  const wide = width >= 900; // 4 per row on desktop, 3 on tablets, 2 on phones
  const cols = mobile ? 2 : wide ? 4 : 3;
  const size = mobile ? 116 : wide ? 150 : 164;
  const rowH = mobile ? 250 : 300;
  const stagger = mobile ? 70 : 90;
  const padX = mobile ? 76 : wide ? Math.max(110, width * 0.1) : Math.max(130, width * 0.14);
  const top = size / 2 + 30;
  const rows = Math.ceil(CREW.length / cols);
  const points = CREW.map((_, i) => {
    const row = Math.floor(i / cols);
    const k = i % cols;
    const col = row % 2 === 0 ? k : cols - 1 - k; // snake
    return {
      x: padX + (col * (width - 2 * padX)) / (cols - 1),
      y: top + row * rowH + (col % 2 === 1 ? stagger : 0),
      dir: row % 2 === 0 ? 1 : -1,
    };
  });
  // Final stop: the "Join the Mad Energy" card, centred below the last row; the guide line ends on it
  const lowest = Math.max(...points.slice(-cols).map((p) => p.y)); // last row (some faces sit lower)
  const cardH = mobile ? 330 : 300;
  const end = { x: width / 2, y: lowest + size / 2 + (mobile ? 130 : 150) }; // clears the last names
  const height = end.y + cardH + 24;
  return { size, points, end, height };
};

const CrewTrail = () => {
  const sectionRef = useRef(null);
  const boxRef = useRef(null);
  const lineRef = useRef(null);
  const tipRef = useRef(null);
  const [width, setWidth] = useState(1000);
  const [hovered, setHovered] = useState(null);
  const [gifsWanted, setGifsWanted] = useState(() => new Set());

  const { size, points, end, height } = useMemo(() => layoutFor(width), [width]);
  const d = useMemo(() => smoothPath([...points, end]), [points, end]);

  // Track the trail's width
  useLayoutEffect(() => {
    const el = boxRef.current;
    const ro = new ResizeObserver(([e]) => setWidth(Math.round(e.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Light section: dark navbar logo while it sits under the navbar
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      document.body.classList.toggle('nav-on-light', entry.isIntersecting);
    }, { rootMargin: '0px 0px -90% 0px' });
    observer.observe(sectionRef.current);
    return () => {
      observer.disconnect();
      document.body.classList.remove('nav-on-light');
    };
  }, []);

  // Draw the guide line up to the point level with ~60% down the screen
  useEffect(() => {
    const line = lineRef.current;
    const tip = tipRef.current;
    const total = line.getTotalLength();
    line.style.strokeDasharray = `${total}`;
    let raf = 0;
    const update = () => {
      raf = 0;
      const box = boxRef.current.getBoundingClientRect();
      const first = points[0].y;
      const last = end.y;
      const p = Math.min(Math.max((window.innerHeight * 0.6 - box.top - first) / (last - first || 1), 0), 1);
      line.style.strokeDashoffset = `${total * (1 - p)}`;
      const pt = line.getPointAtLength(total * p);
      tip.setAttribute('transform', `translate(${pt.x} ${pt.y})`);
      tip.style.opacity = p > 0 ? '1' : '0';
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [d, points, end]);

  const hover = (i) => {
    setHovered(i);
    if (i !== null && !gifsWanted.has(i)) setGifsWanted((s) => new Set(s).add(i));
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[#f1eee8] px-4 pb-16 pt-[clamp(56px,7vw,96px)] font-['Geom','Montserrat',sans-serif] text-[#0b0b0f]"
    >
      <div className="mx-auto max-w-[1100px]">
        <h2 className="m-0 px-2 text-[length:clamp(38px,6vw,84px)] font-bold leading-none tracking-[-0.02em]">
          Meet the <span className="text-[#8b5cf6]">Mad Crew</span> <span className="text-[#adfa3b] [-webkit-text-stroke:2px_#0b0b0f]">•</span>
        </h2>
        <p className="mt-3 px-2 text-[length:clamp(15px,1.4vw,18px)] text-[#4e4e63]">
          Hover a face to see them in motion. Scroll and follow the line: it walks you through the whole crew.
        </p>

        <div ref={boxRef} className="relative mt-[clamp(28px,4vw,48px)] w-full" style={{ height }}>
          <svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
            {/* the road */}
            <path d={d} fill="none" stroke="#fbfaf7" strokeWidth={size * 1.35} strokeLinecap="round" strokeLinejoin="round" />
            {/* faint full route, then the part drawn so far */}
            <path d={d} fill="none" stroke="#2e1065" strokeOpacity="0.14" strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round" />
            <path ref={lineRef} d={d} fill="none" stroke="#8b5cf6" strokeWidth="4" strokeLinecap="round" />
            <g ref={tipRef} style={{ opacity: 0 }}>
              <circle r="11" fill="#adfa3b" stroke="#0b0b0f" strokeWidth="3" />
            </g>
          </svg>

          {CREW.map((m, i) => {
            const { x, y } = points[i];
            const Shape = SHAPES[i % SHAPES.length];
            const color = COLORS[i % COLORS.length];
            const flip = i % 2 === 0 ? 1 : -1;
            const on = hovered === i;
            return (
              <div
                key={m.name}
                className="absolute flex -translate-x-1/2 flex-col items-center"
                style={{ left: x, top: y - size / 2, width: size * 1.5, zIndex: on ? 20 : 1 }}
              >
                <div
                  className="relative cursor-pointer"
                  style={{ width: size, height: size }}
                  onMouseEnter={() => hover(i)}
                  onMouseLeave={() => hover(null)}
                >
                  <svg
                    viewBox="0 0 100 100"
                    aria-hidden="true"
                    className="absolute transition-transform duration-500"
                    style={{
                      width: size * 1.05,
                      height: size * 1.05,
                      left: flip > 0 ? -size * 0.32 : size * 0.27,
                      top: -size * 0.24,
                      transform: `rotate(${on ? 25 * flip : 0}deg)`,
                    }}
                  >
                    {Shape(color)}
                  </svg>
                  {/* full-length GIF: a tall card that pops open over the circle on hover */}
                  {gifsWanted.has(i) && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute left-1/2 top-1/2 z-[4] overflow-hidden rounded-[18px] border-[3px] border-[#0b0b0f] bg-[#e9e7f2] shadow-[6px_6px_0_#0b0b0f] transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
                      style={{
                        width: size * 1.15,
                        height: size * 1.15 * (600 / 450),
                        opacity: on ? 1 : 0,
                        transform: `translate(-50%, calc(-50% - ${size * 0.34}px)) scale(${on ? 1 : 0.6}) rotate(${on ? -2 * flip : 0}deg)`, // lifted so the name stays visible
                      }}
                    >
                      <img src={m.gif} alt="" className="block h-full w-full object-cover" />
                    </div>
                  )}
                  <Sparkle
                    className="absolute z-[2] w-[22%]"
                    style={flip > 0 ? { right: '-8%', bottom: '6%' } : { left: '-8%', bottom: '10%' }}
                    color={i % 3 === 0 ? '#0b0b0f' : '#8b5cf6'}
                  />
                  <div
                    className="absolute inset-0 z-[1] overflow-hidden rounded-full bg-[#d9d4cb] transition-transform duration-300"
                    style={{ transform: on ? 'scale(1.06)' : 'scale(1)' }}
                  >
                    <img src={m.photo} alt={m.name} loading="lazy" decoding="async" className="h-full w-full object-cover" />
                  </div>
                </div>
                <div className="relative z-[3] mt-3 rounded-xl bg-[#fbfaf7] px-2.5 py-1 text-center leading-tight">
                  <div className="text-[length:clamp(14px,1.35vw,17px)] font-bold">
                    {m.name} <span className="text-[#8b5cf6]">•</span>
                  </div>
                  <div className="mt-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6b6b80] max-sm:text-[10px]">{m.role}</div>
                </div>
              </div>
            );
          })}

          {/* Last stop on the road: join the crew */}
          <div
            className="absolute -translate-x-1/2 z-[2] w-[min(560px,calc(100%-8px))] -rotate-1 rounded-[26px] border-[3px] border-[#0b0b0f] bg-[#8b5cf6] px-[clamp(20px,4vw,40px)] pb-8 pt-10 text-center text-white shadow-[8px_8px_0_#0b0b0f]"
            style={{ left: end.x, top: end.y - 12 }}
          >
            <span className="absolute -top-5 left-1/2 -translate-x-1/2 rotate-[-4deg] whitespace-nowrap rounded-full border-[3px] border-[#0b0b0f] bg-[#adfa3b] px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.18em] text-[#0b0b0f] shadow-[3px_3px_0_#0b0b0f]">
              ✦ Grow with us
            </span>
            <h3 className="m-0 text-[length:clamp(28px,3.6vw,44px)] font-bold leading-[1.05] tracking-[-0.02em] [text-shadow:3px_3px_0_#0b0b0f]">
              Join the <span className="text-[#adfa3b]">Mad Energy</span>
            </h3>
            <p className="mt-2 text-[length:clamp(15px,1.4vw,18px)] font-semibold text-[#2e1065]">Build a career from passion.</p>
            <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-white/90">
              Bring the curiosity, the energy and the intent to do better.{' '}
              <span className="font-bold text-white">You&rsquo;re not just joining a team, you&rsquo;re adding to it.</span>
            </p>
            <a
              href="/careers"
              className="mt-6 inline-flex items-center gap-2 rounded-full border-[3px] border-[#0b0b0f] bg-[#adfa3b] px-6 py-3 text-[14px] font-bold uppercase tracking-[0.12em] text-[#0b0b0f] no-underline shadow-[4px_4px_0_#0b0b0f] transition-[transform,box-shadow] duration-150 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#0b0b0f] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none"
            >
              Explore opportunities <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CrewTrail;
