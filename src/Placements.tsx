import './placements.css';
import MtAngelPlacement from './MtAngelPlacement';
import CoinWatchPlacement from './CoinWatchPlacement';
import VanHeusenPlacement from './VanHeusenPlacement';
import IphonePlacement from './IphonePlacement';
import NikePlacement from './NikePlacement';
import PlacementOptions, { type PlacementOption } from './PlacementOptions';
import PlacementVariants, { type PlacementVariant } from './PlacementVariants';

const examples = [
  {
    "id": "website-banner",
    "file": "trace-banner-slogan-v1-concept",
    "title": "Homepage banner",
    "detail": "An extreme macro becomes the first impression. Copy sits beside the photograph, with a clear path to shop.",
    "width": 1600,
    "height": 930,
    "format": "Website / Desktop"
  },
  {
    "id": "product-page",
    "file": "trace-product-concept",
    "title": "Product page",
    "detail": "The hero leads, with two supporting details below. A complete image set brings consistency to the product page.",
    "width": 1600,
    "height": 1192,
    "format": "E-commerce / Desktop"
  },
  {
    "id": "email",
    "file": "trace-email-slogan-v1-concept",
    "title": "Email campaign",
    "detail": "A short benefits message leads into the macro photograph, followed by a clear shop button and a savings message.",
    "width": 1000,
    "height": 1302,
    "format": "Email / Campaign",
    "portrait": true
  },
  {
    "id": "popup-detail",
    "file": "trace-popup-slogan-v1-concept",
    "title": "Popup / Detail",
    "detail": "The slight macro anchors a promotional popup against a softly blurred website.",
    "width": 1600,
    "height": 940,
    "format": "Website / Alternate crop"
  },
  {
    "id": "social",
    "file": "trace-social-slogan-v1-concept",
    "title": "Instagram ad",
    "detail": "The photograph fills the creative. A short line stays on the image; the rest of the copy lives in the caption.",
    "width": 1000,
    "height": 1100,
    "format": "Social / Mobile",
    "portrait": true
  },
  {
    "id": "trace-wide-popup",
    "file": "trace-wide-popup-v2-concept",
    "title": "Wide website popup",
    "detail": "A wide product photograph pairs with campaign copy, a close control and a clear shop button.",
    "width": 1600,
    "height": 900,
    "format": "Website / Wide popup",
    "portrait": false
  },
  {
    "id": "sidebar",
    "file": "trace-sidebar-slogan-v1-concept",
    "title": "Website sidebar ad",
    "detail": "A vertical layout places the headline above the product and the call to action directly below.",
    "width": 1000,
    "height": 1000,
    "format": "Display / Vertical",
    "portrait": true
  }
];

const seedExamples = [
  {
    "id": "seed-website-banner",
    "file": "seed-banner-slogan-v1-concept",
    "title": "Homepage banner",
    "detail": "A wide stacked hero pairs product photography with a clear headline and a direct path to shop.",
    "width": 1600,
    "height": 900,
    "format": "Website / Desktop",
    "portrait": false
  },
  {
    "id": "seed-product-page",
    "file": "seed-product-tilted-v3-concept",
    "title": "Product page",
    "detail": "The new tilted bottle leads, with the retained packaging and label macros below.",
    "width": 1600,
    "height": 1312,
    "format": "E-commerce / Desktop",
    "portrait": false
  },
  {
    "id": "seed-email",
    "file": "seed-email-slogan-v1-concept",
    "title": "Email campaign",
    "detail": "The box macro anchors a nighttime routine message, followed by a clear shop button.",
    "width": 1000,
    "height": 1307,
    "format": "Email / Campaign",
    "portrait": true
  },
  {
    "id": "seed-popup",
    "file": "seed-popup-slogan-v1-concept",
    "title": "Website popup",
    "detail": "A close crop draws attention to an email signup offer against a softly blurred website.",
    "width": 1600,
    "height": 940,
    "format": "Website / Promotion",
    "portrait": false
  },
  {
    "id": "seed-social",
    "file": "seed-social-macro-v4-concept",
    "title": "Instagram ad",
    "detail": "The color-matched Seed macro fills the Instagram ad frame.",
    "width": 540,
    "height": 1040,
    "format": "Social / Mobile",
    "portrait": true
  },
  {
    "id": "seed-wide-popup",
    "file": "seed-wide-popup-v2-concept",
    "title": "Wide website popup",
    "detail": "A wide product photograph pairs with campaign copy, a close control and a clear shop button.",
    "width": 1600,
    "height": 900,
    "format": "Website / Wide popup",
    "portrait": false
  },
  {
    "id": "seed-sidebar",
    "file": "seed-sidebar-slogan-v1-concept",
    "title": "Website sidebar ad",
    "detail": "A vertical layout places the headline above the tilted bottle and a clear call to action below.",
    "width": 1000,
    "height": 1000,
    "format": "Display / Vertical",
    "portrait": true
  }
];

