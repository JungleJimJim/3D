const $ = selector => document.querySelector(selector);
const page = location.pathname.split('/').pop().replace('.html','') || 'index';
const categories = {characters:'Characters', scifi:'Sci-Fi', vehicles:'Vehicles', animals:'Animals', potatoes:'Potatoes'};
const artwork = {
  tools:'M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-7.91 7.91a2.12 2.12 0 0 1-3-3l7.91-7.91a6 6 0 0 1 7.94-7.94z',
  cube:'M12 2 3 7v10l9 5 9-5V7L12 2ZM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5',
  play:'M8 6h8c3 0 4 2 5 6l1 5c.6 3-2 4-4 2l-3-3H9l-3 3c-2 2-4.6 1-4-2l1-5c1-4 2-6 5-6ZM6 11h4m-2-2v4m7-1h.1m2-2h.1',
  bag:'M4 7h16l1 14H3L4 7Zm4 2V6a4 4 0 0 1 8 0v3',
  search:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6',
  next:'m9 5 7 7-7 7', prev:'m15 5-7 7 7 7',
  arrow:'M4 12h16m-7-7 7 7-7 7',
  external:'M5 19 19 5M6 5h13v13',
  close:'m5 5 14 14M5 19 19 5', menu:'M3 6h18M3 12h18M3 18h18',
  download:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
  heart:'M12 21 3 12C-2 5 7 0 12 6c5-6 14-1 9 6Z',
  tv:'M2 6h20v14H2zM8 2l4 4 4-4M7 23h10'
};
const icon = name => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${artwork[name]}"/></svg>`;
const escapeText = text => String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const models = Object.entries(window.LIBRARY).map(([id,model])=>({
  ...model, id, ...window.MODEL_METADATA[id],
  name:model.name.replace(/\s*by jungle jim/ig,'').replace(/\s*\(animated\)/ig,'').replace(/ Free DL$/i,'').trim()
}));
const free = models.filter(m=>m.free);
const toolSlugs = new Set([
  'video-background-remover-ben3-studio',
  'long-cat-avatar-studio',
  'AI-image-video-studio',
  'uasset-to-fbx-exporter-unreal-engine-animations-to-fbx-exporter',
  'png-to-mp4'
]);
const shopCategories = ['Tools','Blender Add-ons','Software','Textures','3D Models'];
const shop = window.PRODUCTS.map(p=>{
  const tool = toolSlugs.has(new URL(p.url).pathname.split('/').pop());
  const software = /image & video studio|uasset|pngs to mp4/i.test(p.name);
  const type = tool ? 'Tools' : software ? 'Software' : p.category==='software' ? 'Blender Add-ons' : p.category==='materials' ? 'Textures' : '3D Models';
  return {...p,type,software,thumb:'shop/'+p.image.split('/').pop()+'.webp'};
});
const gameUrl='https://junglejimjim.itch.io/jazz-racer';
const marsfall={name:'Marsfall',type:'Games',thumb:'marsfall.jpg',url:'https://backgroundpeople.gumroad.com/l/Marsfall'};
const youtubeChannel='https://www.youtube.com/@AINIMANIA-3D/videos';
const twitterProfile='https://x.com/jungle_jimjim';
document.addEventListener('error',event=>{
  const image=event.target;
  if(!(image instanceof HTMLImageElement))return;
  const product=shop.find(p=>p.thumb===image.getAttribute('src'));
  if(product?.image)image.src=product.image;
},true);
const brand=`<a class="wordmark" href="index.html" aria-label="Jungle Jim home"><svg width="46" height="34" viewBox="0 0 46 34" fill="currentColor" aria-hidden="true"><path d="M12 1h14l-6 23-10 9H0l2-9h7l4-15h-3zm16 0h17l-6 23-10 9H16l10-9h2l4-15h-6z"/></svg>JUNGLE JIM</a>`;
const navItems=[['index','Home'],['models','Free 3D Models'],['games','Games'],['tools','Tools'],['shop','Shop'],['tv','Jungle Jim TV']];
const current=categories[page]?'models':page;
const controls = label=>`<div class="controls"><button aria-label="Previous ${label}" data-step="-1">${icon('prev')}</button><button aria-label="Next ${label}" data-step="1">${icon('next')}</button></div>`;
const browse = (title,href,action)=>`<div class="section-title"><h2>${title}</h2><a href="${href}">${action} ${icon('arrow')}</a>${controls(title)}</div>`;
const gameFeature=`<a class="marsfall" href="${marsfall.url}" target="_blank" rel="noopener">
  <img src="${marsfall.thumb}" alt="" loading="lazy">
  <div>
    <div class="kicker"><i></i> EARLY ACCESS</div>
    <h2>${marsfall.name}</h2>
    <span class="cta">View on Gumroad ${icon('external')}</span>
  </div>
</a>
<div class="race"><img src="jazz-racer.jpg" alt="Jazz Racer Deluxe cover"><div><h2>Jazz Racer</h2>
  ${page==='games'?`<iframe title="Jazz Racer on itch.io" src="https://itch.io/embed/5324164?linkback=true" width="552" height="167"></iframe><a class="inline" href="${gameUrl}">Jazz Racer on itch.io ${icon('external')}</a>`:
  `<a class="cta" href="games.html">${icon('play')} Explore games ${icon('arrow')}</a>`}
</div></div>`;
const categoryLink=t=>t==='Tools'?'tools.html':'shop.html?type='+encodeURIComponent(t);
const home=`<section class="banner">
  <img class="mascot" src="jim.webp" fetchpriority="high" alt="Jungle Jim’s gorilla mascot in a space suit and mirrored shades">
  <div class="wrap"><div class="intro">
    <div class="kicker"><i></i> 3D ARTIST &amp; GAME DEVELOPER</div>
    <h1>Jungle Jim</h1>
    <p>World Famous Mediocre 3D artist</p>
    <div class="actions"><a class="cta" href="models.html">${icon('cube')} Free 3D Models</a>
    <a class="cta outline" href="games.html">${icon('play')} Games</a>
    <a class="cta outline" href="tools.html">${icon('tools')} Tools</a>
    <a class="cta outline" href="shop.html">${icon('bag')} Shop</a></div>
  </div></div>
</section>
<div class="wrap">
  <section class="shelf" id="explore">${browse('Free 3D Models','models.html','View all '+free.length)}<div class="rail" id="featured"></div>
  <div class="groups">${Object.entries(categories).map(([slug,name])=>`<a href="${slug}.html">${name} ${icon('external')}</a>`).join('')}</div></section>
  <section class="shelf" id="games">${gameFeature}</section>
  <section class="shelf" id="catalog">${browse('Shop','shop.html','View all '+shop.length)}<div class="rail" id="picks"></div>
  <div class="groups">${shopCategories.map(type=>`<a href="${categoryLink(type)}">${type} ${icon('external')}</a>`).join('')}</div></section>
  <section id="about" class="scene"><img src="art/about.webp" alt="" loading="lazy"><div><h2>Jungle Jim</h2><p>World Famous Mediocre 3D artist &nbsp; / &nbsp; 3D <span>♥</span> AI</p><a href="tv.html" class="inline">${icon('tv')} Watch Jungle Jim TV</a></div></section>
</div>`;
const catalogPage=page==='shop'||page==='tools';
const types=['All',...shopCategories,'Free'];
const selected=page==='tools'?'Tools':new URLSearchParams(location.search).get('type');
if(page==='shop'&&selected==='Tools')location.replace('tools.html');
const type=catalogPage && types.includes(selected)?selected:'All';
const shopArt={All:'shop',Tools:'tools','Blender Add-ons':'addons',Software:'software',Textures:'textures','3D Models':'assets',Free:'free'};
const scene=catalogPage?shopArt[type]:page;
const shopTitle=type==='All'?'Shop':type==='Free'?'Free products':type;
const title = categories[page] || (catalogPage?shopTitle:page==='games'?'Games':page==='tv'?'Jungle Jim TV':'Free 3D Models');
const searchField=`<label>${icon('search')}<input type="search" id="filter" aria-label="Search ${title}" placeholder="Search ${page==='tools'?'tools':catalogPage?'products':'models'}…"></label>`;
function banner(withSearch=false){
  return `<div class="scene heading">
    <img src="art/${scene}.webp" alt="" fetchpriority="high">
    <div><h1>${title}</h1>${withSearch?searchField:''}
      ${page==='tv'?`<a class="inline tv-channel" href="${youtubeChannel}" target="_blank" rel="noopener">
        <svg viewBox="0 0 24 18" width="24" height="18" aria-hidden="true"><rect width="24" height="18" rx="5" fill="#f03"/><path d="M10 5 17 9 10 13Z" fill="white"/></svg>
        AINIMANIA-3D on YouTube ${icon('external')}
      </a>`:''}
    </div>
  </div>`;
}
const collection=`<div class="wrap collection">
  ${banner(true)}
  ${page==='tools'?'':'<div class="filters"></div>'}<div class="summary"><span role="status" id="total"></span>
  <select id="sort" aria-label="Sort results"><option value="featured">Featured</option>${catalogPage?'<option value="price">Price, low to high</option>':'<option value="likes">Most liked</option>'}<option value="name">Name, A–Z</option></select></div>
  <div class="grid" id="results"></div></div>`;
