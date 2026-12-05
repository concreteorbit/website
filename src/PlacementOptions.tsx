import './placement-options.css';

export type PlacementOption = { label: string; file: string; width: number; height: number };

export default function PlacementOptions({ brand, format, options }: { brand: string; format: string; options: PlacementOption[] }) {
  return <div className={`placement-options${options.length === 2 ? ' placement-options-two' : ''}`}>{options.map(option => <figure className="placement-option" key={option.file}>
    <figcaption>{option.label}</figcaption>
    <a href={`/images/placements/${option.file}-${option.width}.webp`} target="_blank" rel="noopener noreferrer" aria-label={`Open ${brand} ${format}, ${option.label}, full size`}>
      <img src={`/images/placements/${option.file}-${option.width}.webp`} srcSet={`/images/placements/${option.file}-800.webp 800w, /images/placements/${option.file}-${option.width}.webp ${option.width}w`} sizes={`(max-width: 1100px) 90vw, ${options.length === 2 ? '45vw' : '30vw'}`} width={option.width} height={option.height} alt={`${brand} ${format} concept using the ${option.label.toLowerCase()} photograph.`} loading="lazy" decoding="async"/>
    </a>
  </figure>)}</div>;
}
