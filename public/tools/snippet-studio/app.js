const el = id => document.getElementById(id);
const set = (id, val) => el(id).textContent = val;
const fields = ['url','title','desc','image'];
const data = studioData;
set('studio', data.name); el('brand').href = data.home;
set('work', data.projects); el('work').href = data.portfolio;
set('offer', data.offer); set('contact', data.contact); el('contact').href = data.email;
data.examples.forEach(([name],i)=>el('sample').add(new Option(name,String(i))));
function address(raw) {
 if(!/^https?:\/\//i.test(raw) || /[\s<>"]/.test(raw)) return null;
 try {
  const u = new URL(raw);
  return u.username || u.password || u.hash ? null : u;
 } catch { return null; }
}
function escapeTag(s) {
 return s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
}
function update() {
 const [url,title,desc,img] = fields.map(id=>el(id).value.trim());
 const u=address(url), picture=address(img);
 const host = u?.hostname || 'example.com';
 set('tc', [...title].length+' characters'); set('dc',[...desc].length+' characters');
 set('host',host); set('domain',host);
 set('crumb',u ? (u.origin+u.pathname).replaceAll(/\/(?!\/)/g, (s,i)=>i<8?s:' › ') : 'https://example.com');
 set('headline',title || 'Your page title'); set('socialTitle',title || 'Your page title');
 set('snippet',desc || 'Your description will appear here.');
 const warning = !u ? 'Use a full http or https page URL without credentials or a fragment.' :
  !title || !desc ? 'Enter a title and description to export.' :
  img && !picture ? 'Check the image URL or leave it blank.' : '';
 el('copy').disabled = el('save').disabled = !!warning;
 if(warning){set('tip',warning);set('code','Complete the page details first.');return;}
 const [t,d,a] = [title,desc,u.href].map(escapeTag);
 const tags = ['<title>'+t+'</title>','<meta name="description" content="'+d+'">',
 '<link rel="canonical" href="'+a+'">','<meta property="og:type" content="website">',
 '<meta property="og:title" content="'+t+'">','<meta property="og:description" content="'+d+'">',
 '<meta property="og:url" content="'+a+'">'];
 if(picture) tags.push('<meta property="og:image" content="'+escapeTag(picture.href)+'">');
 set('code',tags.join('\n'));
 const clips=['headline','snippet'].filter(id=>el(id).scrollHeight>el(id).clientHeight+2);
 const msg=clips.length ? 'Text clipped in this preview. Put the key benefit first.' : 'Title and description fit this search preview.';
 set('tip',host==='example.com' ? 'Example only. Replace the sample details before publishing. '+msg : msg);
}
function preset(index){
 fields.forEach((id,k)=>el(id).value=index===''?'':data.examples[Number(index)][k+1] || '');
 el('sample').value=index; update();
}
el('sample').onchange=e=>preset(e.target.value);
el('reset').onclick=()=>{preset('');el('url').focus();};
fields.forEach(id=>el(id).oninput=()=>{el('sample').value='';update();});
for(const device of ['desktop','mobile']) el(device).onclick=()=>{
 el('stage').classList.toggle('wide',device==='desktop');
 for(const id of ['desktop','mobile']) el(id).setAttribute('aria-pressed',String(device===id));
 update();
};
el('copy').onclick=async()=>{
 try {await navigator.clipboard.writeText(el('code').textContent);set('tip','HTML copied.');}
 catch {document.querySelector('details').open=true;set('tip','Select the HTML below to copy it manually.');}
};
el('save').onclick=()=>{
 const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob([el('code').textContent],{type:'text/plain;charset=utf-8'}));
 a.download='page-metadata.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
};
window.addEventListener('resize',update);
preset('0');

set('batchCopy',batchOffer.copy); set('batchPrice',batchOffer.price);
set('requestBatch',batchOffer.action); set('batchNote',batchOffer.note);
el('requestBatch').href=batchOffer.contact;
