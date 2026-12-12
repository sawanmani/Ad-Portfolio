import { useState } from 'react';
import { heroImage } from '../data/content.js';

export default function HeroCard() {
  const [active, setActive] = useState(false);
  return (
    <figure className="hero-card portrait-card">
      <button type="button" className="portrait-stage" aria-pressed={active}
        aria-label={heroImage.poseLabel} onClick={() => setActive(value => !value)}
        style={{ '--portrait-backdrop': `url("${heroImage.cardBg}")` }}>
        <img className="portrait-image" src={heroImage.cutout} alt={heroImage.alt}
          width="985" height="1320" decoding="async" fetchpriority="high" />
        <img className="portrait-image portrait-image--alternate" src={heroImage.cutoutHover}
          alt="" aria-hidden="true" width="894" height="1200" decoding="async" />
      </button>
      <figcaption className="portrait-caption">
        <strong>{heroImage.captionName}</strong><span>{heroImage.captionRole}</span>
      </figcaption>
    </figure>
  );
}
