const preview=$('#preview');
const finder=$('#finder');
let playlist=[];
let position=0;
function showModel(index){
 position=(index+playlist.length)%playlist.length;
 const m=playlist[position];
 const url='https://sketchfab.com/3d-models/'+m.id;
 preview.innerHTML=`<div class="detail-head"><div class="controls"><button aria-label="Previous model" data-skip="-1">${icon('prev')}</button><button aria-label="Next model" data-skip="1">${icon('next')}</button></div><span>${position+1} / ${playlist.length}</span><button aria-label="Close preview" data-close>${icon('close')}</button></div>
 <div class="detail"><div class="viewer" style="background-image:url('${m.thumb}')">
 <iframe title="Interactive 3D preview" allow="autoplay; fullscreen; xr-spatial-tracking" allowfullscreen src="https://sketchfab.com/models/${m.id}/embed?autostart=1&ui_theme=dark&ui_infos=0"></iframe></div>
 <section><h2>${escapeText(m.name)}</h2>
 <a class="cta" target="_blank" rel="noopener" href="${url}">${icon(m.free?'download':'external')}${m.free?'Download on Sketchfab':'View on Sketchfab'}</a>
 <div class="metrics"><span>Vertices <b>${m.vert}</b></span><span>Triangles <b>${m.tri}</b></span></div>
 <div class="metrics"><a href="${url}" target="_blank" rel="noopener">${icon('heart')} Likes <b id="likes">${m.likes}</b></a><a href="${url}" target="_blank" rel="noopener">${icon('download')} Downloads <b id="downloads">…</b></a></div>
 <p>${escapeText(m.desc)}</p><div class="tags">${m.tags.map(t=>'<span>#'+escapeText(t)+'</span>').join(' ')}</div>
 <div class="stats">${['Style','Chaos','Energy','Power','Agility','Defense'].map((s,i)=>`<label>${s}<meter max="100" value="${38+parseInt(m.id.slice(i*2,i*2+2),16)%62}"></meter></label>`).join('')}</div>
 </section></div>`;
 if(!preview.open)preview.showModal();
 preview.scrollTop=0;
 const downloads=$('#downloads'), likes=$('#likes');
 fetch('https://api.sketchfab.com/v3/models/'+m.id).then(r=>r.json()).then(data=>{
   downloads.textContent=data.downloadCount?.toLocaleString()??'—';
   likes.textContent=data.likeCount?.toLocaleString()??m.likes;
 }).catch(()=>downloads.textContent='—');
}
preview.onclose=()=>preview.replaceChildren();
const searchResults=$('#matches');
const query=$('#finder input');
const allItems=[marsfall,{name:'Jazz Racer',type:'Games',thumb:'jazz-racer.jpg',url:'games.html'},...shop,...models];
function findMatches(){
 const q=query.value.toLowerCase().trim();
 const items=allItems.filter(m=>[m.name,m.type,...(m.tags||[])].join(' ').toLowerCase().includes(q));
 searchResults.innerHTML=items.map(m=>{
  const label=`<img loading="lazy" src="${m.thumb}" alt=""><span>${escapeText(m.name)}</span><small>${m.type||(m.free?'Free model':'Preview')}</small>`;
  return m.url?`<a href="${m.url}">${label}</a>`:`<button data-id="${m.id}">${label}</button>`;
 }).join('')||'<p>No results. Try a different search.</p>';
 searchResults.scrollTop=0;
}
$('#find').onclick=()=>{findMatches();finder.showModal();query.focus()};
query.oninput=findMatches;
document.addEventListener('click',e=>{
 const action=e.target.closest('button');
 if(e.target instanceof HTMLDialogElement){
   const b=e.target.getBoundingClientRect();
   if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)e.target.close();
 }
 if(!action)return;
 if(action.hasAttribute('data-close'))action.closest('dialog').close();
 if(action.dataset.skip)showModel(position+Number(action.dataset.skip));
 if(action.dataset.id){
   playlist=finder.open?Array.from(searchResults.querySelectorAll('button'),b=>models.find(m=>m.id===b.dataset.id)):page==='index'?featured:visible;
   if(finder.open)finder.close();
   showModel(playlist.findIndex(m=>m.id===action.dataset.id));
 }
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape' && finder.open){
   e.preventDefault();
   finder.close();
   return;
 }
 if(e.key==='Escape'&&$('#links').classList.contains('open'))$('#menu').click();
 if(!preview.open)return;
 if(e.key==='ArrowRight')showModel(position+1);
 if(e.key==='ArrowLeft')showModel(position-1);
});
