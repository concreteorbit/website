export type PortfolioImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  srcSet?: string;
};

export type Project = {
  slug: string;
  name: string;
  brand: string;
  services: string[];
  deliverables: string;
  cover?: PortfolioImage;
  gallery: PortfolioImage[];
  tone: string;
  socialHandle: string;
  collaboration?: { credit: string; label: string; description?: string; discountNote?: string };
};

function campaignImage(
  campaign: string,
  shot: string,
  width: number,
  height: number,
  alt: string,
  extension = 'webp',
): PortfolioImage {
  return {
    src: `/images/projects/${campaign}-${shot}-2560.${extension}`,
    srcSet: `/images/projects/${campaign}-${shot}-1200.${extension} 1200w, /images/projects/${campaign}-${shot}-2560.${extension} ${width}w`,
    alt,
    width,
    height,
  };
}

const traceMagnesium = {
  extreme: campaignImage('trace-magnesium', 'extreme-macro', 2560, 1429, 'Extreme macro of the Trace Magnesium Glycinate label and ribbed cap in electric blue light.'),
  slight: campaignImage('trace-magnesium', 'slight-macro', 2560, 1347, 'Close product view of Trace Magnesium Glycinate against black.'),
  macro: campaignImage('trace-magnesium', 'macro', 2560, 1410, 'Messaging macro of the Trace Magnesium Glycinate product name and benefits.'),
  hero: campaignImage('trace-magnesium', 'hero', 2560, 1514, 'Trace Magnesium Glycinate hero photograph against black.'),
  heroCopy: campaignImage('trace-magnesium', 'hero-copy', 2560, 1419, 'Trace Magnesium Glycinate hero with clear black copy space.'),
};

const xboxController = {
  extreme: campaignImage('xbox-controller', 'extreme-macro', 2560, 1429, 'Extreme macro of the Xbox Elite controller thumbstick, buttons and textured grip.', 'jpg'),
  slight: campaignImage('xbox-controller', 'slight-macro', 2560, 1429, 'Close product view of the Xbox Elite controller face and controls against black.', 'jpg'),
  macro: campaignImage('xbox-controller', 'macro', 2560, 1429, 'Messaging macro of the Xbox Elite controller rear controls and embossed Xbox mark.', 'jpg'),
  hero: campaignImage('xbox-controller', 'hero', 2560, 1429, 'Tilted Xbox Elite controller hero photograph emerging from a black background.', 'jpg'),
  heroCopy: campaignImage('xbox-controller', 'hero-copy', 2560, 1429, 'Straight Xbox Elite controller hero with generous black copy space.', 'jpg'),
};

