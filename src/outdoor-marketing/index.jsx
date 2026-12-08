/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from 'react';
import servicesData from '../servicesData.json';
import { Accent, BrandPage, CARD, Heading, Section } from '../components/brand';
import ZoomFillSection from '../components/ZoomFillSection';

const serviceConfig = servicesData['outdoor-marketing'];

// photo strip with a stat on each placement
const CAROUSEL = [
  { img: '/outdoor/outdoor1.png', stat: '850+', label: 'Billboard Placements' },
  { img: '/outdoor/outdoor2.png', stat: '12M+', label: 'Daily Impressions' },
  { img: '/outdoor/outdoor3.png', stat: '48+', label: 'Cities Covered' },
  { img: '/outdoor/outdoor1.png', stat: '94%', label: 'Brand Recall Rate' },
  { img: '/outdoor/outdoor2.png', stat: '5x', label: 'Audience Multiplier' },
];

const MAIN_SERVICES = [
  { title: 'Hoardings & Billboards', body: 'High-impact placements in key high-traffic zones to capture maximum eyeballs and establish local dominance.' },
  { title: 'Transit Advertising', body: 'End-to-end wrap designs and media placements on local buses, autos, and commercial cabs.' },
  { title: 'Outdoor Branding & Installations', body: 'Creative physical configurations, interactive installations, and landmarks in commercial blocks.' },
  { title: 'Event & On-ground Branding', body: 'Eye-catching exhibition setups, premium standees, backdrops, and active corporate triggers.' },
  { title: 'Print Creatives for Outdoor Media', body: 'Ultra-high resolution large format designs engineered for visibility and high-fidelity colors.' },
  { title: 'Location Planning & Media Buying', body: 'Data-driven media sourcing, price negotiations, and scheduling to optimize reach per rupee.' },
];

const WHY = [
  { num: '01', title: 'Unblockable Visual Scale', desc: 'Physical billboards cannot be closed, ad-blocked, or skipped. They dominate local sightlines with massive physical authority.' },
  { num: '02', title: 'High Frequency Reach', desc: 'Repetitive exposure to daily commuters builds massive long-term brand recall and continuous community validation.' },
  { num: '03', title: 'Hyperlocal Reinforcement', desc: 'Coordinate media placements exactly in proximity to key retail hubs, hospitals, restaurants, or active workspaces.' },
];

const HOW = [
  { number: '01', title: 'Geographical Mapping', description: 'We analyse high-traffic corridors, local footfall densities, and audience demographics to map out highly relevant physical touchpoints for your campaign.' },
  { number: '02', title: 'Large-Format Creative Layout', description: 'Our design engineers construct high-fidelity creatives with high color accuracy and minimalist typography that are easily comprehended at high speed.' },
  { number: '03', title: 'Placement & Validation', description: 'We handle everything end-to-end — sourcing, printing, installing, and validating structural placements for maximum real-world durability and impact.' },
];


