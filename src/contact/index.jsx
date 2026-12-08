import React, { Suspense, lazy, useState, useEffect, useRef } from "react";

// 3D fur letters are heavy (three.js), so they load separately after the page
const FurLettersPanel = lazy(() => import("../home/FurHero").then((m) => ({ default: m.FurLettersPanel })));
import {
  FiMapPin,
  FiPhone,
  FiMail,
  FiSend,
  FiCheck,
  FiArrowUpRight,
} from "react-icons/fi";

/* ── Animate on scroll hook ── */
function useReveal(threshold = 0.12) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          obs.unobserve(el);
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

// Weak phones, slow or data-saver connections and reduced motion get the still image of the letters, not the 3D
const prefersStillLetters = () => {
  if (typeof window === "undefined") return true;
  const c = navigator.connection || {};
  return (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    c.saveData ||
    /(^|-)2g|3g/.test(c.effectiveType || "") ||
    (navigator.deviceMemory && navigator.deviceMemory < 4) ||
    (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4)
  );
};

// The 3D letters start loading about a second after the page has loaded, so the form and heading show first;
// the still image holds the spot until the letters are ready.
const useDeferredFur = () => {
  const [load, setLoad] = useState(false);
  useEffect(() => {
    if (prefersStillLetters()) return undefined;
    let timer;
    const start = () => { timer = setTimeout(() => setLoad(true), 1000); };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => { clearTimeout(timer); window.removeEventListener("load", start); };
  }, []);
  return load;
};

