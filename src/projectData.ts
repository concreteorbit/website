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
    "src": "/images/projects/mt-angel-joint-solution-original-v2-hero-full.jpg",
    "width": 4505,
    "height": 2534,
    "alt": "Mt. Angel Joint Solution bottle in cool directional light against black."
  },
  {
    "src": "/images/projects/mt-angel-joint-solution-original-v2-slight-macro-full.jpg",
    "width": 3338,
    "height": 1878,
    "alt": "Close view of the Mt. Angel cap, reflective glass and upper label."
  },
  {
    "src": "/images/projects/mt-angel-joint-solution-original-v2-bottom-macro-full.jpg",
    "width": 2048,
    "height": 1152,
    "alt": "Macro of the Joint Solution label, printed texture and ingredient lettering."
  }
];

const coinWatchImages: PortfolioImage[] = [
  { src: '/images/projects/coin-watch-hero-01-full.webp', width: 6000, height: 4000, alt: 'Morgan dollar coin watch and metal bracelet in warm directional light against black.' },
  { src: '/images/projects/coin-watch-slight-macro-02-full.jpg', width: 5232, height: 3488, alt: 'Close-up of the sculpted coin dial and dark hands on the Morgan dollar watch.' },
  { src: '/images/projects/coin-watch-alternate-hero-03-full.webp', width: 6000, height: 4000, alt: 'Alternate hero view of Morgan dollar coin watch, showing the full dial and bracelet.' },
];

const iphoneImages: PortfolioImage[] = [
  {
    "src": "/images/projects/iphone-hero-01-full.jpg",
    "srcSet": "/images/projects/iphone-hero-01-1200.webp 1200w, /images/projects/iphone-hero-01-full.jpg 6000w",
    "width": 6000,
    "height": 4000,
    "alt": "Rear hero of a blue iPhone in cool directional light against black."
  },
  {
    "src": "/images/projects/iphone-wide-hero-02-full.webp",
    "srcSet": "/images/projects/iphone-wide-hero-02-1200.webp 1200w, /images/projects/iphone-wide-hero-02-full.webp 8000w",
    "width": 8000,
    "height": 4500,
    "alt": "Wide rear hero of the iPhone with generous black space."
  },
  {
    "src": "/images/projects/iphone-macro-03-full.webp",
    "srcSet": "/images/projects/iphone-macro-03-1200.webp 1200w, /images/projects/iphone-macro-03-full.webp 6528w",
    "width": 6528,
    "height": 3672,
    "alt": "Macro of the iPhone camera lenses and blue metal frame with open black space."
  },
  {
    "src": "/images/projects/iphone-slight-macro-04-full.webp",
    "srcSet": "/images/projects/iphone-slight-macro-04-1200.webp 1200w, /images/projects/iphone-slight-macro-04-full.webp 6528w",
    "width": 6528,
    "height": 3672,
    "alt": "Angled close-up of the iPhone rear camera array against black."
  },
  {
    "src": "/images/projects/iphone-front-hero-05-full.jpg",
    "srcSet": "/images/projects/iphone-front-hero-05-1200.webp 1200w, /images/projects/iphone-front-hero-05-full.jpg 5494w",
    "width": 5494,
    "height": 3663,
    "alt": "Front hero of the iPhone showing its blue lock screen and metal frame."
  },
  {
    "src": "/images/projects/iphone-front-macro-06-full.webp",
    "srcSet": "/images/projects/iphone-front-macro-06-1200.webp 1200w, /images/projects/iphone-front-macro-06-full.webp 6528w",
    "width": 6528,
    "height": 3672,
    "alt": "Close-up of the iPhone front screen, camera cutout and side controls."
  }
];

const nikeImages: PortfolioImage[] = [
  {
    "src": "/images/projects/nike-running-shoe-hero-01-full.jpg",
    "srcSet": "/images/projects/nike-running-shoe-hero-01-1200.webp 1200w, /images/projects/nike-running-shoe-hero-01-full.jpg 6000w",
    "width": 6000,
    "height": 4000,
    "alt": "Monochrome hero of a Nike running shoe in directional light against black."
  },
  {
    "src": "/images/projects/nike-running-shoe-macro-02-full.jpg",
    "srcSet": "/images/projects/nike-running-shoe-macro-02-1200.webp 1200w, /images/projects/nike-running-shoe-macro-02-full.jpg 5440w",
    "width": 5440,
    "height": 3060,
    "alt": "Macro of the Nike running shoe laces, knit upper and Swoosh."
  },
  {
    "src": "/images/projects/nike-running-shoe-extreme-macro-03-full.jpg",
    "srcSet": "/images/projects/nike-running-shoe-extreme-macro-03-1200.webp 1200w, /images/projects/nike-running-shoe-extreme-macro-03-full.jpg 5440w",
    "width": 5440,
    "height": 3060,
    "alt": "Extreme macro of the Nike Swoosh and woven upper in monochrome."
  },
  {
    "src": "/images/projects/nike-running-shoe-extreme-macro-heel-04-full.jpg",
    "srcSet": "/images/projects/nike-running-shoe-extreme-macro-heel-04-1200.webp 1200w, /images/projects/nike-running-shoe-extreme-macro-heel-04-full.jpg 5440w",
    "width": 5440,
    "height": 3060,
    "alt": "Extreme macro of the Nike running shoe heel knit and sculpted midsole."
  },
  {
    "src": "/images/projects/nike-running-shoe-heel-macro-05-full.jpg",
    "srcSet": "/images/projects/nike-running-shoe-heel-macro-05-1200.webp 1200w, /images/projects/nike-running-shoe-heel-macro-05-full.jpg 5440w",
    "width": 5440,
    "height": 3060,
    "alt": "Monochrome heel macro showing the Nike shoe collar, knit and layered midsole."
  }
];

