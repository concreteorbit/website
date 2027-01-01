import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { projects } from './projectData';
import type { PortfolioImage, Project } from './projectData';
import './styles.css';
import { selectedWork } from './selectedWork';
import Placements from './Placements';
import CampaignStory from './CampaignStory';
import CampaignPending from './CampaignPending';
import { campaignShowcaseImages, campaignImageRows } from './campaignLayout';

function Orbit({ className = '' }: { className?: string }) { return <svg className={className} viewBox="0 0 100 100" fill="none" aria-hidden="true"><circle cx="50" cy="50" r="22" stroke="currentColor" strokeWidth="2"/><ellipse cx="50" cy="50" rx="47" ry="17" transform="rotate(-40 50 50)" stroke="currentColor" strokeWidth="2"/></svg>; }
function Arrow({ direction = 'up-right' }: { direction?: 'up-right' | 'down-right' | 'down' | 'up' | 'left' | 'right' }) {
  const paths = {
    'up-right': 'M5 19 19 5M5 5h14v14',
    'down-right': 'M5 5l14 14M5 19h14V5',
    down: 'M12 3v18M5 14l7 7 7-7',
    up: 'M12 21V3M5 10l7-7 7 7',
    left: 'M21 12H3M10 5l-7 7 7 7',
    right: 'M3 12h18M14 5l7 7-7 7',
  };
  return <svg className="site-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" focusable="false"><path d={paths[direction]}/></svg>;
}
function Header() {
  const [open, setOpen] = useState(false);
  return <header className="header">
    <a className="wordmark" href="/" aria-label="Concrete Orbit home">concrete orbit</a>
    <button className="menu-button" aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>{open ? 'Close −' : 'Menu +'}</button>
    <nav id="navigation" className={open ? 'navigation open' : 'navigation'} aria-label="Main navigation">
      <a href="/#work" onClick={() => setOpen(false)}>Selected work</a>
      <a href="/#studio" onClick={() => setOpen(false)}>The studio</a>
      <a className="nav-cta" href="/work-with-me" aria-current={window.location.pathname.replace(/\/$/, '') === '/work-with-me' ? 'page' : undefined} onClick={() => setOpen(false)}>Work with me <span><Arrow/></span></a>
    </nav>
  </header>;
}
function ImageFrame({ image, tone = 'hero-tone', label, priority = false, sizes = '(max-width: 700px) 100vw, 90vw' }: { image?: PortfolioImage | null; tone?: string; label: string; priority?: boolean; sizes?: string }) { return image ? <img className="portfolio-image" src={image.src} srcSet={image.srcSet} sizes={sizes} alt={image.alt} width={image.width} height={image.height} loading={priority ? 'eager' : 'lazy'} decoding="async"/> : <div className={`image-placeholder ${tone}`} role="img" aria-label={`${label}, image to be supplied`}><span className="frame-corner top-left"/><span className="frame-corner bottom-right"/><span className="placeholder-cross">+</span><div className="placeholder-caption"><span>IMAGE PLACEHOLDER</span></div></div>; }

