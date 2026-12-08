/* eslint-disable react/prop-types, react-refresh/only-export-components */
// Shared building blocks for the service pages, in the site theme used by the homepage, About, Case Studies
// and Video Production: brand purple + off-white, Geom, black outlines with hard shadows, dark pill labels,
// tilted lime stickers.
import { useEffect, useRef, useState } from 'react';

export const PURPLE = '#8b5cf6';
export const DEEP = '#6d28d9';
export const DARK = '#2e1065';
export const LIME = '#adfa3b';
export const INK = '#0b0b0f';
export const PAPER = '#f5f3ee';
export const LAVENDER = '#f3eeff';

// outlined card with the hard shadow
export const CARD = 'rounded-[clamp(20px,2.4vw,30px)] border-2 border-[#0b0b0f] shadow-[8px_8px_0_#0b0b0f]';
export const CARD_SM = 'rounded-[20px] border-2 border-[#0b0b0f] shadow-[5px_5px_0_#0b0b0f]';

// Page wrapper: Geom, light navbar logo while a light section sits under the navbar
export const BrandPage = ({ children, lightTop = false, className = '' }) => {
  const ref = useRef(null);
  useEffect(() => {
    if (!lightTop) return undefined;
    const first = ref.current?.firstElementChild;
    if (!first) return undefined;
    const io = new IntersectionObserver(([e]) => document.body.classList.toggle('nav-on-light', e.isIntersecting), {
      rootMargin: '0px 0px -90% 0px',
    });
    io.observe(first);
    return () => {
      io.disconnect();
      document.body.classList.remove('nav-on-light');
    };
  }, [lightTop]);
  return (
    <div ref={ref} className={`overflow-x-clip bg-[#f5f3ee] font-['Geom','Montserrat',sans-serif] text-[#0b0b0f] ${className}`}>
      {children}
    </div>
  );
};

// small dark pill label
export const Pill = ({ children, className = '' }) => (
  <span className={`inline-block rounded-full bg-[#2e1065] px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-white ${className}`}>
    {children}
  </span>
);

