{
// Email addresses are stored encoded so simple spam bots cannot read them in the page code.
document.querySelectorAll('[data-m]').forEach(a=>{const m=[...atob(a.dataset.m)].reverse().join('');a.href='mail'+'to:'+m;a.querySelector('span').textContent=m});
document.querySelectorAll('.lk button').forEach(b=>b.addEventListener('click',()=>{
  const p=document.getElementById(b.getAttribute('aria-controls'));p.hidden=!p.hidden;b.setAttribute('aria-expanded',String(!p.hidden));
  if(!p.hidden){const s=getSelection();s.selectAllChildren(p);}
}));
const svg=document.getElementById('robot');
if(svg){
  // Planar catheter: insertion d + one constant-curvature bending section of length L.
  // Image-based control law: the tip error decays as de/dt = -lambda * e.
  const L=150,R=9,BX=0,BY=150,MAX=2.2,$=i=>document.getElementById(i);
  const yOf=t=>Math.abs(t)<1e-4?L*t/2:L*(1-Math.cos(t))/t, xOf=t=>Math.abs(t)<1e-4?L:L*Math.sin(t)/t;
  const solve=y=>{let a=-MAX,b=MAX;for(let i=0;i<40;i++){const m=(a+b)/2;yOf(m)<y?a=m:b=m}return(a+b)/2};
  const ymax=yOf(MAX)-2;
  let tgt={x:355,y:62},tip={x:215,y:BY},raf=0;
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const set=(x,y)=>{tgt={x:clamp(x,175,425),y:clamp(y,BY-ymax,BY+ymax)};go()};
  const draw=()=>{
    const th=solve(tip.y-BY),d=tip.x-xOf(th),N=24,at=(s,o)=>{const a=th*s,k=th*s;return[d+(Math.abs(th)<1e-4?L*s:L*Math.sin(k)/th)-o*Math.sin(a),BY+(Math.abs(th)<1e-4?0:L*(1-Math.cos(k))/th)+o*Math.cos(a)]};
    const path=o=>'M'+BX+' '+(BY+o)+'L'+Array.from({length:N+1},(_,i)=>at(i/N,o).map(v=>v.toFixed(1)).join(' ')).join('L');
    $('tube').setAttribute('d',path(0));$('t1').setAttribute('d',path(-R));$('t2').setAttribute('d',path(R));
    $('t1').style.stroke=th<-.03?'var(--pull)':'var(--slack)';$('t2').style.stroke=th>.03?'var(--pull)':'var(--slack)';
    $('disks').setAttribute('d',Array.from({length:8},(_,i)=>'M'+at((i+1)/8,-R-3).join(' ')+'L'+at((i+1)/8,R+3).join(' ')).join(''));
    $('tgt').setAttribute('transform','translate('+tgt.x+' '+tgt.y+')');
    $('err').setAttribute('d','M'+tip.x+' '+tip.y+'L'+tgt.x+' '+tgt.y);
    $('o1').textContent=Math.round(Math.abs(th)*180/Math.PI)+'°';$('o2').textContent=Math.round(Math.hypot(tgt.x-tip.x,tgt.y-tip.y))+' px';
  };
  const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const step=()=>{const k=still?1:.07;tip.x+=(tgt.x-tip.x)*k;tip.y+=(tgt.y-tip.y)*k;draw();raf=Math.hypot(tgt.x-tip.x,tgt.y-tip.y)>.3?requestAnimationFrame(step):0};
  const go=()=>{if(!raf)raf=requestAnimationFrame(step)};
  const at=e=>{const r=svg.getBoundingClientRect();set((e.clientX-r.left)*460/r.width,(e.clientY-r.top)*300/r.height)};
  svg.addEventListener('pointerdown',e=>{svg.setPointerCapture(e.pointerId);at(e)});
  svg.addEventListener('pointermove',e=>{if(e.buttons)at(e)});
  svg.addEventListener('keydown',e=>{const m={ArrowLeft:[-12,0],ArrowRight:[12,0],ArrowUp:[0,-12],ArrowDown:[0,12]}[e.key];if(m){e.preventDefault();set(tgt.x+m[0],tgt.y+m[1])}});
  draw();go();
}
}
// Research figures open enlarged on the same page
document.querySelectorAll('a.fig').forEach(a=>a.addEventListener('click',e=>{
  if(!window.HTMLDialogElement||e.ctrlKey||e.metaKey)return;
  e.preventDefault();
  const d=document.createElement('dialog'),i=new Image(),p=document.createElement('p'),b=document.createElement('button');
  d.className='zm';i.src=a.href;i.alt=a.querySelector('img').alt;p.textContent=a.dataset.t;b.textContent='Close';
  d.append(i,p,b);document.body.append(d);
  d.addEventListener('click',x=>{if(x.target===d||x.target===b)d.close()});
  d.addEventListener('close',()=>{d.remove();a.focus()});
  d.showModal();
}));