const neuroExamples = [
  {
    "id": "neuro-banner",
    "file": "neuro-banner-premium-v4-concept",
    "title": "Homepage banner",
    "detail": "The tilted billboard photograph pairs with copy in its open space, a white sale strip and dark-purple framing.",
    "width": 1600,
    "height": 1000,
    "format": "Website / Desktop",
    "portrait": false
  },
  {
    "id": "neuro-product",
    "file": "neuro-product-crop-v6-concept",
    "title": "Product page",
    "detail": "The tilted hero leads, with the upper packaging macro and bottom label macro as the two supporting photographs.",
    "width": 1600,
    "height": 1093,
    "format": "E-commerce / Desktop",
    "portrait": false
  },
  {
    "id": "neuro-email",
    "file": "neuro-email-premium-v4-concept",
    "title": "Email campaign",
    "detail": "The extreme macro is cropped at the bottom for a tighter email image.",
    "width": 1000,
    "height": 1346,
    "format": "Email / Campaign",
    "portrait": true
  },
  {
    "id": "neuro-popup",
    "file": "neuro-popup-premium-v4-concept",
    "title": "Website popup",
    "detail": "The upright hero is scaled to fill the promotional popup panel.",
    "width": 1600,
    "height": 940,
    "format": "Website / Promotion",
    "portrait": false
  },
  {
    "id": "neuro-instagram",
    "file": "neuro-social-premium-v4-concept",
    "title": "Instagram ad",
    "detail": "The extreme macro fills the social post.",
    "width": 540,
    "height": 1040,
    "format": "Social / Mobile",
    "portrait": true
  },
  {
    "id": "neuro-billboard",
    "file": "neuro-billboard-premium-v4-concept",
    "title": "Billboard",
    "detail": "The tilted product sits beside a short headline in the supplied billboard frame.",
    "width": 1600,
    "height": 955,
    "format": "Out of home / Wide",
    "portrait": false
  },
  {
    "id": "neuro-sidebar",
    "file": "neuro-sidebar-campaign-v5-concept",
    "title": "Website sidebar ad",
    "detail": "The tilted hero anchors a vertical display ad.",
    "width": 1000,
    "height": 1000,
    "format": "Display / Vertical",
    "portrait": true
  }
];

const hokaExamples = [
  {
    "id": "hoka-banner",
    "file": "hoka-banner-concept-v1",
    "title": "Homepage banner",
    "detail": "A full-bleed macro occupies the right side, with black copy space on the left.",
    "width": 1600,
    "height": 800,
    "format": "Website / Desktop",
    "portrait": false
  },
  {
    "id": "hoka-product",
    "file": "hoka-product-mockup-v1",
    "title": "Product page",
    "detail": "The front hero leads a product page with supporting upper, heel and outsole details.",
    "width": 1600,
    "height": 1050,
    "format": "E-commerce / Desktop",
    "portrait": false
  },
  {
    "id": "hoka-email",
    "file": "hoka-email-concept-v1",
    "title": "Email campaign",
    "detail": "The product macro anchors a branded email with a lavender call to action.",
    "width": 1000,
    "height": 1280,
    "format": "Email / Campaign",
    "portrait": true
  },
  {
    "id": "hoka-popup",
    "file": "hoka-popup-wide-concept-v1",
    "title": "Wide website popup",
    "detail": "A wide hero crop pairs with a bold headline and lavender shop button.",
    "width": 1600,
    "height": 900,
    "format": "Website / Wide popup",
    "portrait": false
  },
  {
    "id": "hoka-social",
    "file": "hoka-social-concept-v2",
    "title": "Instagram ad",
    "detail": "The macro fills the creative inside a phone mockup with corrected proportions.",
    "width": 540,
    "height": 1040,
    "format": "Social / Mobile",
    "portrait": true
  },
  {
    "id": "hoka-sidebar",
    "file": "hoka-sidebar-concept-v1",
    "title": "Website sidebar ad",
    "detail": "The headline and call to action sit above the supplied portrait hero.",
    "width": 600,
    "height": 1000,
    "format": "Display / Vertical",
    "portrait": true
  }
];