// Hero, editorial poster style: giant heavy title, a tall billboard photo cutting through its middle,
// the description on the left and a small campaign link on the right
const OutdoorHero = () => (
  <section className="relative overflow-hidden bg-[#f5f3ee] px-[5vw] pb-[clamp(48px,6vw,96px)] pt-[clamp(110px,9vw,140px)] text-[#0b0b0f]">
    <style>{`
      @keyframes od-rise { from { transform: translateY(60px); opacity: 0; } to { transform: none; opacity: 1; } }
    `}</style>
    <div className="relative mx-auto max-w-[1400px]">
      <div className="mb-[clamp(16px,2vw,28px)] text-center">
        <span className="inline-block rounded-full bg-[#8b5cf6] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-white">
          ✦ Real-world visibility ✦
        </span>
      </div>
      <h1 className="relative z-0 m-0 text-center font-extrabold uppercase leading-[0.8] tracking-[-0.055em]">
        <span className="block text-[length:clamp(64px,15vw,220px)]">Outdoor</span>
        <span className="block text-[length:clamp(44px,12.5vw,184px)] text-[#8b5cf6]">Marketing</span>
        <span className="sr-only"> Services in Bengaluru</span>
      </h1>

      <div className="relative z-10 -mt-[2vw] md:-mt-[clamp(60px,13vw,190px)] grid items-center gap-8 md:grid-cols-[1fr_auto_1fr] md:gap-[clamp(24px,4vw,64px)]">
        <p className="order-2 m-0 max-w-[340px] text-[length:clamp(16px,1.35vw,20px)] font-medium leading-snug text-[#4e4e63] md:order-1 md:justify-self-end">
          {serviceConfig.subtitle}
        </p>

        <div className="relative order-1 mx-auto w-[min(70vw,clamp(240px,28vw,420px))] md:order-2">
          <div className="relative aspect-[2/3] overflow-hidden rounded-[clamp(20px,2.4vw,32px)] bg-[#2e1065] shadow-[0_40px_80px_-40px_rgba(46,16,101,0.8)] motion-safe:animate-[od-rise_900ms_cubic-bezier(0.22,1,0.36,1)_both]">
          <img
            src="/outdoor/outdoor1.png"
            alt="Giant digital billboard on a city tower at dusk"
            width="1024"
            height="1024"
            fetchpriority="high"
            className="h-full w-full object-cover object-[50%_45%]"
          />
          </div>
        </div>

        <a
          href="/contact"
          className="group order-3 inline-flex w-fit items-center gap-2 self-end text-[length:clamp(14px,1.1vw,16px)] font-extrabold uppercase tracking-[0.12em] text-[#0b0b0f] no-underline md:mb-[12%]"
        >
          Plan your campaign
          <span aria-hidden="true" className="grid h-9 w-9 place-items-center rounded-full bg-[#8b5cf6] text-white transition-transform duration-300 group-hover:rotate-45">↗</span>
        </a>
      </div>
    </div>
  </section>
);

// service cards in the homepage services-deck style: wide cards in its four themes that stack on scroll,
// tracked-caps kicker, big bold title, description, and outdoor photos fanning out on the right
const DECK_THEMES = [
  { card: 'bg-[radial-gradient(120%_90%_at_85%_15%,rgba(139,92,246,0.75)_0%,rgba(139,92,246,0)_60%),linear-gradient(150deg,#6d28d9_0%,#5b21b6_55%,#0b0b0f_140%)] text-white border-white/15', kicker: 'text-[#adfa3b]', desc: 'text-white/80' },
  { card: 'bg-[linear-gradient(150deg,#0b0b0f_0%,#0b0b0f_45%,#4e4e63_130%)] text-white border-[#8888a8]/25', kicker: 'text-[#adfa3b]', desc: 'text-[#8888a8]' },
  { card: 'bg-[linear-gradient(150deg,#ffffff_0%,#eeeef3_50%,#d6d6e2_100%)] text-[#0b0b0f] border-[#8888a8]/30', kicker: 'text-[#6d28d9]', desc: 'text-[#4e4e63]' },
  { card: 'bg-[linear-gradient(135deg,#8b5cf6_0%,#6d28d9_55%,#5b21b6_100%)] text-white border-white/15', kicker: 'text-[#adfa3b]', desc: 'text-white/85' },
];
const DECK_ORDER = [0, 1, 2, 3, 1, 2];
const DECK_TILTS = ['-rotate-[1.5deg]', 'rotate-[1.5deg]', '-rotate-[1deg]', 'rotate-[1.5deg]', '-rotate-[1.5deg]', 'rotate-[1deg]'];
const FAN = ['/outdoor/outdoor1.png', '/outdoor/outdoor2.png', '/outdoor/outdoor3.png'];

