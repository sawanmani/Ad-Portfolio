import { fence as c } from '../data/content.js';
const repeat = (n, fn) => Array.from({length: n}, (_, i) => fn(i)).join('');
const hue = name => 'var(--fp-' + name + ')';
const rect = (x,y,w,h,fill,opacity=1) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" opacity="${opacity}"/>`;
const path = (d,fill,opacity=1) => `<path d="${d}" fill="${hue(fill)}" opacity="${opacity}"/>`;

export function icon(style) {
  const rails = style === 3 ? [6,20,34] : [10,31];
  return `<svg viewBox="0 0 72 44" aria-hidden="true" fill="currentColor">
    ${rails.map(y => rect(0,y,72,5,'currentColor')).join('')}
    ${style === 3 ? [1,64].map(x=>rect(x,1,7,43,'currentColor')).join('') :
      repeat(6,i=>`<path d="M${i*12} 43V6l${[5.5,4.5,3.5][style]} ${style===2?-6:0}L${i*12+[11,9,7][style]} 6V43Z"/>`)}
  </svg>`;
}

function pine(x,y,s) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${rect(-4,-122,8,122,hue('bark'))}
    ${path('M0-165l-26 67 12-5-23 49 16-5-26 42H47L21-59l16 5-23-49 12 5Z','leaf')}
    ${path('M0-165V-17H47L21-59l16 5-23-49 12 5Z','shade',.4)}
  </g>`;
}

function hedge(x,y,s) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${repeat(11,i=>`<circle cx="${i*14}" cy="${-Math.sin(i*.61)*10}" r="${17+(i*7)%13}" fill="${hue(i%3?'leaf':'green')}"/>`)}
    ${repeat(28,i=>`<path d="M${i*5} 18q-14 -15 -7 -23q10 8 7 23" fill="${hue(i%3?'green':'lawn')}"/>`)}
    ${repeat(16,i=>`<circle cx="${i*9}" cy="${(i*17)%21-17}" r="${i%3+2}" fill="${hue(i%2?'bloom':'cloud')}"/>`)}
  </g>`;
}

// The landscape stays in place when people try a new material.
export function garden() {
  return `<svg class="garden" viewBox="0 0 800 400" role="img" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="fp-sky" x2="0" y2="1"><stop stop-color="var(--sky)"/><stop offset="1" stop-color="var(--horizon)"/></linearGradient>
      <linearGradient id="fp-lawn" x2=".3" y2="1"><stop stop-color="var(--fp-lawn)"/><stop offset="1" stop-color="var(--fp-green)"/></linearGradient>
    </defs>
    ${rect(0,0,800,266,'url(#fp-sky)')}
    <g class="sun"><circle cx="562" cy="93" r="65" fill="var(--fp-sun)" opacity=".18"/><circle cx="562" cy="93" r="44" fill="var(--fp-sun)"/></g>
    <g class="clouds">${path('M119 72q12-16 29-12a26 26 0 0 1 49 3q29-6 46 9ZM600 52q16-9 32-7q22-30 50 0q14-2 27 7Z','cloud',.78)}</g>
    <path d="M320 77q9-2 14 5q4-9 14-10m21-16q6 0 10 5q2-6 10-7m-33 44q7-1 10 5q3-7 9-7" stroke="var(--fp-shade)" stroke-width="2" fill="none"/>
    <path d="M0 169Q110 76 264 148T523 156T800 116V269H0Z" fill="var(--mist)"/>
    ${path('M0 164Q109 113 304 184T800 139V259H0Z','green',.68)}
    ${rect(0,193,800,73,hue('sea'))}
    ${repeat(22,i=>rect((i*137)%800,198+i*2,15+(i*11)%80,2,hue('sun'),.38))}
    ${pine(43,258,1.35)+pine(98,244,.91)+pine(742,240,1.21)+pine(791,248,1.65)}
    ${rect(136,163,163,100,hue('cloud'))+rect(196,163,103,100,hue('path'))}
    ${path('M125 169l42-51h110l35 51H201l-34-40-32 40Z','roof')+path('M136 170l31-41 30 41Z','cloud')}
    ${rect(253,102,13,27,hue('roof'))}
    ${repeat(3,i=>rect(153+i*54,178,25,39,hue('roof'))+rect(156+i*54,181,19,29,hue('window')))}
    ${pine(308,250,.76)+pine(667,244,.8)}
    ${path('M0 222Q142 233 263 245T559 234T800 209V313H0Z','leaf')}
    ${rect(0,256,800,144,'url(#fp-lawn)')}
    ${path('M0 300L800 298V317L658 343 0 321Z','shade',.32)}
    <g class="fp-fence"></g>
    ${hedge(-40,318,1.37)+hedge(678,318,1.13)+hedge(-44,389,1.7)+hedge(622,399,1.58)}
  </svg>`;
}

