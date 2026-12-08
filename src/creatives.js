// Social media creatives (4:5 posters), shared by the homepage spiral, the homepage services fan and the
// Social Media hero. Each is a compressed copy of a PNG in public/creatives/: `web` = 480×600, `hero` = 720×900.
// Every creative is listed once; the order alternates clients so neighbours never come from the same brand.
const c = (name, web, hero = web) => ({ name, web: `/creatives/web/${web}.webp`, hero: `/creatives/hero/${hero}.webp` });

export const CREATIVES = [
  c('Aryamba IVF', 'aryamba-ivf-creatives', 'aryamba'),
  c('Fitness Factory', 'ff', 'fitness-factory'), // from 3.png
  c('HearFon', 'hf', 'hearfon'),
  c('Kovedaa', 'kovedaa-effortless'),
  c('Samrat', 'samrat'),
  c('Little Kidz', 'lk', 'little-kidz'),
  c('WMN Doctors', 'wmn'),
  c('Aanya Hospitals', 'aanya'),
  c('Svatantra', 'svatantra'),
  c('Tent Cinema', 'tent-cinema-cini-mini'),
  c('Fitness Factory', 'fitness-factory-focus'),
  c('HearFon', 'hearfon-laughter'),
  c('Kovedaa', 'kovedaa-book-now'),
  c('Aryamba IVF', 'aryamba-ivf'),
  c('Samrat', 'samrat-lunch'),
  c('Little Kidz', 'little-kidz-childrens-day'),
  c('WMN Doctors', 'wmn-first-hold'),
  c('Aanya Hospitals', 'aanya-sickle-cell'),
  c('HearFon', 'hearfon-hearing-aid'),
  c('Kovedaa', 'kovedaa-serum'),
  c('Aryamba IVF', 'aryamba-trying'),
  c('Little Kidz', 'little-kidz-confidence'),
  c('WMN Doctors', 'wmn-doctors-day'),
  c('HearFon', 'hearfon-2026'),
  c('Kovedaa', 'kovedaa-combo'),
];
