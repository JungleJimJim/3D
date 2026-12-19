function mountTV(){
  document.querySelector("#broadcast").innerHTML = "<section class=\"tv-section\" id=\"jungle-jim-tv\">\r\n      <div class=\"shell tv-layout\">\r\n        <div class=\"tv-copy\">\r\n          <p class=\"eyebrow\"><span></span> NOW TRANSMITTING</p>\r\n          <h2>Jungle Jim<br><em>TV.</em></h2>\r\n          <p>Product demos, animated creatures and strange new worlds—broadcast direct from the Jungle Jim archive.</p>\r\n          <div class=\"channel-readout\"><small>NOW PLAYING</small><strong id=\"tv-now-playing\">CH 01 / BACKGROUND PEOPLE</strong></div>\r\n          <div class=\"channel-list\" id=\"channel-list\" role=\"group\" aria-label=\"Jungle Jim TV channels\"></div>\r\n          <a class=\"youtube-link\" href=\"https://www.youtube.com/@backgroundpeople-blender\" target=\"_blank\" rel=\"noopener\">BACKGROUND PEOPLE ON YOUTUBE <span>↗</span></a>\r\n        </div>\r\n        <div class=\"tv-stage\" id=\"tv-stage\">\r\n          <div class=\"tv-glow\" aria-hidden=\"true\"></div>\r\n          <div class=\"tv-set\" id=\"tv-set\">\r\n            <div class=\"tv-antenna\" aria-hidden=\"true\"><i></i><i></i><b></b></div>\r\n            <div class=\"tv-case\">\r\n              <div class=\"tv-bezel\">\r\n                <div class=\"tv-screen\">\r\n                  <video id=\"jungle-video\" controls playsinline preload=\"metadata\"></video>\r\n                  <iframe id=\"youtube-video\" title=\"Jungle Jim TV YouTube player\" referrerpolicy=\"strict-origin-when-cross-origin\" allow=\"accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share\" allowfullscreen hidden></iframe>\r\n                  <div class=\"youtube-file-fallback\" id=\"youtube-file-fallback\" hidden>\r\n                    <span>YT</span><strong>WEB PLAYER REQUIRED</strong>\r\n                    <p>YouTube blocks embedded playback from direct file previews.</p>\r\n                    <a id=\"youtube-fallback-link\" href=\"https://www.youtube.com/@backgroundpeople-blender/videos\" target=\"_blank\" rel=\"noopener\">WATCH THIS VIDEO ↗</a>\r\n                  </div>\r\n                  <div class=\"tv-scanlines\" aria-hidden=\"true\"></div>\r\n                  <div class=\"tv-glass\" aria-hidden=\"true\"></div>\r\n                  <button class=\"tv-start\" id=\"tv-start\" type=\"button\"><span>▶</span> START BROADCAST</button>\r\n                </div>\r\n              </div>\r\n              <div class=\"tv-controls\" aria-hidden=\"true\">\r\n                <div class=\"tv-logo\">JUNGLE<br><b>JIM</b></div>\r\n                <div class=\"dial\"><i></i></div><div class=\"dial small\"><i></i></div>\r\n                <div class=\"speaker\"></div>\r\n              </div>\r\n            </div>\r\n            <div class=\"tv-feet\" aria-hidden=\"true\"><i></i><i></i></div>\r\n          </div>\r\n          <div class=\"tv-floor\" aria-hidden=\"true\"></div>\r\n          <p class=\"orbit-hint\">MOVE LEFT / RIGHT TO LOOK AROUND</p>\r\n        </div>\r\n      </div>\r\n    </section>\r\n\r\n    ";
const tvChannels = [
  {title:'Background People', src:'https://public-files.gumroad.com/hxq4v5n0q7qcdfk20knmlcbwyogj', poster:'https://public-files.gumroad.com/9og9925c40qn23seoa4die3yi432'},
  {title:'FBX Asset Library', src:'https://public-files.gumroad.com/i2xvsgcif942rvdka1ycxahb11xf', poster:'https://public-files.gumroad.com/l9im1o9mr4h5dgi9whzvo27elp0x'},
  {title:'Animated Animals', src:'https://public-files.gumroad.com/4sypthwijb3beb4okk8vvfmev0ry', poster:'https://public-files.gumroad.com/z2mohdrlbk2yesdufevzcseqzg04'},
  {title:'Business Bundle', src:'https://public-files.gumroad.com/wwxdqtluhuof9t76g3b3ktng5sra', poster:'https://public-files.gumroad.com/axi7se707pajsmseqx326ah838bf'},
  {title:'Business People', src:'https://public-files.gumroad.com/giuudvb8nnmot5flph86u7vve0hf', poster:'https://public-files.gumroad.com/3hk6bwk50cgk7lezcxma9bdyxg3t'},
  {title:'Indoor Plants', src:'https://public-files.gumroad.com/o45styxxcldz7wgykz550kgvw82e', poster:'https://public-files.gumroad.com/8snbgg2m7crw2zjv82wx5smtfrak'},
  {title:'Sci-fi Materials', src:'https://public-files.gumroad.com/yykuz6hjemei7t2xkq2praliesui', poster:'https://public-files.gumroad.com/mx8f7mf2ah1l6un752ks2k6ap73u'},
  {title:'Uasset to FBX', src:'https://public-files.gumroad.com/e51qm5q4ctuokqwjquau7954tgn2', poster:'https://public-files.gumroad.com/99an1fpaf7cwnkce9nk6o8kldjwn'},
  {title:'Alien Spaceship', src:'https://public-files.gumroad.com/h5xyadsdwvqeug0sz4z5b1g857ct', poster:'https://public-files.gumroad.com/z8m8pxlasiiqlxv49mieuvdxbc4o'},
  {title:'Akira Motorcycle Animation', type:'youtube', id:'l7_8FLPQcRk'},
  {title:'Background People — Features', type:'youtube', id:'KQ3GOdiJZhA'},
  {title:'5 New Blender Add-ons', type:'youtube', id:'R3vSTmi9LrY'}
];
const tvVideo=document.querySelector('#jungle-video'), ytVideo=document.querySelector('#youtube-video'), ytFallback=document.querySelector('#youtube-file-fallback'), ytFallbackLink=document.querySelector('#youtube-fallback-link'), tvList=document.querySelector('#channel-list'), tvNow=document.querySelector('#tv-now-playing'), tvStart=document.querySelector('#tv-start');
tvList.innerHTML=tvChannels.map((c,i)=>`<button type="button" data-channel="${i}" class="${i===0?'active':''}"><b>${String(i+1).padStart(2,'0')}</b><span>${c.title}</span><small>${c.type==='youtube'?'YT':'GM'}</small></button>`).join('');
function tuneTV(index, autoplay=false){
  const channel=tvChannels[index]; tvVideo.pause(); ytVideo.src=''; ytFallback.hidden=true;
  if(channel.type==='youtube'){
    tvVideo.hidden=true; tvStart.hidden=true;
    if(location.protocol==='file:'){
      ytVideo.hidden=true; ytFallback.hidden=false; ytFallbackLink.href=`https://www.youtube.com/watch?v=${channel.id}`;
    }else{
      ytVideo.hidden=false; const origin=encodeURIComponent(location.origin); ytVideo.src=`https://www.youtube.com/embed/${channel.id}?rel=0&origin=${origin}${autoplay?'&autoplay=1':''}`;
    }
  }else{
    ytVideo.hidden=true; ytFallback.hidden=true; tvVideo.hidden=false; tvVideo.src=channel.src; tvVideo.poster=channel.poster; tvVideo.load();
    tvStart.hidden=autoplay; if(autoplay) tvVideo.play().catch(()=>{tvStart.hidden=false;});
  }
  tvNow.textContent=`CH ${String(index+1).padStart(2,'0')} / ${channel.title.toUpperCase()}`;
  tvList.querySelector('.active')?.classList.remove('active'); tvList.querySelector(`[data-channel="${index}"]`).classList.add('active');
}
tvList.addEventListener('click',e=>{const button=e.target.closest('[data-channel]');if(button)tuneTV(Number(button.dataset.channel),true)});
tvStart.addEventListener('click',()=>{tvStart.hidden=true;tvVideo.play().catch(()=>{tvStart.hidden=false;})});
tvVideo.addEventListener('play',()=>tvStart.hidden=true); tuneTV(0);

const tvStage=document.querySelector('#tv-stage'), tvSet=document.querySelector('#tv-set');
if(!matchMedia('(pointer: coarse), (prefers-reduced-motion: reduce)').matches){
  tvStage.addEventListener('pointermove',e=>{const r=tvStage.getBoundingClientRect(),x=((e.clientX-r.left)/r.width-.5)*2;tvSet.style.setProperty('--tv-ry',`${x*7}deg`);tvSet.style.setProperty('--tv-x',`${x*8}px`)});
  tvStage.addEventListener('pointerleave',()=>{tvSet.style.setProperty('--tv-ry','0deg');tvSet.style.setProperty('--tv-x','0px')});
}


}