const hokaOra = {
  extreme: {src: '/images/projects/hoka-locked-extreme-macro-2560.webp', srcSet: '/images/projects/hoka-locked-extreme-macro-800.webp 800w, /images/projects/hoka-locked-extreme-macro-1200.webp 1200w, /images/projects/hoka-locked-extreme-macro-1920.webp 1920w, /images/projects/hoka-locked-extreme-macro-2560.webp 2560w', width: 2560, height: 1440, alt: 'Extreme macro of the HOKA logo, vents and textured foam.'},
  hero: {"src":"/images/projects/hoka-approved-front-hero-2235.webp","srcSet":"/images/projects/hoka-approved-front-hero-480.webp 480w, /images/projects/hoka-approved-front-hero-960.webp 960w, /images/projects/hoka-approved-front-hero-1600.webp 1600w, /images/projects/hoka-approved-front-hero-2235.webp 2235w","width":2235,"height":1257,"alt":"Front hero of the HOKA ORA Recovery Slide in violet light."},
  top: {src: '/images/projects/hoka-locked-top-macro-2560.webp', srcSet: '/images/projects/hoka-locked-top-macro-800.webp 800w, /images/projects/hoka-locked-top-macro-1200.webp 1200w, /images/projects/hoka-locked-top-macro-1920.webp 1920w, /images/projects/hoka-locked-top-macro-2560.webp 2560w', width: 2560, height: 1440, alt: 'Close overhead view of the sculpted upper and footbed.'},
  heel: {src: '/images/projects/hoka-locked-heel-macro-2560.webp', srcSet: '/images/projects/hoka-locked-heel-macro-800.webp 800w, /images/projects/hoka-locked-heel-macro-1200.webp 1200w, /images/projects/hoka-locked-heel-macro-1920.webp 1920w, /images/projects/hoka-locked-heel-macro-2560.webp 2560w', width: 2560, height: 1440, alt: 'Macro of the layered heel and textured foam.'},
  bottomHero: {src: '/images/projects/hoka-locked-bottom-hero-2560.webp', srcSet: '/images/projects/hoka-locked-bottom-hero-800.webp 800w, /images/projects/hoka-locked-bottom-hero-1200.webp 1200w, /images/projects/hoka-locked-bottom-hero-1920.webp 1920w, /images/projects/hoka-locked-bottom-hero-2560.webp 2560w', width: 2560, height: 1440, alt: 'Outsole hero showing the HOKA mark and tread.'},
  topHero: {src: '/images/projects/hoka-locked-top-hero-5504.webp', srcSet: '/images/projects/hoka-locked-top-hero-800.webp 800w, /images/projects/hoka-locked-top-hero-1200.webp 1200w, /images/projects/hoka-locked-top-hero-1920.webp 1920w, /images/projects/hoka-locked-top-hero-2560.webp 2560w, /images/projects/hoka-locked-top-hero-5504.webp 5504w', width: 5504, height: 3072, alt: 'Full overhead hero of the HOKA ORA Recovery Slide.'},
  backHero: {src: '/images/projects/hoka-locked-back-hero-2560.webp', srcSet: '/images/projects/hoka-locked-back-hero-800.webp 800w, /images/projects/hoka-locked-back-hero-1200.webp 1200w, /images/projects/hoka-locked-back-hero-1920.webp 1920w, /images/projects/hoka-locked-back-hero-2560.webp 2560w', width: 2560, height: 1440, alt: 'Opposite-side hero of the HOKA ORA Recovery Slide.'},
};

const ps5Images: PortfolioImage[] = [
  {
    "src": "/images/projects/ps5-console-hero-sony-v2-3840.webp",
    "srcSet": "/images/projects/ps5-console-hero-sony-v2-480.webp 480w, /images/projects/ps5-console-hero-sony-v2-800.webp 800w, /images/projects/ps5-console-hero-sony-v2-1200.webp 1200w, /images/projects/ps5-console-hero-sony-v2-1920.webp 1920w, /images/projects/ps5-console-hero-sony-v2-2560.webp 2560w, /images/projects/ps5-console-hero-sony-v2-3840.webp 3840w",
    "width": 3840,
    "height": 2160,
    "alt": "PlayStation 5 console emerging from black, defined by a restrained highlight and curved panels."
  },
  {
    "src": "/images/projects/ps5-console-logo-macro-3840.webp",
    "srcSet": "/images/projects/ps5-console-logo-macro-480.webp 480w, /images/projects/ps5-console-logo-macro-800.webp 800w, /images/projects/ps5-console-logo-macro-1200.webp 1200w, /images/projects/ps5-console-logo-macro-1920.webp 1920w, /images/projects/ps5-console-logo-macro-2560.webp 2560w, /images/projects/ps5-console-logo-macro-3840.webp 3840w",
    "width": 3840,
    "height": 2160,
    "alt": "Close view of the PlayStation emblem cut into the textured console panel."
  },
  {
    "src": "/images/projects/ps5-console-upper-slight-macro-3840.webp",
    "srcSet": "/images/projects/ps5-console-upper-slight-macro-480.webp 480w, /images/projects/ps5-console-upper-slight-macro-800.webp 800w, /images/projects/ps5-console-upper-slight-macro-1200.webp 1200w, /images/projects/ps5-console-upper-slight-macro-1920.webp 1920w, /images/projects/ps5-console-upper-slight-macro-2560.webp 2560w, /images/projects/ps5-console-upper-slight-macro-3840.webp 3840w",
    "width": 3840,
    "height": 2160,
    "alt": "Detail of the PlayStation 5 upper panels, inner body and reflective edges."
  }
];

