import { kit as k, fence as f } from '../data/content.js';
import { garden, paint } from './garden.js';
import '../styles/tokens.css';
import './garden.css';
import './shop.css';
const $ = id=>document.getElementById(id);
$('shop').innerHTML=`
<header><a href="${k.home}"><svg aria-hidden="true" viewBox="0 0 36 36"><path d="M1 31V9l5-4 5 4v22zm12 0V5l5-4 5 4v26zm12 0V9l5-4 5 4v22z"/></svg>${k.studio}</a>
<a href="${f.back}">${k.back}</a></header>
<main>
<article>
<div class="pitch">
<div class="kicker">${k.category}</div>
<h1>${k.title} <em>${k.em}</em></h1>
<p>${k.intro}</p>
<div class="price"><strong>${k.inr}</strong> ${k.or} <strong>${k.usd}</strong></div>
<p class="terms">${k.terms}</p>
<div class="buttons"><a class="main" id="enquire">${k.cta}</a><a id="preview" href="${f.href}">${k.demo}</a></div>
<p class="fine">${k.process} <a href="mailto:${k.email}">${k.email}</a></p>
</div>
<section aria-label="${f.preview}">
<div class="window"><i></i><span id="brandPreview"></span></div>
${garden()}
<div class="play">
<label for="brand">${k.business}</label>
<input id="brand" maxlength="44" placeholder="${k.example}" autocomplete="off">
<div class="labels"><span>${f.finish}</span><output id="tone"></output></div>
<div class="swatches" role="group" aria-label="${f.finish}">
${f.finishes.map((v,i)=>`<button aria-label="${v}" title="${v}" data-finish="${i}" style="--swatch:var(--fp-tone${i})"></button>`).join('')}
<button id="gate"></button>
</div>
</div>
</section>
</article>
<div class="info">${k.steps.map(([t,p])=>`<div><h2>${t}</h2><p>${p}</p></div>`).join('')}</div>
<aside>${k.bounds}</aside>
</main>
<footer><span>${k.studio}</span><a href="mailto:${k.email}">${k.email}</a></footer>`;
const scene=document.querySelector('.garden');
const tones=[...document.querySelectorAll('[data-finish]')];
function changeTone(n){
  paint(scene,2,n,1,false);
  $('tone').textContent=f.finishes[n];
  tones.forEach((b,i)=>b.setAttribute('aria-pressed',n===i));
  $('preview').href=f.href+'?style=2&finish='+n;
}
tones.forEach((b,i)=>b.onclick=()=>changeTone(i));
$('gate').textContent=f.open;
$('gate').onclick=()=>{$('gate').textContent=scene.classList.toggle('open')?f.close:f.open};
function brand(){$('brandPreview').textContent=$('brand').value.trim()||k.example}
$('brand').oninput=brand;
$('enquire').href='mailto:'+k.email+'?subject='+encodeURIComponent(k.subject)+'&body='+encodeURIComponent(k.body);
brand();changeTone(2);
