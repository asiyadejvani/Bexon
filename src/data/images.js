// Saari images ke raste (paths) ek jagah.
// "/images/..." wali images aap ke public/images folder mein hain.
// Home 01 ki photos abhi Unsplash se aa rahi hain. Agar Bexon ki asli
// photos download kar lein to bas yahan path badal dein.

const u = (id, w = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

const images = {
  // ---------- Common ----------
  logo: "/images/logo.webp",

  // ---------- Landing page ----------
  heroBg: "/images/bg-common.webp",
  footerBg: "/images/bg-common-2.webp",
  heroDemo1: "/images/hero-domo-1.webp",
  heroDemo2: "/images/hero-domo-2.webp",
  footerLeft: "/images/footer-left.webp",
  footerRight: "/images/footer-right.webp",
  pattern2: "/images/pattern-2.webp",
  pattern3: "/images/pattern-3.webp",
  comingSoon: "/images/comming-soon.webp",
  author: "/images/test-auother.svg",

  // ---------- Home 01 (Unsplash photos) ----------
  homeHero: u("1560250097-0b93528c311a", 900),
  about1: u("1600880292203-757bb62b4baf", 800),
  about2: u("1552664730-d307ca884978", 600),
  faq: u("1573496359142-b8d87734a5a2", 800),
  cta: u("1486406146926-c627a92ad1ab", 1600),
  service1: u("1556761175-b413da4baf72", 700),
  service2: u("1542744173-8e7e53415bb0", 700),
  service3: u("1497366216548-37526070297c", 700),
  service4: u("1522071820081-009f0129c71c", 700),
  project1: u("1540575467063-178a50c2df87", 800),
  project2: u("1460925895917-afdab827c52f", 800),
  project3: u("1531482615713-2afd69097998", 800),
  project4: u("1473341304170-971dccb5ac1e", 800),
  blog1: u("1551836022-d5d88e9218df", 700),
  blog2: u("1553877522-43269d4ea984", 700),
  blog3: u("1519389950473-47ba0277781c", 700),
  client1: u("1507003211169-0a1dd7228f2d", 200),
  client2: u("1500648767791-00dcc994a43e", 200),
  client3: u("1494790108377-be9c29b29330", 200),
};

export default images;
