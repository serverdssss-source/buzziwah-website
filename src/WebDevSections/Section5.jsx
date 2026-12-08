/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from 'react';

// Types of websites we do: light lavender section; a hand holding a phone rises out of a deep-purple capsule, and the
// five types sit around it as tilted colour-block cards (outlined number, bold title, description).
const TYPES = [
  {
    title: 'Custom-coded Websites',
    desc: 'Fully tailored websites built from scratch with clean code, optimized performance, and unique functionality designed specifically for your business needs.',
    pos: 'left-[3%] top-[10%]',
    tone: 'c1',
  },
  {
    title: 'One-page Websites',
    desc: 'Sleek, single-page designs that deliver your complete message in one seamless scroll, perfect for portfolios, events, and focused campaigns.',
    pos: 'right-[7%] top-[4%]',
    tone: 'c2',
  },
  {
    title: 'Landing Pages',
    desc: 'High-converting landing pages designed to capture leads, drive action, and maximize ROI for your marketing campaigns and product launches.',
    pos: 'left-[15%] top-[44%]',
    tone: 'c3',
  },
  {
    title: 'Portfolio Websites',
    desc: 'Stunning visual showcases that highlight your work, skills, and achievements with elegant design and smooth user experience.',
    pos: 'right-[1%] top-[38%]',
    tone: 'c4',
  },
  {
    title: 'E-commerce Websites',
    desc: 'Complete online stores with secure payment integration, inventory management, and seamless shopping experiences that drive sales and customer loyalty.',
    pos: 'left-[1%] top-[74%]',
    tone: 'c5',
  },
  {
    title: 'Mobile Apps too',
    desc: 'Android and iOS apps built alongside your website, so your brand works just as well in the app store as it does on the web.',
    pos: 'left-1/2 -translate-x-1/2 bottom-[-5%]',
    tone: 'c6',
  },
];

// cards like the homepage "Brand Visibility" stack: solid colour block, outlined number pill, big bold title, slight tilt
// distinct deep shades so each card stands out from the light section and from the capsule
const CARD_TONES = {
  c1: 'bg-[#7c3aed] text-white',
  c2: 'bg-[#4c1d95] text-white',
  c3: 'bg-[#9333ea] text-white',
  c4: 'bg-[#ddd6fe] text-[#2e1065]',
  c5: 'bg-[#3b0764] text-white',
  c6: 'bg-[#8b5cf6] text-white',
};
const TILTS = ['-rotate-[6deg]', 'rotate-[4deg]', 'rotate-[7deg]', '-rotate-[5deg]', 'rotate-[3deg]', '-rotate-[4deg]'];

// title-only cards, scattered and tilted around the hand
const TypeCard = ({ t, n, className = '', style }) => (
  <div
    style={style}
    className={`w-fit rounded-[20px] px-[clamp(16px,1.6vw,24px)] py-[clamp(12px,1.2vw,16px)] shadow-[0_22px_44px_-22px_rgba(20,6,50,0.7)] transition-transform duration-300 hover:rotate-0 hover:-translate-y-1 max-md:w-full max-md:max-w-none max-md:rotate-0 ${CARD_TONES[t.tone]} ${TILTS[(n - 1) % TILTS.length]} ${className}`}
  >
    <span className="block whitespace-nowrap text-[length:clamp(16px,1.5vw,22px)] font-extrabold leading-[1.05] tracking-[-0.02em] max-md:whitespace-normal">{t.title}</span>
  </div>
);

// 6th card: the call to action
const AskCard = ({ className = '', style }) => (
  <a
    style={style}
    href="/contact"
    className={`group block w-fit max-w-[250px] rounded-[20px] bg-white px-[clamp(16px,1.6vw,24px)] py-[clamp(12px,1.2vw,16px)] text-[#1a0b3d] no-underline shadow-[0_22px_44px_-22px_rgba(20,6,50,0.7)] transition-transform duration-300 hover:rotate-0 hover:-translate-y-1 max-md:w-full max-md:max-w-none max-md:rotate-0 ${TILTS[5]} ${className}`}
  >
    <span className="block text-[length:clamp(17px,1.6vw,23px)] font-extrabold leading-[1.05] tracking-[-0.02em]">Not sure which one you need?</span>
    <span className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#1a0b3d] px-4 py-1.5 text-[12px] font-extrabold text-[#adfa3b] transition-transform group-hover:translate-x-1">
      Ask us <span aria-hidden="true">→</span>
    </span>
  </a>
);