const seedMatchedMacro: PortfolioImage = {
  "src": "/images/projects/seed-pm02-color-matched-macro-1679.webp",
  "srcSet": "/images/projects/seed-pm02-color-matched-macro-480.webp 480w, /images/projects/seed-pm02-color-matched-macro-960.webp 960w, /images/projects/seed-pm02-color-matched-macro-1600.webp 1600w, /images/projects/seed-pm02-color-matched-macro-1679.webp 1679w",
  "width": 1679,
  "height": 937,
  "alt": "Color-matched Seed macro showing the green cap, frosted glass and Seed wordmark."
};

const seedTiltHero: PortfolioImage = {
  "src": "/images/projects/seed-pm02-approved-tilted-hero-2560.webp",
  "srcSet": "/images/projects/seed-pm02-approved-tilted-hero-480.webp 480w, /images/projects/seed-pm02-approved-tilted-hero-960.webp 960w, /images/projects/seed-pm02-approved-tilted-hero-1600.webp 1600w, /images/projects/seed-pm02-approved-tilted-hero-2560.webp 2560w",
  "width": 2560,
  "height": 1717,
  "alt": "Tilted Seed PM-02 Sleep + Restore bottle in cool directional light against black."
};

const seedPm02Images: PortfolioImage[] = [
  {
    "src": "/images/projects/seed-pm02-hero-crop-2560.webp",
    "srcSet": "/images/projects/seed-pm02-hero-crop-480.webp 480w, /images/projects/seed-pm02-hero-crop-960.webp 960w, /images/projects/seed-pm02-hero-crop-1600.webp 1600w, /images/projects/seed-pm02-hero-crop-2560.webp 2560w",
    "width": 2560,
    "height": 1429,
    "alt": "Cropped angled view of the Seed PM-02 bottle, logo and label in cool directional light."
  },
  {
    "src": "/images/projects/seed-pm02-stacked-hero-2560.webp",
    "srcSet": "/images/projects/seed-pm02-stacked-hero-480.webp 480w, /images/projects/seed-pm02-stacked-hero-960.webp 960w, /images/projects/seed-pm02-stacked-hero-1600.webp 1600w, /images/projects/seed-pm02-stacked-hero-2560.webp 2560w",
    "width": 2560,
    "height": 1429,
    "alt": "Seed PM-02 bottle standing on its packaging in a dark studio composition."
  },
  {
    "src": "/images/projects/seed-pm02-upper-macro-2488.webp",
    "srcSet": "/images/projects/seed-pm02-upper-macro-480.webp 480w, /images/projects/seed-pm02-upper-macro-960.webp 960w, /images/projects/seed-pm02-upper-macro-1600.webp 1600w, /images/projects/seed-pm02-upper-macro-2488.webp 2488w",
    "width": 2488,
    "height": 1400,
    "alt": "Macro of the upper Seed bottle, wordmark and textured green cap."
  },
  {
    "src": "/images/projects/seed-pm02-label-extreme-macro-1505.webp",
    "srcSet": "/images/projects/seed-pm02-label-extreme-macro-480.webp 480w, /images/projects/seed-pm02-label-extreme-macro-960.webp 960w, /images/projects/seed-pm02-label-extreme-macro-1505.webp 1505w",
    "width": 1505,
    "height": 840,
    "alt": "Extreme macro of the PM-02 Sleep + Restore label on the frosted bottle."
  },
  {
    "src": "/images/projects/seed-pm02-box-hero-2560.webp",
    "srcSet": "/images/projects/seed-pm02-box-hero-480.webp 480w, /images/projects/seed-pm02-box-hero-960.webp 960w, /images/projects/seed-pm02-box-hero-1600.webp 1600w, /images/projects/seed-pm02-box-hero-2560.webp 2560w",
    "width": 2560,
    "height": 1429,
    "alt": "Seed PM-02 packaging hero with open space to the right."
  },
  {
    "src": "/images/projects/seed-pm02-box-macro-2560.webp",
    "srcSet": "/images/projects/seed-pm02-box-macro-480.webp 480w, /images/projects/seed-pm02-box-macro-960.webp 960w, /images/projects/seed-pm02-box-macro-1600.webp 1600w, /images/projects/seed-pm02-box-macro-2560.webp 2560w",
    "width": 2560,
    "height": 1429,
    "alt": "Macro of the Seed wordmark and PM-02 lettering on textured green packaging."
  },
  {
    "src": "/images/projects/seed-pm02-upright-hero-2560.webp",
    "srcSet": "/images/projects/seed-pm02-upright-hero-480.webp 480w, /images/projects/seed-pm02-upright-hero-960.webp 960w, /images/projects/seed-pm02-upright-hero-1600.webp 1600w, /images/projects/seed-pm02-upright-hero-2560.webp 2560w",
    "width": 2560,
    "height": 1749,
    "alt": "Upright Seed PM-02 Sleep + Restore bottle with capsules visible through frosted glass."
  }
];

