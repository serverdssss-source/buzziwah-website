import { useEffect, useRef } from 'react';
import './StorySection.css';

const LINES = [
  { text: 'This isn’t your usual' },
  { text: '“we post and pray” agency.' },
  { text: 'Buzziwah powered by Sripada Studios', read: '#bfff4a' }, // brand line stands out in a brighter brand lime
  { text: 'brings cinema-level storytelling' },
  { text: 'into digital that actually converts.' },
];

// Colour wave for the reveal (brand palette): unread → lavender → deep lime → lime → white (read)
const READ = '#ffffff';
const UNREAD = 'rgba(255, 255, 255, 0.28)';
const WAVE = 16; // band width in letters
const WAVE_STOPS = [
  [0, [205, 190, 252]], // pale lavender, just reached
  [0.3, [118, 184, 19]], // #76b813
  [0.62, [173, 250, 59]], // #adfa3b
  [1, null], // read (the letter's final colour)
];
const hexToRgb = (hex) => [1, 3, 5].map((n) => parseInt(hex.slice(n, n + 2), 16));
const waveColor = (t, read = READ) => {
  for (let k = 1; k < WAVE_STOPS.length; k++) {
    const [t1, stop] = WAVE_STOPS[k];
    const c1 = stop || hexToRgb(read);
    if (t <= t1) {
      const [t0, c0] = WAVE_STOPS[k - 1];
      const f = (t - t0) / (t1 - t0);
      const c = c0.map((v, n) => Math.round(v + (c1[n] - v) * f));
      return `rgb(${c[0]}, ${c[1]}, ${c[2]})`;
    }
  }
  return read;
};

const StorySection = () => {
  const sectionRef = useRef(null);
  const charRefs = useRef([]);
  const charRead = useRef([]); // final colour per letter once read
  const textPathRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;

    const update = () => {
      frame = 0;
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const scrollable = section.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;

      const progress = reduceMotion ? 1 : Math.min(Math.max(-rect.top / scrollable, 0), 1);

      // Phase 1: letter-by-letter colour wave (0.0 -> 0.46), like reading with a highlighter:
      // read text = white, the band being read = brand lime fading into violet, unread = pale violet
      const chars = charRefs.current;
      const textProgress = reduceMotion ? 1 : Math.min(progress / 0.46, 1);
      const lead = textProgress * (chars.length + WAVE);
      chars.forEach((ch, i) => {
        if (!ch) return;
        const d = lead - i; // how far the wave has passed this letter
        ch.style.color = reduceMotion || d >= WAVE ? charRead.current[i] || READ : d <= 0 ? UNREAD : waveColor(d / WAVE, charRead.current[i]);
      });

      // Phase 2: CTA Button appears after the description is revealed (0.44 -> 0.56)
      if (ctaRef.current) {
        const ctaProgress = reduceMotion ? 1 : Math.min(Math.max((progress - 0.44) / 0.12, 0), 1);
        ctaRef.current.style.opacity = ctaProgress;
        ctaRef.current.style.transform = `translateY(${(1 - ctaProgress) * 16}px)`;
        ctaRef.current.style.pointerEvents = ctaProgress > 0.5 ? 'auto' : 'none';
      }

      // Phase 3: AFTER description and button appear, ribbon words scroll in from right and land in the CENTER (0.56 -> 0.90)
      if (textPathRef.current) {
        if (reduceMotion) {
          textPathRef.current.setAttribute('startOffset', '50%');
        } else {
          const ribbonProgress = Math.min(Math.max((progress - 0.56) / 0.36, 0), 1);
          // Smoothly glides from 135% (off to the right) and lands at 50% (exact center)
          const easeOut = 1 - Math.pow(1 - ribbonProgress, 2.2);
          const offset = 135 - easeOut * (135 - 50);
          textPathRef.current.setAttribute('startOffset', `${offset.toFixed(2)}%`);
        }
      }
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  let charIndex = 0;

  return (
    <section className="story-section" ref={sectionRef}>
      <div className="story-sticky">
        <div className="story-inner">
          <p className="story-text">
            {LINES.map((line, lineIdx) => (
              <span key={lineIdx} className="story-line">
                {line.text.split(' ').map((word, w) => (
                  <span key={w} className="story-word">
                    {[...word].map((ch) => {
                      const idx = charIndex++;
                      charRead.current[idx] = line.read;
                      return (
                        <span key={idx} className="story-char" ref={(el) => { charRefs.current[idx] = el; }}>
                          {ch}
                        </span>
                      );
                    })}
                  </span>
                ))}
              </span>
            ))}
          </p>

          <a
            ref={ctaRef}
            className="story-cta"
            href="#projects"
            style={{ opacity: 0 }}
            onClick={(e) => {
              e.preventDefault();
              const projectsSection = document.querySelector('#projects, .shuffle-cards-section');
              if (projectsSection) {
                projectsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            }}
          >
            See Our Work <span aria-hidden="true">→</span>
          </a>
        </div>

        {/* ── Fullscreen Width Arched Ribbon Band with #adfa3b Gradient ── */}
        <div className="story-ribbon-fullwidth" aria-hidden="true">
          <svg className="story-ribbon-svg" viewBox="0 0 1440 260" fill="none">
            <defs>
              <linearGradient id="story-lime-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#9ae61e" />
                <stop offset="25%" stopColor="#adfa3b" />
                <stop offset="70%" stopColor="#c5ff5a" />
                <stop offset="100%" stopColor="#adfa3b" />
              </linearGradient>
              <path
                id="story-full-ribbon-path"
                d="M -120 240 C 350 40, 1090 40, 1560 240"
              />
            </defs>

            {/* The arched ribbon stroke in #adfa3b color gradient */}
            <path
              d="M -120 240 C 350 40, 1090 40, 1560 240"
              stroke="url(#story-lime-gradient)"
              strokeWidth="96"
              strokeLinecap="round"
              fill="none"
            />

            {/* Scroll-driven text traveling from right to center (lands at 50% center) */}
            <text className="story-ribbon-text" textAnchor="middle" dy="12">
              <textPath
                ref={textPathRef}
                href="#story-full-ribbon-path"
                startOffset="135%"
              >
                BECAUSE LOOKING GOOD IS EASY… GETTING RESULTS ISN’T.
              </textPath>
            </text>
          </svg>
        </div>
      </div>
    </section>
  );
};

export default StorySection;