type PlacementExample = {
  id: string; file: string; title: string; detail: string;
  width: number; height: number; format: string; portrait?: boolean; vanHeusenFormat?: 'instagram' | 'product' | 'sidebar'; nikeFormat?: 'instagram' | 'product' | 'sidebar'; iphoneFormat?: 'instagram' | 'product' | 'sidebar'; coinWatchFormat?: 'instagram' | 'product' | 'sidebar'; mtAngelFormat?: 'instagram' | 'product' | 'sidebar'; variants?: PlacementVariant[]; fullResolution?: boolean; options?: PlacementOption[];
};

const nikeExamples: PlacementExample[] = [
  { id: 'nike-instagram', file: '', title: 'Instagram ad', detail: 'Shot 03 fills the social post, with a switch to Shot 01.', width: 1000, height: 1200, format: 'Paid social / Instagram', portrait: true, nikeFormat: 'instagram' },
  { id: 'nike-product-page', file: '', title: 'Product page', detail: 'Explore shots 01, 04, 03 and 02 in an interactive product gallery.', width: 1600, height: 1080, format: 'E-commerce / Product detail', nikeFormat: 'product' },
  { id: 'nike-sidebar', file: '', title: 'Display / retargeting ad', detail: 'Shot 01 fills a 9:16 photograph within the sidebar ad.', width: 1000, height: 1000, format: 'Display / Retargeting concept', portrait: true, nikeFormat: 'sidebar' },
];

const iphoneExamples: PlacementExample[] = [
  { id: 'iphone-instagram', file: '', title: 'Instagram ad', detail: 'Shot 03 fills the social post, with a switch to Shot 01.', width: 1000, height: 1200, format: 'Paid social / Instagram', portrait: true, iphoneFormat: 'instagram' },
  { id: 'iphone-product-page', file: '', title: 'Product page', detail: 'Explore shots 01, 04, 03 and 02 in an interactive product gallery.', width: 1600, height: 1080, format: 'E-commerce / Product detail', iphoneFormat: 'product' },
  { id: 'iphone-sidebar', file: '', title: 'Display / retargeting ad', detail: 'Shot 01 fills a 9:16 photograph within the sidebar ad.', width: 1000, height: 1000, format: 'Display / Retargeting concept', portrait: true, iphoneFormat: 'sidebar' },
];

const vanHeusenExamples: PlacementExample[] = [
  { id: 'van-heusen-instagram', file: '', title: 'Instagram ad', detail: 'The alternate macro fills an Instagram creative with a short detail-led headline.', width: 1000, height: 1200, format: 'Paid social / Instagram', portrait: true, vanHeusenFormat: 'instagram' },
  { id: 'van-heusen-product-page', file: '', title: 'Product page', detail: 'Hero 01 leads an interactive gallery with all four campaign photographs.', width: 1600, height: 1080, format: 'E-commerce / Product detail', vanHeusenFormat: 'product' },
  { id: 'van-heusen-sidebar', file: '', title: 'Display / retargeting ad', detail: 'Hero 01 anchors a warm, restrained display ad with a detail-led headline.', width: 1000, height: 1000, format: 'Display / Retargeting concept', portrait: true, vanHeusenFormat: 'sidebar' },
];

const coinWatchExamples: PlacementExample[] = [
  { id: 'coin-watch-instagram', file: '', title: 'Instagram ad', detail: 'The slight macro brings the sculpted dial into focus in an Instagram post.', width: 1000, height: 1200, format: 'Paid social / Instagram', portrait: true, coinWatchFormat: 'instagram' },
  { id: 'coin-watch-product-page', file: '', title: 'Product page', detail: 'Switch between Hero 01, the slight macro and alternate hero in a warm, restrained product layout.', width: 1600, height: 1080, format: 'E-commerce / Product detail', coinWatchFormat: 'product' },
  { id: 'coin-watch-sidebar', file: '', title: 'Display / retargeting ad', detail: 'Hero 01 anchors a vertical display ad with a story-led headline.', width: 1000, height: 1000, format: 'Display / Retargeting concept', portrait: true, coinWatchFormat: 'sidebar' },
];

