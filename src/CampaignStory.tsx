import type { Project } from './projectData';
import { campaigns } from './Placements';
import './campaign-story.css';
import PlacementVariants from './PlacementVariants';

const placementUses = [
  { title: 'Introduce the product.', detail: 'Campaign photography adapted for an Instagram ad, with a focused message and a clear next step.' },
  { title: 'Support the purchase.', detail: 'Hero and detail photographs brought together on a product page, alongside product information and the purchase area.' },
  { title: 'Bring the product back into view.', detail: 'A compact display ad that pairs the product photograph with a headline and a call to action.' },
];

export default function CampaignStory({ project }: { project: Project }) {
  const campaign = campaigns.find(item => item.href === `/work/${project.slug}`);
  if (!campaign) return null;
  return <div className="campaign-story">
    <div className="story-intro"><p>Campaign placements</p><span>Concept designs by Concrete Orbit. Illustrative uses, offers and pricing.</span></div>
    {campaign.examples.map((example, index) => <section className="story-group" key={example.id} aria-labelledby={`placement-${example.id}`}>
      <div className="story-source"><div className="story-source-inner">
        <div className="story-source-heading"><span>{String(index + 1).padStart(2, '0')} / {example.title}</span><h2 id={`placement-${example.id}`}>{placementUses[index].title}</h2></div>
        <p className="story-source-note">{placementUses[index].detail}</p>
      </div></div>
      <div className="story-uses"><article className={`story-use${example.portrait ? ' story-use-portrait' : ''}`}>
        <div className="story-use-heading"><span>{example.format}</span><h3>{example.title}</h3></div>
        {example.variants ? <PlacementVariants id={`${project.slug}-${example.id}`} brand={campaign.brand} variants={example.variants}/> : <img src={`/images/placements/${example.file}-${example.width}.webp`} srcSet={`/images/placements/${example.file}-800.webp 800w, /images/placements/${example.file}-${example.width}.webp ${example.width}w`} sizes="(max-width: 800px) 90vw, 64vw" width={example.width} height={example.height} alt={`${campaign.brand} ${example.title.toLowerCase()} concept using photography by Concrete Orbit.`} loading="lazy" decoding="async"/>}
      </article></div>
    </section>)}
  </div>;
}