// tilted sticker with outline + hard shadow
export const Sticker = ({ children, className = '', tone = 'lime' }) => {
  const tones = { lime: 'bg-[#adfa3b] text-[#0b0b0f]', white: 'bg-white text-[#0b0b0f]', purple: 'bg-[#8b5cf6] text-white' };
  return (
    <span
      className={`inline-block -rotate-2 rounded-full border-2 border-[#0b0b0f] px-3.5 py-1 text-[12px] font-extrabold uppercase tracking-[0.12em] shadow-[3px_3px_0_#0b0b0f] ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
};

export const H1 = ({ children, className = '' }) => (
  <h1 className={`m-0 text-[length:clamp(38px,6.6vw,104px)] font-extrabold uppercase leading-[0.9] tracking-[-0.045em] ${className}`}>{children}</h1>
);

export const H2 = ({ children, className = '' }) => (
  <h2 className={`m-0 text-[length:clamp(32px,4.6vw,68px)] font-extrabold leading-[0.95] tracking-[-0.04em] ${className}`}>{children}</h2>
);

export const Lead = ({ children, className = '' }) => (
  <p className={`m-0 text-[length:clamp(16px,1.35vw,19px)] leading-relaxed text-[#4e4e63] ${className}`}>{children}</p>
);

// section shell: tone = paper | purple | white | dark
export const Section = ({ children, tone = 'paper', className = '', inner = '', id }) => {
  const tones = {
    paper: 'bg-[#f5f3ee] text-[#0b0b0f]',
    purple: 'bg-[#8b5cf6] text-white',
    white: 'bg-white text-[#0b0b0f]',
    dark: 'bg-[#0b0b0f] text-white',
  };
  return (
    <section id={id} className={`px-[5vw] py-[clamp(64px,8vw,120px)] ${tones[tone]} ${className}`}>
      <div className={`mx-auto max-w-[1200px] ${inner}`}>{children}</div>
    </section>
  );
};

// section heading block: pill + title + optional lead
export const Heading = ({ pill, title, lead, center = false, light = false, className = '' }) => (
  <div className={`mb-[clamp(32px,4.4vw,60px)] ${center ? 'mx-auto text-center' : ''} max-w-[860px] ${className}`}>
    {pill && <Pill className={light ? '!bg-[#2e1065]' : ''}>{pill}</Pill>}
    <H2 className={pill ? 'mt-5' : ''}>{title}</H2>
    {lead && <Lead className={`mt-4 ${center ? 'mx-auto' : ''} max-w-[640px] ${light ? '!text-white/85' : ''}`}>{lead}</Lead>}
  </div>
);

// accent word in a heading
export const Accent = ({ children, light = false }) => <span className={light ? 'text-[#adfa3b]' : 'text-[#8b5cf6]'}>{children}</span>;

// pill buttons
export const Button = ({ href, children, tone = 'lime', className = '', ...rest }) => {
  const tones = {
    lime: 'bg-[#adfa3b] text-[#0b0b0f] hover:bg-white',
    white: 'bg-white text-[#0b0b0f] hover:bg-[#f3eeff]',
    ink: 'bg-[#0b0b0f] text-white hover:bg-[#8b5cf6]',
  };
  return (
    <a
      href={href}
      className={`inline-flex items-center gap-2 rounded-full border-2 border-[#0b0b0f] px-7 py-3.5 text-[13px] font-extrabold uppercase tracking-[0.1em] no-underline shadow-[4px_4px_0_#0b0b0f] transition-[transform,background-color] duration-200 hover:-translate-y-0.5 ${tones[tone]} ${className}`}
      {...rest}
    >
      {children}
    </a>
  );
};

// simple FAQ accordion item
export const FaqItem = ({ q, a, open, onToggle, index }) => (
  <div className={`bg-white ${CARD_SM} ${open ? '!bg-[#f3eeff]' : ''}`}>
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      className="flex w-full items-center justify-between gap-4 bg-transparent px-5 py-4 text-left text-[15px] font-bold text-[#0b0b0f]"
    >
      <span>{index !== undefined ? `${index + 1}. ${q}` : q}</span>
      <span
        aria-hidden="true"
        className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 border-[#0b0b0f] text-[16px] leading-none transition-transform duration-300 ${open ? 'rotate-180 bg-[#adfa3b]' : 'bg-white'}`}
      >
        ⌄
      </span>
    </button>
    {open && <div className="px-5 pb-5 text-[15px] leading-relaxed text-[#4e4e63]">{a}</div>}
  </div>
);

// closing call to action band
export const CtaBand = ({ title, lead, primary = { href: '/contact', label: 'Get in touch →' }, secondary }) => (
  <Section tone="purple">
    <div className={`mx-auto max-w-[920px] bg-[#fbfaff] px-[clamp(22px,4vw,64px)] py-[clamp(34px,5vw,70px)] text-center text-[#0b0b0f] ${CARD}`}>
      <H2 className="uppercase">{title}</H2>
      {lead && <Lead className="mx-auto mt-4 max-w-[580px]">{lead}</Lead>}
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Button href={primary.href}>{primary.label}</Button>
        {secondary && (
          <Button href={secondary.href} tone="white">
            {secondary.label}
          </Button>
        )}
      </div>
    </div>
  </Section>
);

// ── Service page hero: outlined card on purple (Case Studies style), badge + title + subtitle from servicesData.json,
// optional tilted stickers in the corners
export const ServiceHero = ({ config, seoSuffix = ' Services in Bengaluru', stickers = [], children }) => {
  const spots = [
    'left-[4%] top-[10%] -rotate-6',
    'right-[4%] top-[14%] rotate-6',
    'bottom-[12%] left-[7%] rotate-3',
    'bottom-[12%] right-[7%] -rotate-3',
  ];
  const tones = ['lime', 'purple', 'white', 'lime'];
  return (
    <section className="bg-[#8b5cf6] px-[clamp(12px,3vw,40px)] pb-[clamp(36px,4vw,56px)] pt-[clamp(96px,8vw,120px)]">
      <div className={`relative mx-auto max-w-[1280px] bg-[#fbfaff] px-[clamp(20px,4vw,64px)] py-[clamp(40px,5.4vw,80px)] text-center text-[#0b0b0f] ${CARD}`}>
        {stickers.map((s, i) => (
          <Sticker key={s} tone={tones[i % tones.length]} className={`absolute max-md:hidden ${spots[i % spots.length]}`}>
            {s}
          </Sticker>
        ))}
        <Pill>✦ {config.badge} ✦</Pill>
        <H1 className="mt-5">
          <span className="block">{config.title}</span>
          <span className="block text-[#8b5cf6]">{config.accentTitle}</span>
          <span className="sr-only">{seoSuffix}</span>
        </H1>
        <Lead className="mx-auto mt-5 max-w-[640px]">{config.subtitle}</Lead>
        {children}
      </div>
    </section>
  );
};

// count up once it scrolls into view
export const useCountUp = (end, duration = 1600) => {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        let start;
        const step = (ts) => {
          if (!start) start = ts;
          const p = Math.min((ts - start) / duration, 1);
          setN(end * (1 - (1 - p) ** 3));
          if (p < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [end, duration]);
  return [ref, n];
};

const Stat = ({ s, i }) => {
  const [ref, n] = useCountUp(s.end, 1500 + i * 150);
  const shown = s.decimals ? n.toFixed(s.decimals) : Math.floor(n);
  return (
    <div ref={ref} className={`bg-white px-4 py-5 text-center ${CARD_SM}`}>
      <div className="text-[length:clamp(28px,3.2vw,46px)] font-extrabold leading-none tracking-[-0.03em] text-[#6d28d9]">
        {s.prefix}
        {shown}
        {s.suffix}
      </div>
      <div className="mt-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#4e4e63]">{s.label}</div>
    </div>
  );
};

// stats row on purple, straight after a ServiceHero
// centered = equal space above and below (for pages whose hero isn't the purple card)
export const StatsStrip = ({ stats, centered = false }) => (
  <div className={`bg-[#8b5cf6] px-[5vw] pb-[clamp(56px,7vw,100px)] ${centered ? 'pt-[clamp(56px,7vw,100px)]' : ''}`}>
    <div className={`mx-auto grid max-w-[1200px] grid-cols-2 gap-[clamp(12px,1.6vw,22px)] sm:grid-cols-3 ${stats.length >= 5 ? 'lg:grid-cols-5' : 'lg:grid-cols-4'}`}>
      {stats.map((s, i) => (
        <Stat key={s.label} s={s} i={i} />
      ))}
    </div>
  </div>
);

// ── Media (light by default: nothing heavy loads until it's needed) ──
const YT_ALLOW = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';

const PlayDot = () => (
  <span className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-[#0b0b0f] bg-[#adfa3b] text-[#0b0b0f] shadow-[4px_4px_0_#0b0b0f] transition-transform duration-200 group-hover:scale-110">
    <svg viewBox="0 0 24 24" className="h-[38%] w-[38%] fill-current" aria-hidden="true">
      <path d="M8.5 5.2v13.6a1 1 0 0 0 1.5.86l10.5-6.8a1 1 0 0 0 0-1.72L10 4.34a1 1 0 0 0-1.5.86z" transform="translate(-2.2 0)" />
    </svg>
  </span>
);

// YouTube: cover image + play button; the player loads (with sound) on click
export const YouTubeCard = ({ id, title, className = 'aspect-video' }) => {
  const [on, setOn] = useState(false);
  useEffect(() => setOn(false), [id]);
  return (
    <div className={`relative overflow-hidden rounded-[16px] border-2 border-[#0b0b0f] bg-black ${className}`}>
      {on ? (
        <iframe title={title} src={`https://www.youtube.com/embed/${id}?autoplay=1&playsinline=1&rel=0`} className="h-full w-full border-none" allow={YT_ALLOW} allowFullScreen />
      ) : (
        <button type="button" onClick={() => setOn(true)} aria-label={`Play: ${title}`} className="group absolute inset-0 cursor-pointer border-none bg-transparent p-0">
          <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
          <PlayDot />
        </button>
      )}
    </div>
  );
};

// local video: muted loop that only downloads and plays while it's on screen
export const InViewVideo = ({ src, className = '', poster, controls = false }) => {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return undefined;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.3 });
    io.observe(v);
    return () => io.disconnect();
  }, [src]);
  return <video ref={ref} src={src} poster={poster} preload="none" className={className} controls={controls} loop muted playsInline />;
};

// two crossing purple strips with a repeating list of words (homepage / branding style)
export const CrossTicker = ({ words, light = true }) => {
  const Strip = ({ className, reverse }) => (
    <div className={`absolute -inset-x-6 py-3 shadow-[0_10px_24px_-14px_rgba(46,16,101,0.6)] ${className}`}>
      <div className="flex w-max animate-aaaa-scroll whitespace-nowrap" style={reverse ? { animationDirection: 'reverse' } : undefined}>
        {[0, 1, 2, 3, 4, 5].map((r) =>
          words.map((w) => (
            <span key={`${r}-${w}`} className="flex items-center">
              <span className="mx-6">{w}</span>
              <span className="text-[#adfa3b]">✦</span>
            </span>
          ))
        )}
      </div>
    </div>
  );
  return (
    <div
      aria-label={words.join(', ')}
      className={`relative h-[clamp(110px,10vw,150px)] overflow-hidden text-[length:clamp(15px,1.5vw,22px)] font-extrabold uppercase tracking-[0.1em] text-white ${light ? 'bg-[#f5f3ee]' : 'bg-[#8b5cf6]'}`}
    >
      <Strip className="top-1/2 z-0 -translate-y-1/2 rotate-[3deg] bg-[#5b21b6] text-white/85" reverse />
      <Strip className="top-1/2 z-[1] -translate-y-1/2 -rotate-[2.5deg] bg-[#8b5cf6]" />
    </div>
  );
};
