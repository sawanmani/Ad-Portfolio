import { fence as c, profile, kit } from '../data/content.js';
import { garden, icon } from './garden.js';

const button=(id,text,extra='')=>`<button type="button" id="${id}" ${extra}>${text}</button>`;
const group=(title,id,values,render)=>`
  <fieldset id="${id}"><legend>${title}</legend><div class="picks">
    ${values.map((v,i)=>button(id+i,render(v,i),'aria-pressed="false"')).join('')}
  </div></fieldset>`;

export const layout = `
<header>
  <a href="${c.back}"><svg viewBox="0 0 36 36" aria-hidden="true"><path d="M1 31V9l5-4 5 4v22zm12 0V5l5-4 5 4v26zm12 0V9l5-4 5 4v22z"/></svg>${profile.name}</a>
  <a class="back" href="${c.back}">${c.backText}</a>
</header>
<main>
  <div class="heading"><div><h1>${c.name}</h1><p>${c.intro}</p></div>${button('reset',c.reset)}</div>
  <div class="grid">
    <section class="visual" aria-label="${c.preview}">
      ${garden()}
      <div class="toolbar">
        <div class="switch" role="group" aria-label="${c.view}">
          ${button('day',c.day)}${button('evening',c.evening)}
        </div>
        ${button('toggle',c.open)}
      </div>
      <small id="gate-note" hidden>${c.gatesNote}</small>
    </section>
    <section class="settings" aria-label="${c.name}">
      ${group(c.style,'style',c.styles,(v,i)=>icon(i)+v)}
      ${group(c.finish,'finish',c.finishes,(v,i)=>`<i style="--swatch:var(--fp-tone${i})"></i>${v}`)}
      <div class="row"><label for="length">${c.length}</label><label class="check"><input type="checkbox" id="unsure">${c.unknown}</label></div>
      <div class="number"><input type="number" id="length" min="1" max="99999" step="any" inputmode="decimal" aria-describedby="error"><span>${c.ft}</span></div>
      <input type="range" min="1" max="500" id="slider" aria-label="${c.length}">
      <p id="error" role="alert"></p>
      <div class="row gates"><strong>${c.gates}</strong><div class="counter">
        ${button('minus','−','aria-label="'+c.less+'"')}<output id="count"></output>${button('plus','+','aria-label="'+c.more+'"')}
      </div></div>
      <label for="town">${c.location} <small>(${c.optional})</small></label>
      <input type="text" id="town" placeholder="${c.townHint}" maxlength="65" autocomplete="off">
      <label for="notes">${c.notes} <small>(${c.optional})</small></label>
      <textarea id="notes" rows="2" maxlength="400" placeholder="${c.notesHint}"></textarea>
      <a id="jump" href="#request">${c.request}</a>
    </section>
    <section class="paper" id="request" tabindex="-1">
      <div class="row"><h2>${c.summary}</h2>${button('edit',c.edit)}</div>
      <div id="details"></div>
      <p id="message" aria-live="polite"></p>
      <textarea id="draft" rows="5" aria-label="${c.edit}" maxlength="1200" hidden></textarea>
      <div class="actions">${button('copy',c.copy)}${button('share',c.share)}${button('save',c.save)}</div>
      <input id="manual" type="text" aria-label="${c.share}" readonly hidden>
      <small role="status" id="status"></small>
    </section>
  </div>
</main>
<footer><span>${c.privacy}</span><a href="${kit.url}">${kit.short}</a><a href="${c.back}">${c.backText}</a></footer>`;