// Approved Neuro FINAL sources; see campaign-assets/neuro-sleep-recharge-final.json.
const neuroSleepImages: PortfolioImage[] = [
  {
    "src": "/images/projects/neuro-sleep-recharge-final-hero-2560.webp",
    "srcSet": "/images/projects/neuro-sleep-recharge-final-hero-800.webp 800w, /images/projects/neuro-sleep-recharge-final-hero-1600.webp 1600w, /images/projects/neuro-sleep-recharge-final-hero-2560.webp 2560w",
    "width": 2560,
    "height": 1050,
    "alt": "Upright Neuro Sleep & Recharge packaging in blue and purple light with open black space."
  },
  {
    "src": "/images/projects/neuro-sleep-recharge-final-extreme-macro-2200.webp",
    "srcSet": "/images/projects/neuro-sleep-recharge-final-extreme-macro-800.webp 800w, /images/projects/neuro-sleep-recharge-final-extreme-macro-1600.webp 1600w, /images/projects/neuro-sleep-recharge-final-extreme-macro-2200.webp 2200w",
    "width": 2200,
    "height": 1270,
    "alt": "Extreme macro of the Neuro wordmark and reflective Sleep & Recharge packaging label."
  },
  {
    "src": "/images/projects/neuro-sleep-recharge-final-macro-2560.webp",
    "srcSet": "/images/projects/neuro-sleep-recharge-final-macro-800.webp 800w, /images/projects/neuro-sleep-recharge-final-macro-1600.webp 1600w, /images/projects/neuro-sleep-recharge-final-macro-2560.webp 2560w",
    "width": 2560,
    "height": 1600,
    "alt": "Close view of the upright Neuro box, wordmark, Mixed Berry label and packaging details."
  },
  {
    "src": "/images/projects/neuro-sleep-recharge-final-messaging-macro-2560.webp",
    "srcSet": "/images/projects/neuro-sleep-recharge-final-messaging-macro-800.webp 800w, /images/projects/neuro-sleep-recharge-final-messaging-macro-1600.webp 1600w, /images/projects/neuro-sleep-recharge-final-messaging-macro-2560.webp 2560w",
    "width": 2560,
    "height": 1418,
    "alt": "Angled messaging macro of the embossed Sleep & Recharge name and melatonin band."
  },
  {
    "src": "/images/projects/neuro-sleep-recharge-final-tilted-hero-2560.webp",
    "srcSet": "/images/projects/neuro-sleep-recharge-final-tilted-hero-800.webp 800w, /images/projects/neuro-sleep-recharge-final-tilted-hero-1600.webp 1600w, /images/projects/neuro-sleep-recharge-final-tilted-hero-2560.webp 2560w",
    "width": 2560,
    "height": 1429,
    "alt": "Tilted Neuro Sleep & Recharge box in blue directional light against black."
  }
];

