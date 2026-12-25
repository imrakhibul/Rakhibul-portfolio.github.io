(()=>{
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const fine=matchMedia('(pointer:fine)').matches;

/* boot sequence */
const boot=$('#boot'),bt=$('#bootText'),fill=$('#boot i');
const msgs=['initialising interface','loading modules','calibrating particles','welcome'];
let p=0;
const tick=setInterval(()=>{
  p=Math.min(100,p+(rm?100:Math.random()*14+6));
  fill.style.width=p+'%';bt.textContent=msgs[Math.min(3,p/26|0)];
  if(p>=100){clearInterval(tick);setTimeout(start,250)}
},110);
function start(){boot.classList.add('off');scramble($('#name'));if(!rm)type()}

/* name scramble */
function scramble(el){
  const t=el.dataset.text,ch='!<>-_\\/[]{}=+*^?#01';
  if(rm){el.textContent=t;return}
  let f=0;
  const id=setInterval(()=>{
    el.textContent=[...t].map((c,i)=>c===' '||i<f/2?c:ch[Math.random()*ch.length|0]).join('');
    if(++f>t.length*2+2){clearInterval(id);el.textContent=t}
  },35);
}

/* typed roles */
const roles=['programmer','web designer','developer','freelancer'],ty=$('#typed');
let ri=0,ci=0,del=false;
function type(){
  const w=roles[ri];ty.textContent=w.slice(0,ci);
  if(!del&&ci===w.length){del=true;return setTimeout(type,1500)}
  if(del&&ci===0){del=false;ri=(ri+1)%roles.length}
  ci+=del?-1:1;setTimeout(type,del?45:95);
}

/* particle network */
const cv=$('#bg'),cx=cv.getContext('2d');
let pts=[],mouse={x:-999,y:-999},gx=-999,gy=-999,tx=-999,ty2=-999;
function size(){
  const d=Math.min(devicePixelRatio||1,2),w=innerWidth,h=innerHeight;
  cv.width=w*d;cv.height=h*d;cv.style.width=w+'px';cv.style.height=h+'px';cx.setTransform(d,0,0,d,0,0);
  pts=Array.from({length:Math.min(110,w*h/14000|0)},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4}));
}
size();addEventListener('resize',size);
addEventListener('pointermove',e=>{mouse.x=tx=e.clientX;mouse.y=ty2=e.clientY});
const glow=$('#glow');
function frame(){
  const w=innerWidth,h=innerHeight;
  cx.clearRect(0,0,w,h);
  for(const a of pts){
    if(!rm){a.x+=a.vx;a.y+=a.vy}
    if(a.x<0||a.x>w)a.vx*=-1;if(a.y<0||a.y>h)a.vy*=-1;
    const dm=Math.hypot(a.x-mouse.x,a.y-mouse.y);
    if(dm<170){cx.strokeStyle=`rgba(45,226,255,${(1-dm/170)*.6})`;cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(mouse.x,mouse.y);cx.stroke();if(!rm){a.x+=(mouse.x-a.x)*.004;a.y+=(mouse.y-a.y)*.004}}
    cx.fillStyle='rgba(200,195,255,.85)';cx.fillRect(a.x-1,a.y-1,2,2);
  }
  for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){
    const d=Math.hypot(pts[i].x-pts[j].x,pts[i].y-pts[j].y);
    if(d<125){cx.strokeStyle=`rgba(124,92,255,${(1-d/125)*.35})`;cx.beginPath();cx.moveTo(pts[i].x,pts[i].y);cx.lineTo(pts[j].x,pts[j].y);cx.stroke()}
  }
  gx+=(tx-gx)*.08;gy+=(ty2-gy)*.08;
  if(fine)glow.style.transform=`translate(${gx}px,${gy}px)`;
  requestAnimationFrame(frame);
}
frame();
if(!fine)glow.style.display='none';

/* 3D tilt + spotlight on cards and avatar */
$$('.card,.tilt').forEach(el=>{
  el.addEventListener('pointermove',e=>{
    const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    el.style.setProperty('--mx',x*100+'%');el.style.setProperty('--my',y*100+'%');
    if(!rm&&fine)el.style.transform=`perspective(800px) rotateX(${(.5-y)*10}deg) rotateY(${(x-.5)*12}deg)`;
  });
  el.addEventListener('pointerleave',()=>el.style.transform='');
});

/* magnetic buttons */
if(fine&&!rm)$$('.magnetic').forEach(b=>{
  b.addEventListener('pointermove',e=>{
    const r=b.getBoundingClientRect();
    b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.25}px,${(e.clientY-r.top-r.height/2)*.35}px)`;
  });
  b.addEventListener('pointerleave',()=>b.style.transform='');
});

/* scroll reveal, progress bar, active nav */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
$$('.rv').forEach(el=>io.observe(el));
const bar=$('#progress');
addEventListener('scroll',()=>{bar.style.transform=`scaleX(${scrollY/(document.documentElement.scrollHeight-innerHeight||1)})`},{passive:true});
const links=$$('.nav nav a');
const so=new IntersectionObserver(es=>es.forEach(e=>{
  if(e.isIntersecting)links.forEach(l=>l.classList.toggle('on',l.getAttribute('href')==='#'+e.target.id));
}),{rootMargin:'-45% 0px -50% 0px'});
$$('main section').forEach(s=>so.observe(s));

/* duplicate marquee for a seamless loop */
const tr=$('.track');tr.innerHTML+=tr.innerHTML;
})();
