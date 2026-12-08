/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from 'react';
import { FORGET_ADVANCE, FORGET_ANCHORS, FORGET_PATH } from './forgetOutline';

// Branding Solutions page. Copy follows the approved content brief:
// What's a Brand Solution? → What's in a Brand Kit? → Buzziwah Approach → Brands built by Buzziwah → CTA.

// Brands built by Buzziwah: a wide work wall of client brand showcases (Nourishing Bite, Aanya Hospital,
// Fitness Factory). Each row is 3 columns; items can span columns, stack, or be type/palette/font/social tiles.
const CR = (n) => `/creatives/web/lg/${n}.webp`;
const WORK_ROWS = [
  {
    title: 'Nourishing Bite',
    items: [
      { src: CR('nourishing-bite-1'), name: 'Nourishing Bite' },
      { src: CR('nourishing-bite-2'), name: 'Nourishing Bite' },
      { tile: 'type' },
    ],
  },
  {
    title: 'Aanya Hospital',
    items: [
      { src: CR('aanya-building'), name: 'Aanya Hospital', w: 1536, h: 1024, span: 'sm:col-span-3', box: 'aspect-[5/2]', cover: true, pos: '50% 25%' },
      { src: CR('aanya-case-study'), name: 'Aanya Hospital', w: 1080, h: 1350, box: 'aspect-[3/4]', cover: true },
      {
        tile: 'palette',
        tag: 'Healthcare',
        ink: '#0f5f5e',
        accent: '#19a5a4',
        headline: (
          <>
            Care with
            <br />
            <span style={{ color: '#19a5a4' }}>compassion</span>,
            <br />
            every step.
          </>
        ),
        colours: [
          ['#19a5a4', '#ffffff'],
          ['#137a79', '#ffffff'],
          ['#ffffff', '#0b0b0f'],
        ],
      },
      {
        // logos (empty margins trimmed so both fit shorter) with the brand typefaces underneath
        stack: [
          { src: CR('aanya-logos-trim'), name: 'Aanya Hospital', w: 930, h: 981, fill: '#f5ffff', box: 'h-[clamp(200px,20vw,320px)]' },
          {
            tile: 'fonts',
            ink: '#0f5f5e',
            fonts: [
              { name: 'Noto Sans', family: "'Noto Sans', sans-serif", use: 'Headings & body' },
              { name: 'Merriweather', family: "'Merriweather', serif", use: 'Accent & editorial' },
            ],
          },
        ],
      },
    ],
  },
  {
    // Fitness Factory story: full-width brand-colour band, text on the right
    items: [
      {
        tile: 'note',
        span: 'sm:col-span-3',
        tag: 'Fitness Factory',
        bg: '#ea5242', // lighter version of the Fitness Factory red #e52713
        body:
          'For Fitness Factory, a gym built on hard work, we created a brand with the same energy as the workout floor. Bold type, high-contrast visuals and a voice that pushes you one more rep, so every poster, post and wall feels like a reason to show up.',
      },
    ],
  },
  {
    // Fitness Factory social posts floating over the gym photo (full width)
    items: [
      {
        tile: 'social',
        span: 'sm:col-span-3',
        bg: CR('ff-bg'),
        account: 'Fitness Factory',
        logo: '/creatives/web/lg/ff-logo.png',
        accent: '#ea5242', // lighter version of the Fitness Factory red #e52713
        posts: [
          { img: CR('ff-card'), caption: 'Fitness to enjoy' },
          {
            text: 'Strong is built, one rep at a time.',
            small: 'Fitness to enjoy. A bold, high-energy identity for a gym that lives by its tagline.',
          },
          { img: CR('ff-movement'), caption: 'Movement is medicine' },
        ],
      },
    ],
  },
  {
    // MRC Constructions: name band, logo panel, colour strip (one full-width tile)
    items: [
      {
        tile: 'feature',
        span: 'sm:col-span-3',
        name: 'MRC Constructions',
        nameLogo: CR('mrc-full-length'),
        wordmark: CR('mrc-wordmark-white'),
        symbol: CR('mrc-symbol-white'),
        photo: CR('mrc-v2'),
        colours: [
          ['#2052a1', '#ffffff'],
          ['#cca164', '#2c2d3c'],
          ['#2c2d3c', '#ffffff'],
        ],
      },
    ],
  },
];