$('#site').innerHTML=`<header><div class="wrap bar">${brand}
<nav id="links" aria-label="Main">${navItems.map(([id,label])=>`<a href="${id}.html" ${id===current?'aria-current="page"':''}>${label}</a>`).join('')}</nav>
<div class="tools"><button id="find" aria-label="Search site">${icon('search')}</button>
<a class="store" href="https://backgroundpeople.gumroad.com/" target="_blank" rel="noopener">Gumroad ${icon('external')}</a>
<button id="menu" aria-label="Toggle navigation" aria-controls="links" aria-expanded="false">${icon('menu')}</button></div></div></header>
<main>${page==='index'?home:page==='games'?`<div class="wrap collection">${banner()}${gameFeature}</div>`:page==='tv'?`<div class="wrap tv-banner">${banner()}</div><div id="broadcast"></div>`:collection}</main>
<footer class="wrap">${brand}<a href="index.html#about">About</a><a href="https://sketchfab.com/jungle_jim">Sketchfab</a><a href="https://junglejimjim.itch.io/">itch.io</a>
  <a href="${youtubeChannel}" target="_blank" rel="noopener">YouTube</a>
  <a href="${twitterProfile}" target="_blank" rel="noopener">X (Twitter)</a>
</footer>
<dialog id="finder"><div class="finder-head">${icon('search')}<input type="search" aria-label="Search site" placeholder="Search models, games and products…"><button aria-label="Close search" data-close>${icon('close')}</button></div><div id="matches"></div></dialog>
<dialog id="preview" aria-label="3D model preview"></dialog>`;
$('#menu').onclick=e=>{
 const open=$('#links').classList.toggle('open');
 e.currentTarget.setAttribute('aria-expanded',open);
 e.currentTarget.innerHTML=icon(open?'close':'menu');
};
function card(m){
 if(m.url) return `<a class="item product" href="${m.url}" target="_blank" rel="noopener"><div class="picture"><img loading="lazy" src="${m.thumb}" alt=""><span class="tag">${m.price}</span></div><small>${m.type}</small><strong>${escapeText(m.name)} ${icon('external')}</strong></a>`;
 return `<button class="item" data-id="${m.id}"><div class="picture"><img loading="lazy" src="${m.thumb}" alt=""><span class="tag">${m.free?'Free':'Preview'}</span><span class="orbit">${icon('cube')}</span></div><strong>${escapeText(m.name)}</strong><small>${categories[m.groups[0]]} <span>${icon('heart')} ${m.likes}</span></small></button>`;
}
const favorites=['18feb3c8','0af034d8','58d86d56','6c0764c2','fa0fe76d','aa83e124','d87e750f','eea823df','215dacbe','0d669d60','85ae18b6','11625085'];
const featured=favorites.map(prefix=>free.find(m=>m.id.startsWith(prefix))).filter(Boolean);
const ordered=[...featured,...free.filter(m=>!featured.includes(m))];
let visible=[];
if(page==='index'){
  $('#featured').innerHTML=featured.map(card).join('');
  $('#picks').innerHTML=shop.slice(0,12).map(card).join('');
  for(const shelf of document.querySelectorAll('.rail')){
    const arrows=shelf.parentElement.querySelectorAll('[data-step]');
    const refresh=()=>{
      arrows[0].disabled=shelf.scrollLeft<2;
      arrows[1].disabled=shelf.scrollLeft+shelf.clientWidth>=shelf.scrollWidth-2;
    };
    for(const b of arrows)b.onclick=()=>shelf.scrollBy({left:Number(b.dataset.step)*(shelf.children[1].offsetLeft-shelf.children[0].offsetLeft)*Math.max(1,Math.floor(shelf.clientWidth/shelf.firstChild.offsetWidth)-1)});
    shelf.onscroll=refresh;
    new ResizeObserver(refresh).observe(shelf);
  }
  if(!matchMedia('(prefers-reduced-motion: reduce), (pointer:coarse)').matches){
    const hero=$('.banner');
    hero.onpointermove=e=>hero.style.setProperty('--shift',((e.clientX/innerWidth-.5)*16)+'px');
    hero.onpointerleave=()=>hero.style.setProperty('--shift','0px');
  }
  if(location.hash==='#jungle-jim-tv') location.replace('tv.html');
  if(['#catalog','#explore','#games','#about'].includes(location.hash))document.getElementById(location.hash.slice(1)).scrollIntoView();
}else if(page==='tv') mountTV();
else if(page!=='games'){
 if(page!=='tools') $('.filters').innerHTML=catalogPage?types.map(t=>`<a href="${categoryLink(t)}" class="${type===t?'chosen':''}">${t}</a>`).join(''):
 Object.entries({models:'All free',...categories}).map(([id,label])=>`<a class="${id===page?'chosen':''}" href="${id}.html">${label}</a>`).join('');
 const source=catalogPage?shop.filter(p=>type==='All'||p.type===type||(type==='Software'&&p.software)||(type==='Free'&&p.price==='FREE')):categories[page]?models.filter(m=>m.groups.includes(page)):ordered;
 const price=p=>parseFloat(p.price.replace(/[^0-9.]/g,''))||0;
 function render(){
   const q=$('#filter').value.toLowerCase().trim();
   visible=source.filter(m=>[m.name,m.type,...(m.tags||[])].join(' ').toLowerCase().includes(q));
   switch($('#sort').value){
     case 'name':visible.sort((a,b)=>a.name.localeCompare(b.name));break;
     case 'likes':visible.sort((a,b)=>b.likes-a.likes);break;
     case 'price':visible.sort((a,b)=>price(a)-price(b));break;
   }
   const noun=page==='tools'?'tool':catalogPage?'product':'model';
   $('#total').textContent=visible.length+' '+noun+(visible.length===1?'':'s');
   $('#results').innerHTML=visible.map(card).join('')||'<p>No results. Try a different search.</p>';
 }
 $('#filter').oninput=render;
 $('#sort').onchange=render;
 render();
}

