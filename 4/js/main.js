{
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;

// Phone menu
const menu=$('#menu'),nav=$('nav');
menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'));
nav.onclick=e=>{if(e.target.closest('a')){nav.classList.remove('open');menu.setAttribute('aria-expanded',false)}};

// Silent loops load and play only while they are on screen
if(!calm){
  const seen=new IntersectionObserver(list=>list.forEach(({target:v,isIntersecting})=>{
    if(isIntersecting){if(!v.src)v.src=v.dataset.src;v.play().catch(()=>{})}else v.pause();
  }),{rootMargin:'120px'});
  $$('video[data-src]').forEach(v=>{v.muted=true;seen.observe(v)});
}

// YouTube loads only after a click
$$('.yt').forEach(b=>b.onclick=()=>{
  if(b.classList.contains('on'))return;
  const f=document.createElement('iframe');
  f.src='https://www.youtube-nocookie.com/embed/'+b.dataset.id+'?autoplay=1&rel=0';
  f.title=b.dataset.title;f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;
  f.referrerPolicy='strict-origin-when-cross-origin';
  const box=document.createElement('div');box.className='yt on';box.append(f);b.replaceWith(box);
});

// Full-screen viewer for images and clips
const box=$('dialog'),view=$('#view'),items=$$('[data-full]');let at=0;
const show=i=>{
  at=(i+items.length)%items.length;const b=items[at],video=b.dataset.full.endsWith('.mp4');
  const el=document.createElement(video?'video':'img');
  if(video){el.controls=el.autoplay=el.loop=el.muted=el.playsInline=true}else el.alt=$('img',b)?.alt||'';
  el.src=b.dataset.full;view.className=b.dataset.long?'long':'';view.replaceChildren(el);view.scrollTop=0;
};
items.forEach((b,i)=>b.onclick=()=>{show(i);box.showModal()});
$('#shut').onclick=()=>box.close();
$('#prev').onclick=()=>show(at-1);$('#nextp').onclick=()=>show(at+1);
view.onclick=e=>{if(e.target===view)box.close()};
box.onclose=()=>view.replaceChildren();
box.onkeydown=e=>{if(e.target.tagName==='VIDEO')return;if(e.key==='ArrowRight')show(at+1);if(e.key==='ArrowLeft')show(at-1)};
}
