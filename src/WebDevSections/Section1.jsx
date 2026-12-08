import { lazy, Suspense, useEffect, useRef } from 'react';

// Website Development hero, in the same style as "Types of websites we do" (Section5): light lavender section with
// the 3D MacBook rising out of a deep-purple capsule.
const MacbookCanvas = lazy(() => import('./MacbookCanvas'));

const Section1 = () => {
  // light hero: darken the navbar's white logo / phone / menu while it sits over this section (see Navbar.css)
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(
      ([e]) => document.body.classList.toggle('nav-on-light', e.isIntersecting),
      { rootMargin: '0px 0px -90% 0px' },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      document.body.classList.remove('nav-on-light');
    };
  }, []);

  return (
  <section ref={ref} className="relative overflow-hidden bg-[#f3eeff] px-[5vw] pb-[clamp(40px,5vw,72px)] pt-[clamp(110px,9vw,140px)] text-[#0b0b0f]">
    <div className="relative mx-auto max-w-[1320px]">
      <div className="relative z-0 mx-auto max-w-[1100px] text-center">
        <span className="inline-block rounded-full bg-[#8b5cf6] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-white">
          ✦ Website development ✦
        </span>
        <h1 className="m-0 mt-5 font-extrabold uppercase leading-[0.95] tracking-[-0.03em]">
          <span className="block whitespace-nowrap text-[length:clamp(20px,5vw,76px)]">Websites that look sharp</span>
          <span className="block whitespace-nowrap text-[length:clamp(20px,5vw,76px)] text-[#8b5cf6]">&amp; sell harder.</span>
          <span className="sr-only">Website Development Services in Bengaluru</span>
        </h1>
      </div>

      {/* gradient capsule + laptop, layered over the heading */}
      <div className="relative z-10 mx-auto -mt-[clamp(12px,4vw,64px)] aspect-[2.1/1] w-full max-md:-mt-10 max-md:aspect-[1.2/1]">
        <div className="absolute inset-x-[14%] bottom-[2%] top-[42%] rounded-full bg-gradient-to-b from-[#8b5cf6] via-[#6d28d9] to-[#f3eeff] max-md:inset-x-0 max-md:top-[30%] max-md:rounded-[40px]" />
        <div className="absolute bottom-[-8%] left-1/2 aspect-[16/10] w-[88%] -translate-x-1/2 max-md:w-[130%]">
          <Suspense fallback={null}>
            <MacbookCanvas />
          </Suspense>
        </div>
      </div>
    </div>
  </section>
  );
};

export default Section1;
