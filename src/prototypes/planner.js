import {fence as c} from '../data/content.js';
import {paint} from './garden.js';
import {layout} from './layout.js';
import '../styles/tokens.css';
import './garden.css';
import './planner.css';

const $ = id => document.getElementById(id);
$('planner').innerHTML = layout;
const scene = document.querySelector('.garden');
const params = new URLSearchParams(location.search);
const read = (name, fallback, min, max) => {
  const value = params.get(name);
  const n = Number(value);
  return value && Number.isInteger(n) && n >= min && n <= max ? n : fallback;
};
let style = read('style',0,0,3), finish = read('finish',0,0,3);
let gates = read('gates',1,0,20), evening = !!read('sunset',0,0,1);
let custom = false, generated = '', previous = null;
$('unsure').checked = params.get('ft') === 'unknown';
const feet = Number(params.get('ft'));
$('length').value = feet >= 1 && feet <= 99999 ? feet : 100;
const pressed = (id, active) => $(id).setAttribute('aria-pressed',active);
function status(text='') {
  $('status').textContent=text;
  $('manual').hidden=true;
}
function editing(on) {
  $('message').hidden=on;
  $('draft').hidden=!on;
  $('edit').textContent=on ? c.done : c.edit;
  if (on) {
    $('draft').value=$('message').textContent;
    $('draft').focus();
  }
}
function visualize() {
  paint(scene,style,finish,gates,evening);
  c.styles.forEach((_,i)=>pressed('style'+i, i===style));
  c.finishes.forEach((_,i)=>pressed('finish'+i, i===finish));
  pressed('day',!evening); pressed('evening',evening);
  if (!gates) scene.classList.remove('open');
  $('toggle').disabled=!gates;
  $('toggle').textContent=scene.classList.contains('open')?c.close:c.open;
  $('gate-note').hidden=gates<=3;
}
function update() {
  status();
  const unknown=$('unsure').checked, len=$('length');
  const ok=unknown || (len.value!=='' && len.validity.valid);
  len.disabled=unknown;
  $('slider').disabled=unknown;
  $('slider').value=Math.min(500,Number(len.value)||1);
  $('slider').hidden=Number(len.value)>500 && ok && !unknown;
  $('error').textContent=ok?'':c.error;
  len.setAttribute('aria-invalid',!ok);
  $('count').value=gates;
  $('minus').disabled=gates===0;
  $('plus').disabled=gates===20;
  for(const id of ['edit','share','save','copy']) $(id).disabled=!ok;
  $('details').textContent=[c.styles[style], c.finishes[finish], unknown?c.lengthUnknown:
    (ok?len.value+' '+c.ft:''),c.gateCount(gates)].filter(Boolean).join(' · ');
  generated=ok?c.message(c.styles[style],c.finishes[finish],unknown?null:Number(len.value),
    gates,$('town').value.trim(),$('notes').value.trim()):c.invalid;
  $('message').textContent=generated;
  editing(false);
  custom=false;
  previous={style,finish,gates,length:len.value,unknown,town:$('town').value,notes:$('notes').value};
  visualize();
}
function change(apply) {
  if ((custom || (!$('draft').hidden && $('draft').value!==generated)) && !confirm(c.update)) {
    $('unsure').checked=previous.unknown;
    for(const id of ['length','town','notes']) $(id).value=previous[id];
    $('slider').value=previous.length;
    return;
  }
  apply(); update();
}
c.styles.forEach((_,i)=>$('style'+i).onclick=()=>change(()=>style=i));
c.finishes.forEach((_,i)=>$('finish'+i).onclick=()=>change(()=>finish=i));
for(const id of ['length','unsure','town','notes']) $(id).oninput=()=>change(()=>{});
$('slider').oninput=()=>change(()=>$('length').value=$('slider').value);
$('plus').onclick=()=>change(()=>gates++);
$('minus').onclick=()=>change(()=>gates--);
$('toggle').onclick=()=>{
  const open=scene.classList.toggle('open');
  $('toggle').textContent=open?c.close:c.open;
};
for(const id of ['day','evening']) $(id).onclick=()=>{
  evening=id==='evening'; visualize(); status();
};
$('reset').onclick=()=>{
  if ((custom||$('notes').value||$('town').value||!$('draft').hidden) && !confirm(c.confirmReset)) return;
  gates=1; style=finish=0; evening=false;
  $('length').value=100; $('notes').value=$('town').value='';
  $('unsure').checked=false; scene.classList.remove('open');
  history.replaceState(null,'',location.pathname);
  update();
};
function message() {
  return ($('draft').hidden?$('message').textContent:$('draft').value).trim();
}
$('edit').onclick=()=>{
  status();
  if ($('draft').hidden) return editing(true);
  if (!message()) return status(c.empty);
  $('message').textContent=message();
  custom=message()!==generated;
  editing(false);
  if(custom)status(c.edited);
};
async function copy(text, shared=false) {
  if (!text) return status(c.empty);
  try {
    await navigator.clipboard.writeText(text);
    status(shared?c.shared:c.copied);
  } catch {
    status(c.select);
    $('manual').value=text;
    $('manual').hidden=false;
    $('manual').select();
  }
}
$('copy').onclick=()=>copy(message());
$('share').onclick=()=>{
  const url=new URL(c.href,location.origin);
  url.search=new URLSearchParams({style,finish,gates,sunset:Number(evening),
    ft:$('unsure').checked?'unknown':$('length').value});
  copy(url.href,true);
};
$('save').onclick=()=>{
  if (!message()) return status(c.empty);
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob([message()],{type:'text/plain;charset=utf-8'}));
  link.download=c.file;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),5000);
  status(c.downloaded);
};
update();
