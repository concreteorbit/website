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
  cover: PortfolioImage;
  gallery: PortfolioImage[];
  tone: string;
  socialHandle: string;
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

const harrysTamingImages: PortfolioImage[] = [
  {
    "src": "/images/projects/harrys-final-top-macro-1376.webp",
    "srcSet": "/images/projects/harrys-final-top-macro-480.webp 480w, /images/projects/harrys-final-top-macro-800.webp 800w, /images/projects/harrys-final-top-macro-1200.webp 1200w, /images/projects/harrys-final-top-macro-1376.webp 1376w",
    "width": 1376,
    "height": 768,
    "alt": "Close view of the Harry’s wordmark, Taming Cream name and sealed tube edge."
  },
  {
    "src": "/images/projects/harrys-final-tilted-hero-1143.webp",
    "srcSet": "/images/projects/harrys-final-tilted-hero-480.webp 480w, /images/projects/harrys-final-tilted-hero-800.webp 800w, /images/projects/harrys-final-tilted-hero-1143.webp 1143w",
    "width": 1143,
    "height": 638,
    "alt": "Harry’s Taming Cream tilted against black in blue light."
  },
  {
    "src": "/images/projects/harrys-final-slight-macro-1376.webp",
    "srcSet": "/images/projects/harrys-final-slight-macro-480.webp 480w, /images/projects/harrys-final-slight-macro-800.webp 800w, /images/projects/harrys-final-slight-macro-1200.webp 1200w, /images/projects/harrys-final-slight-macro-1376.webp 1376w",
    "width": 1376,
    "height": 768,
    "alt": "Angled detail of the Harry’s label and navy tube."
  },
  {
    "src": "/images/projects/harrys-final-extreme-macro-1679.webp",
    "srcSet": "/images/projects/harrys-final-extreme-macro-480.webp 480w, /images/projects/harrys-final-extreme-macro-800.webp 800w, /images/projects/harrys-final-extreme-macro-1200.webp 1200w, /images/projects/harrys-final-extreme-macro-1679.webp 1679w",
    "width": 1679,
    "height": 937,
    "alt": "Extreme macro of Harry’s packaging texture and printed details."
  },
  {
    "src": "/images/projects/harrys-final-side-macro-1376.webp",
    "srcSet": "/images/projects/harrys-final-side-macro-480.webp 480w, /images/projects/harrys-final-side-macro-800.webp 800w, /images/projects/harrys-final-side-macro-1200.webp 1200w, /images/projects/harrys-final-side-macro-1376.webp 1376w",
    "width": 1376,
    "height": 768,
    "alt": "Side detail of the cap and navy packaging."
  }
];

const ps5Images: PortfolioImage[] = [
  {
    "src": "/images/projects/ps5-controller-buttons-macro-3840.webp",
    "srcSet": "/images/projects/ps5-controller-buttons-macro-480.webp 480w, /images/projects/ps5-controller-buttons-macro-800.webp 800w, /images/projects/ps5-controller-buttons-macro-1200.webp 1200w, /images/projects/ps5-controller-buttons-macro-1920.webp 1920w, /images/projects/ps5-controller-buttons-macro-2560.webp 2560w, /images/projects/ps5-controller-buttons-macro-3840.webp 3840w",
    "width": 3840,
    "height": 2160,
    "alt": "Close view of the DualSense controller face buttons, touchpad and textured charcoal shell."
  },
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
  },
  {
    "src": "/images/projects/ps5-controller-hero-3840.webp",
    "srcSet": "/images/projects/ps5-controller-hero-480.webp 480w, /images/projects/ps5-controller-hero-800.webp 800w, /images/projects/ps5-controller-hero-1200.webp 1200w, /images/projects/ps5-controller-hero-1920.webp 1920w, /images/projects/ps5-controller-hero-2560.webp 2560w, /images/projects/ps5-controller-hero-3840.webp 3840w",
    "width": 3840,
    "height": 2160,
    "alt": "DualSense controller hero with its controls and form revealed through deep shadow."
  },
  {
    "src": "/images/projects/ps5-controller-trigger-macro-3840.webp",
    "srcSet": "/images/projects/ps5-controller-trigger-macro-480.webp 480w, /images/projects/ps5-controller-trigger-macro-800.webp 800w, /images/projects/ps5-controller-trigger-macro-1200.webp 1200w, /images/projects/ps5-controller-trigger-macro-1920.webp 1920w, /images/projects/ps5-controller-trigger-macro-2560.webp 2560w, /images/projects/ps5-controller-trigger-macro-3840.webp 3840w",
    "width": 3840,
    "height": 2160,
    "alt": "Close view of the DualSense rear triggers, molded shapes and fine material texture."
  }
];

const mtAngelLead: PortfolioImage = {
  "src": "/images/projects/mt-angel-approved-macro-2560.webp",
  "srcSet": "/images/projects/mt-angel-approved-macro-480.webp 480w, /images/projects/mt-angel-approved-macro-960.webp 960w, /images/projects/mt-angel-approved-macro-1600.webp 1600w, /images/projects/mt-angel-approved-macro-2560.webp 2560w",
  "width": 2560,
  "height": 1429,
  "alt": "Angled macro of the Mt. Angel Joint Solution bottle, textured label and cap."
};

