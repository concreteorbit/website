import type { PortfolioImage, Project } from './projectData';

export function campaignShowcaseImages(project: Project): PortfolioImage[] {
  if (project.slug === 'mt-angel-joint-solution') return project.gallery;
  const images = project.gallery.filter(image => !/(?:hero-copy|copy-space|copyspace)/i.test(image.src));
  if (project.slug === 'playstation-5') {
    return [images[1], images[2], images[0]];
  }
  if (project.slug === 'trace-magnesium-glycinate' || project.slug === 'xbox-elite-controller') {
    const [signature, slight, macro, hero] = images;
    return [signature, slight, hero, macro].filter((image): image is PortfolioImage => Boolean(image));
  }
  return images;
}

export function campaignImageRows(images: PortfolioImage[]): PortfolioImage[][] {
  const rows: PortfolioImage[][] = [];
  for (let index = 1; index < images.length; index += 2) rows.push(images.slice(index, index + 2));
  return rows;
}