// "What's included": the zoom-into-the-"I" scene (shared with Services), then the service deck on white
const IncludedSection = () => (
  <ZoomFillSection
    before={<>What&rsquo;s </>}
    anchor="I"
    after="ncluded"
    srTitle="What’s included"
    heading={
      <>
        <span className="text-[12px] font-extrabold uppercase tracking-[0.14em] text-[#8b5cf6]">Buzziwah impact</span>
        <h3 className="m-0 mt-3 text-[length:clamp(30px,4.2vw,60px)] font-extrabold leading-[1.02] tracking-[-0.035em]">
          Massive real-world <span className="text-[#8b5cf6]">audience reach</span>
        </h3>
        <p className="mx-auto mb-0 mt-3 max-w-[620px] text-[length:clamp(15px,1.2vw,18px)] font-medium leading-[1.45] text-[#4e4e63]">
          We secure optimal visual sights, structural coordinates, and locations that capture high-intent buyers in the
          physical flow of daily life.
        </p>
      </>
    }
  >
    <div className="mx-auto max-w-[1200px]">
      <ol className="m-0 mx-auto max-w-[1000px] list-none p-0">
        {MAIN_SERVICES.map((s, i) => {
          const t = DECK_THEMES[DECK_ORDER[i]];
          return (
            <li key={s.title} className="sticky mb-[clamp(40px,8vh,90px)] last:mb-0" style={{ top: `calc(14vh + ${i * 16}px)` }}>
              <article
                className={`relative overflow-hidden rounded-[22px] border p-[clamp(28px,4vw,56px)] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.28),0_0_1px_1px_rgba(0,0,0,0.08)] md:min-h-[340px] ${t.card} ${DECK_TILTS[i]}`}
              >
                <div className="relative z-10 md:max-w-[56%]">
                  <span className={`text-[12px] font-extrabold uppercase tracking-[0.22em] ${t.kicker}`}>Service {String(i + 1).padStart(2, '0')}</span>
                  <h3 className="m-0 mt-4 text-[length:clamp(30px,3.6vw,50px)] font-extrabold leading-[1.02] tracking-[-0.03em]">{s.title}</h3>
                  <p className={`mb-0 mt-5 max-w-[440px] text-[length:clamp(15px,1.15vw,17px)] leading-relaxed ${t.desc}`}>{s.body}</p>
                </div>
                {/* photos fanning out on the right */}
                <div aria-hidden="true" className="pointer-events-none absolute bottom-[12%] right-[5%] top-[12%] hidden w-[34%] md:block">
                  {[0, 1, 2].map((k) => (
                    <img
                      key={k}
                      src={FAN[(i + k) % FAN.length]}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="absolute left-1/2 top-1/2 aspect-[4/5] w-[56%] rounded-[14px] object-cover shadow-[0_18px_36px_-16px_rgba(0,0,0,0.6)]"
                      style={{ transform: `translate(-50%, -50%) translateX(${(k - 1) * 34}%) rotate(${(k - 1) * 10 + (i % 2 ? 4 : -4)}deg)`, zIndex: k === 1 ? 2 : 1 }}
                    />
                  ))}
                </div>
              </article>
            </li>
          );
        })}
      </ol>
    </div>
  </ZoomFillSection>
);

// Why it matters, as a street of billboards: lavender section with the approved pill + uppercase title,
// each reason printed on a brand-purple billboard (white frame, lamps, two posts) standing on one ground line.
// The boards rise up on their posts when the street scrolls into view. Below, the 24/7 line as a light strip.
const WHY_CARDS = [
  { tag: 'Unblockable', title: WHY[0].title, desc: WHY[0].desc, bg: '#8b5cf6' },
  { tag: 'Reach', title: WHY[1].title, desc: WHY[1].desc, img: '/outdoor/outdoor2.png', drop: true, bg: '#6d28d9' },
  { tag: 'Hyperlocal', title: WHY[2].title, desc: WHY[2].desc, img: '/outdoor/outdoor3.png', full: true, bg: '#5b21b6' },
  {
    tag: 'Street dominance',
    title: 'Real-world authority that works 24/7.',
    desc: 'Unlike digital ads that scroll away in milliseconds, physical placements anchor your brand in the geographic memory of your target customers.',
    bg: '#7c3aed',
    drop: true,
    href: '/case-studies',
  },
];