const mtAngelJointImages: PortfolioImage[] = [
  {
    "src": "/images/projects/mt-angel-joint-extreme-macro-2560.webp",
    "srcSet": "/images/projects/mt-angel-joint-extreme-macro-480.webp 480w, /images/projects/mt-angel-joint-extreme-macro-960.webp 960w, /images/projects/mt-angel-joint-extreme-macro-1920.webp 1920w, /images/projects/mt-angel-joint-extreme-macro-2560.webp 2560w",
    "width": 2560,
    "height": 1429,
    "alt": "Extreme macro of the Joint Solution label and printed ingredient details in cool directional light."
  },
  {
    "src": "/images/projects/mt-angel-joint-slight-macro-2560.webp",
    "srcSet": "/images/projects/mt-angel-joint-slight-macro-480.webp 480w, /images/projects/mt-angel-joint-slight-macro-960.webp 960w, /images/projects/mt-angel-joint-slight-macro-1920.webp 1920w, /images/projects/mt-angel-joint-slight-macro-2560.webp 2560w",
    "width": 2560,
    "height": 1684,
    "alt": "Close view of the Mt. Angel Vitamins name, bottle neck and Joint Solution label."
  },
  {
    "src": "/images/projects/mt-angel-joint-macro-2560.webp",
    "srcSet": "/images/projects/mt-angel-joint-macro-480.webp 480w, /images/projects/mt-angel-joint-macro-960.webp 960w, /images/projects/mt-angel-joint-macro-1920.webp 1920w, /images/projects/mt-angel-joint-macro-2560.webp 2560w",
    "width": 2560,
    "height": 1429,
    "alt": "Angled macro of the Joint Solution bottle, label texture and cap."
  },
  {
    "src": "/images/projects/mt-angel-joint-upright-hero-2560.webp",
    "srcSet": "/images/projects/mt-angel-joint-upright-hero-480.webp 480w, /images/projects/mt-angel-joint-upright-hero-960.webp 960w, /images/projects/mt-angel-joint-upright-hero-1920.webp 1920w, /images/projects/mt-angel-joint-upright-hero-2560.webp 2560w",
    "width": 2560,
    "height": 1623,
    "alt": "Upright Mt. Angel Vitamins Joint Solution bottle outlined against black."
  },
  {
    "src": "/images/projects/mt-angel-joint-tilted-hero-2560.webp",
    "srcSet": "/images/projects/mt-angel-joint-tilted-hero-480.webp 480w, /images/projects/mt-angel-joint-tilted-hero-960.webp 960w, /images/projects/mt-angel-joint-tilted-hero-1920.webp 1920w, /images/projects/mt-angel-joint-tilted-hero-2560.webp 2560w",
    "width": 2560,
    "height": 1429,
    "alt": "Tilted Joint Solution bottle with cool highlights and space around the product."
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

export const projects: Project[] = [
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
    slug: 'mt-angel-joint-solution',
    name: 'MT. ANGEL',
    brand: 'Joint Solution',
    tone: 'slate',
    socialHandle: '',
    services: ['Creative Direction', 'Photography', 'Image Finishing'],
    deliverables: 'Macro · Upright hero · Extreme macro',
    cover: mtAngelLead,
    gallery: [mtAngelLead, mtAngelJointImages[3], mtAngelJointImages[0]],
  },
  {
    slug: 'playstation-5',
    name: 'PLAYSTATION 5',
    brand: 'Console + DualSense Controller',
    tone: 'slate',
    socialHandle: 'playstation',
    services: ['Creative Direction', 'Photography', 'Image Finishing'],
    deliverables: 'Controller button macro · Console hero · Console logo macro · Console upper detail · Controller hero · Controller trigger macro',
    cover: ps5Images[2],
    gallery: ps5Images,
  },
  {
    slug: 'harrys-taming-cream',
    name: 'HARRY’S',
    brand: 'Taming Cream',
    tone: 'slate',
    socialHandle: 'harrys',
    services: ['Creative Direction', 'Photography', 'Image Finishing'],
    deliverables: 'Top macro · Tilted hero · Slight macro · Extreme macro · Side macro',
    cover: harrysTamingImages[2],
    gallery: harrysTamingImages,
  },
  {
    slug: 'hoka-ora-recovery-slides',
    name: 'HOKA',
    brand: 'ORA Recovery Slides',
    tone: 'slate',
    socialHandle: 'hoka',
    services: ['Creative Direction', 'Photography', 'Image Finishing'],
    deliverables: 'Extreme macro · Front hero · Top macro · Back heel macro · Top hero · Opposite-side hero',
    cover: hokaOra.hero,
    gallery: [hokaOra.extreme, hokaOra.hero, hokaOra.top, hokaOra.heel, hokaOra.topHero, hokaOra.backHero],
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
