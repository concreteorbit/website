import { useState } from 'react';
import './placement-variants.css';

export type PlacementVariant = { label: string; file: string; width: number; height: number };

export default function PlacementVariants({ id, brand, variants }: { id: string; brand: string; variants: PlacementVariant[] }) {
  const [selected, setSelected] = useState(0);
  const variant = variants[selected];
  return <div className="placement-variants">
    <div className="placement-variant-options" role="group" aria-label={`${brand} product page image versions`}>
      {variants.map((item, index) => <button type="button" key={item.file} aria-pressed={index === selected} aria-controls={`${id}-preview`} onClick={() => setSelected(index)}>{item.label}</button>)}
    </div>
    <img id={`${id}-preview`} key={variant.file} src={`/images/placements/${variant.file}-${variant.width}.webp`} srcSet={`/images/placements/${variant.file}-800.webp 800w, /images/placements/${variant.file}-${variant.width}.webp ${variant.width}w`} sizes="(max-width:800px) 90vw, 95vw" width={variant.width} height={variant.height} alt={`${brand} product page concept with the ${variant.label.toLowerCase()} photograph and continuous product details below.`} decoding="async"/>
  </div>;
}
