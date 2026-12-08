/* eslint-disable react/prop-types */
import { useEffect, useRef } from 'react';

// A giant title sits at the end of the purple section above; as you scroll, the view zooms into the thick stroke
// of one letter (`anchor`) until its colour fills the screen and becomes this section's background. Then the
// `heading` fades in and the `children` scroll up on the filled colour. Used by Services and Outdoor Marketing.
const clamp01 = (v) => Math.min(Math.max(v, 0), 1);

const ZoomFillSection = ({ before, anchor, after, srTitle, heading, children, fill = '#ffffff' }) => {
  const sceneRef = useRef(null);
  const wordRef = useRef(null);
  const anchorRef = useRef(null);
  const coverRef = useRef(null);
  const titleRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const scene = sceneRef.current;
    const word = wordRef.current;
    const anchorEl = anchorRef.current;
    const cover = coverRef.current;
    const title = titleRef.current;
    if (!scene || !word || !anchorEl || !cover || !title) return undefined;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    let light = false;

    // zoom origin = centre of the anchor letter's stroke, in the word's own (untransformed) box
    const setOrigin = () => {
      word.style.transform = 'none';
      const w = word.getBoundingClientRect();
      const a = anchorEl.getBoundingClientRect();
      word.style.transformOrigin = `${a.left - w.left + a.width / 2}px ${a.top - w.top + a.height * 0.55}px`;
    };

    const update = () => {
      frame = 0;
      const r = scene.getBoundingClientRect();
      const scrollable = scene.offsetHeight - window.innerHeight;
      const p = reduce ? 1 : clamp01(-r.top / Math.max(scrollable, 1));
      const z = clamp01((p - 0.1) / 0.38); // hold the word in view a moment, then zoom
      if (z === 0) setOrigin(); // re-measure while unscaled, so late font/layout shifts can't misplace the zoom point
      // Painted (not a GPU layer) so the browser only draws the visible part of the scaled word; once the cover has
      // taken over, the word is hidden so a huge scaled version is never drawn (that caused tile glitches)
      const filled = z > 0.92;
      const scale = 1 + Math.pow(z, 2.6) * 90;
      word.style.transform = z === 0 ? 'none' : `scale(${scale.toFixed(3)})`;
      word.style.visibility = filled ? 'hidden' : 'visible';
      cover.style.opacity = filled ? '1' : '0';
      const t = clamp01((p - 0.44) / 0.14);
      title.style.opacity = String(t);
      title.style.transform = `translateY(${((1 - t) * 40).toFixed(1)}px)`;
      // light fill under the navbar: switch it to its dark logo/icons (see Navbar.css)
      const c = contentRef.current?.getBoundingClientRect();
      const under = (z > 0.92 && r.bottom > 60) || (c && c.top < 60 && c.bottom > 60);
      if (under) document.body.classList.add('nav-on-light');
      else if (light) document.body.classList.remove('nav-on-light');
      light = under;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onResize = () => {
      setOrigin();
      update();
    };

    setOrigin();
    update();
    if (document.fonts?.ready) document.fonts.ready.then(onResize);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      if (light) document.body.classList.remove('nav-on-light');
    };
  }, []);

  return (
    // pulled up under the previous section's end, so the word follows its text closely yet pins in the centre
    <section className="-mt-[38vh] bg-[#8b5cf6] text-white">
      <div ref={sceneRef} className="relative h-[260vh]">
        <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
          <p
            ref={wordRef}
            aria-hidden="true"
            className="m-0 whitespace-nowrap text-center font-extrabold uppercase leading-[0.85] tracking-[-0.05em]"
            style={{ color: fill }}
          >
            <span className="block text-[length:13vw] md:inline md:text-[length:7vw]">{before}</span>
            <span className="block text-[length:13vw] md:inline md:text-[length:7vw]">
              <span ref={anchorRef}>{anchor}</span>
              {after}
            </span>
          </p>
          <div ref={coverRef} aria-hidden="true" className="absolute inset-0 opacity-0" style={{ background: fill }} />
          <div ref={titleRef} className="absolute inset-x-0 top-[15vh] px-[5vw] text-center text-[#0b0b0f] opacity-0">
            <h2 className="sr-only">{srTitle}</h2>
            {heading}
          </div>
        </div>
      </div>

      {/* content on the filled colour, pulled up to sit just under the centred heading */}
      <div ref={contentRef} className="relative z-10 -mt-[62vh] px-[5vw] pb-[clamp(64px,8vw,120px)] pt-[clamp(16px,2vw,32px)] text-[#0b0b0f]" style={{ background: fill }}>
        {children}
      </div>
    </section>
  );
};

export default ZoomFillSection;