function HomepageCampaign({ selection, index }: { selection: (typeof selectedWork)[number]; index: number }) {
  const image = selection.images[0];
  const project = selection.project;
  return <article className={`homepage-campaign homepage-campaign-${selection.slug} homepage-campaign-full homepage-campaign-${selection.size}`}>
    <a className="homepage-campaign-stage" href={`/work/${selection.slug}`} aria-label={`View ${selection.title} ${selection.subtitle} campaign`} style={{ '--campaign-ratio': `${image.width} / ${image.height}` } as React.CSSProperties}>
      <img className="homepage-campaign-image" src={image.src} srcSet={image.srcSet} sizes={index < 3 ? `(max-aspect-ratio: ${image.width}/${image.height}) ${(image.width / image.height * 100).toFixed(3)}svh, 100vw` : '(max-width: 600px) calc(100vw - 24px), 32vw'} width={image.width} height={image.height} alt={image.alt} loading={index === 0 ? 'eager' : 'lazy'} fetchPriority={index === 0 ? 'high' : undefined} decoding="async" key={image.src}/>
      <div className="homepage-campaign-info">
        {selection.slug !== 'kinu-m47' ? <span className="homepage-campaign-kicker">{project.collaboration ? project.collaboration.label : <>CAMPAIGN / {String(index + 1).padStart(2, '0')}</>}</span> : null}
        <h3>{selection.title}</h3>
        <p className="homepage-campaign-product">{selection.subtitle}</p>
        {project.collaboration ? <p className="homepage-collaboration-credit">{project.collaboration.credit}</p> : null}
        <p className="homepage-campaign-services">{project.services.join(' · ')}</p>
        <span className="homepage-campaign-link" aria-hidden="true">VIEW CAMPAIGN <span><Arrow/></span></span>
      </div>
      <div className="homepage-campaign-state" aria-hidden="true"><span>{selection.stateLabel}</span></div>
    </a>
  </article>;
}
function Work() {
  return <section id="work" className="work section-pad curated-work homepage-work-grid">
    <div className="section-heading homepage-intro"><h1>Cinematic product photography.</h1></div>
    <div className="homepage-lead-campaigns" aria-label="Featured campaigns">{selectedWork.slice(0, 3).map((selection, i) => <HomepageCampaign selection={selection} index={i} key={selection.slug}/>)}</div>
    <div className="homepage-more-campaigns" aria-label="More selected work">{selectedWork.slice(3).map((selection, i) => <HomepageCampaign selection={selection} index={i + 3} key={selection.slug}/>)}</div><a className="home-placements-link" href="/placements"><strong>See the images in context.</strong><span>Explore placements ↗</span></a>
  </section>;
}
const studioMoments = [
  { key: 'lighting', label: 'Lighting', alt: 'Simon adjusting a large studio softbox.', position: '65% center' },
  { key: 'product', label: 'On set', alt: 'Simon positioning a product on the studio table.', position: '66% center' },
  { key: 'editing', label: 'Finishing', alt: 'Simon working on photographs at his laptop.', position: '60% center' },
];
function StudioMoment({ moment }: { moment: typeof studioMoments[number] }) {
  const [color, setColor] = useState(false);
  return <figure className="studio-moment"><button type="button" className={`studio-moment-photo ${color ? 'is-color' : ''}`} aria-label={`Toggle color: ${moment.label}`} aria-pressed={color} onClick={() => setColor(value => !value)}>
    <img src={`/images/studio-${moment.key}-mono-1600.webp`} srcSet={`/images/studio-${moment.key}-mono-800.webp 800w, /images/studio-${moment.key}-mono-1600.webp 1600w`} sizes="(max-width:700px) 90vw, 30vw" style={{ objectPosition: moment.position }} width={1600} height={1067} alt={moment.alt} loading="lazy" decoding="async"/>
    <img className="studio-moment-color" src={`/images/studio-${moment.key}-color-1600.webp`} srcSet={`/images/studio-${moment.key}-color-800.webp 800w, /images/studio-${moment.key}-color-1600.webp 1600w`} sizes="(max-width:700px) 90vw, 30vw" style={{ objectPosition: moment.position }} width={1600} height={1067} alt="" aria-hidden="true" loading="lazy" decoding="async"/>
  </button><figcaption>{moment.label}</figcaption></figure>;
}
function InTheStudio() {
  return <section className="studio-glimpses section-pad" aria-labelledby="studio-glimpses-title"><div className="studio-glimpses-inner"><div className="studio-glimpses-heading"><h2 id="studio-glimpses-title">In the studio.</h2><p>A look behind the images.</p></div><div className="studio-glimpses-grid">{studioMoments.map(moment => <StudioMoment moment={moment} key={moment.key}/>)}</div></div></section>;
}

