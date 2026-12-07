const languageNames={en:'English',zh:'简体中文',my:'မြန်မာ',km:'ខ្មែរ',vi:'Tiếng Việt',id:'Bahasa Indonesia',th:'ไทย',es:'Español',fr:'Français',pt:'Português'};
const lang=document.getElementById('lang');
if(lang){
  lang.value=localStorage.getItem('dwlang')||'en';
  lang.addEventListener('change',()=>{localStorage.setItem('dwlang',lang.value);document.documentElement.lang=lang.value;});
}
const genreClass=g=>(g||'drama').toLowerCase().replace(/[^a-z]/g,'');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
async function loadCatalog(){
 const grid=document.getElementById('catalogGrid'); if(!grid)return;
 const [items]=await Promise.all([fetch('catalog.json').then(r=>r.json())]);
 const search=document.getElementById('searchDramas'), filter=document.getElementById('genreFilter');
 const initialGenre=new URLSearchParams(location.search).get('genre');
 if(filter && initialGenre && [...filter.options].some(o=>o.value===initialGenre||o.text===initialGenre)) filter.value=initialGenre;
 function render(){
  const q=(search?.value||'').trim().toLowerCase(), g=filter?.value||'all';
  const filtered=items.filter(x=>(g==='all'||x.genre===g)&&(`${x.title} ${x.genre} ${x.channel}`).toLowerCase().includes(q));
  grid.innerHTML=filtered.map(x=>`<a class="drama-card" href="drama.html?id=${encodeURIComponent(x.id)}">
   <div class="drama-art ${genreClass(x.genre)}"><span class="art-tag">${esc(x.genre.toUpperCase())}</span></div>
   <div class="drama-card-body"><h3>${esc(x.title)}</h3><p>${esc(x.channel)}</p><div class="card-meta"><span>VIEW DETAILS</span><span>#${String(x.id).padStart(3,'0')}</span></div></div>
  </a>`).join('')||'<p class="muted">No dramas match your search.</p>';
  document.getElementById('resultCount').textContent=`${filtered.length} titles`;
 }
 search?.addEventListener('input',render); filter?.addEventListener('change',render); render();
}
async function loadDrama(){
 const host=document.getElementById('dramaDetail');if(!host)return;
 const id=Number(new URLSearchParams(location.search).get('id'));
 const items=await fetch('catalog.json').then(r=>r.json());
 const item=items.find(x=>x.id===id);
 if(!item){host.innerHTML='<h1>Drama not found</h1><a class="back-link" href="catalog.html">← Back to catalogue</a>';return;}
 const exactId=item.verified_video_id;
 const player=exactId
  ? `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(exactId)}?rel=0" title="${esc(item.title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`
  : `<div class="player-fallback"><span class="status-chip">VIDEO ID NOT VERIFIED YET</span><h2>We’re checking the official upload</h2><p>This catalogue entry does not yet contain a verified YouTube video ID. We won’t show an unrelated video as if it were this drama. You can search the named official channel below.</p><a href="${esc(item.search_url)}" target="_blank" rel="noopener">Find this drama on YouTube ↗</a></div>`;
 host.innerHTML=`<a class="back-link" href="catalog.html">← Back to all dramas</a>
 <div class="player-heading"><span class="eyebrow">${esc(item.genre.toUpperCase())} · DRAMAWORLD</span><h1>${esc(item.title)}</h1><p class="muted">Published channel: ${esc(item.channel)}</p></div>
 <div class="player-shell"><div class="player-screen">${player}</div>
 <aside class="episode-side"><span class="pill">INDEPENDENT DRAMA PAGE</span><h2>About this title</h2><p>This page has its own shareable address. When an exact public video ID with embedding enabled is verified, the video will play directly here.</p><p><strong>Source channel:</strong><br>${esc(item.channel)}</p><p><a class="text-link" href="${esc(item.channel_url)}" target="_blank" rel="noopener">Open official channel ↗</a></p><div class="notice">Playback is hosted by YouTube. Availability, ads, sign-in prompts and embedding permissions are controlled by YouTube and the uploader.</div></aside></div>`;
}
loadCatalog();loadDrama();