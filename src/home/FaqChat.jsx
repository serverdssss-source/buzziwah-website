import { useState } from 'react';

const FAQ = [
  {
    question: 'What is Buzziwah?',
    answer:
      'Buzziwah is a Bengaluru-based conglomerate specializing in filmmaking, digital marketing, and research. We deliver creative and strategic solutions across three core verticals to help brands and individuals connect meaningfully with their audiences.',
  },
  {
    question: 'What services does Buzziwah offer?',
    answer:
      'Filmmaking: Short films, documentaries, promotional videos, and corporate films. Digital Marketing: Social media management, performance marketing, content creation, branding, and online reputation management. Research & Reach: Data-driven audience analysis, campaign planning, and customized strategies for better outreach.',
  },
  {
    question: 'Who are your clients?',
    answer:
      'We cater to small businesses, multinational corporations, startups, personal branding clients, and large-scale brands across industries.',
  },
  {
    question: 'What makes Buzziwah unique?',
    answer:
      'We combine creativity with strategy to deliver innovative solutions tailored to each project. Our young, dynamic team excels at breaking monotony and crafting imaginative campaigns that resonate deeply with the target audience.',
  },
  {
    question: 'Do you specialize in Kannada film promotions?',
    answer:
      'Yes. Under Sripada Studios Designs, we focus exclusively on Kannada films, handling logo creation, promotional videos, posters, social media management, event coverage, and more to align with filmmakers’ vision and audience.',
  },
  {
    question: 'Can you handle end-to-end digital marketing campaigns?',
    answer:
      'Absolutely. From social media marketing and performance ads to website design and content marketing, we provide end-to-end digital marketing solutions customized to your goals.',
  },
  {
    question: 'How experienced is your team?',
    answer:
      'Our team includes creative writers, editors, filmmakers, and digital marketing professionals with years of experience, all driven by a shared passion for storytelling and impactful campaigns.',
  },
  {
    question: 'Do you have examples of your past work?',
    answer:
      'Yes. We’ve completed 500+ projects for 100+ clients. Check out our portfolio for case studies and success stories that showcase our expertise.',
  },
];