function FounderPortrait() {
  const [showColor, setShowColor] = useState(false);
  return <button type="button" className={`founder-portrait ${showColor ? 'is-color' : ''}`} aria-label="Toggle founder portrait color" aria-pressed={showColor} onClick={() => setShowColor(value => !value)}>
    <img className="founder-portrait-mono" src="/images/simon-founder-new-mono-1200.webp" srcSet="/images/simon-founder-new-mono-800.webp 800w, /images/simon-founder-new-mono-1200.webp 1200w" sizes="(max-width:800px) 70vw, 370px" width={3820} height={2547} alt="Simon Jackson, Photographer and Creative Director of Concrete Orbit" loading="lazy" decoding="async"/>
    <img className="founder-portrait-color" src="/images/simon-founder-new-color-1200.webp" srcSet="/images/simon-founder-new-color-800.webp 800w, /images/simon-founder-new-color-1200.webp 1200w" sizes="(max-width:800px) 70vw, 370px" width={3820} height={2547} alt="" aria-hidden="true" loading="lazy" decoding="async"/>
  </button>;
}

function Studio() {
  return <section id="studio" className="founder founder-reversed section-pad"><div className="founder-copy"><span className="eyebrow">PHOTOGRAPHER / CREATIVE DIRECTOR</span><p>I’m Simon Jackson, the photographer and creative director behind Concrete Orbit. I develop the direction, shoot the product and finish every image.</p><div className="founder-name">SIMON JACKSON<span>Photographer + Creative Director</span></div></div><div className="founder-label"><Orbit/><FounderPortrait/></div></section>;
}

function Contact() {
  return <section id="contact" className="contact contact-simple section-pad">
    <div className="contact-context">
      <span className="eyebrow">PROJECT INQUIRIES</span>
      <div className="contact-heading"><h2>START A<br/>PROJECT <span><Arrow direction="down"/></span></h2></div>
    </div>
    <div className="email-inquiry">
      <h3>Have a project in mind?</h3>
      <p>Send me the product, what you need the images for, and your timing. We can work out the direction together.</p>
      <p>I’ll put together a proposal covering the images, schedule and usage.</p>
      <a className="email-address" href="mailto:hello@concreteorbit.com">hello@concreteorbit.com</a>
      <p className="inquiry-location">Based in Washington, DC. Available for remote projects with products shipped to the studio.</p>
    </div>
  </section>;
}

