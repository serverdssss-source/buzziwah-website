import { Hl, Sticker, Title } from './ui';

const WhatIsAWebsiteToday = () => (
  <section className="bg-[#f5f5f3] px-[5vw] py-[clamp(70px,9vw,130px)] text-center text-[#0b0b0f]">
    <div className="mx-auto max-w-[1000px]">
      <Sticker tone="lime">The digital shift</Sticker>
      <Title className="mt-6">
        What is a website <Hl>today</Hl>?
      </Title>
      <p className="mx-auto mb-0 mt-[clamp(24px,3vw,40px)] max-w-[860px] text-[length:clamp(20px,2.4vw,34px)] font-medium leading-[1.3] tracking-[-0.01em]">
        &ldquo;A website is your <span className="font-extrabold text-[#8b5cf6]">digital validation</span>, a space where trust
        begins, and credibility is built.&rdquo;
      </p>
      <p className="mx-auto mb-0 mt-5 max-w-[620px] text-[length:clamp(16px,1.3vw,19px)] leading-relaxed text-[#4e4e63]">
        A dynamic, well-crafted website says more about your brand than any introduction ever could.
      </p>
    </div>
  </section>
);

export default WhatIsAWebsiteToday;
