import { liveShowcase as copy } from '../data/content.js';

// All slide copy and URLs come from the local portfolio content file.
class LiveSitesShowcase extends HTMLElement {
  connectedCallback() {
    if (this.firstElementChild) return;
    const sites = copy.sites;
    this.innerHTML = `
      <div class="live-heading depth-frame">
        <h2 class="section-title" id="live-sites-title">${copy.title} <span class="accent">${copy.accent}</span></h2>
        <div class="live-controls">
          <span class="live-count" aria-hidden="true"></span>
          <button type="button" data-step="-1" aria-label="${copy.previous}">←</button>
          <button type="button" data-step="1" aria-label="${copy.next}">→</button>
        </div>
      </div>
      <div class="live-stage">
        <div class="live-browser depth-frame">
          <div class="live-address"><i aria-hidden="true"></i><span></span></div>
          <a class="live-screen" aria-describedby="live-swipe-hint" draggable="false">
            <div class="live-track">${sites.map(site => `<img src="${site.image}" alt="${site.alt}" draggable="false" width="1280" height="800" loading="lazy">`).join('')}</div>
          </a>
        </div>
        <div class="live-story depth-frame" aria-live="polite" aria-atomic="true">
          <span class="live-field"></span><h3></h3><p></p>
          <a class="live-visit">${copy.visit} <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div class="live-chooser" role="group" aria-label="${copy.chooser}">
        ${sites.map((site,i) => `<button type="button" data-index="${i}"><img src="${site.image}" alt="" width="64" height="40" loading="lazy"><span>${site.name}</span></button>`).join('')}
      </div>
      <p class="live-hint" id="live-swipe-hint">${copy.hint}</p>`;

    const find = selector => this.querySelector(selector);
    const screen = find('.live-screen');
    const previews = [...this.querySelectorAll('.live-track img')];
    const choices = [...this.querySelectorAll('[data-index]')];
    let index = 0;
    let start = null;
    let suppressClick = false;

    const select = (next, fromSwipe = false) => {
      index = (next + sites.length) % sites.length;
      const site = sites[index];
      screen.href = site.url;
      screen.setAttribute('aria-label', copy.visit + ' · ' + site.name);
      find('.live-visit').href = site.url;
      find('.live-track').style.transform = `translateX(${-100 * index}%)`;
      find('.live-count').textContent = `${index + 1} / ${sites.length}`;
      find('.live-address span').textContent = new URL(site.url).hostname;
      find('.live-field').textContent = site.field;
      find('.live-story h3').textContent = site.name;
      find('.live-story p').textContent = site.summary;
      choices.forEach((button,i) => button.setAttribute('aria-pressed', String(i === index)));
      previews.forEach((image,i) => image.setAttribute('aria-hidden', String(i !== index)));
      if (fromSwipe && site.openOnSwipe) window.location.assign(site.url);
    };

    this.addEventListener('click', e => {
      const control = e.target.closest('button');
      if (control?.hasAttribute('data-step')) select(index + Number(control.dataset.step));
      if (control?.hasAttribute('data-index')) select(Number(control.dataset.index));
    });
    this.addEventListener('keydown', e => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      e.preventDefault();
      select(index + (e.key === 'ArrowRight' ? 1 : -1));
      if (e.target.closest('.live-chooser')) choices[index].focus();
    });
    screen.addEventListener('pointerdown', e => {
      if (!e.isPrimary || e.button !== 0) return;
      suppressClick = false;
      start = { x: e.clientX, y: e.clientY, id: e.pointerId };
      screen.setPointerCapture(e.pointerId);
    });
    screen.addEventListener('pointerup', e => {
      if (!start || start.id !== e.pointerId) return;
      const dx = e.clientX - start.x;
      const dy = e.clientY - start.y;
      start = null;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 9) return;
      suppressClick = true;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) select(index + (dx < 0 ? 1 : -1), true);
    });
    screen.addEventListener('pointercancel', () => { start = null; suppressClick = true; });
    screen.addEventListener('click', e => {
      if (suppressClick && e.detail !== 0) e.preventDefault();
      suppressClick = false;
    });
    select(0);
  }
}

if (!customElements.get('live-sites-showcase')) customElements.define('live-sites-showcase', LiveSitesShowcase);