function WorkTile({ item }) {
  const span = item.span || '';
  if (item.stack) {
    return (
      <div className={`flex flex-col gap-[clamp(10px,1.2vw,18px)] ${span}`}>
        {item.stack.map((sub, i) => (
          <WorkTile key={sub.src || i} item={{ ...sub, inStack: true, grow: i === item.stack.length - 1 }} />
        ))}
      </div>
    );
  }
  if (item.tile === 'feature') {
    // big name on a dark band, then a brand-colour panel with the logo, then the palette as a strip
    const [primary, , dark] = item.colours.map(([hex]) => hex);
    return (
      <div className={`overflow-hidden rounded-[clamp(14px,1.6vw,24px)] ${span}`} style={{ background: dark }}>
        <div className="flex items-end gap-[clamp(14px,3vw,48px)] px-[clamp(14px,1.6vw,24px)] pb-[clamp(14px,1.8vw,28px)] pt-[clamp(20px,2.8vw,44px)] text-white">
          {item.nameLogo ? (
            <img src={item.nameLogo} alt={item.name} width="992" height="82" className="block h-auto w-[min(70%,820px)]" />
          ) : (
            <span className="text-[length:clamp(36px,6.4vw,110px)] font-light leading-[0.9] tracking-[-0.05em]">{item.name}</span>
          )}
        </div>
        <div className="relative flex aspect-[16/9] items-center justify-between gap-[clamp(16px,3vw,48px)] overflow-hidden px-[clamp(24px,7vw,120px)] sm:aspect-auto sm:h-[clamp(300px,36vw,553px)]" style={{ background: primary }}>
          <img src={item.symbol} alt="" aria-hidden="true" width="1200" height="1313" loading="lazy" decoding="async" className="pointer-events-none absolute -right-[8%] top-1/2 h-[150%] w-auto -translate-y-1/2 opacity-[0.12]" />
          <img src={item.wordmark} alt={`${item.name} logo`} width="1400" height="459" loading="lazy" decoding="async" className="relative block w-[min(34%,400px)]" />
          {item.photo && (
            // plain white post-style frame (like the Fitness Factory cards), no header
            <div className="relative h-[84%] rounded-[clamp(14px,1.4vw,22px)] bg-white p-[clamp(8px,0.8vw,12px)] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)]">
              <img
                src={item.photo}
                alt={`${item.name} brand mockup`}
                width="1080"
                height="1350"
                loading="lazy"
                decoding="async"
                className="block aspect-[4/5] h-full w-auto rounded-[clamp(8px,0.8vw,12px)] object-cover"
              />
            </div>
          )}
        </div>
        <div className="grid grid-cols-3 gap-[clamp(8px,1vw,14px)] bg-white p-[clamp(10px,1.2vw,18px)]">
          {item.colours.map(([hex, text]) => (
            <div key={hex} className="flex h-[clamp(56px,5.5vw,90px)] items-end rounded-[clamp(10px,1vw,14px)] px-[clamp(12px,1.4vw,22px)] pb-[clamp(10px,1.2vw,18px)] text-[length:clamp(11px,1vw,15px)] font-medium" style={{ background: hex, color: text }}>
              HEX {hex}
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (item.tile === 'social') {
    // social-post mockups floating over a full-width brand photo
    return (
      <div className={`relative overflow-hidden rounded-[clamp(14px,1.6vw,24px)] bg-[#1c1c22] ${span}`}>
        <img src={item.bg} alt="" width="1366" height="768" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
        <div className="relative grid grid-cols-1 gap-[clamp(14px,2.6vw,44px)] px-[clamp(20px,7vw,120px)] py-[clamp(32px,6vw,110px)] sm:grid-cols-3">
          {item.posts.map((post, i) => (
            <figure key={i} className="m-0 rounded-[clamp(14px,1.4vw,22px)] bg-white p-[clamp(8px,0.8vw,12px)] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.7)]">
              <figcaption className="flex items-center px-1 pb-[clamp(6px,0.7vw,10px)] pt-0.5">
                <img src={item.logo} alt={item.account} width="369" height="96" className="block h-[clamp(18px,1.6vw,26px)] w-auto" />
              </figcaption>
              {post.img ? (
                <img src={post.img} alt={`${item.account} post: ${post.caption}`} width="1080" height="1350" loading="lazy" decoding="async" className="block aspect-[4/5] w-full rounded-[clamp(8px,0.8vw,12px)] object-cover" />
              ) : (
                <div className="flex aspect-[4/5] flex-col justify-between rounded-[clamp(8px,0.8vw,12px)] p-[clamp(14px,1.4vw,22px)] text-white" style={{ background: item.accent }}>
                  <span className="text-[length:clamp(22px,2.3vw,40px)] font-extrabold leading-[1] tracking-[-0.03em]">{post.text}</span>
                  <span className="border-t border-white/40 pt-[clamp(8px,0.8vw,12px)] text-[length:clamp(11px,0.85vw,13px)] leading-snug text-white/90">{post.small}</span>
                </div>
              )}
            </figure>
          ))}
        </div>
      </div>
    );
  }
  if (item.tile === 'note') {
    // a brand-colour story band: small label on the left, one large paragraph on the right
    return (
      <div className={`grid gap-[clamp(16px,2vw,32px)] rounded-[clamp(14px,1.6vw,24px)] bg-[#8b5cf6] px-[clamp(18px,1.6vw,28px)] pb-[clamp(36px,5vw,90px)] pt-[clamp(14px,1.4vw,22px)] text-white md:grid-cols-[1fr_1.45fr] ${span}`}
        style={item.bg ? { background: item.bg } : undefined}
      >
        <span className="text-[length:clamp(11px,0.9vw,13px)] font-semibold text-white/75">{item.tag}</span>
        <p className="m-0 pt-[clamp(6px,1vw,16px)] text-[length:clamp(20px,2.3vw,38px)] font-normal leading-[1.28] tracking-[-0.01em] text-white/90">
          {item.body}
        </p>
      </div>
    );
  }
  if (item.tile === 'fonts') {
    // a client's typefaces, each set in its own font
    return (
      <div className={`flex flex-col justify-center gap-[clamp(14px,1.8vw,26px)] rounded-[clamp(14px,1.6vw,24px)] bg-[#fdfcf8] p-[clamp(18px,2.4vw,36px)] ${item.grow ? 'flex-1' : ''}`} style={{ color: item.ink }}>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Merriweather:wght@400;700&family=Noto+Sans:wght@400;700&display=swap"
        />
        <span className="text-[length:clamp(11px,0.95vw,14px)] font-bold uppercase tracking-[0.14em] opacity-70">Typography</span>
        {item.fonts.map((f) => (
          <div key={f.name} className="flex items-center gap-[clamp(12px,1.4vw,22px)] border-t border-black/10 pt-[clamp(12px,1.4vw,20px)]" data-specimen="" style={{ '--specimen-font': f.family }}>
            <span className="text-[length:clamp(36px,3.6vw,60px)] font-bold leading-none">Aa</span>
            <span className="flex flex-col">
              <span className="text-[length:clamp(18px,1.6vw,26px)] font-bold leading-tight">{f.name}</span>
              <span className="text-[length:clamp(12px,1vw,15px)] opacity-70">{f.use}</span>
            </span>
          </div>
        ))}
      </div>
    );
  }
  if (item.tile === 'type') {
    // Nourishing Bite tile: cream background + the packaging's caramel and chocolate-brown tones
    return (
      <div className="flex min-h-[clamp(260px,30vw,420px)] flex-col justify-between rounded-[clamp(14px,1.6vw,24px)] bg-[#f7f3e8] p-[clamp(20px,3vw,48px)] text-[#5a3a2b]">
        <span className="self-end rounded-full border border-[#b8743f] px-3 py-1 text-[length:clamp(11px,0.95vw,14px)] font-bold uppercase tracking-[0.14em] text-[#b8743f]">
          Food &amp; Beverage
        </span>
        <span className="text-[length:clamp(32px,3.6vw,64px)] font-extrabold leading-[0.95] tracking-[-0.04em]">
          Wholesome
          <br />
          bites,
          <br />
          <span className="text-[#b8743f]">honestly</span> made.
        </span>
      </div>
    );
  }
  if (item.tile === 'palette') {
    // a client's colour palette: stacked rounded bars, hex code bottom-left
    return (
      <div className={`flex flex-col gap-[clamp(8px,1vw,14px)] rounded-[clamp(14px,1.6vw,24px)] bg-[#fdfcf8] p-[clamp(16px,2.4vw,36px)] ${span}`}>
        {item.tag && (
          <span
            className="self-end rounded-full border px-3 py-1 text-[length:clamp(11px,0.95vw,14px)] font-bold uppercase tracking-[0.14em]"
            style={{ borderColor: item.accent, color: item.accent }}
          >
            {item.tag}
          </span>
        )}
        {item.headline && (
          <span
            className="mb-[clamp(6px,1vw,16px)] mt-[clamp(10px,1.6vw,24px)] text-[length:clamp(28px,3vw,52px)] font-extrabold leading-[0.95] tracking-[-0.04em]"
            style={{ color: item.ink }}
          >
            {item.headline}
          </span>
        )}
        {item.colours.map(([hex, text]) => (
          <div
            key={hex}
            className="flex flex-1 items-end rounded-[clamp(10px,1vw,14px)] px-[clamp(10px,1vw,14px)] pb-[clamp(10px,1vw,14px)] text-[length:clamp(12px,1vw,15px)] font-medium ring-1 ring-black/5"
            style={{ background: hex, color: text }}
          >
            HEX {hex}
          </div>
        ))}
      </div>
    );
  }
  return (
    <div
      className={`group relative flex ${item.inStack ? 'shrink-0' : 'h-full'} ${item.box || ''} items-center justify-center overflow-hidden rounded-[clamp(14px,1.6vw,24px)] bg-[#e9e7ee] ${span}`}
      style={item.fill ? { background: item.fill } : undefined}
    >
      <img
        src={item.src}
        alt={`Brand work by Buzziwah for ${item.name}`}
        width={item.w || 1080}
        height={item.h || 1350}
        loading="lazy"
        decoding="async"
        style={item.pos ? { objectPosition: item.pos } : undefined}
        className={`block transition-transform duration-700 group-hover:scale-[1.03] ${item.cover ? 'h-full w-full object-cover' : item.box ? 'h-full w-auto object-contain' : 'h-auto w-full'}`}
      />
      <span className="absolute bottom-[clamp(8px,1.2vw,16px)] left-[clamp(8px,1.2vw,16px)] rounded-full bg-white/90 px-3 py-1 text-[length:clamp(10px,0.9vw,13px)] font-bold text-[#0b0b0f] opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100 max-md:opacity-100">
        {item.name}
      </span>
    </div>
  );
}

const KIT = [
  ['Brand Strategy', 'Purpose, positioning, voice'],
  ['Brand Story & Messaging', 'What you say and how you say it'],
  ['Logo System & Usage Guidelines', 'Primary and secondary logos, and how to use them'],
  ['Colour Palette & Codes', 'Exact codes for screen and print'],
  ['Typography & Font System', 'Fonts, sizes and hierarchy'],
  ['Visual Direction', 'Imagery, style, layouts'],
  ['Content Tone & Communication Style', 'How the brand sounds everywhere'],
];

const TICKER = ['Brand strategy', 'Logo systems', 'Colour palettes', 'Typography', 'Brand guidelines', 'Brand voice'];

// lime highlighter swipe behind a word (same as the homepage headings)
const Mark = ({ children }) => (
  <mark className="relative whitespace-nowrap bg-transparent text-inherit before:absolute before:-inset-x-[0.06em] before:bottom-[0.06em] before:-z-10 before:h-[0.42em] before:-rotate-[1.5deg] before:rounded-md before:bg-[#adfa3b] before:content-['']">
    {children}
  </mark>
);
const Spark = () => (
  <span aria-hidden="true" className="ml-[0.12em] inline-block animate-[spin_6s_linear_infinite] align-top text-[0.6em] text-[#8b5cf6]">✦</span>
);
const H2 = ({ children, className = '' }) => (
  <h2 className={`isolate m-0 text-[length:clamp(40px,5.6vw,88px)] font-extrabold leading-[0.95] tracking-[-0.045em] ${className}`}>{children}</h2>
);

const Strip = ({ className = '', reverse = false }) => (
  <div className={`absolute -inset-x-6 py-3 shadow-[0_10px_24px_-14px_rgba(46,16,101,0.6)] ${className}`}>
    <div className="flex w-max animate-aaaa-scroll whitespace-nowrap" style={reverse ? { animationDirection: 'reverse' } : undefined}>
      {[0, 1, 2, 3].map((r) =>
        TICKER.map((t) => (
          <span key={`${r}-${t}`} className="flex items-center">
            <span className="mx-6">{t}</span>
            <span className="text-[#adfa3b]">✦</span>
          </span>
        ))
      )}
    </div>
  </div>
);

// Sheet colours for the brand-kit fan
const SHEETS = [
  { bg: '#8b5cf6', fg: 'text-white', sub: 'text-white/80', num: 'text-[#adfa3b]' },
  { bg: '#adfa3b', fg: 'text-[#0b0b0f]', sub: 'text-[#0b0b0f]/70', num: 'text-[#2e1065]' },
  { bg: '#ede5ff', fg: 'text-[#0b0b0f]', sub: 'text-[#4e4e63]', num: 'text-[#6d28d9]' },
  { bg: '#2e1065', fg: 'text-white', sub: 'text-white/75', num: 'text-[#c4b5fd]' },
  { bg: '#ffffff', fg: 'text-[#0b0b0f]', sub: 'text-[#4e4e63]', num: 'text-[#8b5cf6]' },
  { bg: '#c4b5fd', fg: 'text-[#0b0b0f]', sub: 'text-[#2e1065]/75', num: 'text-[#2e1065]' },
  { bg: '#0b0b0f', fg: 'text-white', sub: 'text-white/70', num: 'text-[#adfa3b]' },
];

const SheetBody = ({ i, title, details }) => {
  const c = SHEETS[i % SHEETS.length];
  return (
    <>
      <span className={`text-[30px] font-extrabold leading-none tracking-[-0.05em] ${c.num}`}>{String(i + 1).padStart(2, '0')}</span>
      <h3 className={`m-0 mt-3 text-[17px] font-bold leading-tight ${c.fg}`}>{title}</h3>
      <p className={`m-0 mt-1.5 text-[13px] leading-snug ${c.sub}`}>{details}</p>
    </>
  );
};

// One big folder; the kit's sheets fan out of it when it scrolls into view
function KitFolder() {
  const ref = useRef(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setOpen(true);
        io.disconnect();
      }
    }, { threshold: 0.35 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  const mid = (KIT.length - 1) / 2;
  return (
    <div ref={ref} className="relative mx-auto max-w-[1100px]">
      {/* desktop: one natural-size folder, sheets fan out of it */}
      <div className="relative h-[clamp(520px,46vw,600px)] max-md:hidden">
        <div className="absolute bottom-0 left-1/2 h-[clamp(220px,19vw,250px)] w-[clamp(260px,22vw,300px)] -translate-x-1/2 [perspective:1000px]">
          {/* tab + back */}
          <div className="absolute left-0 top-0 h-[44px] w-[42%] rounded-t-[16px] bg-[#6d28d9]" />
          <div className="absolute inset-x-0 bottom-0 top-[32px] rounded-[6px_22px_22px_22px] bg-[#6d28d9]" />
          {/* white sheet always tucked inside */}
          <div className="absolute inset-x-[8%] top-[44px] h-[46%] rounded-[10px] bg-white shadow-[0_6px_14px_-8px_rgba(0,0,0,0.4)]">
            <div className="mx-5 mt-4 space-y-2">
              <div className="h-1.5 w-2/3 rounded-full bg-[#e4dcf7]" />
              <div className="h-1.5 w-1/2 rounded-full bg-[#ece7f7]" />
            </div>
          </div>
        </div>

        {/* coloured sheets */}
        {KIT.map(([title, details], i) => {
          const t = i - mid;
          const c = SHEETS[i % SHEETS.length];
          return (
            <div
              key={title}
              className="group absolute bottom-[clamp(90px,8vw,110px)] left-1/2 w-[clamp(140px,13vw,170px)] transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.2,0.9,0.3,1.15)]"
              style={{
                transform: open
                  ? `translateX(calc(-50% + ${t} * min(12vw, 152px))) translateY(calc(${-1 * (1 - (t * t) / 16)} * clamp(170px,17vw,230px))) rotate(${t * 6}deg)`
                  : `translateX(-50%) translateY(10px) rotate(${t * 1.5}deg)`,
                transitionDelay: open ? `${Math.abs(t) * 80}ms` : '0ms',
                zIndex: 1 + i,
              }}
            >
              <div
                className="flex aspect-[3/4] flex-col rounded-[14px] p-4 shadow-[0_18px_34px_-18px_rgba(46,16,101,0.55)] transition-transform duration-300 group-hover:-translate-y-6 group-hover:scale-[1.05]"
                style={{ background: c.bg }}
              >
                <SheetBody i={i} title={title} details={details} />
              </div>
            </div>
          );
        })}

        {/* front flap, tips open once the sheets are out */}
        <div className="absolute bottom-0 left-1/2 z-[20] w-[clamp(260px,22vw,300px)] -translate-x-1/2 [perspective:1000px]">
          <div
            className="flex h-[clamp(150px,13vw,170px)] origin-bottom flex-col justify-end rounded-[22px] bg-[#8b5cf6] p-6 text-white shadow-[0_-8px_20px_-12px_rgba(0,0,0,0.35)] transition-transform duration-700 ease-out"
            style={{ transform: open ? 'rotateX(-14deg)' : 'none' }}
          >
            <span className="text-[21px] font-extrabold leading-tight tracking-[-0.02em]">Your brand kit</span>
            <p className="m-0 mt-1 text-[13px] font-semibold leading-snug text-white/85">
              Everything your brand needs to stay <span className="text-[#adfa3b]">consistent</span>, everywhere it appears.
            </p>
          </div>
        </div>
      </div>

      {/* mobile: stacked sheets on the folder */}
      <div className="md:hidden">
        <div className="space-y-3">
          {KIT.map(([title, details], i) => (
            <div key={title} className={`rounded-[16px] p-4 ${i % 2 ? 'rotate-[1deg]' : '-rotate-[1deg]'}`} style={{ background: SHEETS[i % SHEETS.length].bg }}>
              <SheetBody i={i} title={title} details={details} />
            </div>
          ))}
        </div>
        <div className="relative mt-6 pt-[26px]">
          <div className="absolute left-0 top-0 h-[34px] w-[40%] rounded-t-[14px] bg-[#6d28d9]" />
          <div className="relative rounded-[6px_22px_22px_22px] bg-[#8b5cf6] p-6 text-white">
            <p className="m-0 text-[18px] font-bold leading-snug">
              Everything your brand needs to stay <span className="text-[#adfa3b]">consistent</span>, everywhere it appears.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Hero word "forget." drawn like an Illustrator path: the outline draws itself, then its anchor points
// (black dots) and bezier handles (grey lines + hollow diamonds) pop in, like a logo being built.
const FW_CSS = `
.fw-path{fill:none;stroke:#0b0b0f;stroke-width:14;stroke-dasharray:1;stroke-dashoffset:1;animation:fw-draw 2s ease-in-out .3s forwards}
.fw-pt{opacity:0;transform-box:fill-box;transform-origin:center;animation:fw-pop .3s cubic-bezier(.3,1.6,.5,1) forwards}
@keyframes fw-draw{to{stroke-dashoffset:0}}
@keyframes fw-pop{from{opacity:0;transform:scale(0)}to{opacity:1;transform:scale(1)}}
@media (prefers-reduced-motion:reduce){.fw-path,.fw-pt{animation:none;opacity:1;stroke-dashoffset:0}}
`;

function OutlinedWord() {
  const pad = 40;
  return (
    <>
      <span className="sr-only">forget.</span>
      <style>{FW_CSS}</style>
      <svg
        aria-hidden="true"
        viewBox={`${-pad} -800 ${FORGET_ADVANCE + pad * 2} 1000`}
        className="inline-block h-[1em] overflow-visible align-[-0.2em]"
        style={{ width: `${(FORGET_ADVANCE + pad * 2) / 1000}em` }}
      >
        <path d={FORGET_PATH} pathLength="1" className="fw-path" />
        {FORGET_ANCHORS.map(([x, y, handles], i) => (
          <g key={`${x}-${y}`} className="fw-pt" style={{ animationDelay: `${2 + i * 0.025}s` }}>
            {handles.map(([hx, hy]) => (
              <g key={`${hx}-${hy}`}>
                <line x1={x} y1={y} x2={hx} y2={hy} stroke="#9a9aa6" strokeWidth="1" vectorEffect="non-scaling-stroke" />
                <rect x={hx - 14} y={hy - 14} width="28" height="28" transform={`rotate(45 ${hx} ${hy})`} fill="#fff" stroke="#6b6b7b" strokeWidth="1" vectorEffect="non-scaling-stroke" />
              </g>
            ))}
            <circle cx={x} cy={y} r="26" fill="#0b0b0f" />
          </g>
        ))}
      </svg>
    </>
  );
}

const Branding = () => {
  const rootRef = useRef(null);

  // light page: dark navbar logo while it sits under the navbar
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => document.body.classList.toggle('nav-on-light', e.isIntersecting), {
      rootMargin: '0px 0px -90% 0px',
    });
    io.observe(rootRef.current);
    return () => {
      io.disconnect();
      document.body.classList.remove('nav-on-light');
    };
  }, []);

  return (
    <div ref={rootRef} className="overflow-hidden bg-[#f5f5f3] font-['Geom','Montserrat',sans-serif] text-[#0b0b0f]">
      {/* ── HERO ── */}
      <section className="mx-auto max-w-[1320px] px-[5vw] pb-[clamp(40px,5vw,72px)] pt-[clamp(130px,13vw,190px)]">
        <h1 className="m-0 inline-block -rotate-2 rounded-full bg-[#8b5cf6] px-4 py-1.5 text-[13px] font-bold uppercase tracking-[0.16em] text-white">
          ✦ Branding Solutions
        </h1>
        <p className="relative m-0 mt-6 w-fit text-[length:clamp(32px,6.6vw,100px)] font-extrabold leading-[1] tracking-[-0.05em]">
          <svg aria-hidden="true" viewBox="0 0 40 40" className="absolute -left-[0.32em] top-[0.12em] w-[0.28em] fill-[#a78bfa] max-sm:-left-[0.1em] max-sm:-top-[0.3em]">
            <path d="M20 0c2 11 9 18 20 20-11 2-18 9-20 20-2-11-9-18-20-20C11 18 18 11 20 0z" />
          </svg>
          <span className="whitespace-nowrap">Brands that people</span>
          <br />
          <span className="whitespace-nowrap">
            can&rsquo;t <OutlinedWord />
          </span>
        </p>
      </section>

      {/* ── STRIPS: two crossing tickers, the back one a darker purple ── */}
      <div aria-hidden="true" className="relative h-[clamp(120px,11vw,160px)] text-[length:clamp(14px,1.3vw,18px)] font-extrabold uppercase tracking-[0.12em] text-white">
        <Strip className="top-1/2 z-0 -translate-y-1/2 rotate-[3deg] bg-[#5b21b6] text-white/85" reverse />
        <Strip className="top-1/2 z-[1] -translate-y-1/2 -rotate-[2.5deg] bg-[#8b5cf6]" />
      </div>

      {/* ── WHAT'S A BRAND SOLUTION? ── */}
      <section className="mx-auto grid max-w-[1320px] gap-[clamp(28px,4vw,64px)] px-[5vw] py-[clamp(80px,9vw,130px)] lg:grid-cols-[1fr_1fr]">
        <H2>
          What&rsquo;s a brand <Mark>solution</Mark>?<Spark />
        </H2>
        <div className="self-end">
          <p className="m-0 text-[length:clamp(22px,2.2vw,32px)] font-bold leading-[1.2] tracking-[-0.02em]">
            A brand is not just how it looks. It&rsquo;s how it&rsquo;s understood, remembered, and chosen.
          </p>
          <p className="mt-5 max-w-[560px] text-[length:clamp(16px,1.3vw,18px)] leading-relaxed text-[#4e4e63]">
            A branding solution brings structure to defining what your brand stands for, how it communicates, and how it
            shows up everywhere. Because without clarity, even good brands get ignored.
          </p>
        </div>
      </section>

      {/* ── WHAT'S IN A BRAND KIT? ── */}
      <section className="mx-auto max-w-[1320px] px-[5vw] pb-[clamp(80px,9vw,130px)]">
        <div className="mb-[clamp(36px,4vw,56px)] flex flex-wrap items-end justify-between gap-6">
          <H2>
            What&rsquo;s in a<br />
            brand <Mark>kit</Mark>?<Spark />
          </H2>
          <p className="m-0 max-w-[380px] text-[length:clamp(16px,1.3vw,19px)] leading-relaxed text-[#4e4e63]">
            A brand kit is not just a logo file.
            <br />
            <span className="font-bold text-[#0b0b0f]">It&rsquo;s the system behind your brand.</span> It includes:
          </p>
        </div>
        <KitFolder />
      </section>

      {/* ── BUZZIWAH APPROACH ── */}
      <section className="mx-auto max-w-[1320px] px-[5vw] pb-[clamp(80px,9vw,130px)]">
        <div className="relative overflow-hidden rounded-[clamp(24px,3vw,40px)] bg-[#2e1065] px-[clamp(24px,5vw,80px)] py-[clamp(48px,6vw,96px)] text-white">
          <span className="inline-block -rotate-2 rounded-full bg-[#adfa3b] px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.16em] text-[#0b0b0f]">
            ✦ Buzziwah approach
          </span>
          <p className="m-0 mt-6 max-w-[1000px] text-[length:clamp(28px,3.8vw,56px)] font-extrabold leading-[1.08] tracking-[-0.03em]">
            We don&rsquo;t just make brands look good. We make sure they{' '}
            <span className="text-[#c4b5fd]">make sense</span>, <span className="text-[#c4b5fd]">connect with people</span>, and{' '}
            <span className="text-[#c4b5fd]">stay consistent</span> across every touchpoint.
          </p>
        </div>
      </section>

      {/* ── BRANDS BUILT BY BUZZIWAH: heading, then the full-bleed work wall ── */}
      <section className="mx-auto max-w-[1320px] px-[5vw]">
        <div className="mb-[clamp(36px,4vw,56px)] flex flex-wrap items-end justify-between gap-6">
          <H2>
            Brands built
            <br />
            by <Mark>Buzziwah</Mark>
            <Spark />
          </H2>
          <a
            href="/case-studies"
            className="inline-flex items-center gap-2 rounded-full bg-[#0b0b0f] px-6 py-3 text-[15px] font-bold text-white no-underline transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-[#8b5cf6]"
          >
            Know more <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>
      <div className="flex flex-col gap-[clamp(10px,1.2vw,18px)] px-[clamp(16px,2.4vw,40px)]">
        {WORK_ROWS.map((row, r) => (
          <div key={r}>
            {row.title && (
              <h3 className="mx-auto mb-[clamp(16px,1.8vw,26px)] mt-[clamp(8px,1.6vw,24px)] block w-fit -rotate-2 rounded-full border-2 border-[#0b0b0f] bg-[#8b5cf6] px-[clamp(16px,1.8vw,26px)] py-[clamp(6px,0.7vw,10px)] text-[length:clamp(18px,2.2vw,32px)] font-extrabold leading-none tracking-[-0.02em] text-white shadow-[4px_4px_0_#0b0b0f]">
                {row.title}
              </h3>
            )}
            <div className="grid grid-cols-1 gap-[clamp(10px,1.2vw,18px)] sm:grid-cols-3">
              {row.items.map((item, i) => (
                <WorkTile key={item.src || `${r}-${i}`} item={item} />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* ── JUST A FEW: more brands ticker ── */}
      <section className="mx-auto max-w-[1320px] px-[5vw] pb-[clamp(70px,8vw,120px)] pt-[clamp(70px,8vw,120px)] text-center">
        <span className="inline-block -rotate-2 rounded-full border-2 border-[#0b0b0f] bg-[#8b5cf6] px-[clamp(16px,1.8vw,26px)] py-[clamp(6px,0.7vw,10px)] text-[length:clamp(16px,1.6vw,22px)] font-extrabold leading-none text-white shadow-[4px_4px_0_#0b0b0f]">
          &hellip;and many more
        </span>
        <p className="mx-auto mb-0 mt-[clamp(20px,2.4vw,32px)] max-w-[880px] text-[length:clamp(26px,3.2vw,48px)] font-extrabold leading-[1.05] tracking-[-0.03em]">
          These are just a few of the brands we&rsquo;ve built.
        </p>
        <p className="mx-auto mb-0 mt-4 max-w-[620px] text-[length:clamp(16px,1.3vw,19px)] leading-relaxed text-[#4e4e63]">
          From food and healthcare to fitness, education, media and retail, there are many more behind these. Yours
          could be next.
        </p>
      </section>

      {/* ── CTA ── */}
      <section className="mx-auto max-w-[1320px] px-[5vw] pb-[clamp(80px,9vw,130px)] text-center">
        <H2 className="mx-auto max-w-[900px]">
          Let&rsquo;s get your brand <Mark>right</Mark>.<Spark />
        </H2>
        <a
          href="/contact"
          className="mt-8 inline-flex items-center gap-2 rounded-[14px] border-[2.5px] border-[#0b0b0f] bg-[#8b5cf6] px-7 py-3.5 text-[15px] font-bold text-white no-underline shadow-[5px_5px_0_#0b0b0f] transition-[transform,box-shadow] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_#0b0b0f] active:translate-x-[3px] active:translate-y-[3px] active:shadow-[2px_2px_0_#0b0b0f]"
        >
          Start your brand <span aria-hidden="true">↗</span>
        </a>
      </section>
    </div>
  );
};

export default Branding;