const mtAngelExamples: PlacementExample[] = [{
  id: 'mt-angel-instagram', file: '', title: 'Instagram ad',
  detail: 'Three original photographs in a familiar Instagram frame, with image-led creative and a short caption.',
  width: 1000, height: 1200, format: 'Paid social / Instagram', portrait: true, mtAngelFormat: 'instagram',
}, {
  id: 'mt-angel-product-page', file: '', title: 'Product page',
  detail: 'The hero and two detail photographs sit alongside a product page styled with the bottle’s light geometric lettering and blue accents.',
  width: 1600, height: 1080, format: 'E-commerce / Product detail', portrait: false, mtAngelFormat: 'product',
}, {
  id: 'mt-angel-sidebar', file: '', title: 'Display / retargeting ad',
  detail: 'A vertical ad pairs Joint Solution photography with bottle-inspired typography and a direct invitation to explore the formula.',
  width: 1000, height: 1000, format: 'Display / Retargeting concept', portrait: true, mtAngelFormat: 'sidebar',
}];

const hermesExamples: PlacementExample[] = [{
  id: 'hermes-product-page',
  file: 'hermes-product-macro-v1-concept',
  title: 'Product page',
  detail: 'The bracelet macro leads one continuous black product page with white typography and a clear purchase area.',
  width: 1600,
  height: 1563,
  format: 'E-commerce / Product detail',
  portrait: false,
}, {
  id: 'hermes-instagram',
  file: 'hermes-instagram-hero-v2-sharp-concept',
  title: 'Instagram ads',
  detail: 'Three bracelet angles in the same Instagram ad: hero, slight macro and macro.',
  width: 1620,
  height: 3120,
  format: 'Paid social / Instagram',
  options: [
    { label: 'Hero', file: 'hermes-instagram-hero-v2-sharp-concept', width: 1620, height: 3120 },
    { label: 'Slight macro', file: 'hermes-instagram-slight-macro-v2-sharp-concept', width: 1620, height: 3120 },
    { label: 'Macro', file: 'hermes-instagram-macro-v2-sharp-concept', width: 1620, height: 3120 },
  ],
}, {
  id: 'hermes-sidebar',
  file: 'hermes-sidebar-hero-v1-concept',
  title: 'Sidebar ads',
  detail: 'Hero, slight macro and macro options beneath bold Hermès lettering and above a focused shop call to action.',
  width: 1200,
  height: 2200,
  format: 'Display / Retargeting concept',
  options: [
    { label: 'Hero', file: 'hermes-sidebar-hero-v1-concept', width: 1200, height: 2200 },
    { label: 'Slight macro', file: 'hermes-sidebar-slight-macro-v1-concept', width: 1200, height: 2200 },
    { label: 'Macro', file: 'hermes-sidebar-macro-v1-concept', width: 1200, height: 2200 },
  ],
}];

const imaraisExamples: PlacementExample[] = [{
  id: 'imarais-product-page',
  file: 'imarais-product-straight-hero-white-v1-concept',
  title: 'Product page',
  detail: 'The straight hero anchors a three-column product page with a light background, product details and a clear purchase area.',
  width: 3600,
  height: 2080,
  format: 'E-commerce / Product detail',
  portrait: false,
}, {
  id: 'imarais-instagram',
  file: 'imarais-instagram-hero-v1-concept',
  title: 'Instagram ads',
  detail: 'The RISE hero and macro photographs in matching Instagram ads with a focused shop call to action.',
  width: 1620,
  height: 3120,
  format: 'Paid social / Instagram',
  options: [
    { label: 'Hero', file: 'imarais-instagram-hero-v1-concept', width: 1620, height: 3120 },
    { label: 'Macro', file: 'imarais-instagram-macro-v1-concept', width: 1620, height: 3120 },
  ],
}, {
  id: 'imarais-sidebar',
  file: 'imarais-sidebar-hermes-format-v1-concept',
  title: 'Sidebar ads',
  detail: 'Hero and macro options beneath bold IMARAIS lettering, with a white-outlined shop button against black.',
  width: 1200,
  height: 2200,
  format: 'Display / Retargeting concept',
  options: [
    { label: 'Hero', file: 'imarais-sidebar-hermes-format-v1-concept', width: 1200, height: 2200 },
    { label: 'Macro', file: 'imarais-sidebar-macro-v1-concept', width: 1200, height: 2200 },
  ],
}];

