/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from 'react';

// What we deliver, in the style of the hero and "Types of websites we do" (Section5): light lavender section,
// purple pill kicker, uppercase title with a purple second half, and eight tilted cards all in brand purple #8b5cf6
// (outlined number pill, bold title, description) laid out as a staggered deck that rises in on scroll.
const FEATURES = [
  { title: 'Website Planning & Structure', desc: 'Strategic planning and information architecture that creates intuitive user journeys and clear navigation paths.' },
  { title: 'UI/UX Design', desc: 'Beautiful, user-centered interfaces that blend aesthetics with functionality for seamless experiences.' },
  { title: 'Responsive Website Development', desc: 'Fully responsive websites that adapt perfectly to all devices, from mobile to desktop.' },
  { title: 'Landing Pages for Campaigns', desc: 'High-converting landing pages designed specifically for your marketing campaigns and lead generation.' },
  { title: 'Content & Messaging', desc: 'Compelling copy and strategic messaging that resonates with your audience and drives action.' },
  { title: 'SEO-ready Setup', desc: 'Built-in SEO optimization from the ground up to ensure your website ranks well and gets discovered.' },
  { title: 'Speed & Performance Optimisation', desc: 'Lightning-fast load times and optimized performance for better user experience and conversions.' },
  { title: 'Ongoing Support', desc: 'Continuous maintenance, updates, and support to keep your website running smoothly and securely.' },
];

const TILTS = ['-rotate-[3deg]', 'rotate-[2deg]', '-rotate-[2deg]', 'rotate-[3deg]', 'rotate-[2deg]', '-rotate-[3deg]', 'rotate-[3deg]', '-rotate-[2deg]'];

// rise from below into place, one after another (replays each time the deck comes into view)
const rise = (on, i) => ({
  translate: on ? '0 0' : '0 120px',
  opacity: on ? 1 : 0,
  transition: `translate 800ms cubic-bezier(0.22,1,0.36,1) ${on ? i * 90 : 0}ms, opacity 500ms ease ${on ? i * 90 : 0}ms, transform 300ms`,
});

const Section8 = () => {
  const deckRef = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = deckRef.current;
    if (!el) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setOn(true);
      return undefined;
    }
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="relative overflow-hidden bg-[#f3eeff] px-[5vw] py-[clamp(70px,9vw,130px)] text-[#0b0b0f]">
      <div className="relative mx-auto max-w-[1320px]">
        <div className="mx-auto max-w-[1100px] text-center">
          <span className="inline-block rounded-full bg-[#8b5cf6] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-white">
            ✦ What we deliver ✦
          </span>
          <h2 className="m-0 mt-5 font-extrabold uppercase leading-[0.95] tracking-[-0.03em]">
            <span className="block text-[length:clamp(30px,4.6vw,68px)] md:whitespace-nowrap">Narrate your brand story</span>
            <span className="block text-[length:clamp(30px,4.6vw,68px)] md:whitespace-nowrap text-[#8b5cf6]">through the website</span>
          </h2>
          <p className="mx-auto mb-0 mt-5 max-w-[720px] text-[length:clamp(16px,1.4vw,20px)] leading-relaxed text-[#4e4e63]">
            From strategic planning to ongoing support, we deliver comprehensive web solutions that bring your brand story
            to life and drive meaningful results.
          </p>
        </div>

        {/* staggered deck: every other column sits lower, cards tilt alternately and straighten on hover */}
        <div
          ref={deckRef}
          className="mt-[clamp(40px,5vw,72px)] grid gap-x-[clamp(14px,1.6vw,24px)] gap-y-[clamp(18px,2.4vw,36px)] sm:grid-cols-2 lg:grid-cols-4"
        >
          {FEATURES.map((f, i) => (
            <div key={f.title} style={rise(on, i)} className={i % 2 ? 'lg:translate-y-[clamp(24px,3vw,48px)]' : ''}>
              <article
                className={`flex h-full flex-col rounded-[24px] p-[clamp(20px,2vw,28px)] shadow-[0_22px_44px_-22px_rgba(20,6,50,0.7)] transition-transform duration-300 hover:-translate-y-1 hover:rotate-0 max-sm:rotate-0 bg-[#8b5cf6] text-white ${TILTS[i]}`}
              >
                <span className="w-fit rounded-full border-2 border-current px-3 py-0.5 text-[13px] font-extrabold tracking-[0.08em] opacity-80">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="m-0 mt-[clamp(28px,3vw,48px)] text-[length:clamp(20px,1.8vw,26px)] font-extrabold leading-[1.05] tracking-[-0.02em]">
                  {f.title}
                </h3>
                <p className="mb-0 mt-3 text-[14.5px] leading-relaxed opacity-85">{f.desc}</p>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Section8;