function panel(style, width, top) {
  const n = Math.max(3,Math.round(width / 18));
  const step = width/n, size=step*[.98,.76,.58,0][style];
  const rail = y => rect(0,y,width,13,'var(--finish)') + rect(0,y+10,width,3,hue('shade'),.18);
  let body = style===3 ? [top+4,top+38,top+72].map(rail).join('') : '';
  if (style===2) body+=rail(top+24)+rail(285);
  if (style!==3) body+=repeat(n,i=>{
    const x=i*step, peak=style===2?10:0;
    return `<path fill="var(--finish)" d="M${x} 310V${top+peak}l${size/2} ${-peak}l${size/2} ${peak}V310Z"/>`+
      rect(x+size-3,top+peak,3,310-top-peak,hue('shade'),.21)+rect(x,top+peak,2,310-top-peak,hue('white'),.24);
  });
  if(style<2) body+=rail(top)+rail(297);
  return body;
}

export function paint(scene,style,finish,gates,evening) {
  scene.style.setProperty('--finish',hue('tone'+finish));
  scene.classList.toggle('evening',evening);
  scene.setAttribute('aria-label', c.illustration(c.styles[style],c.finishes[finish]));
  const top=[159,177,201,218][style], count=Math.min(3,gates);
  const gatesAt=[[],[400],[245,555],[122,400,678]][count];
  const posts=[-9,...gatesAt.flatMap(x=>[x-60,x+60]),809];
  let shape=gatesAt.map(x=>path(`M${x-54} 308h108l53 92h-202Z`,'path')).join('');
  posts.slice(1).forEach((end,i)=>{
    const start=posts[i], width=end-start;
    const gate=gatesAt.includes((start+end)/2);
    const sections=gate?1:Math.max(1,Math.round(width/184));
    for(let j=0;j<sections;j++){
      const x=start+j*width/sections;
      shape+=`<g transform="translate(${x} 0)"><g class="${gate?'fp-door':''}">`+panel(style,width/sections,top);
      if(gate)shape+=`<path d="M9 ${top+15}L110 299M10 300H110V${top+14}H10Z" stroke="var(--finish)" stroke-width="10" fill="none"/>
        <path d="M9 ${top+18}L109 302" stroke="var(--fp-shade)" stroke-width="5" opacity=".4"/>`+
        rect(87,top+40,26,7,hue('shade'))+rect(7,top+30,16,7,hue('shade'))+rect(7,284,16,7,hue('shade'));
      shape+='</g></g>';
      shape+=rect(x-10,top-12,20,326-top,'var(--finish)')+rect(x+4,top-12,6,326-top,hue('shade'),.24)+
        `<path d="M${x-14} ${top-8}v-6l14-6 14 6v6Z" fill="var(--finish)"/>`+rect(x-14,top-11,28,3,hue('shade'),.25);
    }
  });
  scene.querySelector('.fp-fence').innerHTML=shape;
}