const imaraisImages: PortfolioImage[] = [
  {
    "src": "/images/projects/imarais-rise-macro-2560.webp",
    "srcSet": "/images/projects/imarais-rise-macro-480.webp 480w, /images/projects/imarais-rise-macro-960.webp 960w, /images/projects/imarais-rise-macro-1600.webp 1600w, /images/projects/imarais-rise-macro-2560.webp 2560w",
    "width": 2560,
    "height": 1429,
    "alt": "Macro photograph of the IMARAIS BEAUTY RISE pouch in deep red light."
  },
  {
    "src": "/images/projects/imarais-rise-hero-2560.webp",
    "srcSet": "/images/projects/imarais-rise-hero-480.webp 480w, /images/projects/imarais-rise-hero-960.webp 960w, /images/projects/imarais-rise-hero-1600.webp 1600w, /images/projects/imarais-rise-hero-2560.webp 2560w",
    "width": 2560,
    "height": 1765,
    "alt": "IMARAIS BEAUTY RISE pouch against black in red directional light."
  },
  {
    "src": "/images/projects/imarais-rise-slight-macro-2560.webp",
    "srcSet": "/images/projects/imarais-rise-slight-macro-480.webp 480w, /images/projects/imarais-rise-slight-macro-960.webp 960w, /images/projects/imarais-rise-slight-macro-1600.webp 1600w, /images/projects/imarais-rise-slight-macro-2560.webp 2560w",
    "width": 2560,
    "height": 1429,
    "alt": "Angled close view of the IMARAIS BEAUTY RISE pouch and label."
  }
];

const hermesImages: PortfolioImage[] = [
  {
    "src": "/images/projects/hermes-bracelet-macro-2560.webp",
    "srcSet": "/images/projects/hermes-bracelet-macro-480.webp 480w, /images/projects/hermes-bracelet-macro-960.webp 960w, /images/projects/hermes-bracelet-macro-1600.webp 1600w, /images/projects/hermes-bracelet-macro-2560.webp 2560w",
    "width": 2560,
    "height": 1429,
    "alt": "Macro photograph of the brushed H clasp and patterned Hermes bracelet against black."
  },
  {
    "src": "/images/projects/hermes-bracelet-hero-2560.webp",
    "srcSet": "/images/projects/hermes-bracelet-hero-480.webp 480w, /images/projects/hermes-bracelet-hero-960.webp 960w, /images/projects/hermes-bracelet-hero-1600.webp 1600w, /images/projects/hermes-bracelet-hero-2560.webp 2560w",
    "width": 2560,
    "height": 1429,
    "alt": "Hermes bracelet hero photograph in cool directional light against black."
  },
  {
    "src": "/images/projects/hermes-bracelet-slight-macro-2560.webp",
    "srcSet": "/images/projects/hermes-bracelet-slight-macro-480.webp 480w, /images/projects/hermes-bracelet-slight-macro-960.webp 960w, /images/projects/hermes-bracelet-slight-macro-1600.webp 1600w, /images/projects/hermes-bracelet-slight-macro-2560.webp 2560w",
    "width": 2560,
    "height": 1429,
    "alt": "Angled close view of the Hermes bracelet clasp and patterned surface."
  }
];

const kinuCorrectedHero: PortfolioImage = {
  "src": "/images/projects/kinu-corrected-hero-20261210-3840.webp",
  "srcSet": "/images/projects/kinu-corrected-hero-20261210-1200.webp 1200w, /images/projects/kinu-corrected-hero-20261210-2560.webp 2560w, /images/projects/kinu-corrected-hero-20261210-3840.webp 3840w",
  "width": 3840,
  "height": 2143,
  "alt": "KINU M47 hand grinder with brushed steel body and curved crank against black."
};

const kinuCorrectedDial: PortfolioImage = {
    "src": "/images/projects/kinu-corrected-slight-macro-20261210-3840.webp",
    "srcSet": "/images/projects/kinu-corrected-slight-macro-20261210-1200.webp 1200w, /images/projects/kinu-corrected-slight-macro-20261210-2560.webp 2560w, /images/projects/kinu-corrected-slight-macro-20261210-3840.webp 3840w",
    "width": 3840,
    "height": 2143,
    "alt": "Overhead slight macro of the KINU adjustment dial and brushed steel detail."
  };