function Footer() { return <footer className="section-pad"><div className="footer-top"><a className="wordmark" href="/">concrete orbit</a><p>Based in Washington, DC.<br/>Working worldwide.</p><a href="#top">Back to top <Arrow direction="up"/></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Concrete Orbit</span><a href="https://www.instagram.com/concreteorbitvisuals/" target="_blank" rel="noopener noreferrer" aria-label="Concrete Orbit on Instagram (opens in a new tab)" style={{display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 24, height: 24}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" focusable="false"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg></a></div></footer>; }

function WorkWithMe() {
  return <section className="work-with-me section-pad" aria-labelledby="work-with-me-title">
    <a className="back-link" href="/#work"><Arrow direction="left"/> Selected work</a>
    <div className="work-with-me-content">
      <span className="eyebrow">WORK WITH CONCRETE ORBIT</span>
      <h1 id="work-with-me-title">Let’s make it easy.</h1>
      <p className="work-with-me-lead">Have a product in mind? Let’s work together.</p>
      <p>Email me your product, the images you need and your timing.</p>
      <a className="email-address" href="mailto:hello@concreteorbit.com">hello@concreteorbit.com</a>
    </div>
  </section>;
}

function Home() {
  return <>
    <Work/><InTheStudio/><Studio/><Contact/>
  </>;
}

type ApplicationSettings = {
  websiteHeadline: string;
  adHeadline: string;
  socialCaption: string;
};

const applicationSettings: Record<string, ApplicationSettings> = {
  'playstation-5': {
    websiteHeadline: 'Every detail, considered.',
    adHeadline: 'Form. Control. Play.',
    socialCaption: 'Console and controller. One visual language.',
  },
  'hoka-ora-recovery-slides': {
    websiteHeadline: 'Recovery, brought closer.',
    adHeadline: 'A closer look at recovery.',
    socialCaption: 'Sculpted form. Every detail.',
  },
  'xbox-elite-controller': {
    websiteHeadline: 'Control, brought closer.',
    adHeadline: 'Built for control.',
    socialCaption: 'Form, texture and precision in black.',
  },
  'trace-magnesium-glycinate': {
    websiteHeadline: 'Rest starts here.',
    adHeadline: 'Magnesium, brought into focus.',
    socialCaption: 'A closer look at the details behind your nightly routine.',
  },
};

function CampaignApplications({ project }: { project: Project }) {
  const settings = applicationSettings[project.slug];
  if (!settings) return null;

  const extremeMacro = project.gallery[0];
  const isHoka = project.slug === 'hoka-ora-recovery-slides';
  const isXbox = project.slug === 'xbox-elite-controller';
  const isPs5 = project.slug === 'playstation-5';
  const socialImage = project.gallery[isPs5 ? 4 : isXbox ? 3 : isHoka ? 2 : 1];
  const copySpaceHero = isPs5 ? project.gallery[1] : project.gallery[isHoka ? 1 : 4];
  const titleId = `${project.slug}-applications-title`;

  return <section id="applications" className="campaign-applications" aria-labelledby={titleId}>
    <div className="application-heading"><span className="eyebrow">PLACEMENT EXAMPLES</span><h2 id={titleId}>How it could<br/>work for you.</h2><p>One campaign, ready for the places your brand needs to show up.</p></div>

    <article className="application-block">
      <div className="application-label"><span>01</span><div><h3>Website banner</h3><p>{isPs5 ? 'The controller button macro becomes the visual anchor.' : 'The extreme macro becomes the visual anchor.'}</p></div></div>
      <div className="browser-mockup">
        <div className="browser-bar"><span className="browser-dots" aria-hidden="true">● ● ●</span><span>Website placement</span></div>
        <div className={`website-concept website-concept-${project.slug}`}>
          <img className="website-banner-image" src={extremeMacro.src} srcSet={extremeMacro.srcSet} sizes="(max-width: 800px) 100vw, 65vw" alt={`${project.name} ${isPs5 ? 'controller button macro' : 'extreme macro'} shown in a website banner.`} width={extremeMacro.width} height={extremeMacro.height} loading="lazy" decoding="async"/>
          <div className="website-copy-panel">
            <div className="concept-nav"><span>{project.brand}</span><span>{isPs5 ? 'BUTTON MACRO' : 'EXTREME MACRO'}</span></div>
            <div className="concept-copy"><span>CAMPAIGN / 01</span><h4>{project.name}</h4><p>{settings.websiteHeadline}</p><span className="concept-services">CREATIVE DIRECTION · PHOTOGRAPHY · IMAGE FINISHING</span><span className="mock-button">VIEW PRODUCT</span></div>
          </div>
        </div>
      </div>
    </article>

    <article className="application-block">
      <div className="application-label"><span>02</span><div><h3>Advertisement</h3><p>The product and message each have their own space.</p></div></div>
      <div className="advertisement-shell">
        <div className={`advertisement-concept advertisement-concept-${project.slug}`}>
          <img src={copySpaceHero.src} srcSet={copySpaceHero.srcSet} sizes="90vw" alt={`${project.name} ${isPs5 ? 'console hero' : isHoka ? 'front hero' : 'copy-space hero'} shown as an advertisement.`} width={copySpaceHero.width} height={copySpaceHero.height} loading="lazy" decoding="async"/>
          <div className="advertisement-copy"><span>{project.brand}</span><h4>{settings.adHeadline}</h4><span className="mock-button">VIEW THE PRODUCT</span></div>
        </div>
      </div>
    </article>

    <article className="application-block social-application-block">
      <div className="application-label"><span>03</span><div><h3>Social post</h3><p>{isPs5 ? 'The controller hero brings the product into the feed.' : isXbox ? 'The tilted hero brings the controller into the feed.' : 'The slight macro carries the product into the feed.'}</p></div></div>
      <div className="instagram-preview" aria-label={`${project.name} Instagram post crop preview`}>
        <div className="instagram-header"><span>POST PREVIEW</span><span className="instagram-more" aria-hidden="true">•••</span></div>
        <div className="instagram-image"><img src={socialImage.src} srcSet={socialImage.srcSet} sizes="(max-width: 650px) 100vw, 620px" alt={`${project.name} ${isPs5 ? 'controller hero' : isXbox ? 'tilted hero' : 'slight macro'} shown in an Instagram post.`} width={socialImage.width} height={socialImage.height} loading="lazy" decoding="async"/></div>
        <div className="instagram-actions" aria-hidden="true"><span>♡</span></div>
      </div>
    </article>
  </section>;
}

function photoTypeLabel(src: string) {
  if (src.includes('van-heusen-watch-alternate-hero-02')) return 'ALTERNATE HERO';
  if (src.includes('van-heusen-watch-alternate-macro-03')) return 'ALTERNATE MACRO';
  if (src.includes('van-heusen-watch-macro-04')) return 'MACRO';
  if (src.includes('nike-running-shoe-extreme-macro-heel-04')) return 'EXTREME HEEL MACRO';
  if (src.includes('nike-running-shoe-heel-macro-05')) return 'HEEL MACRO';
  if (src.includes('nike-running-shoe-macro-02')) return 'MACRO';
  if (src.includes('iphone-hero-01')) return 'REAR HERO';
  if (src.includes('iphone-wide-hero-02')) return 'WIDE HERO';
  if (src.includes('iphone-front-hero-05')) return 'FRONT HERO';
  if (src.includes('iphone-front-macro-06')) return 'FRONT DETAIL';

  const name = src.toLowerCase();
  if (name.includes('seed-pm02-color-matched-macro')) return 'MACRO';
  if (name.includes('neuro-sleep-recharge-final-macro')) return 'MACRO';
  if (name.includes('seed-pm02-hero-crop')) return 'CROPPED HERO';
  if (name.includes('seed-pm02-stacked-hero')) return 'BOTTLE + PACKAGING';
  if (name.includes('seed-pm02-upper-macro')) return 'UPPER BOTTLE / MACRO';
  if (name.includes('seed-pm02-label-extreme')) return 'PM-02 / EXTREME MACRO';
  if (name.includes('seed-pm02-box-hero')) return 'PACKAGING / HERO';
  if (name.includes('seed-pm02-box-macro')) return 'PACKAGING / MACRO';
  if (name.includes('hoka-locked-back-hero')) return 'OPPOSITE-SIDE HERO';
  if (name.includes('hoka-locked-top-hero')) return 'TOP HERO';
  if (name.includes('hoka-locked-bottom-hero')) return 'OUTSOLE HERO';
  if (name.includes('hoka-ora-back-hero')) return 'OPPOSITE-SIDE HERO';
  if (name.includes('hoka-ora-slight-macro')) return 'SIDE MACRO';
  if (name.includes('-side-macro-')) return 'SIDE MACRO';
  if (name.includes('-tilted-hero-')) return 'TILTED HERO';
  if (name.includes('-upright-hero-')) return 'UPRIGHT HERO';
  if (name.includes('-top-macro-')) return 'TOP MACRO';
  if (name.includes('-heel-macro-')) return 'BACK HEEL MACRO';
  if (name.includes('kinu-m47-lower-macro')) return 'LOWER MACRO';
  if (name.includes('kinu-m47-macro-')) return 'MACRO';
  if (name.includes('kinu-revised-final-macro-')) return 'MACRO';
  if (name.includes('kinu-corrected-macro-')) return 'MACRO';
  if (name.includes('coin-watch-alternate-hero')) return 'ALTERNATE HERO';
  if (name.includes('extreme-macro')) return 'EXTREME MACRO';
  if (name.includes('slight-macro')) return 'SLIGHT MACRO';
  if (name.includes('hero-copy') || name.includes('copy-space') || name.includes('copyspace')) return 'HERO + COPY SPACE';
  if ((name.includes('imarais-rise-macro-') || name.includes('hermes-bracelet-macro-'))) return 'MACRO';
  if (name.includes('-macro-')) return 'MESSAGING MACRO';
  if (name.includes('-hero-')) return 'HERO';
  return 'CAMPAIGN IMAGE';
}

function CampaignPhoto({ image, index, size, wide = false, displayWidth, onOpen }: { image: PortfolioImage; index: number; size: 'lead' | 'medium'; wide?: boolean; displayWidth?: string; onOpen?: (image: PortfolioImage) => void }) {
  const sizes = displayWidth ?? (size === 'lead' || wide ? '98vw' : '(max-width: 700px) 47vw, 49vw');
  return <figure className={`campaign-photo campaign-photo-${size}${wide ? ' campaign-photo-wide' : ''}`}>
    {onOpen ? <button type="button" className="campaign-photo-open" onClick={() => onOpen(image)} aria-label={`View photo ${String(index).padStart(2, '0')} full screen`} aria-haspopup="dialog">
      <ImageFrame image={image} label={image.alt} priority={size === 'lead'} sizes={sizes}/>
      <span className="campaign-photo-expand" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9 3H3v6M15 3h6v6M21 15v6h-6M9 21H3v-6"/></svg></span>
    </button> : <ImageFrame image={image} label={image.alt} priority={size === 'lead'} sizes={sizes}/>}
    <span className="campaign-photo-number" aria-hidden="true">{String(index).padStart(2, '0')}</span>
    <figcaption className="campaign-photo-accessible-caption">{String(index).padStart(2, '0')} / {photoTypeLabel(image.src)}</figcaption>
  </figure>;
}

function CampaignLightbox({ image, onClose }: { image: PortfolioImage | null; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!image || !dialog) return;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
      if (dialog.open) dialog.close();
    };
  }, [image]);
  return <dialog ref={dialogRef} className="campaign-lightbox" aria-label="Full-screen campaign photograph" onCancel={event => { event.preventDefault(); onClose(); }} onClose={onClose} onKeyDown={event => { if (event.key === 'Tab') { event.preventDefault(); dialogRef.current?.querySelector('button')?.focus(); } }} onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
    <button type="button" className="campaign-lightbox-close" onClick={onClose} aria-label="Close full-screen photo" autoFocus><span aria-hidden="true">×</span><span>Close</span></button>
    {image ? <img className="campaign-lightbox-image" src={image.src} width={image.width} height={image.height} alt={image.alt} decoding="async"/> : null}
  </dialog>;
}

