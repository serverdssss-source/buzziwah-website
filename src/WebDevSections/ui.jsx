/* eslint-disable react/prop-types */
// Shared bits for the Website Development page, in the homepage's style:
// heavy uppercase Geom titles, a lime highlighter, and outlined stickers with hard shadows.

export const INK = '#0b0b0f';
export const PURPLE = '#8b5cf6';
export const DEEP = '#6d28d9';
export const LAVENDER = '#ede9fe';
export const PAPER = '#f5f5f3';
export const LIME = '#adfa3b';

// Tilted pill sticker with a black outline and hard shadow
export const Sticker = ({ children, tone = 'lime', className = '' }) => {
  const tones = {
    lime: 'bg-[#adfa3b] text-[#0b0b0f]',
    purple: 'bg-[#8b5cf6] text-white',
    white: 'bg-white text-[#0b0b0f]',
  };
  return (
    <span
      className={`inline-block -rotate-2 rounded-full border-2 border-[#0b0b0f] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em] shadow-[3px_3px_0_#0b0b0f] ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
};

// Big uppercase section title
export const Title = ({ children, as: Tag = 'h2', className = '' }) => (
  <Tag className={`m-0 text-[length:clamp(32px,5vw,72px)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em] ${className}`}>
    {children}
  </Tag>
);

// Lime highlighter behind a word (like "GOOD COMPANY" on the homepage)
export const Hl = ({ children, color = LIME }) => (
  <span
    className="[box-decoration-break:clone] px-[0.08em]"
    style={{ background: `linear-gradient(transparent 58%, ${color} 58%, ${color} 90%, transparent 90%)` }}
  >
    {children}
  </span>
);

// Black pill button with an arrow, inverts to purple on hover
export const PillLink = ({ href, children, tone = 'ink', className = '' }) => {
  const tones = {
    ink: 'bg-[#0b0b0f] text-white hover:bg-[#8b5cf6]',
    white: 'border-2 border-[#0b0b0f] bg-white text-[#0b0b0f] shadow-[4px_4px_0_#0b0b0f] hover:bg-[#adfa3b]',
    lime: 'border-2 border-[#0b0b0f] bg-[#adfa3b] text-[#0b0b0f] shadow-[4px_4px_0_#0b0b0f] hover:bg-white',
  };
  return (
    <a
      href={href}
      className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-[14px] font-bold no-underline transition-[background-color,transform] duration-200 hover:-translate-y-0.5 ${tones[tone]} ${className}`}
    >
      {children} <span aria-hidden="true">→</span>
    </a>
  );
};
