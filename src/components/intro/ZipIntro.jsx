import { useEffect, useRef } from 'react';
import ZipCharacter from './ZipCharacter.jsx';
import ZipTeeth from './ZipTeeth.jsx';
import { attachZipper } from './attachZipper.js';
import { heroImage, profile, zipCover } from '../../data/content.js';

export default function ZipIntro({ onDone }) {
  const cover = useRef(null);
  useEffect(() => attachZipper(cover.current, onDone), [onDone]);

  return (
    <dialog ref={cover} className="zipintro" aria-label={zipCover.title}>
      <div className="zip-leaf zip-leaf--left">
        <span className="zip-label" aria-hidden="true">{zipCover.mark}</span>
        <figure className="zip-patch">
          <div className="zip-patch__portrait">
            <img src={heroImage.cutout} alt={heroImage.alt} fetchpriority="high" />
            <img src={heroImage.cutoutHover} alt="" decoding="async" />
            <span className="zip-stars" aria-hidden="true">✦</span>
          </div>
        </figure>
      </div>
      <div className="zip-leaf zip-leaf--right">
        <div className="zip-signature">
          <p className="zip-edition">{profile.badge}</p>
          <h1>{profile.headline.line1}<br /><em>{profile.headline.accent}</em></h1>
          <p className="zip-role">{profile.role.split(' · ').map(part => <span key={part}>{part}</span>)}</p>
        </div>
      </div>
      <ZipTeeth />
      <button type="button" className="zip-pull" aria-label={zipCover.pull}>
        <span className="zip-slider" aria-hidden="true" />
        <ZipCharacter />
      </button>
      <button type="button" className="zip-open">
        <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="M3 4 10 11 17 4M3 10 10 17 17 10" stroke="currentColor" strokeWidth="2" />
        </svg>
        <span className="zip-open__motion">{zipCover.hint}</span>
        <span className="zip-open__static">{zipCover.enter}</span>
      </button>
      <button type="button" className="zipintro__skip">
        {zipCover.skip} <kbd>{zipCover.key}</kbd>
      </button>
    </dialog>
  );
}