function ProjectPage({ project }: { project: Project }) {
  const [expandedImage, setExpandedImage] = useState<PortfolioImage | null>(null);
  const canExpandPhotos = ['van-heusen-watch', 'nike-running-shoe', 'iphone'].includes(project.slug);
  const openPhoto = canExpandPhotos ? setExpandedImage : undefined;
  const hasStory = ['van-heusen-watch', 'nike-running-shoe', 'iphone', 'grandpa-coles-coin-watch', 'trace-magnesium-glycinate', 'seed-pm02-sleep-restore', 'neuro-sleep-recharge', 'hoka-ora-recovery-slides', 'hermes-bracelet', 'imarais-rise', 'kinu-m47'].includes(project.slug);
  const isVanHeusen = project.slug === 'van-heusen-watch';
  const showcaseImages = isVanHeusen ? [project.gallery[0], project.gallery[2], project.gallery[3], project.gallery[1]] : campaignShowcaseImages(project);
  const leadImage = showcaseImages[0];
  const rows = campaignImageRows(showcaseImages);
  return <>
  <section className={`project-detail section-pad curated-project compact-project project-${project.slug}${['van-heusen-watch', 'grandpa-coles-coin-watch', 'kinu-m47', 'iphone', 'nike-running-shoe'].includes(project.slug) ? ' campaign-grid-featured' : ''}`}>
    <a className="back-link" href="/#work"><Arrow direction="left"/> PROJECT INDEX</a>
    <div className="detail-heading"><h1>{project.name}</h1><p>{project.brand}</p></div>
    {project.collaboration ? <div className="project-collaboration">
      <span>{project.collaboration.label}</span>
      <p>{project.collaboration.credit}</p>
      {project.collaboration.description ? <p className="project-collaboration-description">{project.collaboration.description}</p> : null}
      {project.collaboration.discountNote ? <p className="project-collaboration-discount">{project.collaboration.discountNote}</p> : null}
    </div> : null}
    {showcaseImages.length ? <><div className="campaign-gallery" aria-label={`${project.name} campaign photographs`}>
      {isVanHeusen ? showcaseImages.map((image, index) => <CampaignPhoto image={image} index={index + 1} size={index === 0 ? 'lead' : 'medium'} displayWidth="50vw" onOpen={openPhoto} key={image.src}/>) : <>
        {leadImage ? <CampaignPhoto image={leadImage} index={1} size="lead" onOpen={openPhoto}/> : null}
        <div className="campaign-paired-grid">{rows.map((row) => <div className={`campaign-paired-row${row.length === 1 ? ' campaign-paired-row-single' : ''}`} style={{ '--campaign-pair-left': `${row[0].width / row[0].height}fr`, '--campaign-pair-right': row[1] ? `${row[1].width / row[1].height}fr` : '1fr' } as React.CSSProperties} key={row[0].src}>{row.map((image) => <CampaignPhoto image={image} index={showcaseImages.indexOf(image) + 1} size="medium" wide={row.length === 1} onOpen={openPhoto} key={image.src}/>)}</div>)}</div>
      </>}
    </div>
    <div className="campaign-credits">
      <p className="campaign-credit">Shot by Simon Jackson / Concrete Orbit</p>
      <ol className="campaign-image-guide" aria-label="Photograph index">{showcaseImages.map((image, index) => <li key={image.src}><span>{String(index + 1).padStart(2, '0')}</span><span>{photoTypeLabel(image.src)}</span></li>)}</ol>
    </div>
    </> : <CampaignPending/>}
    {hasStory ? <CampaignStory project={project}/> : null}
  </section>
  {canExpandPhotos ? <CampaignLightbox image={expandedImage} onClose={() => setExpandedImage(null)}/> : null}
  <Contact/>

  </>;
}

