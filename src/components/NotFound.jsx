import { useEffect } from 'react';

// 404 in the homepage's light style: off-white, giant purple "4 O 4" in the hero font (the O is a
// slowly turning purple ring, like the hero's O's), a lime highlighter word and soft lavender link chips.
const LINKS = [
  { href: '/services', label: 'Services' },
  { href: '/case-studies', label: 'Case Studies' },
  { href: '/blogs', label: 'Blogs' },
  { href: '/contact', label: 'Contact' },
];

export default function NotFound() {
  // light page: dark navbar logo
  useEffect(() => {
    document.body.classList.add('nav-on-light');
    return () => document.body.classList.remove('nav-on-light');
  }, []);

  return (
    <section className="relative flex min-h-[88vh] flex-col items-center justify-center overflow-hidden bg-[linear-gradient(180deg,#f5f5f5_0%,#f8f8f7_55%,#eeeeee_100%)] px-4 pb-[clamp(56px,7vw,96px)] pt-[clamp(110px,12vw,150px)] text-center font-['Geom',sans-serif] text-[#0b0b0f]">
      <style>{`@keyframes nf-spin { to { transform: rotate(360deg); } }
        @keyframes nf-bob { 50% { transform: translateY(-8px) rotate(-8deg); } }`}</style>

      {/* giant 404: the zero is a turning ring with a gap */}
      <h1 className="m-0 flex items-center justify-center gap-[0.04em] text-[length:clamp(120px,24vw,330px)] font-semibold uppercase leading-[0.8] tracking-[-0.04em] text-[#8b5cf6]">
        <span className="sr-only">Error 404: page not found</span>
        <span aria-hidden="true">4</span>
        <span aria-hidden="true" className="relative inline-block h-[0.74em] w-[0.62em]">
          <svg viewBox="0 0 100 120" className="absolute inset-0 h-full w-full overflow-visible motion-safe:animate-[nf-spin_9s_linear_infinite]">
            <ellipse cx="50" cy="60" rx="38" ry="48" fill="none" stroke="#8b5cf6" strokeWidth="22" strokeDasharray="250 30" strokeLinecap="round" />
          </svg>
          {/* lime sticker riding on the ring */}
          <span className="absolute -right-[0.18em] -top-[0.06em] rotate-[-8deg] whitespace-nowrap rounded-full bg-[#adfa3b] px-[0.55em] py-[0.28em] text-[length:clamp(11px,1.2vw,16px)] font-bold tracking-[0.1em] text-[#0b0b0f] shadow-[0_10px_24px_-12px_rgba(46,16,101,0.55)] motion-safe:animate-[nf-bob_3.2s_ease-in-out_infinite]">
            OOPS!
          </span>
        </span>
        <span aria-hidden="true">4</span>
      </h1>

      <p className="m-0 mt-[clamp(22px,3vw,38px)] max-w-[760px] text-[length:clamp(26px,3.4vw,46px)] font-semibold uppercase leading-[1.02] tracking-[-0.02em]">
        This page went out to make some{' '}
        <span className="[box-decoration-break:clone] bg-[linear-gradient(transparent_55%,#adfa3b_55%,#adfa3b_92%,transparent_92%)] px-[0.08em]">buzz</span>
        {' '}and never came back.
      </p>
      <p className="mx-auto mb-0 mt-4 max-w-[460px] text-[length:clamp(15px,1.3vw,18px)] leading-relaxed text-[#4e4e63]">
        The link may be old or the page has moved. Head home, or jump to one of these:
      </p>

      <a
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#0b0b0f] px-7 py-3.5 text-[14px] font-bold uppercase tracking-[0.1em] text-white no-underline shadow-[0_18px_36px_-18px_rgba(46,16,101,0.7)] transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-[#8b5cf6] active:translate-y-0"
      >
        Back to home <span aria-hidden="true">→</span>
      </a>

      {/* a div, not <nav>: the site navbar CSS styles every nav element */}
      <div role="navigation" className="mt-6 flex flex-wrap justify-center gap-2.5" aria-label="Helpful links">
        {LINKS.map(({ href, label }, i) => (
          <a
            key={href}
            href={href}
            className={`rounded-full bg-[#efe7ff] px-5 py-2.5 text-[14px] font-bold text-[#2e1065] no-underline transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-[#e4d8ff] ${i % 2 ? 'rotate-[1.5deg]' : '-rotate-[1.5deg]'}`}
          >
            {label}
          </a>
        ))}
      </div>
    </section>
  );
}
