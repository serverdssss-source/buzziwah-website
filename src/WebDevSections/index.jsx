import Section1 from './Section1';
import WhatIsAWebsiteToday from './WhatIsAWebsiteToday';
import Section3 from './Section3';
import DeployedWebsitesGrid from './DeployedWebsitesGrid';
import Section5 from './Section5';
import Section6 from './Section6';
import Section8 from './Section8';
import Section9 from './Section9';

// Website Development page, in the homepage's style (Geom, off-white + brand purple, stickers, lime highlighter)
const WebDevPage = () => (
  <div className="overflow-hidden bg-[#f5f5f3] font-['Geom','Montserrat',sans-serif]">
    <Section1 />
    <WhatIsAWebsiteToday />
    <Section3 />
    <DeployedWebsitesGrid />
    <Section5 />
    <Section8 />
    <Section6 />
    <Section9 />
  </div>
);

export default WebDevPage;
