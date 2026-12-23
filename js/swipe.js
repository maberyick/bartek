const box=document.querySelector('.pages'),secs=[...document.querySelectorAll('section')],links=[...document.querySelectorAll('header a')];
const arrows=[...document.querySelectorAll('.arrow button')];
function mark(){
  const i=Math.round(box.scrollLeft/box.clientWidth);
  if(document.body.dataset.p==i)return;
  document.body.dataset.p=i;
  document.body.style.backgroundColor=`var(--g${i})`;
  arrows[0].disabled=i===0;arrows[1].disabled=i===secs.length-1;
  links.forEach(a=>a.hash==='#'+secs[i].id&&a.closest('nav')?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
}
const calm=matchMedia('(prefers-reduced-motion:reduce)');
const go=(i,behavior=calm.matches?'instant':'smooth')=>secs[i]&&box.scrollTo({left:i*box.clientWidth,behavior});
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]');if(!a)return;
  const i=secs.findIndex(s=>'#'+s.id===a.hash);if(i<0)return;
  e.preventDefault();history.replaceState(null,'',a.hash);go(i);
});
document.addEventListener('keydown',e=>{
  const d={ArrowRight:1,ArrowLeft:-1}[e.key];
  if(d&&!opened()&&!e.altKey&&!e.metaKey&&!e.ctrlKey){e.preventDefault();go(+document.body.dataset.p+d)}
});
arrows.forEach((b,k)=>b.onclick=()=>go(+document.body.dataset.p+(k?1:-1)));
box.addEventListener('scroll',mark,{passive:true});
mark();
// open a direct link such as /#work on the right page, without sliding there
const open=()=>{const i=secs.findIndex(s=>'#'+s.id===location.hash);if(i>=0)go(i,'instant')};
addEventListener('load',open);addEventListener('hashchange',open);open();

// project cards: open over the page, keep a link of their own, close with the back button
const opened=()=>document.querySelector('dialog[open]');
const show=()=>{opened()?.close();const d=location.hash&&document.getElementById(location.hash.slice(1));if(d?.tagName==='DIALOG'){if(+document.body.dataset.p!==1)go(1,'instant');d.showModal()}};
document.querySelectorAll('[data-card]').forEach(b=>b.onclick=()=>{history.pushState(null,'','#'+b.dataset.card);show()});
document.querySelectorAll('dialog').forEach(d=>{
  d.addEventListener('click',e=>{if(e.target===d||e.target.closest('.x'))d.close()});
  d.addEventListener('close',()=>{if(location.hash==='#'+d.id)history.replaceState(null,'','#work')});
});
addEventListener('popstate',show);show();

// the still logo shows at once; the moving one takes its place when it has loaded, unless the visitor asked for less motion
const buddy=document.querySelector('.buddy');
if(buddy&&!calm.matches){const m=new Image();m.onload=()=>buddy.querySelector('img').src=m.src;m.src='/img/mascot.webp'}
// it jumps when pressed
if(buddy)buddy.onclick=()=>{buddy.classList.remove('hi');void buddy.offsetWidth;buddy.classList.add('hi');setTimeout(()=>buddy.classList.remove('hi'),950)};

// Details page: point at or tap a note to light up its part
document.querySelectorAll('.stack').forEach(s=>{const L=[...s.querySelectorAll('li')],D=s.querySelectorAll('.tall i'),P=s.querySelectorAll('.tall path');let kept=-1;
const show=k=>{s.classList.toggle('pick',k>=0);[L,D,P].forEach(g=>g.forEach((e,j)=>e.classList.toggle('on',j===k)));if(k>=0)s.style.setProperty('--y',D[k].style.top)};
L.forEach((e,k)=>{e.addEventListener('pointerenter',v=>v.pointerType==='mouse'&&show(k));e.addEventListener('pointerleave',v=>v.pointerType==='mouse'&&show(kept));e.addEventListener('click',()=>{kept=kept===k?-1:k;show(kept)})})});
