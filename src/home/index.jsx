import React from 'react';
import './Home.css';
import FaqChat from './FaqChat';
import Hero from './Hero';
import StorySection from './StorySection';

const ArrowJourney = React.lazy(() => import('./ArrowJourney'));
const UpscaleGrid = React.lazy(() => import('./UpscaleGrid'));
const ContentSalesSection = React.lazy(() => import('./ContentSalesSection'));
const ClienteleSection = React.lazy(() => import('./ClienteleSection'));
const VisibleOnlineSection = React.lazy(() => import('./VisibleOnlineSection')); // eslint-disable-line no-unused-vars
const ReviewsDeck = React.lazy(() => import('./ReviewsDeck'));
const Section10 = React.lazy(() => import('../WebDevSections/Section10')); // eslint-disable-line no-unused-vars
const NearbyStudioSection = React.lazy(() => import('./NearbyStudioSection'));
const StatsSection = React.lazy(() => import('./StatsSection'));
const ShuffleCards = React.lazy(() => import('./projects'));
const GrowthSection = React.lazy(() => import('./GrowthSection'));
const BlogsSection = React.lazy(() => import('./BlogsSection'));


const LazySection = ({ children }) => (
  <React.Suspense fallback={<div style={{ minHeight: '200px' }} />}>
    {children}
  </React.Suspense>
);

const caseStudies = [
  {
    img: 'branding_case.png',
    pill: 'Branding Project',
    title: 'Cohesive Brand Identity',
    tag: 'Complete corporate identity, style guides, logo design, stationery, and premium brand system.',
    url: '/branding'
  },
  {
    img: 'hearfon_case.png',
    pill: 'Ad Production',
    title: 'HearFon Clinic',
    tag: 'Professional medical healthcare ad campaigns, corporate identity, and audience media engagement.',
    url: 'https://hearfon.com/'
  },
  {
    img: 'wmn_case.png',
    pill: 'Content Marketing',
    title: 'WMN Healthcare',
    tag: 'Premium women and maternal wellness portals, targeted content strategies and digital performance.',
    url: 'https://wmnhealthcareservices.com/'
  },
  {
    img: 'tentcinema_case.png',
    pill: 'Social Campaigns',
    title: 'Tent Cinema',
    tag: 'Vibrant filmmaking school ad positioning, lead capture funnels and local community growth.',
    url: 'https://tentcinema.com/'
  },
  {
    img: 'kovedaa_case.png',
    pill: 'E-Commerce Website',
    title: 'Kovedaa Ayurveda',
    tag: 'Luxury organic ayurvedic skincare online storefront, modern brand collateral and product shoots.',
    url: 'https://kovedaa.com/'
  },
  {
    img: 'srichakra_case.webp',
    pill: 'Branding & Web',
    title: 'Sindoor Collection',
    tag: 'Because her beauty deserves to shine a little brighter. Refined brand identities, custom websites, and creative product shoots.',
    url: '/case-study/sindoor-collection'
  }
];

// WaterDropletEffect removed — 400ms setInterval was causing constant re-renders (major mobile lag)