const vanHeusenImages: PortfolioImage[] = [
  {
    "src": "/images/projects/van-heusen-watch-hero-01-full.jpg",
    "srcSet": "/images/projects/van-heusen-watch-hero-01-1200.webp 1200w, /images/projects/van-heusen-watch-hero-01-2560.webp 2560w, /images/projects/van-heusen-watch-hero-01-full.jpg 6320w",
    "width": 6320,
    "height": 3555,
    "alt": "Van Heusen watch hero with a dark dial, warm gold-tone case and brown leather band against black."
  },
  {
    "src": "/images/projects/van-heusen-watch-alternate-hero-02-full.jpg",
    "srcSet": "/images/projects/van-heusen-watch-alternate-hero-02-1200.webp 1200w, /images/projects/van-heusen-watch-alternate-hero-02-2560.webp 2560w, /images/projects/van-heusen-watch-alternate-hero-02-full.jpg 6752w",
    "width": 6752,
    "height": 3798,
    "alt": "Alternate hero of the Van Heusen watch and curved brown leather band in warm directional light."
  },
  {
    "src": "/images/projects/van-heusen-watch-alternate-macro-03-full.jpg",
    "srcSet": "/images/projects/van-heusen-watch-alternate-macro-03-1200.webp 1200w, /images/projects/van-heusen-watch-alternate-macro-03-2560.webp 2560w, /images/projects/van-heusen-watch-alternate-macro-03-full.jpg 5884w",
    "width": 5884,
    "height": 3310,
    "alt": "Close-up of the Van Heusen wordmark, hour markers, subdials and polished case."
  },
  {
    "src": "/images/projects/van-heusen-watch-macro-04-full.jpg",
    "srcSet": "/images/projects/van-heusen-watch-macro-04-1200.webp 1200w, /images/projects/van-heusen-watch-macro-04-2560.webp 2560w, /images/projects/van-heusen-watch-macro-04-full.jpg 5632w",
    "width": 5632,
    "height": 3168,
    "alt": "Macro of the Van Heusen watch dial, hands and warm metallic hour markers."
  }
];

export const projects: Project[] = [
  {
    slug: 'van-heusen-watch', name: 'VAN HEUSEN', brand: 'Watch', tone: 'slate', socialHandle: '',
    services: ['Creative Direction', 'Photography', 'Image Finishing'],
    deliverables: 'Hero · Alternate hero · Alternate macro · Macro',
    cover: vanHeusenImages[0], gallery: vanHeusenImages,
  },
  {
    slug: 'nike-running-shoe', name: 'NIKE', brand: 'Running Shoe', tone: 'slate', socialHandle: '',
    services: ['Creative Direction', 'Photography', 'Image Finishing'],
    deliverables: 'Hero · Macro · Extreme macro · Extreme heel macro · Heel macro',
    cover: nikeImages[0], gallery: nikeImages,
  },
  {
    slug: 'iphone', name: 'iPHONE', brand: 'Apple', tone: 'slate', socialHandle: '',
    services: ['Creative Direction', 'Photography', 'Image Finishing'],
    deliverables: 'Rear hero · Wide hero · Camera macro · Angled detail · Front hero · Front detail',
    cover: iphoneImages[0], gallery: iphoneImages,
  },
  {
    slug: 'grandpa-coles-coin-watch', name: 'MORGAN DOLLAR WATCH', brand: 'Coin Watch',
    tone: 'slate', socialHandle: '', services: ['Creative Direction', 'Photography', 'Image Finishing'],
    deliverables: 'Hero 01 · Slight macro · Alternate hero', cover: coinWatchImages[0], gallery: coinWatchImages,
  },
  {
    slug: 'mt-angel-joint-solution',
    name: 'MT ANGEL',
    brand: 'Joint Solution',
    tone: 'slate',
    socialHandle: '',
    services: ['Creative Direction', 'Photography', 'Image Finishing'],
    deliverables: 'Hero · Slight macro · Macro',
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