const mtAngelImages: PortfolioImage[] = [
  {
    "src": "/images/projects/mt-angel-joint-solution-final-correct-20261223-hero-3840.webp",
    "srcSet": "/images/projects/mt-angel-joint-solution-final-correct-20261223-hero-480.webp 480w, /images/projects/mt-angel-joint-solution-final-correct-20261223-hero-960.webp 960w, /images/projects/mt-angel-joint-solution-final-correct-20261223-hero-1600.webp 1600w, /images/projects/mt-angel-joint-solution-final-correct-20261223-hero-2560.webp 2560w, /images/projects/mt-angel-joint-solution-final-correct-20261223-hero-3840.webp 3840w",
    "width": 3840,
    "height": 2160,
    "alt": "Mt. Angel Joint Solution bottle in cool directional light against black."
  },
  {
    "src": "/images/projects/mt-angel-joint-solution-final-correct-20261223-slight-macro-3328.webp",
    "srcSet": "/images/projects/mt-angel-joint-solution-final-correct-20261223-slight-macro-480.webp 480w, /images/projects/mt-angel-joint-solution-final-correct-20261223-slight-macro-960.webp 960w, /images/projects/mt-angel-joint-solution-final-correct-20261223-slight-macro-1600.webp 1600w, /images/projects/mt-angel-joint-solution-final-correct-20261223-slight-macro-2560.webp 2560w, /images/projects/mt-angel-joint-solution-final-correct-20261223-slight-macro-3328.webp 3328w",
    "width": 3328,
    "height": 1872,
    "alt": "Close view of the Mt. Angel cap, reflective glass and upper label."
  },
  {
    "src": "/images/projects/mt-angel-joint-solution-final-correct-20261223-bottom-macro-2048.webp",
    "srcSet": "/images/projects/mt-angel-joint-solution-final-correct-20261223-bottom-macro-480.webp 480w, /images/projects/mt-angel-joint-solution-final-correct-20261223-bottom-macro-960.webp 960w, /images/projects/mt-angel-joint-solution-final-correct-20261223-bottom-macro-1600.webp 1600w, /images/projects/mt-angel-joint-solution-final-correct-20261223-bottom-macro-2048.webp 2048w",
    "width": 2048,
    "height": 1152,
    "alt": "Macro of the Joint Solution label, printed texture and ingredient lettering."
  },
  {
    "src": "/images/projects/mt-angel-joint-solution-final-correct-20261223-hero-copy-space-3840.webp",
    "srcSet": "/images/projects/mt-angel-joint-solution-final-correct-20261223-hero-copy-space-480.webp 480w, /images/projects/mt-angel-joint-solution-final-correct-20261223-hero-copy-space-960.webp 960w, /images/projects/mt-angel-joint-solution-final-correct-20261223-hero-copy-space-1600.webp 1600w, /images/projects/mt-angel-joint-solution-final-correct-20261223-hero-copy-space-2560.webp 2560w, /images/projects/mt-angel-joint-solution-final-correct-20261223-hero-copy-space-3840.webp 3840w",
    "width": 3840,
    "height": 2160,
    "alt": "Mt. Angel Joint Solution hero with open black copy space to the right."
  }
];