function App() { const path = window.location.pathname.replace(/\/$/, '') || '/'; const project = projects.find(p => path === `/work/${p.slug}`); const isPlacements = path === '/placements'; const isWorkWithMe = path === '/work-with-me'; useEffect(() => { const title = isWorkWithMe ? 'Work with me | Concrete Orbit' : isPlacements ? 'Placements | Concrete Orbit' : project ? `${project.name} | Concrete Orbit` : path === '/' ? 'Concrete Orbit | Cinematic Product Photography' : 'Page not found | Concrete Orbit'; document.title = title; document.querySelector('meta[property="og:title"]')?.setAttribute('content', title); if (isWorkWithMe) { const description = 'Contact Simon Jackson at Concrete Orbit by email to discuss your product photography project, direction and timing.'; document.querySelector('meta[name="description"]')?.setAttribute('content', description); document.querySelector('meta[property="og:description"]')?.setAttribute('content', description); } if (isPlacements) document.querySelector('meta[name="description"]')?.setAttribute('content', 'Explore campaign photography in context: Instagram ads, product pages and display / retargeting ad concepts by Concrete Orbit.'); if (project) document.querySelector('meta[name="description"]')?.setAttribute('content', project.gallery.length ? `${project.name}: ${project.gallery.length}-image product campaign by Concrete Orbit.` : `${project.name}: ${project.brand} campaign in preparation by Concrete Orbit.`); }, [project, path]); useEffect(() => { const id = decodeURIComponent(window.location.hash.slice(1)); if (!id) return; const scrollToTarget = () => document.getElementById(id)?.scrollIntoView({ block: 'start' }); const frame = window.requestAnimationFrame(scrollToTarget); const timers = [250, 1000, 2500].map(delay => window.setTimeout(scrollToTarget, delay)); const pendingImages = Array.from(document.images).filter(image => !image.complete); pendingImages.forEach(image => image.addEventListener('load', scrollToTarget)); window.addEventListener('load', scrollToTarget, { once: true }); return () => { window.cancelAnimationFrame(frame); timers.forEach(timer => window.clearTimeout(timer)); pendingImages.forEach(image => image.removeEventListener('load', scrollToTarget)); window.removeEventListener('load', scrollToTarget); }; }, [path]); return <><a className="skip-link" href="#main">Skip to content</a><div id="top"/><Header/><main id="main">{path === '/' ? <Home/> : isWorkWithMe ? <WorkWithMe/> : isPlacements ? <><Placements/><Contact/></> : project ? <ProjectPage project={project}/> : <section className="not-found section-pad"><span className="eyebrow">404 / OUT OF ORBIT</span><h1>Nothing here. Yet.</h1><a href="/">Return to the studio <Arrow direction="right"/></a></section>}</main><Footer/></>; }
createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>);
