import { projects, type PortfolioImage } from './projectData';

type HomepageSelection = {
  slug: string;
  title: string;
  subtitle: string;
  size: string;
  alt: string;
  imageIndex?: number;
  image?: PortfolioImage;
  stateLabel?: string;
};

// Featured campaigns lead; the remaining work forms the compact grid.
const homepageSelections: HomepageSelection[] = [
  { slug: 'nike-running-shoe', title: 'NIKE', subtitle: 'Running Shoe / Product Study', size: 'feature', alt: 'Monochrome Nike running shoe hero against black.', stateLabel: 'HERO 01' },
  { slug: 'iphone', title: 'iPHONE', subtitle: 'Apple / Product Study', size: 'feature', alt: 'Rear hero of a blue iPhone in cool directional light against black.', stateLabel: 'HERO 01' },
  { slug: 'grandpa-coles-coin-watch', title: 'MORGAN DOLLAR WATCH', subtitle: 'Coin Watch', size: 'feature', alt: 'Morgan dollar coin watch in warm directional light against black.', stateLabel: 'HERO 01' },
  { slug: 'kinu-m47', title: 'KINU M47', subtitle: 'Hand Grinder', size: 'feature', alt: 'Extreme macro of the printed KINU wordmark and emblem on brushed steel.', imageIndex: 1, stateLabel: 'LOGO MACRO' },
  { slug: 'mt-angel-joint-solution', title: 'MT ANGEL', subtitle: 'Joint Solution', size: 'feature', alt: 'Mt. Angel Joint Solution bottle in cool directional light against black.', stateLabel: 'HERO' },
  { slug: 'imarais-rise', title: 'IMARAIS', subtitle: 'RISE / IMARAIS BEAUTY', size: 'feature', alt: 'Macro photograph of the IMARAIS BEAUTY RISE pouch in deep red light.', stateLabel: 'MACRO' },
  { slug: 'trace-magnesium-glycinate', title: 'TRACE MINERALS', subtitle: 'Magnesium Glycinate', size: 'feature', alt: 'Extreme macro of the Trace Magnesium Glycinate label and ribbed cap in electric blue light.', imageIndex: 0, stateLabel: 'EXTREME MACRO' },
  { slug: 'hermes-bracelet', title: 'HERMÈS', subtitle: 'Click HH Bracelet', size: 'feature', alt: 'Macro photograph of the brushed H clasp and patterned Hermes bracelet against black.', stateLabel: 'MACRO' },
];

export const selectedWork = homepageSelections.map(selection => {
  const project = projects.find(project => project.slug === selection.slug)!;
  const image = selection.image ?? project.gallery[selection.imageIndex ?? 0];
  return {
    ...selection,
    project,
    images: [{ ...image, alt: selection.alt }] as PortfolioImage[],
  };
});
