import React, { useEffect, useRef, useState } from 'react';
import Matter from 'matter-js';

const CLIENT_LOGOS = [
  { name: 'Aanya Hospitals', file: 'aanya-hospitals.png' },
  { name: 'Abhani Health & Daycare', file: 'abhani-health-and-daycare-centre.png' },
  { name: 'Action Cut Entertainments', file: 'action-cut-entertainments.png' },
  { name: 'Aikyam Weddings', file: 'aikyam-weddings.png' },
  { name: 'Angola Academy', file: 'angola-academy.png' },
  { name: 'Aryamba Fertility', file: 'aryamba-fertility-research-center.png' },
  { name: 'Bodhiable', file: 'Bodhiable.png' },
  { name: 'Chaitanya Convention Centre', file: 'chaitanya-convention-centre.png' },
  { name: 'Fitness Factory', file: 'fitness-factory.png' },
  { name: 'G Academy', file: 'g-academy.png' },
  { name: 'G Cinemas', file: 'g-cinemas.png' },
  { name: 'G9 Communication', file: 'G9.png' },
  { name: 'HearFon', file: 'HearFon.png' },
  { name: 'Hello Ramesh Speaking', file: 'hello-ramesh-speaking.png' },
  { name: 'Kalpavriksha Wedding Venue', file: 'kalpavriksha-wedding-venue.png' },
  { name: 'Kovedaa', file: 'kovedaa.png' },
  { name: 'Lil Beez', file: 'lil-beez.png' },
  { name: 'Little Kidz', file: 'little-kidz.png' },
  { name: 'Mahira’s', file: 'mahira-s.png' },
  { name: 'Neferrtiti Weddings', file: 'neferrtiti-weddings.png' },
  { name: 'Nirguna Acting School', file: 'nirguna-acting-school.png' },
  { name: 'NKR TV', file: 'nkr-tv.png' },
  { name: 'Nourishing Bites', file: 'nourishing-bites.png' },
  { name: 'Samrat Residency', file: 'samrat-residency.png' },
  { name: 'Samrat Restaurant & Party Hall', file: 'samrat-restaurant-party-hall.png' },
  { name: 'Skill Incarnate', file: 'skill-incarnate.png' },
  { name: 'Sri Chakra Pearls & Jewellery', file: 'sri-chakra-pearls-jewellery.png' },
  { name: 'Sripada Multispeciality Hospital', file: 'sripada-multispeciality-hospital.png' },
  { name: 'Suraj Production', file: 'suraj-production.png' },
  { name: 'Tara Dental', file: 'tara-dental.png' },
  { name: 'Tent Cinema', file: 'tent-cinema.png' },
  { name: 'The Copper Edge Eco Resort', file: 'the-copper-edge-eco-resort.png' },
  { name: 'Total Kannada', file: 'total-kannada.png' },
  { name: 'Wisden Clinics', file: 'wisden-clinics.png' },
  { name: 'WMN Doctors', file: 'wmn-doctors.png' },
];

