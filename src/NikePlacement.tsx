import { useState } from 'react';
import { projects } from './projectData';
import './mt-angel-placements.css';
import './nike-placements.css';

export type NikeFormat = 'instagram' | 'product' | 'sidebar';
const photographs = projects.find(project => project.slug === 'nike-running-shoe')!.gallery;
const productShots = [0, 3, 2, 1];
const shotNames: Record<number, string> = { 0: 'Shot 01 / Hero', 1: 'Shot 02 / Macro', 2: 'Shot 03 / Extreme macro', 3: 'Shot 04 / Heel detail' };

function Photo({ index, className = '' }: { index: number; className?: string }) {
  const image = photographs[index];
  return <img className={className} src={image.src} srcSet={image.srcSet} sizes="(max-width:700px) 90vw, 700px" width={image.width} height={image.height} alt={image.alt} loading="lazy" decoding="async"/>;
}

function Icon({ name }: { name: 'heart' | 'comment' | 'send' | 'save' | 'home' | 'search' | 'plus' | 'reels' | 'bag' }) {
  const paths = {
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>,
    comment: <path d="M21 11.5a9 9 0 1 0-4.5 7.8L22 21l-1.7-5.5a9 9 0 0 0 .7-4Z"/>,
    send: <path d="m22 2-7 20-4-9-9-4Z M22 2 11 13"/>,
    save: <path d="M5 3h14v19l-7-5-7 5Z"/>,
    home: <path d="m3 10 9-8 9 8v12h-7v-8h-4v8H3Z"/>,
    search: <><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></>,
    plus: <><rect x="3" y="3" width="18" height="18" rx="5"/><path d="M12 7v10M7 12h10"/></>,
    reels: <><rect x="3" y="3" width="18" height="18" rx="4"/><path d="m10 10 6 4-6 4Z M3 8h18 M8 3l3 5 M15 3l3 5"/></>,
    bag: <path d="M5 7h14l1 15H4L5 7Z M8 8V6a4 4 0 0 1 8 0v2"/>,
  };
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}


function Wordmark() { return <div className="ma-wordmark">Nike</div>; }

function InstagramConcept() {
  const [selected, setSelected] = useState(2);
  return <div className="ma-concept nk-concept ma-instagram" aria-label="Nike Instagram post concept">
    <div className="ma-photo-switch" role="group" aria-label="Nike Instagram photograph versions">{[2, 0].map(index => <button type="button" key={index} aria-pressed={selected === index} onClick={() => setSelected(index)}>{shotNames[index]}</button>)}</div>
    <div className="ma-ig-stage"><div className="ma-phone"><div className="ma-phone-screen">
      <div className="ma-phone-notch"/><div className="ma-ig-status"><span>9:41</span><span aria-hidden="true">▴▴▴ &nbsp; ▰</span></div>
      <div className="ma-ig-app"><span>Instagram</span><Icon name="heart"/><Icon name="send"/></div>
      <div className="ma-ig-account"><span className="ma-ig-avatar">N</span><div><b>Nike</b><small>Sponsored</small></div><span className="ma-ig-more">•••</span></div>
      <div className="ma-ig-art" data-shot={selected + 1}><Photo index={selected}/>{selected === 0 ? <span>Nike.<br/>Every detail.</span> : null}</div>
      <div className="ma-ig-shop"><span>Learn more</span><span>›</span></div>
      <div className="ma-ig-actions"><Icon name="heart"/><Icon name="comment"/><Icon name="send"/><Icon name="save"/></div>
      <div className="ma-ig-caption"><p><b>Nike</b> A closer look at Nike.<br/>Form. Texture. Motion.</p><span>Explore Nike.</span></div>
      <div className="ma-ig-comment"><i/>Add a comment…</div><div className="ma-ig-bottom"><Icon name="home"/><Icon name="search"/><Icon name="plus"/><Icon name="reels"/><i/></div><div className="ma-ig-homebar"/>
    </div></div></div><p className="ma-concept-credit">CONCRETE ORBIT — INSTAGRAM CONCEPT</p>
  </div>;
}

function ProductConcept() {
  const [selected, setSelected] = useState(0);
  return <div className="ma-concept nk-concept ma-product" aria-label="Nike product page concept">
    <div className="ma-browser-bar"><span aria-hidden="true">● ● ●</span><span>Nike / Product concept</span><span>↗</span></div>
    <div className="ma-product-nav"><span>Explore</span><Wordmark/><span className="ma-product-utilities"><Icon name="search"/><Icon name="bag"/></span></div>
    <div className="ma-product-crumb">Nike &nbsp; / &nbsp; A closer look</div>
    <div className="ma-product-layout">
      <div className="ma-product-photos"><Photo index={selected} className="ma-product-main-photo"/><div className="ma-product-thumbnails" role="group" aria-label="Nike product page photograph versions">{productShots.map(index => <button type="button" key={index} aria-label={'Show shot ' + String(index + 1).padStart(2, '0')} aria-pressed={selected === index} onClick={() => setSelected(index)}><Photo index={index}/><span>{shotNames[index]}</span></button>)}</div><div className="ma-product-photo-note"><span>Every angle. In focus.</span><span>01 / 04 / 03 / 02</span></div></div>
      <div className="ma-product-info"><p className="ma-product-kicker">Every detail.</p><h4>Nike.</h4><p className="ma-product-tagline">Made for motion.</p><p className="ma-product-description">Sculpted form. Woven texture. A new perspective.<br/>Explore the complete form, then get closer to the details.</p><div className="ma-product-purchase"><span className="ma-product-radio"/><span>Monochrome study</span><small>Four views</small></div><div className="ma-product-buy"><span className="ma-product-cta">Explore Nike <span>→</span></span></div><p className="ma-product-supplement">A product study by Concrete Orbit</p><div className="ma-product-detail"><span>In the details <span>−</span></span><ul><li>Woven upper</li><li>Sculpted midsole</li><li>Swoosh detail</li></ul></div><div className="ma-product-detail"><span>The full picture <span>+</span></span></div></div>
    </div><div className="ma-product-footer"><span>CONCRETE ORBIT — PRODUCT PAGE CONCEPT</span><span>ORIGINAL PHOTOGRAPHS · ILLUSTRATIVE LAYOUT</span></div>
  </div>;
}

function SidebarConcept() {
  return <div className="ma-concept nk-concept ma-sidebar" aria-label="Nike sidebar ad concept"><div className="ma-sidebar-stage"><div className="ma-sidebar-ad"><div className="ma-sidebar-copy"><Wordmark/><h4>Every<br/>detail.</h4><p>Every detail. In focus.</p></div><Photo index={0} className="ma-sidebar-photo"/><div className="ma-sidebar-action"><span>Explore Nike <span>→</span></span><small>A new perspective.</small></div></div></div><p className="ma-concept-credit">CONCRETE ORBIT — DISPLAY AD CONCEPT</p></div>;
}

export default function NikePlacement({ format }: { format: NikeFormat }) {
  if (format === 'instagram') return <InstagramConcept/>;
  if (format === 'product') return <ProductConcept/>;
  return <SidebarConcept/>;
}
