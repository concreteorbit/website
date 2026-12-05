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
  { slug: 'imarais-rise', title: 'IMARAIS', subtitle: 'RISE / IMARAIS BEAUTY', size: 'feature', alt: 'Macro photograph of the IMARAIS BEAUTY RISE pouch in deep red light.', stateLabel: 'MACRO' },
  { slug: 'hermes-bracelet', title: 'HERMÈS', subtitle: 'Click HH Bracelet', size: 'feature', alt: 'Macro photograph of the brushed H clasp and patterned Hermes bracelet against black.', stateLabel: 'MACRO' },
  { slug: 'playstation-5', title: 'PLAYSTATION 5', subtitle: 'Console', size: 'feature', alt: 'Close view of the PlayStation emblem cut into the textured console panel.', imageIndex: 1, stateLabel: 'CONSOLE MACRO' },
  { slug: 'kinu-m47', title: 'KINU M47', subtitle: 'Hand Grinder', size: 'feature', alt: 'Lower macro photograph of the KINU logo and brushed steel grinder body against black.', image: {"src":"/images/projects/kinu-m47-home-lower-macro-cropped-3840.webp","srcSet":"/images/projects/kinu-m47-home-lower-macro-cropped-1200.webp 1200w, /images/projects/kinu-m47-home-lower-macro-cropped-2560.webp 2560w, /images/projects/kinu-m47-home-lower-macro-cropped-3840.webp 3840w","width":3840,"height":1882,"alt":"Tightly cropped macro of the KINU logo and brushed steel grinder body."}, stateLabel: 'MACRO' },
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
