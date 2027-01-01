import type { Project } from './projectData';
import { campaigns } from './Placements';
import './campaign-story.css';
import MtAngelPlacement from './MtAngelPlacement';
import CoinWatchPlacement from './CoinWatchPlacement';
import VanHeusenPlacement from './VanHeusenPlacement';
import IphonePlacement from './IphonePlacement';
import NikePlacement from './NikePlacement';
import PlacementVariants from './PlacementVariants';
import PlacementOptions from './PlacementOptions';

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
    {campaign.examples.map((example, index) => {
      const use = /(?:product|product-page)$/.test(example.id) ? placementUses[1] : /(?:social|instagram)$/.test(example.id) ? placementUses[0] : placementUses[2];
      return <section className="story-group" key={example.id} aria-labelledby={`placement-${example.id}`}>
      <div className="story-source"><div className="story-source-inner">
        <div className="story-source-heading"><span>{String(index + 1).padStart(2, '0')} / {example.title}</span><h2 id={`placement-${example.id}`}>{use.title}</h2></div>
        <p className="story-source-note">{use.detail}</p>
      </div></div>
      <div className="story-uses"><article className={`story-use${example.portrait ? ' story-use-portrait' : ''}`}>
        <div className="story-use-heading"><span>{example.format}</span><h3>{example.title}</h3></div>
        {example.vanHeusenFormat ? <VanHeusenPlacement format={example.vanHeusenFormat}/> : example.nikeFormat ? <NikePlacement format={example.nikeFormat}/> : example.iphoneFormat ? <IphonePlacement format={example.iphoneFormat}/> : example.coinWatchFormat ? <CoinWatchPlacement format={example.coinWatchFormat}/> : example.mtAngelFormat ? <MtAngelPlacement format={example.mtAngelFormat}/> : example.options ? <PlacementOptions brand={campaign.brand} format={example.title} options={example.options}/> : example.variants ? <PlacementVariants id={`${project.slug}-${example.id}`} brand={campaign.brand} variants={example.variants}/> : <img src={example.id === 'imarais-product-page' ? '/images/placements/imarais-product-straight-hero-white-v2-lossless-3600.webp' : `/images/placements/${example.file}-${example.width}.webp`} srcSet={example.id === 'imarais-product-page' || example.fullResolution ? undefined : `/images/placements/${example.file}-800.webp 800w, /images/placements/${example.file}-${example.width}.webp ${example.width}w`} sizes="(max-width: 800px) 90vw, 64vw" width={example.width} height={example.height} alt={`${campaign.brand} ${example.title.toLowerCase()} concept using photography by Concrete Orbit.`} loading="lazy" decoding="async"/>}
      {example.id === 'imarais-product-page' ? <a href="/images/placements/imarais-product-straight-hero-white-v2-lossless-3600.webp" target="_blank" rel="noopener noreferrer" style={{display:'inline-block',marginTop:12,color:'#b6c9d9',fontSize:12}}>Open full-resolution product page ↗</a> : null}</article></div>
    </section>; })}
  </div>;
}