const HAND = '/creatives/web/mobile-hand-brand.webp'; // phone screen painted brand purple with the Buzziwah logo

// rise from the bottom into place, one after another (replays each time the scene comes into view)
const rise = (on, i) => ({
  translate: on ? '0 0' : '0 160px',
  opacity: on ? 1 : 0,
  transition: `translate 800ms cubic-bezier(0.22,1,0.36,1) ${on ? i * 110 : 0}ms, opacity 500ms ease ${on ? i * 110 : 0}ms, transform 300ms`,
});

const Section5 = () => {
  const sceneRef = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = sceneRef.current;
    if (!el) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setOn(true);
      return undefined;
    }
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
  <section className="relative overflow-hidden bg-[#f3eeff] px-[5vw] py-[clamp(48px,5.5vw,84px)] text-[#0b0b0f]">
    <div className="relative mx-auto max-w-[1320px]">
      <div className="mx-auto max-w-[1100px] text-center">
        <span className="inline-block rounded-full bg-[#8b5cf6] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-white">✦ What we build ✦</span>
        <h2 className="m-0 mt-5 whitespace-nowrap text-[length:clamp(22px,4.4vw,64px)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em]">
          Types of websites <span className="text-[#8b5cf6]">we do</span>
        </h2>
        <p className="mx-auto mb-0 mt-4 max-w-[720px] text-[length:clamp(16px,1.4vw,20px)] leading-relaxed text-[#4e4e63]">
          From custom-coded solutions to high-converting landing pages, we create websites tailored to your unique
          business goals and audience needs.
        </p>
      </div>

      {/* desktop scene */}
      <div ref={sceneRef} className="relative mx-auto mt-[clamp(24px,3vw,44px)] hidden aspect-[2.3/1] w-full md:block">
        {/* capsule */}
        <div className="absolute inset-x-[14%] bottom-[2%] top-[28%] rounded-full bg-gradient-to-b from-[#6d28d9] to-[#2e1065] shadow-[0_40px_80px_-40px_rgba(46,16,101,0.8)]" />
        {/* hand + phone: inside the capsule the arm fades out before its cut edges; above it the phone rises out */}
        {[
          { clip: 'inset(28% 14% 2% 14% round 9999px)', mask: 'linear-gradient(to top, transparent 0%, #000 26%)' },
          { clip: 'inset(-40% 0 71.5% 0)', mask: 'none' },
        ].map(({ clip, mask }) => (
          <div key={clip} aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ clipPath: clip }}>
            <img
              src={HAND}
              alt=""
              width="864"
              height="1080"
              loading="lazy"
              className="absolute bottom-[2%] left-1/2 h-[112%] w-auto -translate-x-[52%]"
              style={{ WebkitMaskImage: mask, maskImage: mask }}
            />
          </div>
        ))}
        {TYPES.map((t, i) => (
          <TypeCard key={t.title} t={t} n={i + 1} className={`absolute ${t.pos}`} style={rise(on, [0, 3, 1, 4, 2, 6][i])} />
        ))}
        <AskCard className="absolute right-[2%] top-[64%] lg:right-[13%] lg:top-[70%]" style={rise(on, 5)} />
      </div>

      {/* phones */}
      <div className="mt-8 md:hidden">
        <div className="relative mx-auto h-[300px] w-full overflow-hidden rounded-[40px] bg-gradient-to-b from-[#6d28d9] to-[#2e1065]">
          <img src={HAND} alt="" aria-hidden="true" loading="lazy" className="absolute bottom-[-6%] left-1/2 h-[118%] -translate-x-1/2 [mask-image:linear-gradient(to_top,transparent_0%,#000_24%)]" />
        </div>
        <div className="mt-5 flex flex-col gap-3">
          {TYPES.map((t, i) => (
            <TypeCard key={t.title} t={t} n={i + 1} />
          ))}
          <AskCard />
        </div>
      </div>

    </div>
  </section>
  );
};

export default Section5;