export default function Contact() {
  const loadFur = useDeferredFur();
  const [furReady, setFurReady] = useState(false);
  // Light page: switch the navbar's white logo/icons to their dark versions while the page is open
  useEffect(() => {
    document.body.classList.add('nav-on-light');
    return () => document.body.classList.remove('nav-on-light');
  }, []);

  const [selectedServices, setSelectedServices] = useState([]);
  const [selectedBudget, setSelectedBudget] = useState("");
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [heroRef, heroVisible] = useReveal(0.05);
  const [formRef, formVisible] = useReveal(0.05);
  const [mapRef, mapVisible] = useReveal(0.05);

  const toggleService = (service) => {
    if (selectedServices.includes(service)) {
      setSelectedServices(selectedServices.filter((s) => s !== service));
    } else {
      setSelectedServices([...selectedServices, service]);
    }
  };

  const handle = (key) => (e) => setFormData((p) => ({ ...p, [key]: e.target.value }));

  const servicesList = [
    "Performance Marketing",
    "Video Production",
    "Website Development",
    "Branding & Design",
    "Influencer Campaigns",
    "SEO & Content Strategy",
  ];

  const budgetTiers = [
    "Starter (₹50k - ₹1.5L)",
    "Growth (₹1.5L - ₹5L)",
    "Scale / Enterprise (₹5L+)",
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill in your name, email and project description.");
      return;
    }
    setIsSubmitting(true);
    const finalData = {
      ...formData,
      access_key: import.meta.env.VITE_WEB3FORMS_KEY || "630055c9-f103-4cf8-a3d9-296452634b67",
      subject: "New Lead from Buzziwah Contact Page",
      from_name: "Buzziwah Website Contact",
      services: selectedServices.join(", ") || "None specified",
      budget: selectedBudget || "Not specified",
    };

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(finalData),
      });
      const result = await response.json();
      if (result.success) {
        setSubmitted(true);
      } else {
        alert(result.message || "Something went wrong. Please try again.");
      }
    } catch (err) {
      alert("Network error. Please try again or reach out directly via email.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="contact-page-root">

      <style>{`
        /* ── Contact page — matches the new homepage: off-white canvas, brand purple panels,
              lime accents, chat-bubble + sticker details ── */
        .contact-page-root {
          position: relative;
          min-height: 100vh;
          padding: 130px 4vw 90px;
          background: #f5f5f3;
          color: #0b0b0f;
          overflow: hidden;
        }

        .contact-container {
          max-width: 1360px;
          margin: 0 auto;
        }

        .c-reveal {
          opacity: 0;
          transform: translateY(26px);
          transition: opacity 0.8s ease, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .c-reveal.c-visible {
          opacity: 1;
          transform: none;
        }

        .contact-hero-grid {
          display: grid;
          grid-template-columns: 0.95fr 1.05fr;
          gap: 4vw;
          align-items: start;
        }

        /* ── Left column ── */
        .contact-pill-badge {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 26px;
          padding: 8px 16px;
          border-radius: 999px;
          background: #adfa3b;
          color: #0b0b0f;
          font-size: 13px;
          font-weight: 800;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          transform: rotate(-3deg);
        }

        .contact-pill-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #6d28d9;
          animation: c-pulse 1.6s ease-in-out infinite;
        }

        .contact-main-title {
          margin: 0 0 24px;
          font-size: clamp(46px, 5.8vw, 96px);
          font-weight: 900;
          line-height: 0.9;
          letter-spacing: -0.04em;
          text-transform: uppercase;
        }

        .highlight-purple {
          color: #8b5cf6;
        }

        .highlight-lime {
          position: relative;
          z-index: 0;
        }

        .highlight-lime::before {
          content: '';
          position: absolute;
          left: -0.05em;
          right: -0.05em;
          bottom: 0.05em;
          height: 0.4em;
          z-index: -1;
          border-radius: 6px;
          background: #adfa3b;
          transform: rotate(-1.5deg);
        }

        .contact-lead-desc {
          max-width: 520px;
          margin: 0 0 34px;
          font-size: 17px;
          line-height: 1.6;
          color: #4e4e63;
        }

        /* Live studio card: deep violet panel */
        .contact-info-card {
          margin-bottom: 26px;
          padding: 8px 24px;
          border-radius: 22px;
          background: #1b0a3f;
          color: #fff;
        }

        .telemetry-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 16px 0;
          border-bottom: 1.5px solid rgba(173, 250, 59, 0.16);
        }

        .telemetry-row:last-child {
          border-bottom: none;
        }

        .telemetry-label {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-size: 14px;
          color: rgba(255, 255, 255, 0.7);
        }

        .telemetry-val {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 15px;
          font-weight: 800;
          text-align: right;
        }

        .pulse-indicator {
          width: 9px;
          height: 9px;
          border-radius: 50%;
          background: #adfa3b;
          animation: c-pulse 1.6s ease-in-out infinite;
        }

        .contact-details-stack {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 26px;
        }

        .contact-item-row {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 16px 20px;
          border-radius: 18px;
          background: #ffffff;
          color: #0b0b0f;
          text-decoration: none;
          box-shadow: 0 14px 30px -24px rgba(40, 20, 73, 0.5);
          transition: transform 0.25s ease, background 0.25s;
        }

        .contact-item-row:hover {
          transform: translateX(6px);
          background: #efe9fe;
        }

        .contact-item-icon {
          flex-shrink: 0;
          width: 46px;
          height: 46px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          background: #8b5cf6;
          color: #adfa3b;
          font-size: 19px;
        }

        .contact-item-tag {
          margin-bottom: 3px;
          font-size: 11.5px;
          font-weight: 800;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #6d28d9;
        }

        .contact-item-text {
          font-size: 15px;
          font-weight: 600;
          line-height: 1.45;
        }

        .contact-social-row {
          display: flex;
          gap: 10px;
        }

        .contact-social-btn {
          width: 46px;
          height: 46px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          background: #1b0a3f;
          color: #adfa3b;
          font-size: 17px;
          transition: transform 0.2s ease, background 0.2s, color 0.2s;
        }

        .contact-social-btn:hover {
          transform: translateY(-3px) rotate(-8deg);
          background: #adfa3b;
          color: #1b0a3f;
        }

        /* ── Right column: the brief builder on a purple panel ── */
        .contact-form-card {
          position: relative;
          padding: 40px 38px 38px;
          border-radius: 28px;
          background: #8b5cf6;
          color: #fff;
        }

        .form-section-title {
          margin: 0 0 14px;
          font-size: 13px;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #1b0a3f;
        }

        .form-section-title span {
          display: inline-block;
          padding: 6px 12px;
          border-radius: 999px;
          background: #adfa3b;
        }

        .service-pills-wrap,
        .budget-pills-wrap {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 30px;
        }

        .service-pill-btn,
        .budget-pill-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 11px 17px;
          border: 1.5px solid rgba(255, 255, 255, 0.55);
          border-radius: 999px;
          background: transparent;
          color: #fff;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s, color 0.2s, border-color 0.2s, transform 0.2s;
        }

        .service-pill-btn:hover,
        .budget-pill-btn:hover {
          border-color: #fff;
          transform: translateY(-2px);
        }

        .service-pill-btn.is-active,
        .budget-pill-btn.is-active {
          border-color: #1b0a3f;
          background: #1b0a3f;
          color: #adfa3b;
        }

        .inputs-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
          margin-bottom: 26px;
        }

        .input-col-full {
          grid-column: 1 / -1;
        }

        .custom-input-group {
          display: flex;
          flex-direction: column;
          gap: 7px;
        }

        .custom-label {
          font-size: 13px;
          font-weight: 700;
          color: rgba(255, 255, 255, 0.9);
        }

        /* inputs as soft chat bubbles */
        .custom-input {
          width: 100%;
          padding: 15px 20px;
          border: 2px solid transparent;
          border-radius: 20px 20px 20px 6px;
          background: #ffffff;
          color: #0b0b0f;
          font-size: 15px;
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
        }

        .custom-input::placeholder {
          color: #8888a8;
        }

        .custom-input:focus {
          border-color: #adfa3b;
          box-shadow: 0 0 0 4px rgba(173, 250, 59, 0.35);
        }

        .contact-submit-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          width: 100%;
          padding: 18px 28px;
          border: none;
          border-radius: 999px;
          background: #adfa3b;
          color: #0b0b0f;
          font-size: 16px;
          font-weight: 800;
          cursor: pointer;
          transition: background 0.2s, transform 0.2s;
        }

        .contact-submit-btn:hover {
          background: #fff;
          transform: translateY(-2px);
        }

        .contact-submit-btn:disabled {
          opacity: 0.7;
          cursor: wait;
        }

        .contact-success-modal {
          position: absolute;
          inset: 0;
          z-index: 5;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 14px;
          padding: 40px;
          border-radius: 28px;
          background: #1b0a3f;
          text-align: center;
        }

        .success-icon-badge {
          width: 74px;
          height: 74px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          background: #adfa3b;
          color: #1b0a3f;
          font-size: 32px;
        }

        .success-title {
          margin: 0;
          font-size: 32px;
          font-weight: 900;
          letter-spacing: -0.03em;
        }

        .success-desc {
          max-width: 380px;
          margin: 0;
          font-size: 15px;
          line-height: 1.55;
          color: rgba(255, 255, 255, 0.8);
        }

        .success-reset-btn {
          margin-top: 8px;
          padding: 13px 24px;
          border: 1.5px solid #adfa3b;
          border-radius: 999px;
          background: transparent;
          color: #adfa3b;
          font-weight: 700;
          cursor: pointer;
        }

        /* ── Map: same white card language as the form card ── */
        .contact-map-section {
          margin-top: 34px;
          padding: 26px;
          border-radius: 40px;
          background: #8b5cf6;
          color: #fff;
        }

        .contact-map-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 16px;
          padding: 14px 10px 24px;
        }

        .map-header-left {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .map-marker-icon {
          width: 52px;
          height: 52px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          background: #1b0a3f;
          color: #adfa3b;
          font-size: 21px;
        }

        .map-title {
          margin: 0;
          font-size: clamp(30px, 3vw, 48px);
          font-weight: 900;
          letter-spacing: -0.035em;
          line-height: 1;
        }

        .map-hl {
          position: relative;
          z-index: 0;
        }

        .map-hl::before {
          content: '';
          position: absolute;
          left: -0.05em;
          right: -0.05em;
          bottom: 0.04em;
          height: 0.4em;
          z-index: -1;
          border-radius: 6px;
          background: #1b0a3f;
          transform: rotate(-1.5deg);
        }

        .map-hl {
          color: #adfa3b;
        }

        .map-subtitle {
          margin: 6px 0 0;
          font-size: 14px;
          color: rgba(255, 255, 255, 0.8);
        }

        .map-cta-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 14px 24px;
          border-radius: 999px;
          background: #0b0b0f;
          color: #fff;
          font-size: 14px;
          font-weight: 700;
          text-decoration: none;
          transition: background 0.2s;
        }

        .map-cta-link:hover {
          background: #adfa3b;
          color: #0b0b0f;
        }

        .contact-map-iframe-wrap {
          height: 440px;
          border-radius: 28px;
          overflow: hidden;
          background: #ece9f3;
        }

        .contact-map-iframe {
          width: 100%;
          height: 100%;
          border: 0;
          display: block;
          filter: saturate(0.8) hue-rotate(-8deg);
        }

        /* ── Card layout (letters left, brief right) ── */
        .contact-shell {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 26px;
          padding: 26px;
          border-radius: 40px;
          background: #ffffff;
          box-shadow: 0 40px 90px -50px rgba(40, 20, 73, 0.45);
        }

        .contact-art {
          position: relative;
          min-height: 680px;
          border-radius: 28px;
          overflow: hidden;
          background:
            radial-gradient(60% 50% at 30% 25%, rgba(139, 92, 246, 0.16) 0%, rgba(139, 92, 246, 0) 70%),
            radial-gradient(50% 45% at 80% 85%, rgba(173, 250, 59, 0.22) 0%, rgba(173, 250, 59, 0) 70%),
            #ece9f3;
        }

        .contact-art-still {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: opacity 0.3s ease;
        }

        .contact-art-still.is-hidden {
          opacity: 0;
        }

        .contact-art canvas {
          position: absolute !important;
          inset: 0;
        }

        .contact-art-sticker {
          position: absolute;
          left: 20px;
          bottom: 20px;
          padding: 8px 14px;
          border-radius: 999px;
          background: #0b0b0f;
          color: #adfa3b;
          font-size: 13px;
          font-weight: 700;
          transform: rotate(-3deg);
          pointer-events: none;
        }

        /* the brief: clean white form like a sign-in card */
        .contact-shell .contact-form-card {
          padding: 34px 30px 30px;
          border-radius: 28px;
          background: #ffffff;
          color: #0b0b0f;
        }

        .contact-form-logo {
          display: block;
          width: 170px;
          height: auto;
          margin: 0 auto 26px;
          filter: brightness(0);
        }

        .contact-form-title {
          margin: 0;
          text-align: center;
          font-size: clamp(32px, 3vw, 48px);
          font-weight: 900;
          letter-spacing: -0.035em;
        }

        .contact-form-sub {
          margin: 6px 0 34px;
          text-align: center;
          font-size: 14px;
          color: #8888a8;
        }

        .contact-shell .form-section-title {
          color: #0b0b0f;
          letter-spacing: 0.04em;
        }

        .contact-shell .form-section-title span {
          padding: 0;
          background: none;
        }

        .contact-shell .service-pill-btn,
        .contact-shell .budget-pill-btn {
          border-color: transparent;
          background: #f1eff6;
          color: #0b0b0f;
        }

        .contact-shell .service-pill-btn.is-active,
        .contact-shell .budget-pill-btn.is-active {
          background: #8b5cf6;
          color: #fff;
        }

        .contact-shell .custom-label {
          color: #8888a8;
          font-size: 12.5px;
        }

        .contact-shell .custom-input {
          padding: 10px 2px;
          border: none;
          border-bottom: 1.5px solid #d6d6e2;
          border-radius: 0;
          background: transparent;
        }

        .contact-shell .custom-input:focus {
          border-bottom-color: #8b5cf6;
          box-shadow: none;
        }

        .contact-shell .contact-submit-btn {
          background: #0b0b0f;
          color: #fff;
        }

        .contact-shell .contact-submit-btn:hover {
          background: #8b5cf6;
        }

        .contact-shell .contact-success-modal {
          border-radius: 28px;
        }

        /* details under the card */
        .contact-details-grid {
          margin-top: 34px;
        }

        /* address · email · phone as three equal cards in one row */
        .contact-details-grid .contact-details-stack {
          display: grid;
          grid-template-columns: 1.4fr 1fr 1fr;
          gap: 16px;
          margin: 0;
        }

        .contact-details-grid .contact-item-row {
          align-items: center;
          height: 100%;
          padding: 22px 24px;
        }

        .contact-details-grid .contact-item-row:hover {
          transform: translateY(-4px);
        }

        .contact-details-grid .contact-info-card {
          margin: 0;
        }

        .contact-details-grid .contact-details-stack {
          margin-bottom: 14px;
        }

        @media (max-width: 960px) {
          .contact-shell {
            grid-template-columns: 1fr;
            padding: 12px;
            border-radius: 26px;
          }

          .contact-art {
            min-height: 380px;
            border-radius: 20px;
          }

          .contact-shell .contact-form-card {
            padding: 24px 14px 18px;
          }

          .contact-details-grid .contact-details-stack {
            grid-template-columns: 1fr;
          }
        }

        @keyframes c-pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.45; transform: scale(0.8); }
        }

        @media (max-width: 960px) {
          .contact-page-root {
            padding: 104px 16px 70px;
          }

          .contact-hero-grid {
            grid-template-columns: 1fr;
            gap: 36px;
          }

          .contact-main-title {
            font-size: 12vw;
          }

          .contact-form-card {
            padding: 28px 20px 24px;
            border-radius: 22px;
          }

          .inputs-grid {
            grid-template-columns: 1fr;
          }

          .contact-map-section {
            padding: 12px;
            border-radius: 26px;
          }

          .contact-map-header {
            flex-direction: column;
            align-items: flex-start;
            padding: 14px 8px 18px;
          }

          .contact-map-iframe-wrap {
            height: 320px;
            border-radius: 20px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .c-reveal {
            opacity: 1;
            transform: none;
            transition: none;
          }

          .contact-pill-dot,
          .pulse-indicator {
            animation: none;
          }
        }
      `}</style>

      <div className="contact-container">
        {/* ── Main card: furry 3D letters on the left, the project brief on the right ── */}
        <div ref={formRef} className={`contact-shell c-reveal ${formVisible ? "c-visible" : ""}`}>
          <div className="contact-art">
            <img
              className={`contact-art-still ${furReady ? "is-hidden" : ""}`}
              src="/contact/fur-letters.webp"
              alt=""
              width="936"
              height="1506"
              decoding="async"
            />
            {loadFur && (
              <Suspense fallback={null}>
                <FurLettersPanel onReady={() => setFurReady(true)} />
              </Suspense>
            )}
            <span className="contact-art-sticker">go on, poke the letters ✦</span>
          </div>

            <div className="contact-form-card">
              <img className="contact-form-logo" src="/buzziwah-logo-wordmark.webp" alt="Buzziwah" width="1200" height="298" />
              <h1 className="contact-form-title">Let&apos;s make some buzz!</h1>
              <p className="contact-form-sub">Tell us about your project — we reply within 12 hours.</p>

              {submitted ? (
                <div className="contact-success-modal">
                  <div className="success-icon-badge">
                    <FiCheck />
                  </div>
                  <h3 className="success-title">Message Received</h3>
                  <p className="success-desc">
                    Your project inquiry is locked in. One of our lead digital strategists will review and reply within 12 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setSelectedServices([]);
                      setSelectedBudget("");
                      setFormData({ name: "", email: "", phone: "", message: "" });
                    }}
                    className="success-reset-btn"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : null}

              <form onSubmit={handleSubmit}>
                {/* 1. Target Services */}
                <div className="form-section-title">
                  <span>1. What services are you looking for?</span>
                </div>
                <div className="service-pills-wrap">
                  {servicesList.map((srv) => {
                    const active = selectedServices.includes(srv);
                    return (
                      <button
                        type="button"
                        key={srv}
                        onClick={() => toggleService(srv)}
                        className={`service-pill-btn ${active ? "is-active" : ""}`}
                      >
                        {srv} {active && <FiCheck size={14} />}
                      </button>
                    );
                  })}
                </div>

                {/* 2. Budget Tier */}
                <div className="form-section-title">
                  <span>2. Estimated Budget Tier</span>
                </div>
                <div className="budget-pills-wrap">
                  {budgetTiers.map((tier) => {
                    const active = selectedBudget === tier;
                    return (
                      <button
                        type="button"
                        key={tier}
                        onClick={() => setSelectedBudget(active ? "" : tier)}
                        className={`budget-pill-btn ${active ? "is-active" : ""}`}
                      >
                        {tier}
                      </button>
                    );
                  })}
                </div>

                {/* 3. Details Form */}
                <div className="form-section-title">
                  <span>3. Your Details</span>
                </div>
                <div className="inputs-grid">
                  <div className="custom-input-group">
                    <label htmlFor="contact_name" className="custom-label">
                      Your Name *
                    </label>
                    <input
                      required
                      type="text"
                      id="contact_name"
                      value={formData.name}
                      onChange={handle("name")}
                      placeholder="e.g. Rahul Sharma"
                      className="custom-input"
                    />
                  </div>

                  <div className="custom-input-group">
                    <label htmlFor="contact_email" className="custom-label">
                      Email Address *
                    </label>
                    <input
                      required
                      type="email"
                      id="contact_email"
                      value={formData.email}
                      onChange={handle("email")}
                      placeholder="rahul@company.com"
                      className="custom-input"
                    />
                  </div>

                  <div className="custom-input-group input-col-full">
                    <label htmlFor="contact_phone" className="custom-label">
                      Phone Number (Optional)
                    </label>
                    <input
                      type="tel"
                      id="contact_phone"
                      value={formData.phone}
                      onChange={handle("phone")}
                      placeholder="+91 98765 43210"
                      className="custom-input"
                    />
                  </div>

                  <div className="custom-input-group input-col-full">
                    <label htmlFor="contact_msg" className="custom-label">
                      Tell us about your project *
                    </label>
                    <textarea
                      required
                      rows={4}
                      id="contact_msg"
                      value={formData.message}
                      onChange={handle("message")}
                      placeholder="Tell us about your brand, current targets, challenges, or vision..."
                      className="custom-input"
                      style={{ resize: "vertical", minHeight: "100px" }}
                    />
                  </div>
                </div>

                {/* Submit Action */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="contact-submit-btn"
                >
                  {isSubmitting ? (
                    "Sending Message..."
                  ) : (
                    <>
                      <span>Send Project Brief</span>
                      <FiArrowUpRight size={18} />
                    </>
                  )}
                </button>
              </form>
            </div>
        </div>

        {/* ── Studio details ── */}
        <div ref={heroRef} className={`contact-details-grid c-reveal ${heroVisible ? "c-visible" : ""}`}>
            {/* Contact Details Stack */}
            <div className="contact-details-stack">
              <a
                href="https://maps.google.com/?q=No.4/2,+1st+Main+Road,+West+of+Chord+Road,+Rajajinagar+Industrial+Town,+Bengaluru+560010"
                target="_blank"
                rel="noreferrer"
                className="contact-item-row"
              >
                <div className="contact-item-icon">
                  <FiMapPin />
                </div>
                <div className="contact-item-meta">
                  <div className="contact-item-tag">Studio Base HQ</div>
                  <div className="contact-item-text">
                    No.4/2, 1st Main Road, West of Chord Road, Rajajinagar Industrial Town, Bengaluru - 560010
                  </div>
                </div>
              </a>

              <a href="mailto:connect@sripadastudios.com" className="contact-item-row">
                <div className="contact-item-icon">
                  <FiMail />
                </div>
                <div className="contact-item-meta">
                  <div className="contact-item-tag">Direct Mail</div>
                  <div className="contact-item-text">connect@sripadastudios.com</div>
                </div>
              </a>

              <a href="tel:+919980687439" className="contact-item-row">
                <div className="contact-item-icon">
                  <FiPhone />
                </div>
                <div className="contact-item-meta">
                  <div className="contact-item-tag">Direct Phone</div>
                  <div className="contact-item-text">+91 99806 87439</div>
                </div>
              </a>
            </div>
        </div>

        {/* ── Studio Location Map Section ── */}
        <div ref={mapRef} className={`contact-map-section c-reveal ${mapVisible ? "c-visible" : ""}`}>
          <div className="contact-map-header">
            <div className="map-header-left">
              <div className="map-marker-icon">
                <FiMapPin />
              </div>
              <div>
                <h3 className="map-title">Visit our <span className="map-hl">studio</span></h3>
                <p className="map-subtitle">Rajajinagar Industrial Town, Bengaluru - 560010</p>
              </div>
            </div>
            <a
              href="https://maps.google.com/?q=No.4/2,+1st+Main+Road,+West+of+Chord+Road,+Rajajinagar+Industrial+Town,+Bengaluru+560010"
              target="_blank"
              rel="noreferrer"
              className="map-cta-link"
            >
              <span>Get Directions</span>
              <FiArrowUpRight size={14} />
            </a>
          </div>

          <div className="contact-map-iframe-wrap">
            <iframe
              title="Buzziwah & Sripada Studios Location map"
              src="https://www.google.com/maps?q=No.4/2,+1st+Main+Road,+West+of+Chord+Road,+Rajajinagar+Industrial+Town,+Bengaluru+560010&output=embed"
              className="contact-map-iframe"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