const Home = () => {
  const [activeCaseIndex, setActiveCaseIndex] = React.useState(0);
  const [isMobile, setIsMobile] = React.useState(() => {
    if (typeof window !== 'undefined') return window.innerWidth < 768;
    return true;
  });

  const activeCase = caseStudies[activeCaseIndex];

  // Flag light sections under the navbar so it can switch to dark logo/icons (see HandsHero.css)
  React.useEffect(() => {
    const onLight = new Set();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) onLight.add(entry.target);
        else onLight.delete(entry.target);
      });
      document.body.classList.toggle('nav-on-light', onLight.size > 0);
    }, { rootMargin: '0px 0px -90% 0px' });
    document.querySelectorAll('.hero, .fur-hero, .hands-hero').forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      document.body.classList.remove('nav-on-light');
    };
  }, []);

  // Links like /#faq: the sections above load in stages and push the target down, so keep scrolling to it
  // until the layout settles (about 2.5s), unless the visitor starts scrolling themselves
  React.useEffect(() => {
    let timer;
    let stopped = false;
    const stop = () => { stopped = true; clearTimeout(timer); };
    const go = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id) return;
      stopped = false;
      let tries = 0;
      const tick = () => {
        if (stopped) return;
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ block: 'start' });
        if (++tries < 10) timer = setTimeout(tick, 250);
      };
      tick();
    };
    go();
    window.addEventListener('hashchange', go);
    ['wheel', 'touchstart', 'keydown'].forEach((e) => window.addEventListener(e, stop, { passive: true }));
    return () => {
      stop();
      window.removeEventListener('hashchange', go);
      ['wheel', 'touchstart', 'keydown'].forEach((e) => window.removeEventListener(e, stop));
    };
  }, []);

  React.useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)');
    setIsMobile(mq.matches);
    const handler = (e) => setIsMobile(e.matches);
    mq.addEventListener('change', handler);

    // Scroll-reveal only on desktop — on mobile all sections visible immediately
    if (!mq.matches) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('is-visible');
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });
      document.querySelectorAll('.scroll-reveal').forEach((el) => observer.observe(el));
      return () => { observer.disconnect(); mq.removeEventListener('change', handler); };
    } else {
      // On mobile: instantly make all scroll-reveal elements visible
      document.querySelectorAll('.scroll-reveal').forEach((el) => el.classList.add('is-visible'));
      return () => mq.removeEventListener('change', handler);
    }
  }, []);

  return (
    <div className="bg-black">
      <React.Suspense fallback={null}><ArrowJourney /></React.Suspense>
      <Hero />
      <StorySection />

      {/* No scroll-reveal wrapper: the services deck is a tall pinned section and the fade kept it invisible (black) */}
      <LazySection><UpscaleGrid /></LazySection>

      <LazySection><ClienteleSection /></LazySection>

      {/* No scroll-reveal wrapper: its transform would break this section's pinned (sticky) scene */}
      <LazySection><NearbyStudioSection /></LazySection>

      {/* Behind the Buzz section commented out per request */}
      {/* <div className="scroll-reveal reveal-slide-right">
        <LazySection><ContentSalesSection /></LazySection>
      </div> */}

      <LazySection><ShuffleCards /></LazySection>

      <div className="scroll-reveal reveal-fade-in">
        <LazySection><GrowthSection /></LazySection>
      </div>

      {/* We're Hiring section — hidden for now; the reviews deck takes its place
      <div className="scroll-reveal reveal-fade-in">
        <LazySection><VisibleOnlineSection /></LazySection>
      </div>
      */}
      <LazySection><ReviewsDeck /></LazySection>

      {/* No scroll-reveal wrapper: this is a tall pinned section (the fade would keep it hidden) */}
      <LazySection><BlogsSection /></LazySection>

      <FaqChat />

      <section className="home-bottom-megablock relative overflow-hidden">
        {/* High-fidelity background decorations inherited from 'Look what we did' */}
        <div className="bbbbb-bg-decorations pointer-events-none select-none">
            <div className="bbbbb-orb bbbbb-orb-purple" style={{ top: '10%', left: '5%' }} />
            <div className="bbbbb-orb bbbbb-orb-lime" style={{ bottom: '15%', right: '5%' }} />
            <div className="bbbbb-grid-perspective" style={{ opacity: 0.4 }} />
            
            <svg className="bbbbb-decor-waves opacity-10" viewBox="0 0 1440 800" fill="none">
              <path d="M-200,400 Q720,-100 1640,400" stroke="rgba(168, 85, 247, 0.3)" strokeWidth="1" strokeDasharray="10 10" />
              <circle cx="1200" cy="200" r="150" stroke="rgba(173, 250, 59, 0.2)" strokeWidth="1" />
            </svg>

            {/* Technical plus particles */}
            <div className="bbbbb-tech-plus" style={{ top: '20%', left: '10%', color: '#adfa3b' }}>+</div>
            <div className="bbbbb-tech-plus" style={{ bottom: '30%', right: '15%', color: '#8b5cf6' }}>+</div>
        </div>

        <div className="relative z-10">
          {/* Section: "Best in the market? We'll let the results answer that." - commented out for now
          <div className="scroll-reveal reveal-slide-up">
            <LazySection><StatsSection /></LazySection>
          </div>
          */}
          {/* Old "Our Reviews" carousel — replaced by ReviewsDeck (moved up, where We're Hiring was)
          <div className="scroll-reveal reveal-slide-up">
            <LazySection><Section10 /></LazySection>
          </div>
          */}
        </div>
      </section>
    </div>
  );
};

export default Home;
