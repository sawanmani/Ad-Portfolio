import { fence as c, kit } from '../data/content.js';
import { garden, paint } from './garden.js';
import './garden.css';

class PrototypeShowcase extends HTMLElement {
  connectedCallback() {
    if (this.firstElementChild) return;
    this.innerHTML = `
      <div class="live-heading"><h2 class="section-title" id="proto-title">${c.title} <span class="accent">${c.accent}</span></h2></div>
      <div class="live-stage">
        <div class="proto-demo">
          <a class="live-screen" aria-label="${c.launch}">${garden()}</a>
          <div class="live-chooser" role="group" aria-label="${c.style}">
            ${c.styles.map(v=>`<button type="button">${v}</button>`).join('')}
          </div>
        </div>
        <div class="live-story">
          <span class="live-field">${c.field}</span>
          <h3>${c.name}</h3><p>${c.story}</p>
          <a class="live-visit">${c.launch}</a>
          <a class="fp-offer" href="${kit.url}">${kit.short}</a>
        </div>
      </div>`;
    const choices = [...this.querySelectorAll('button')];
    const select = i => {
      paint(this.querySelector('.garden'), i, 0, 1, false);
      choices.forEach((btn,j) => btn.setAttribute('aria-pressed',i===j));
      this.querySelectorAll('.live-screen, .live-visit').forEach(link=>link.href=c.href+(i?'?style='+i:''));
    };
    choices.forEach((btn,i)=>btn.onclick=()=>select(i));
    select(0);
  }
}
customElements.define('prototype-showcase',PrototypeShowcase);
