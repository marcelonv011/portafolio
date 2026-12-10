export function initIntro(){

const controller=new AbortController();
const listen=(el,type,handler)=>el.addEventListener(type,handler,{signal:controller.signal});
const stage=document.querySelector('.hero-stage');
const enter=document.querySelector('.enter');
listen(enter,'click',()=>{
 document.body.classList.remove('at-entry');
 enter.textContent='Explorar proyectos ↓';
 const target=document.querySelector(enter.dataset.open?'#proyectos':'#perfil');
 enter.dataset.open='true';
 target.tabIndex=-1;target.focus({preventScroll:true});target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
});
function follow(e){
 const rect=stage.getBoundingClientRect(),x=(e.clientX-rect.left)/rect.width,y=(e.clientY-rect.top)/rect.height;
 stage.style.setProperty('--px',x*100+'%');stage.style.setProperty('--py',y*100+'%');
 stage.style.setProperty('--shift-x',(x-.5)*32+'px');stage.style.setProperty('--shift-y',(y-.5)*24+'px');
}
listen(stage,'pointermove',follow,{passive:true});listen(stage,'pointerdown',follow,{passive:true});

const canvas=stage.querySelector('.mesh'),ctx=canvas.getContext('2d');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let W,H,points=[],cursor=null,frame=0,visible=true;
function resize(){
 W=stage.clientWidth; H=stage.clientHeight;const ratio=Math.min(devicePixelRatio||1,2);
 canvas.width=W*ratio;canvas.height=H*ratio;ctx.setTransform(ratio,0,0,ratio,0,0);
 points=Array.from({length:Math.min(100,Math.max(40,Math.round(W*H/11000)))},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.34,vy:(Math.random()-.5)*.34}));draw(0);
}
function draw(step){
 ctx.clearRect(0,0,W,H);
 for(const a of points){a.x=(a.x+a.vx*step+W)%W;a.y=(a.y+a.vy*step+H)%H}
 const nodes=cursor?[...points,cursor]:points;
 for(let i=0;i<nodes.length;i++){
  const a=nodes[i];ctx.fillStyle='#78ded7';ctx.beginPath();ctx.arc(a.x,a.y,a===cursor?3:1.5,0,Math.PI*2);ctx.fill();
  for(let j=i+1;j<nodes.length;j++){const b=nodes[j],d=Math.hypot(a.x-b.x,a.y-b.y),limit=b===cursor?185:116;if(d>=limit)continue;
   ctx.strokeStyle='rgba(102,220,218,'+((1-d/limit)*(b===cursor?.9:.5))+')';ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()}
 }
}
let last=0;
function animate(t){draw(Math.min(2,(t-last)/16.7));last=t;frame=requestAnimationFrame(animate)}
function sync(){cancelAnimationFrame(frame);if(visible&&!document.hidden&&!reduced.matches){last=performance.now();frame=requestAnimationFrame(animate)}else draw(0)}
function track(e){const r=stage.getBoundingClientRect();cursor={x:e.clientX-r.left,y:e.clientY-r.top};if(reduced.matches)draw(0)}
listen(stage,'pointermove',track);listen(stage,'pointerdown',track);listen(stage,'pointerleave',()=>{cursor=null;draw(0)});
const sizeObserver=new ResizeObserver(resize);sizeObserver.observe(stage);const viewObserver=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()});viewObserver.observe(stage);
listen(document,'visibilitychange',sync);listen(reduced,'change',sync);resize();sync();

return ()=>{controller.abort();sizeObserver.disconnect();viewObserver.disconnect();cancelAnimationFrame(frame)};
}