const kinuExamples: PlacementExample[] = [
  {
    "id": "kinu-product-page",
    "file": "kinu-corrected-product-hero-20261210",
    "title": "Product page",
    "detail": "The finalized hero anchors the product page.",
    "width": 3600,
    "height": 2080,
    "format": "E-commerce / Product detail",
    "fullResolution": true
  },
  {
    "id": "kinu-instagram",
    "file": "kinu-corrected-instagram-hero-20261210",
    "title": "Instagram ads",
    "detail": "Three image options for a paid Instagram ad: hero, dial macro and logo macro.",
    "width": 1620,
    "height": 3120,
    "format": "Paid advertising / Instagram",
    "options": [
      {
        "label": "Hero",
        "file": "kinu-corrected-instagram-hero-20261210",
        "width": 1620,
        "height": 3120
      },
      {
        "label": "Dial macro",
        "file": "kinu-grouped-instagram-dial-edge-preview",
        "width": 1620,
        "height": 3120
      },
      {
        "label": "Logo macro",
        "file": "kinu-grouped-instagram-logo-preview",
        "width": 1620,
        "height": 3120
      }
    ]
  },
  {
    "id": "kinu-sidebar",
    "file": "kinu-corrected-sidebar-hero-20261210",
    "title": "Sidebar ads",
    "detail": "Three sidebar ad options with “Precision in the details.” and a clear path to explore the M47.",
    "width": 2000,
    "height": 2000,
    "format": "Display advertising / Sidebar",
    "options": [
      {
        "label": "Hero",
        "file": "kinu-corrected-sidebar-hero-20261210",
        "width": 2000,
        "height": 2000
      },
      {
        "label": "Dial macro",
        "file": "kinu-grouped-sidebar-dial-preview",
        "width": 2000,
        "height": 2000
      },
      {
        "label": "Logo macro",
        "file": "kinu-grouped-sidebar-logo-preview",
        "width": 2000,
        "height": 2000
      }
    ]
  }
];

function coreExamples(items: PlacementExample[]): PlacementExample[] {
  const formats = [
    { matches: /(?:social|instagram)$/, title: 'Instagram ad', format: 'Paid social / Instagram', detail: 'Campaign photography adapted for an Instagram ad with a focused message and a clear next step.' },
    { matches: /(?:product|product-page)$/, title: 'Product page', format: 'E-commerce / Product detail', detail: 'Product photography shown alongside product information and a clear purchase area.' },
    { matches: /sidebar$/, title: 'Display / retargeting ad', format: 'Display / Retargeting concept', detail: 'A compact display ad pairs the product photograph with a headline and a call to action.' },
  ];
  return formats.map(({ matches, ...labels }) => {
    const example = items.find(item => matches.test(item.id));
    if (!example) throw new Error(`Missing placement: ${labels.title}`);
    return { ...example, ...labels };
  });
}

export const campaigns = [
  { id: 'nike', brand: 'Nike', product: 'Running Shoe', href: '/work/nike-running-shoe', examples: nikeExamples },
  { id: 'iphone', brand: 'iPhone', product: 'Apple', href: '/work/iphone', examples: iphoneExamples },
  { id: 'van-heusen', brand: 'Van Heusen', product: 'Watch', href: '/work/van-heusen-watch', examples: vanHeusenExamples },
  { id: 'coin-watch', brand: 'Morgan Dollar Watch', product: 'Coin Watch', href: '/work/grandpa-coles-coin-watch', examples: coinWatchExamples },
  { id: 'mt-angel', brand: 'MT ANGEL', product: 'Joint Solution', href: '/work/mt-angel-joint-solution', examples: mtAngelExamples },
  { id: 'trace', brand: 'Trace', product: 'Magnesium Glycinate', href: '/work/trace-magnesium-glycinate', examples },
  { id: 'neuro', brand: 'Neuro', product: 'Sleep & Recharge', href: '/work/neuro-sleep-recharge', examples: neuroExamples },
  { id: 'seed', brand: 'Seed', product: 'PM-02™ Sleep + Restore', href: '/work/seed-pm02-sleep-restore', examples: seedExamples },
  { id: 'hoka', brand: 'HOKA', product: 'ORA Recovery Slide', href: '/work/hoka-ora-recovery-slides', examples: hokaExamples },
].map(campaign => ({ ...campaign, examples: coreExamples(campaign.examples) })).concat([
  { id: 'hermes', brand: 'Hermès', product: 'Click HH Bracelet', href: '/work/hermes-bracelet', examples: hermesExamples },
  { id: 'imarais', brand: 'IMARAIS', product: 'RISE / Lash & Brow Care Gummies', href: '/work/imarais-rise', examples: imaraisExamples },
  { id: 'kinu', brand: 'KINU', product: 'M47 / Hand Grinder', href: '/work/kinu-m47', examples: kinuExamples },
]);

