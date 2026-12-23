import { useState } from 'react';
import { projects } from './projectData';
import './mt-angel-placements.css';

export type MtAngelFormat = 'instagram' | 'product' | 'sidebar';
const photographs = projects.find(project => project.slug === 'mt-angel-joint-solution')!.gallery;
const photoNames = ['Hero', 'Slight macro', 'Macro'];

function Photo({ index, className = '' }: { index: number; className?: string }) {
  const image = photographs[index];
  return <img className={className} src={image.src} width={image.width} height={image.height} alt={image.alt} loading="lazy" decoding="async"/>;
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

function Wordmark() {
  return <div className="ma-wordmark">MT. ANGEL<span>VITAMINS</span></div>;
}

function InstagramConcept() {
  const [selected, setSelected] = useState(1);
  return <div className="ma-concept ma-instagram" aria-label="Mt. Angel Vitamins Instagram ad concepts">
    <div className="ma-photo-switch" role="group" aria-label="Instagram photograph versions">{photoNames.map((name, index) => <button type="button" key={name} aria-pressed={selected === index} onClick={() => setSelected(index)}>{name}</button>)}</div>
    <div className="ma-ig-stage"><div className="ma-phone"><div className="ma-phone-screen">
      <div className="ma-phone-notch"/>
      <div className="ma-ig-status"><span>9:41</span><span aria-hidden="true">▴▴▴ &nbsp; ▰</span></div>
      <div className="ma-ig-app"><span>Instagram</span><Icon name="heart"/><Icon name="send"/></div>
      <div className="ma-ig-account"><span className="ma-ig-avatar">MA</span><div><b>Mt. Angel Vitamins</b><small>Sponsored</small></div><span className="ma-ig-more">•••</span></div>
      <div className={`ma-ig-art ma-ig-art-${selected}`}><Photo index={selected}/><span>PURPOSEFULLY FORMULATED.</span></div>
      <div className="ma-ig-shop"><span>Shop now</span><span>›</span></div>
      <div className="ma-ig-actions"><Icon name="heart"/><Icon name="comment"/><Icon name="send"/><Icon name="save"/></div>
      <div className="ma-ig-caption"><p><b>Mt. Angel Vitamins</b> Purposefully formulated.<br/>Take a closer look at Joint Solution.</p><span>Discover the formula.</span></div>
      <div className="ma-ig-comment"><i/>Add a comment…</div>
      <div className="ma-ig-bottom"><Icon name="home"/><Icon name="search"/><Icon name="plus"/><Icon name="reels"/><i/></div>
      <div className="ma-ig-homebar"/>
    </div></div></div>
    <p className="ma-concept-credit">CONCRETE ORBIT — INSTAGRAM AD CONCEPT</p>
  </div>;
}

function ProductConcept() {
  const [selected, setSelected] = useState(0);
  return <div className="ma-concept ma-product" aria-label="Mt. Angel Joint Solution product page concept">
    <div className="ma-browser-bar"><span aria-hidden="true">● ● ●</span><span>mtangelvitamins.com / Joint Solution</span><span>↗</span></div>
    <div className="ma-product-nav"><span>SHOP</span><Wordmark/><span className="ma-product-utilities"><Icon name="search"/><Icon name="bag"/></span></div>
    <div className="ma-product-crumb">SHOP &nbsp; / &nbsp; JOINT SOLUTION</div>
    <div className="ma-product-layout">
      <div className="ma-product-photos"><Photo index={selected} className="ma-product-main-photo"/><div className="ma-product-thumbnails" role="group" aria-label="Product page photograph versions">{photoNames.map((name, index) => <button key={name} type="button" aria-label={`Show ${name.toLowerCase()} photograph`} aria-pressed={selected === index} onClick={() => setSelected(index)}><Photo index={index}/><span>{name}</span></button>)}</div><div className="ma-product-photo-note"><span>THE FORMULA. IN FOCUS.</span><span>01 — 03</span></div></div>
      <div className="ma-product-info"><p className="ma-product-kicker">MT. ANGEL VITAMINS</p><h4>JOINT<br/>SOLUTION<sup>™</sup></h4><p className="ma-product-tagline">PURPOSEFULLY FORMULATED.</p><p className="ma-product-description">Glucosamine, Boswellia serrata and Curcumin C3 Complex®.<br/>A closer look at the ingredients on the label.</p><div className="ma-product-purchase"><span className="ma-product-radio"/><span>JOINT SOLUTION</span><small>60 CAPSULES</small></div><div className="ma-product-buy"><span className="ma-product-quantity">− &nbsp; 1 &nbsp; +</span><span className="ma-product-cta">ADD TO CART <span>→</span></span></div><p className="ma-product-supplement">DIETARY SUPPLEMENT</p><div className="ma-product-detail"><span>FEATURED INGREDIENTS <span>−</span></span><ul><li>GLUCOSAMINE</li><li>BOSWELLIA SERRATA</li><li>CURCUMIN C3 COMPLEX®</li></ul></div><div className="ma-product-detail"><span>SUPPLEMENT FACTS <span>+</span></span></div><div className="ma-product-detail"><span>THE MT. ANGEL STORY <span>+</span></span></div></div>
    </div>
    <div className="ma-product-footer"><span>CONCRETE ORBIT — PRODUCT PAGE CONCEPT</span><span>ORIGINAL PHOTOGRAPHS · ILLUSTRATIVE LAYOUT</span></div>
  </div>;
}

function SidebarConcept() {
  return <div className="ma-concept ma-sidebar" aria-label="Mt. Angel Joint Solution display and retargeting ad concept"><div className="ma-sidebar-stage"><div className="ma-sidebar-ad"><div className="ma-sidebar-copy"><Wordmark/><h4>PURPOSEFULLY<br/>FORMULATED.</h4><p>JOINT SOLUTION<sup>™</sup></p></div><Photo index={0} className="ma-sidebar-photo"/><div className="ma-sidebar-action"><span>EXPLORE THE FORMULA <span>→</span></span><small>MT. ANGEL VITAMINS</small></div></div></div><p className="ma-concept-credit">CONCRETE ORBIT — DISPLAY AD CONCEPT</p></div>;
}

export default function MtAngelPlacement({ format }: { format: MtAngelFormat }) {
  if (format === 'instagram') return <InstagramConcept/>;
  if (format === 'product') return <ProductConcept/>;
  return <SidebarConcept/>;
}
