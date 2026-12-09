// Portrait creative per case study: the same images as the homepage "Look what we did" cards.
// Used by the Case Studies hero fan, the case study cards and "More stories". SEO variants share the main one.
const CREATIVE = {
  "cini-mini": "/best works/cini_mini_case.webp",
  "lavi-farm-stay": "/best works/lavi_farm_stay_case.webp",
  "aanya-hospital": "/best works/aanya_case.webp",
  "ramesh-arvind": "/best works/ramesh_case.webp",
  hearfon: "/best works/hearfon_case_card.webp",
  "wmn-healthcare": "/creatives/hero/wmn.webp",
  "tent-cinema": "/best works/tentcinema_card.webp",
  kovedaa: "/best works/kovedaa_card.webp",
};

export const creativeFor = (id) => CREATIVE[id.replace(/-seo$/, "")];