export default function Placements() {
  return <div className="placements-page">
    <h1 className="sr-only">Photography placements</h1>
    <nav className="placements-campaign-nav" aria-label="Placement campaigns"><a href="#nike">Nike ↘</a><a href="#iphone">iPhone ↘</a><a href="#coin-watch">Coin Watch ↘</a><a href="#van-heusen">Van Heusen ↘</a><a href="#mt-angel">MT ANGEL ↘</a><a href="#trace">Trace ↘</a><a href="#seed">Seed ↘</a><a href="#neuro">Neuro ↘</a><a href="#hoka">HOKA ↘</a><a href="#hermes">Hermès ↘</a><a href="#imarais">IMARAIS ↘</a><a href="#kinu">KINU</a></nav>
    {campaigns.map(campaign => <section id={campaign.id} key={campaign.id} className="placements-campaign" aria-labelledby={`${campaign.id}-heading`}>
      <div className="placements-brand-row"><div><h2 id={`${campaign.id}-heading`}>{campaign.brand.toUpperCase()} / PLACEMENTS</h2><p>{campaign.product}</p></div><p className="placements-disclosure">Concept designs by Concrete Orbit. Illustrative uses, offers and pricing.</p></div>
      <nav className="placements-jump" aria-label={`${campaign.brand} placement formats`}>{campaign.examples.map((example, index) => <a key={example.id} href={`#${example.id}`}>{example.title}</a>)}</nav>
      <div className="placements-examples">{campaign.examples.map((example, index) => <article id={example.id} className={`placement-example${example.portrait ? ' placement-portrait' : ''}`} key={example.id}>
        <div className="placement-heading"><span className="placement-number">{String(index + 1).padStart(2, '0')}</span><div><span className="placement-format">{example.format}</span><h3>{example.title}</h3></div><p>{example.detail}</p></div>
        <div className="placement-preview">
          {example.vanHeusenFormat ? <VanHeusenPlacement format={example.vanHeusenFormat}/> : example.nikeFormat ? <NikePlacement format={example.nikeFormat}/> : example.iphoneFormat ? <IphonePlacement format={example.iphoneFormat}/> : example.coinWatchFormat ? <CoinWatchPlacement format={example.coinWatchFormat}/> : example.mtAngelFormat ? <MtAngelPlacement format={example.mtAngelFormat}/> : example.options ? <PlacementOptions brand={campaign.brand} format={example.title} options={example.options}/> : example.variants ? <PlacementVariants id={example.id} brand={campaign.brand} variants={example.variants}/> : <img src={example.id === 'imarais-product-page' ? '/images/placements/imarais-product-straight-hero-white-v2-lossless-3600.webp' : `/images/placements/${example.file}-${example.width}.webp`} srcSet={example.id === 'imarais-product-page' || example.fullResolution ? undefined : `/images/placements/${example.file}-800.webp 800w, /images/placements/${example.file}-${example.width}.webp ${example.width}w`} sizes={example.portrait ? '(max-width:700px) 100vw, 700px' : '95vw'} width={example.width} height={example.height} alt={`${campaign.brand} ${campaign.product} ${example.title.toLowerCase()} concept using photography by Concrete Orbit.`} loading={index === 0 ? 'eager' : 'lazy'} decoding="async"/>}
        </div>
      </article>)}</div>
      <div className="placements-end"><p>One campaign. Multiple points of connection.</p><a href={campaign.href}>Explore the original photographs ↗</a></div>
    </section>)}

  </div>;
}