export const projects: Project[] = [
  {
    slug: 'mt-angel-joint-solution',
    name: 'MT ANGEL',
    brand: 'Joint Solution',
    tone: 'slate',
    socialHandle: '',
    services: ['Creative Direction', 'Photography', 'Image Finishing'],
    deliverables: 'Hero · Slight macro · Macro · Copy-space hero',
    cover: mtAngelImages[0],
    gallery: mtAngelImages,
  },
  {
    slug: 'kinu-m47',
    name: 'KINU M47',
    brand: 'Hand Grinder',
    collaboration: { credit: 'Concrete Orbit × KINU', label: 'Brand collaboration', description: 'Product photography created in collaboration with KINU.', discountNote: 'A discount code for the Concrete Orbit community is coming soon.' },
    tone: 'slate',
    socialHandle: '',
    services: ['Creative Direction', 'Photography', 'Image Finishing'],
    deliverables: 'Hero · Extreme macro · Macro · Slight macro',
    cover: kinuCorrectedDial,
    gallery: [
  kinuCorrectedDial,
  {
    "src": "/images/projects/kinu-revised-final-extreme-macro-3840.webp",
    "srcSet": "/images/projects/kinu-revised-final-extreme-macro-1200.webp 1200w, /images/projects/kinu-revised-final-extreme-macro-3840.webp 3840w",
    "width": 3840,
    "height": 2143,
    "alt": "Extreme macro of the printed KINU wordmark and emblem on brushed steel."
  },
  {
    "src": "/images/projects/kinu-corrected-macro-20261210-1979.webp",
    "srcSet": "/images/projects/kinu-corrected-macro-20261210-1200.webp 1200w, /images/projects/kinu-corrected-macro-20261210-1979.webp 1979w",
    "width": 1979,
    "height": 1113,
    "alt": "Macro of the KINU adjustment mechanism, shaft and knurled metal dials."
  },
  kinuCorrectedHero
],
  },
  {
    slug: 'hermes-bracelet',
    name: 'HERMÈS',
    brand: 'Click HH Bracelet',
    tone: 'slate',
    socialHandle: '',
    services: ['Creative Direction', 'Photography', 'Image Finishing'],
    deliverables: 'Macro · Hero · Slight macro',
    cover: hermesImages[0],
    gallery: hermesImages,
  },
  {
    slug: 'imarais-rise',
    name: 'IMARAIS',
    brand: 'RISE / IMARAIS BEAUTY',
    tone: 'slate',
    socialHandle: '',
    services: ['Creative Direction', 'Photography', 'Image Finishing'],
    deliverables: 'Macro · Hero · Slight macro',
    cover: imaraisImages[0],
    gallery: imaraisImages,
  },
  {
    slug: 'neuro-sleep-recharge',
    name: 'NEURO',
    brand: 'Sleep & Recharge',
    tone: 'slate',
    socialHandle: '',
    services: ['Creative Direction', 'Photography', 'Image Finishing'],
    deliverables: 'Extreme macro · Messaging macro · Tilted hero',
    cover: neuroSleepImages[1],
    gallery: [neuroSleepImages[1], neuroSleepImages[3], neuroSleepImages[4]],
  },
  {
    slug: 'seed-pm02-sleep-restore',
    name: 'SEED',
    brand: 'PM-02 Sleep + Restore',
    tone: 'slate',
    socialHandle: '',
    services: ['Creative Direction', 'Photography', 'Image Finishing'],
    deliverables: 'Macro · Tilted hero · Label extreme macro · Packaging macro',
    cover: seedMatchedMacro,
    gallery: [seedMatchedMacro, seedTiltHero, seedPm02Images[3], seedPm02Images[5]],
  },
  {
    slug: 'playstation-5',
    name: 'PLAYSTATION 5',
    brand: 'Console',
    tone: 'slate',
    socialHandle: 'playstation',
    services: ['Creative Direction', 'Photography', 'Image Finishing'],
    deliverables: 'Console macro · Console upper detail · Console hero',
    cover: ps5Images[1],
    gallery: ps5Images,
  },
  {
    slug: 'hoka-ora-recovery-slides',
    name: 'HOKA',
    brand: 'ORA Recovery Slides',
    tone: 'slate',
    socialHandle: 'hoka',
    services: ['Creative Direction', 'Photography', 'Image Finishing'],
    deliverables: 'Front hero · Top-down hero · Front macro',
    cover: hokaOra.hero,
    gallery: [hokaOra.hero, hokaOra.topHero, hokaOra.extreme],
  },
  {
    slug: 'xbox-elite-controller',
    name: 'XBOX ELITE',
    brand: 'Elite Wireless Controller',
    tone: 'slate',
    socialHandle: 'xbox',
    services: ['Creative Direction', 'Photography', 'Image Finishing'],
    deliverables: 'Hero · Copy-space hero · Slight macro · Messaging macro · Extreme macro',
    cover: xboxController.heroCopy,
    gallery: [xboxController.extreme, xboxController.slight, xboxController.macro, xboxController.hero, xboxController.heroCopy],
  },
  {
    slug: 'trace-magnesium-glycinate',
    name: 'MAGNESIUM GLYCINATE',
    brand: 'Trace Minerals',
    tone: 'slate',
    socialHandle: 'traceminerals',
    services: ['Creative Direction', 'Photography', 'Image Finishing'],
    deliverables: 'Hero · Copy-space hero · Slight macro · Messaging macro · Extreme macro',
    cover: traceMagnesium.heroCopy,
    gallery: [traceMagnesium.extreme, traceMagnesium.slight, traceMagnesium.macro, traceMagnesium.hero, traceMagnesium.heroCopy],
  },
];

export const capabilities = ['Creative Direction', 'Photography', 'Image Finishing'];