const WhySection = () => {
  const streetRef = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = streetRef.current;
    if (!el) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setOn(true);
      return undefined;
    }
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setOn(true), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // dark navbar logo while this light section sits under the navbar
  const sectionRef = useRef(null);
  useEffect(() => {
    let frame = 0;
    let light = false;
    const update = () => {
      frame = 0;
      const r = sectionRef.current?.getBoundingClientRect();
      const under = !!r && r.top < 60 && r.bottom > 60;
      if (under) document.body.classList.add('nav-on-light');
      else if (light) document.body.classList.remove('nav-on-light');
      light = under;
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-[#f3eeff] px-[5vw] py-[clamp(70px,9vw,130px)] text-[#0b0b0f]">
      <div className="mx-auto max-w-[1200px]">
        <div className="text-center">
          <span className="inline-block rounded-full bg-[#8b5cf6] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-white">
            ✦ The resonance ✦
          </span>
          <h2 className="m-0 mt-5 text-[length:clamp(40px,6.4vw,96px)] font-extrabold uppercase leading-[0.92] tracking-[-0.04em]">
            Why it <span className="text-[#8b5cf6]">matters?</span>
          </h2>
          <p className="mx-auto mb-0 mt-5 max-w-[640px] text-[length:clamp(17px,1.5vw,21px)] font-semibold leading-snug text-[#4e4e63]">
            &ldquo;Because if you&rsquo;re not showing up in the real world, you&rsquo;re missing out.&rdquo;
          </p>
        </div>

        {/* four tall portrait cards in a staggered row: tag top-left, dot, title and copy at the bottom */}
        <ul ref={streetRef} className="m-0 mx-auto mt-[clamp(44px,5.5vw,80px)] grid max-w-[1120px] list-none grid-cols-1 gap-[clamp(14px,1.6vw,22px)] p-0 sm:grid-cols-2 lg:grid-cols-4 lg:pb-[clamp(40px,4.5vw,64px)]">
          {WHY_CARDS.map((c, i) => (
            <li
              key={c.title}
              className={c.drop ? 'lg:translate-y-[clamp(40px,4.5vw,64px)]' : ''}
              style={{
                translate: on ? '0 0' : '0 90px',
                opacity: on ? 1 : 0,
                transition: `translate 900ms cubic-bezier(0.22,1,0.36,1) ${i * 120}ms, opacity 500ms ease ${i * 120}ms`,
              }}
            >
              <article
                className={`relative flex aspect-[3/4.4] flex-col overflow-hidden rounded-[18px] p-[clamp(16px,1.5vw,22px)] shadow-[0_24px_48px_-24px_rgba(20,6,50,0.6)] transition-transform duration-300 hover:-translate-y-1.5 max-lg:aspect-[4/5] ${c.light ? 'bg-white text-[#0b0b0f]' : 'text-white'}`}
                style={c.light ? undefined : { background: c.bg }}
              >
                {c.img && (
                  <>
                    <img src={c.img} alt="" loading="lazy" decoding="async" className={`absolute inset-x-0 top-0 w-full object-cover ${c.full ? 'h-full' : 'h-[58%]'}`} />
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 ${c.full ? 'inset-y-0' : 'top-[30%] h-[29%]'}`}
                      style={{
                        background: c.full
                          ? `linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.15) 30%, ${c.bg}eb 60%, ${c.bg} 100%)`
                          : `linear-gradient(to bottom, transparent, ${c.bg})`,
                      }}
                    />
                  </>
                )}
                <span className={`relative w-fit rounded-full border px-2.5 py-[3px] text-[10px] font-bold uppercase tracking-[0.12em] ${c.light ? 'border-[#0b0b0f]/20 text-[#4e4e63]' : 'border-white/40 text-white/85'}`}>
                  {c.tag}
                </span>
                <div className="relative mt-auto">
                  <span aria-hidden="true" className={`block h-2 w-2 rounded-full ${c.light ? 'bg-[#8b5cf6]' : 'bg-white'}`} />
                  <h3 className="m-0 mt-3 text-[length:clamp(18px,1.55vw,22px)] font-bold leading-[1.15] tracking-[-0.02em]">{c.title}</h3>
                  <p className={`mb-0 mt-2 text-[13px] leading-relaxed ${c.light ? 'text-[#4e4e63]' : 'text-white/80'}`}>{c.desc}</p>
                  {c.href && (
                    <a href={c.href} className="mt-3 inline-block rounded-full bg-white px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#6d28d9] no-underline transition-colors hover:bg-[#f3eeff]">
                      Know more →
                    </a>
                  )}
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

const OutdoorMarketingPage = () => (
  <BrandPage lightTop>
    <OutdoorHero />

    {/* the power of physical presence: editorial layout, label + rule, big right-aligned title,
        quote and closing line on the left */}
    <section className="bg-[#8b5cf6] px-[5vw] pt-[clamp(56px,7vw,100px)] text-white">
      <div className="mx-auto max-w-[1200px]">
        <p className="m-0 text-[12px] font-extrabold uppercase tracking-[0.14em]">Built for real-world visibility</p>
        <div className="relative mt-4 h-[2px] bg-white">
          <span aria-hidden="true" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#8b5cf6] px-2 text-[18px] leading-none text-[#adfa3b]">✦</span>
        </div>

        <h2 className="m-0 ml-auto mt-[clamp(36px,5vw,72px)] max-w-[880px] text-right text-[length:clamp(36px,5.6vw,84px)] font-extrabold leading-[0.98] tracking-[-0.035em]">
          The power of physical <span className="text-[#adfa3b]">presence</span>
        </h2>

        <p className="mb-0 mt-[clamp(28px,4vw,56px)] max-w-[620px] text-[length:clamp(18px,1.6vw,23px)] font-bold leading-[1.4]">
          &ldquo;We plan and execute outdoor campaigns that increase visibility and reinforce your brand presence.&rdquo;
        </p>
        <p className="mb-0 mt-4 max-w-[620px] text-[length:clamp(15px,1.2vw,18px)] font-medium leading-relaxed text-white/80">
          From idea to placement, everything is handled end-to-end.
        </p>
      </div>
    </section>

    <IncludedSection />

    <WhySection />

    {/* process */}
    <Section tone="white">
      <Heading pill="✦ Process ✦" title={<>How we launch <Accent>outdoor</Accent> campaigns</>} lead="End-to-end management, absolute precision execution." />
      <ol className="m-0 list-none divide-y-2 divide-[#0b0b0f] border-y-2 border-[#0b0b0f] p-0">
        {HOW.map((s) => (
          <li key={s.number} className="grid items-baseline gap-x-8 gap-y-2 py-[clamp(22px,3vw,40px)] md:grid-cols-[120px_1fr_1.2fr]">
            <span className="text-[length:clamp(40px,5vw,72px)] font-extrabold leading-none tracking-[-0.04em] text-[#8b5cf6]">{s.number}</span>
            <span className="text-[length:clamp(22px,2.2vw,32px)] font-extrabold uppercase leading-none tracking-[-0.02em]">{s.title}</span>
            <p className="m-0 text-[15px] leading-relaxed text-[#4e4e63]">{s.description}</p>
          </li>
        ))}
      </ol>
    </Section>

    {/* placement photos, scrolling */}
    <div className="overflow-hidden bg-[#8b5cf6] py-[clamp(56px,7vw,100px)]">
      <style>{`@keyframes od-scroll { to { transform: translateX(-50%); } }`}</style>
      <div className="flex w-max gap-[clamp(14px,1.8vw,24px)] px-3 hover:[animation-play-state:paused] motion-safe:animate-[od-scroll_40s_linear_infinite]">
        {[...CAROUSEL, ...CAROUSEL].map((c, i) => (
          <figure key={i} aria-hidden={i >= CAROUSEL.length} className={`relative m-0 aspect-[4/5] w-[clamp(220px,22vw,320px)] shrink-0 overflow-hidden bg-[#2e1065] ${CARD} ${i % 2 ? 'rotate-[1.5deg]' : '-rotate-[1.5deg]'}`}>
            <img src={c.img} alt={i < CAROUSEL.length ? c.label : ''} loading="lazy" decoding="async" className="h-full w-full object-cover" />
            <figcaption className="absolute inset-x-3 bottom-3 rounded-[14px] border-2 border-[#0b0b0f] bg-white px-4 py-2">
              <span className="block text-[26px] font-extrabold leading-none tracking-[-0.03em] text-[#6d28d9]">{c.stat}</span>
              <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#4e4e63]">{c.label}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  </BrandPage>
);

export default OutdoorMarketingPage;