// "Any questions?" — FAQ as a conversation: the questions are full-width pills; opening one turns it into
// the visitor's chat bubble and our answer appears as a reply bubble with the Buzziwah badge beside it.
/* eslint-disable react/prop-types */
// Reusable: pass `items` ([{ question, answer }]), `kicker`, `title`, `intro` to use it on other pages.
export default function FaqChat({
  items = FAQ,
  kicker = 'Frequently asked questions',
  title = (
    <>
      Things you
      <br />
      <span>might ask</span>
    </>
  ),
  intro = 'Whether it’s about our services, process, timelines or pricing — here are the answers we give most often.',
}) {
  const [open, setOpen] = useState(0);

  return (
    <section className="fq-section" id="faq" aria-labelledby="fq-title">
      <style>{`
        .fq-section {
          scroll-margin-top: 90px; /* clear the fixed navbar when linked to as /#faq */
          padding: 120px 5vw 130px;
          background: #f5f5f3;
          color: #0b0b0f;
        }

        .fq-inner {
          display: grid;
          grid-template-columns: 0.85fr 1.15fr;
          gap: 5vw;
          align-items: start;
          max-width: 1360px;
          margin: 0 auto;
        }

        .fq-left {
          position: sticky;
          top: 120px;
        }

        .fq-kicker {
          margin: 0 0 56px;
          font-size: 15px;
          font-weight: 700;
          letter-spacing: 0.04em;
          text-transform: uppercase;
        }

        .fq-title {
          margin: 0 0 26px;
          font-size: clamp(48px, 5.4vw, 96px);
          font-weight: 900;
          line-height: 0.86;
          letter-spacing: -0.04em;
          text-transform: uppercase;
        }

        .fq-title span {
          color: #8b5cf6;
        }

        .fq-intro {
          max-width: 420px;
          margin: 0;
          font-size: 16px;
          line-height: 1.6;
          color: #4e4e63;
        }

        /* ── Right: the conversation ── */
        .fq-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
          padding-top: 60px;
        }

        .fq-q {
          width: 100%;
          padding: 18px 34px;
          border: 1.5px solid transparent;
          border-radius: 999px;
          background: #ece6fb;
          color: #0b0b0f;
          font-size: clamp(16px, 1.3vw, 19px);
          font-weight: 600;
          text-align: left;
          cursor: pointer;
          transition: width 0.45s cubic-bezier(0.2, 0.8, 0.2, 1), background 0.25s, border-color 0.25s,
            border-radius 0.45s ease;
        }

        .fq-q:hover {
          background: #e3dafa;
        }

        /* the asked question shrinks into the visitor's chat bubble */
        .fq-item.is-open .fq-q {
          width: min(100%, 470px);
          border-color: #8b5cf6;
          border-radius: 30px 30px 30px 8px;
          background: #efe9fe;
        }

        .fq-answer {
          display: grid;
          grid-template-rows: 0fr;
          transition: grid-template-rows 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
        }

        .fq-item.is-open .fq-answer {
          grid-template-rows: 1fr;
        }

        .fq-answer-inner {
          overflow: hidden;
        }

        .fq-reply {
          display: flex;
          align-items: flex-end;
          justify-content: flex-end;
          gap: 12px;
          padding-top: 12px;
        }

        .fq-bubble {
          max-width: 640px;
          margin: 0;
          padding: 26px 34px;
          border: 1.5px solid rgba(78, 78, 99, 0.3);
          border-radius: 32px 32px 8px 32px;
          background: #ffffff;
          font-size: clamp(15px, 1.2vw, 18px);
          line-height: 1.55;
          color: #0b0b0f;
          opacity: 0;
          transform: translateY(12px);
          transition: opacity 0.35s ease 0.12s, transform 0.4s ease 0.12s;
        }

        .fq-item.is-open .fq-bubble {
          opacity: 1;
          transform: none;
        }

        .fq-badge {
          flex-shrink: 0;
          width: 62px;
          height: 62px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          background: #8b5cf6;
          color: #adfa3b;
          font-size: 24px;
          font-weight: 800;
          transform: scale(0.4);
          opacity: 0;
          transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) 0.2s, opacity 0.2s ease 0.2s;
        }

        .fq-item.is-open .fq-badge {
          transform: none;
          opacity: 1;
        }

        @media (max-width: 900px) {
          .fq-section {
            padding: 84px 16px 90px;
          }

          .fq-inner {
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .fq-left {
            position: static;
          }

          .fq-kicker {
            margin-bottom: 22px;
            font-size: 13px;
          }

          .fq-title {
            font-size: 15vw;
          }

          .fq-list {
            padding-top: 16px;
            gap: 12px;
          }

          .fq-q {
            padding: 15px 22px;
            font-size: 15px;
          }

          .fq-bubble {
            padding: 18px 20px;
            font-size: 15px;
          }

          .fq-badge {
            width: 44px;
            height: 44px;
            font-size: 18px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .fq-q,
          .fq-answer,
          .fq-bubble,
          .fq-badge {
            transition: none;
          }
        }
      `}</style>

      <div className="fq-inner">
        <div className="fq-left">
          <p className="fq-kicker">{kicker}</p>
          <h2 id="fq-title" className="fq-title">
            {title}
          </h2>
          <p className="fq-intro">{intro}</p>
        </div>

        <div className="fq-list">
          {items.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.question} className={`fq-item ${isOpen ? 'is-open' : ''}`}>
                <button
                  type="button"
                  className="fq-q"
                  aria-expanded={isOpen}
                  aria-controls={`fq-a-${i}`}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                >
                  {item.question}
                </button>
                <div className="fq-answer" id={`fq-a-${i}`} role="region">
                  <div className="fq-answer-inner">
                    <div className="fq-reply">
                      <p className="fq-bubble">{item.answer}</p>
                      <span className="fq-badge" aria-hidden="true">
                        B
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