export default function ClienteleSection() {
  const containerRef = useRef(null);
  const elementsRef = useRef([]);
  const [isInView, setIsInView] = useState(false);

  // Trigger drop once when the section comes into view
  useEffect(() => {
    if (!containerRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '40px' }
    );

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isInView || !containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth || 1200;
    const height = container.clientHeight || 520;
    const isMobile = width < 768;
    const radius = isMobile ? 34 : 45;

    // Matter.js Module aliases
    const { Engine, Runner, Bodies, Composite, Mouse, MouseConstraint, Events } = Matter;

    const engine = Engine.create({
      gravity: { x: 0, y: 1.15, scale: 0.001 },
    });
    const world = engine.world;

    // Boundary walls (floor, left wall, right wall, top ceiling)
    const wallOptions = { isStatic: true, friction: 0.25, restitution: 0.45 };
    const floor = Bodies.rectangle(width / 2, height + 30, width * 3, 60, wallOptions);
    const leftWall = Bodies.rectangle(-30, height / 2, 60, height * 3, wallOptions);
    const rightWall = Bodies.rectangle(width + 30, height / 2, 60, height * 3, wallOptions);
    // Ceiling starts high up so balls cascade in freely
    const ceiling = Bodies.rectangle(width / 2, -600, width * 3, 60, wallOptions);

    Composite.add(world, [floor, leftWall, rightWall, ceiling]);

    // Distribute all 35 client logos across columns to cascade down cleanly
    const cols = isMobile ? 4 : 8;
    const colWidth = (width - radius * 2 - 40) / cols;

    const bodies = CLIENT_LOGOS.map((_, i) => {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const x = radius + 20 + col * colWidth + (colWidth / 2) + ((Math.random() - 0.5) * 20);
      // Stagger initial drop height above container so they cascade naturally
      const y = -radius - 20 - (row * 105) - (Math.random() * 30);

      const body = Bodies.circle(x, y, radius, {
        restitution: 0.45,
        friction: 0.15,
        frictionAir: 0.015,
        density: 0.002,
        // Keep strictly upright with infinite inertia (no rotation or inverting)
        inertia: Infinity,
        inverseInertia: 0,
      });

      return body;
    });

    Composite.add(world, bodies);

    // After 2.2 seconds (once all bodies entered), bring ceiling down to container top
    const ceilingTimer = setTimeout(() => {
      Matter.Body.setPosition(ceiling, { x: width / 2, y: -25 });
    }, 2200);

    // Interactive Drag & Toss
    const mouse = Mouse.create(container);
    // Remove scroll-trap listeners so vertical page scroll is never intercepted
    container.removeEventListener('mousewheel', mouse.mousewheel);
    container.removeEventListener('DOMMouseScroll', mouse.mousewheel);

    const mouseConstraint = MouseConstraint.create(engine, {
      mouse,
      constraint: {
        stiffness: 0.2,
        render: { visible: false },
      },
    });

    Composite.add(world, mouseConstraint);

    // Runner
    const runner = Runner.create();
    Runner.run(runner, engine);

    // Sync DOM transforms on physics ticks (Strictly translate, ZERO rotation)
    const updateListener = () => {
      bodies.forEach((body, idx) => {
        // Enforce upright orientation at all times
        body.angle = 0;
        body.angularVelocity = 0;

        const el = elementsRef.current[idx];
        if (el) {
          const x = body.position.x - radius;
          const y = body.position.y - radius;
          el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
        }
      });
    };

    Events.on(engine, 'afterUpdate', updateListener);

    // Window resize handler to reposition boundary walls
    const handleResize = () => {
      if (!containerRef.current) return;
      const newWidth = containerRef.current.clientWidth;
      const newHeight = containerRef.current.clientHeight;

      Matter.Body.setPosition(floor, { x: newWidth / 2, y: newHeight + 30 });
      Matter.Body.setPosition(leftWall, { x: -30, y: newHeight / 2 });
      Matter.Body.setPosition(rightWall, { x: newWidth + 30, y: newHeight / 2 });
      Matter.Body.setPosition(ceiling, { x: newWidth / 2, y: -25 });
    };

    window.addEventListener('resize', handleResize);

    return () => {
      clearTimeout(ceilingTimer);
      window.removeEventListener('resize', handleResize);
      Events.off(engine, 'afterUpdate', updateListener);
      Runner.stop(runner);
      Engine.clear(engine);
    };
  }, [isInView]);

  return (
    <section className="clientele-section">
      <div className="clientele-inner">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 items-start">
          {/* Left Column Label */}
          <div className="md:col-span-4 lg:col-span-3 pt-2">
            <span
              className="inline-block px-3 py-1.5 rounded-lg bg-[#0b0b0f] text-[#adfa3b] text-[12px] md:text-[13px] font-bold tracking-[0.14em] uppercase -rotate-2"
            >
              Our clients
            </span>
          </div>

          {/* Right Column Stacked Headline with custom code-crafted sticker */}
          <div className="md:col-span-8 lg:col-span-9 flex items-center justify-between flex-wrap gap-4">
            <h2
              className="clientele-title"
              style={{ fontFamily: "'Syne', 'Geom', sans-serif" }}
            >
              YOU’RE IN<br /><mark className="cl-hl">GOOD COMPANY</mark>
            </h2>

            {/* Custom Code-Generated Starburst Sticker */}
            <div
              className="relative inline-flex items-center justify-center -rotate-6 hover:rotate-0 transition-transform duration-300 select-none filter drop-shadow-[5px_5px_0_#0b0b0f] cursor-pointer group"
              title="Interactive Client Logos Arena"
            >
              <svg
                viewBox="0 0 140 140"
                className="w-[108px] h-[108px] md:w-[124px] md:h-[124px] overflow-visible transform transition-transform duration-300 group-hover:scale-105"
              >
                <polygon
                  points="70.0,8.0 81.1,35.8 106.4,19.8 99.1,48.8 129.0,50.8 106.0,70.0 129.0,89.2 99.1,91.2 106.4,120.2 81.1,104.2 70.0,132.0 58.9,104.2 33.6,120.2 40.9,91.2 11.0,89.2 34.0,70.0 11.0,50.8 40.9,48.8 33.6,19.8 58.9,35.8"
                  fill="#adfa3b"
                  stroke="#0b0b0f"
                  strokeWidth="4"
                  strokeLinejoin="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none px-2">
                <span
                  className="text-[10.5px] md:text-[12px] font-black uppercase tracking-tight text-[#0b0b0f] leading-[1.08]"
                  style={{ fontFamily: "'Syne', 'DM Sans', sans-serif" }}
                >
                  DRAG &<br />
                  TOSS<br />
                  LOGOS
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Physics Gravity Arena with Lighter Pastel Styling */}
      <div className="max-w-[1440px] mx-auto px-4 md:px-6">
        <div
          ref={containerRef}
          className="relative w-full h-[480px] md:h-[530px] overflow-hidden rounded-[28px] border-[2.5px] border-[#0b0b0f] shadow-[8px_8px_0_#0b0b0f] select-none cursor-grab active:cursor-grabbing"
          style={{
            background:
              'radial-gradient(circle, rgba(11, 11, 15, 0.08) 1.2px, transparent 1.6px) 0 0 / 22px 22px, linear-gradient(180deg, #fbf9ff 0%, #f1e9ff 100%)',
            touchAction: 'none',
          }}
        >
          {CLIENT_LOGOS.map((item, idx) => (
            <div
              key={item.name}
              ref={(el) => (elementsRef.current[idx] = el)}
              className="absolute top-0 left-0 w-[68px] h-[68px] md:w-[90px] md:h-[90px] rounded-full bg-white shadow-[3px_3px_0_#0b0b0f] border-2 border-[#0b0b0f] flex items-center justify-center p-3 cursor-grab active:cursor-grabbing hover:scale-105 transition-transform duration-100 will-change-transform"
              style={{
                transform: 'translate3d(-200px, -200px, 0)',
              }}
              title={item.name}
            >
              <img
                src={encodeURI(`/CLIENTS/${item.file}`)}
                alt={`${item.name} — Buzziwah Client`}
                className="max-w-[80%] max-h-[80%] object-contain pointer-events-none select-none filter contrast-105"
                loading="lazy"
                decoding="async"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
