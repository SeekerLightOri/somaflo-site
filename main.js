/* Scroll drives one number: which object the liquid forms and which screen is in front. */
const CH=[...document.querySelectorAll("#stage .t")],stage=$("#stage"),tour=$("#tour"),deck=$("#deck"),phones=[...deck.children],cardsS=$("#cards"),endS=$("#end"),PH=5;
/* one column when the window is not clearly wider than tall: the same query as in look.css */
const STACK=matchMedia("(max-aspect-ratio:23/20)"),phoneMode=()=>STACK.matches;
/* free room for the object: under the header and, in one column, above the text */
const room={top:76,text:0,end:0};function measure(){room.top=innerHeight<=560&&!phoneMode()?56:76;room.text=Math.min(...CH.map(c=>c.offsetTop));room.end=endS.querySelector(".t").offsetTop;
 const q=document.documentElement.style;q.setProperty("--ct",(room.text-room.top)+"px")}
/* small cards beside the objects: the scroll counts for them */
const side=[...document.querySelectorAll("[data-card]")].map((h,n)=>{const c=SIDE[h.dataset.card],e=document.createElement("div");e.className="card";e.style.width=c.w+"px";e.innerHTML=c.html;h.append(e);return{el:h,card:e,c,at:n+1,s:new Spring(0,1.6,.75),v:-1}});
const FIELD=[
 [[.78,.42,.55,"#1f7a63",.85],[.98,.95,.6,"#263a63",.9],[.1,1,.6,"#39318a",.4]],
 [[.25,.45,.55,"#1f7a63",.75],[.05,1,.55,"#1f5f86",.6],[.95,.1,.6,"#39318a",.4]],
 [[.75,.4,.55,"#7a2f22",.7],[.95,.95,.5,"#7d5a22",.5],[.1,.9,.5,"#263a63",.6]],
 [[.25,.4,.6,"#39318a",.85],[.05,.95,.6,"#4b2d63",.8],[.95,.6,.5,"#263a63",.6]],
 [[.75,.45,.55,"#4b2d63",.95],[.95,.95,.55,"#39318a",.6],[.1,.8,.6,"#263a63",.5]],
 [[.68,.5,.55,"#1f7a63",.85],[.95,.1,.55,"#1f5f86",.7],[.1,1,.6,"#39318a",.5]],
 [[.2,.2,.6,"#263a63",.8],[.85,.9,.65,"#1f7a63",.6],[.95,.1,.5,"#4b2d63",.6]],
 [[.72,.45,.6,"#1f7a63",.8],[.95,.95,.6,"#263a63",.9],[.1,.9,.6,"#1f5f86",.4]]];
const mouse={x:-999,y:-999,k:0,vx:0,vy:0,kx:0,ky:0,kt:9},mx=new Spring(.5,.8,1),my=new Spring(.5,.8,1),px=new Spring(-999,2.2,.8),py=new Spring(-999,2.2,.8),pk=new Spring(0,1.6,1);
addEventListener("pointermove",e=>{if(e.pointerType==="touch")return;mx.to=e.clientX/innerWidth;my.to=e.clientY/innerHeight;if(!pk.to&&pk.x<.05){px.set(e.clientX);py.set(e.clientY)}px.to=e.clientX;py.to=e.clientY;pk.to=1},{passive:true});
/* a press sends a wave through the liquid */
addEventListener("pointerdown",e=>{if(calm||e.target.closest("a,button"))return;mouse.kx=e.clientX;mouse.ky=e.clientY;mouse.kt=0},{passive:true});
document.documentElement.addEventListener("pointerleave",()=>{pk.to=0});
const RAW=new Spring(0,3.2,1),G=new Spring(0,1.3,1),D=new Spring(0,2.4,.95),VEL=new Spring(0,2.4,.7),SP=new Spring(0,.95,.72);
/* long and even: the liquid needs most of the way between two objects */
const mid=(x)=>{x=clamp(x);return x*x*(3-2*x)};
const rest=(x)=>{const i=Math.floor(x);return i+mid((x-i-.13)/.74)};
function where(){const vh=innerHeight,r=tour.getBoundingClientRect(),raw=clamp(-r.top/(r.height-vh))*(CH.length-1),cp=rest(raw);const inn=(el)=>soft(clamp(1-el.getBoundingClientRect().top/vh)*1.12);return{raw,cp,g:Math.min(cp,PH)+inn(cardsS)+inn(endS),d:Math.max(0,cp-PH)}}
/* drag an object to spin it; it keeps its momentum */
const spin={x:0,y:0,vx:0,vy:0,on:null};
for(const el of[stage,endS])el.addEventListener("pointerdown",e=>{if(e.button||calm||e.target.closest("a,button"))return;spin.on={id:e.pointerId,x:e.clientX,y:e.clientY,touch:e.pointerType==="touch"};el.classList.add("spin")});
addEventListener("pointermove",e=>{const o=spin.on;if(!o||o.id!==e.pointerId)return;spin.vy=clamp((e.clientX-o.x)*.42,-9,9);spin.vx=o.touch?0:clamp((e.clientY-o.y)*-.3,-6,6);spin.y+=(e.clientX-o.x)*.008;if(!o.touch)spin.x=clamp(spin.x-(e.clientY-o.y)*.006,-1,1);o.x=e.clientX;o.y=e.clientY},{passive:true});
for(const n of["pointerup","pointercancel"])addEventListener(n,()=>{spin.on=null;stage.classList.remove("spin");endS.classList.remove("spin")});
const turn=(i)=>calm?0:clamp(RAW.x-i,-1,1);
function poses(t){const W=innerWidth,H=innerHeight,p=phoneMode(),m=Math.min(W,H),T=room.top,A=p?Math.max(120,room.text-T):H-T,B=p?Math.max(120,room.end-T):H-T,ez=T0<1?0:Math.min(1,(lt-2.9)/1.5),a=(mx.x-.5)*ez,b=(my.x-.5)*ez,dr=calm?0:1;
 const C=Math.min(W,H*1.95),R=W/2+C*.2,L=W/2-C*.21,y=T+A/2,s=p?Math.min(W*.86,A*.9):Math.min(W*.44,A*.86),d=p?2.1:Math.max(2,s/300);const w=(f,am)=>Math.sin(t*f)*am*dr;
 const X=(x)=>p?W/2:x,ph=phonePose(),sr=stage.getBoundingClientRect().top;
 const er=endS.getBoundingClientRect(),F=p?0:60,es=p?Math.min(W*.86,B*.9):Math.min(s,(B-F)*.9),ey=er.top+T+(B-F)/2;
 /* the ring fills and the object inside it turns as you scroll */
 const fill=(i,a,b)=>calm?b:mix(a,b,clamp((RAW.x-i+.42)/.8)),o1=s*1.02,o2=p?s:s*.92;
 return[{x:X(R),y,s:o1,r:[b*-.4+w(.5,.05),a*.6+w(.37,.12)-.35+turn(0)*1.9,0],air:1},
 {x:X(L),y,s:o2,r:[-.4+b*-.4+turn(1)*.4,a*.6+w(.3,.1)+.1+turn(1)*3.4,.1],f:fill(1,.04,.8)},
 {x:X(R),y,s:o2,r:[-.12+b*-.4+turn(2)*1.2,.62+a*.6+w(.33,.1)+turn(2)*2.6,-.36+turn(2)*.7],f:fill(2,.02,1.02)},
 {x:X(L),y,s:o2,r:[.1+b*-.3,a*.6+t*.03*dr-.3+turn(3)*1.6,.2],l:[Math.sin(.4+turn(3)*2.2)*-.95,-.35,Math.cos(.4+turn(3)*2.2)*.8+.25],f:fill(3,.02,.97)},
 {x:X(R),y,s:o2,r:[b*-.4+w(.4,.06)+turn(4)*2.4,.35+a*.6+w(.3,.1)+turn(4)*.9,-.6+turn(4)*1.1],f:fill(4,.02,1.02)},
 {x:ph.x,y:ph.y+sr,s:ph.h,r:[ph.rx,ph.ry,0],q:1},
 {x:W/2,y:H/2,s:Math.max(W,H),d:2,r:[0,0,0],b:9},
 {x:p?W/2:R,y:ey,s:es,r:[.08+b*-.4,-.35+a*.6+w(.4,.12)+(calm?0:(1-clamp(1-er.top/H))*2.6),0],f:calm?1.02:clamp((H-er.top)/H*1.25-.2,0,1.02)}].map(o=>o.q||o.b===9?o:{...o,r:[o.r[0]+spin.x,o.r[1]+spin.y,o.r[2]]})}
function phonePose(){const W=innerWidth,H=innerHeight,p=phoneMode(),T=room.top,A=p?Math.max(120,room.text-T):H-T,h=p?Math.min(A-34,W*1.5,860):Math.min(A-58,1040,W*.7);return{x:p?W*.5-h*.06:W/2+Math.min(W,H*1.95)*.14,y:T+A/2,h,rx:(my.x-.5)*-.12*(calm?0:1),ry:((mx.x-.5)*.22)*(calm?0:1)}}
let on=-99,T0=0,lt=2.4;
/* pictures of the objects in the very pose the live ones start from, 1.36 of the object wide */
const still=$("#still"),PICS=[0,1,2,3,4,7];let sn=-1;setTimeout(()=>{if(T0<1)for(const n of PICS)new Image().src=`img/3d/${n}.webp`},600);
function pic(g,w){const n=Math.round(g),o=poses(2.4)[n],k=PICS.includes(n)&&o?clamp(1.6-Math.abs(g-n)*5):0,a=w>=1?0:w>0&&(n!==sn||Math.abs(RAW.x-n)>.02&&n<6)?k*clamp(1-w*3)*(n===sn):k;if(a&&n!==sn){sn=n;still.src=`img/3d/${n}.webp`}/* never show the previous object while the next picture loads */const v=still.complete?a:0;still.style.opacity=v.toFixed(3);if(!a)return;const z=o.s*1.36;still.style.width=still.style.height=z.toFixed(1)+"px";still.style.transform=`translate(${(o.x-z/2).toFixed(1)}px,${(o.y-z/2).toFixed(1)}px)`}
function text(i,g){const key=i<0?-2-Math.floor(g):i;if(key===on)return;on=key;const at=i<0?g:i;CH.forEach((c,n)=>{c.classList.toggle("on",n===i);c.classList.toggle("up",n<at&&n!==i);c.setAttribute("aria-hidden",n!==i)})}
const seen0=()=>stage.getBoundingClientRect().bottom>0;
/* where am I: a bar per chapter, the current one fills with every turn of the wheel, and the name of the chapter */
const marks=[...document.querySelectorAll("#rail a")],topOf=(n)=>n<marks.length-2?tour.offsetTop+(tour.offsetHeight-innerHeight)*(+marks[n].dataset.n)/(CH.length-1):n===marks.length-2?cardsS.offsetTop+Math.max(0,cardsS.offsetHeight-innerHeight)*0:document.documentElement.scrollHeight-innerHeight;
let mk=-1,tops=[];/* measured once per layout, not in every frame */const lay=()=>{tops=marks.map((_,n)=>topOf(n))};function rail(){let k=0;const y=scrollY;for(let n=0;n<tops.length;n++)if(y>=tops[n]-innerHeight*.3)k=n;marks.forEach((m,n)=>{const L=n===tops.length-1,f=L?+(n===k):n<k?1:n>k?0:clamp((y-tops[n])/(tops[n+1]-innerHeight*.3-tops[n]),.1,1);m.style.setProperty("--f",f.toFixed(3))});if(k!==mk){mk=k;marks.forEach((m,n)=>{m.classList.toggle("on",n===k);n===k?m.setAttribute("aria-current","true"):m.removeAttribute("aria-current")})}}
let now=0;
/* a computer that cannot keep up: fewer pixels first, and if that is not enough, the pictures instead of the live liquid */
let lite=false;const goLite=()=>{lite=true;T0=0;sn=-1;document.documentElement.classList.add("lite")};
function frame(dt){now+=dt;const w=where();G.to=w.g;D.to=w.d;RAW.to=w.raw;RAW.step(dt);{const y=scrollY;VEL.to=calm?0:clamp((y-(frame.y??y))/dt*.045,-150,150);frame.y=y;VEL.step(dt);mouse.sv=VEL.x;if(!spin.on){spin.y+=spin.vy*dt;spin.x+=spin.vx*dt;const f=Math.exp(-dt*2.4);spin.vx*=f;spin.vy*=f;spin.y-=Math.sin(spin.y)*dt*.55*(Math.abs(spin.vy)<.4?1:0);spin.x*=Math.exp(-dt*.9)}}const g=calm?Math.round(G.step(dt)):G.step(dt),d=calm?Math.round(D.step(dt)):D.step(dt);for(const s of[mx,my,px,py,pk])s.step(dt);
 const f=clamp(Math.round(g),0,7);BG.to(FIELD[f]);BG.draw(now,dt,{x:mx.x,y:my.x},1.6);const far=Math.abs(g-Math.round(g));text(w.cp>PH-.5&&g>PH-.3?clamp(Math.round(w.raw),PH,CH.length-1):far>.3&&!calm?-1:clamp(Math.round(g),0,PH),g);
 if(!calm&&seen0())CH.forEach((c,n)=>{const o=clamp(RAW.x-n,-1.2,1.2);c.style.setProperty("--y",(o*-innerHeight*(phoneMode()?.07:.16)).toFixed(1)+"px")});rail(w);
 /* the liquid becomes the phone, then the real screen takes over */
 const live=LIQ&&!lite&&LIQ.ready,dom=live?clamp((g-4.965)/.03):soft((g-4.4)/.4),st=stage.getBoundingClientRect(),seen=st.bottom>0;
 if(live&&T0>=1)lt+=dt;if(T0<1||still.style.opacity>0)pic(g,T0);if(live){mouse.kt+=dt;mouse.vx=clamp(px.v*.055,-90,90);mouse.vy=clamp(py.v*.055,-90,90);mouse.x=px.x;mouse.y=py.x;mouse.k=pk.x*(g>4.5&&g<5.5?0:1);let /* the liquid stays whole under the real phone until that one is solid: no moment to see through both */al=g<5?1-clamp((dom-.9)/.1):soft((g-5.45)/.5);LIQ.draw(g,lt,poses(lt),al*(T0<1?soft(T0+=dt/.45):1),mouse)}
 deck.style.visibility=dom>.002&&seen?"visible":"hidden";if(dom>.002&&seen){const o=phonePose(),k=o.h/842,p=phoneMode();SP.to=g>4.985?1:0;const sp=SP.step(dt);deck.style.left=o.x+"px";deck.style.top=o.y+"px";
  phones.forEach((e,i)=>{const n=i-d;let x,y=0,z,ry,rz=0;if(n>=0){const u=n*sp;x=u*(p?74:k*300);z=-u*300*(p?1:Math.min(1,k*1.2))-(i?1:0);ry=o.ry-Math.min(u,1.2)*.38;y=u*(p?-14:0)}else{const u=Math.min(-n,1.2);x=-u*u*180;y=u*u*innerHeight*1.35+u*30;z=u*170;ry=o.ry+u*.35;rz=-u*.16}
   e.style.opacity=i&&n>0?clamp(sp*1.6)*clamp((3-n)*3):dom;e.style.transform=`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,${z.toFixed(1)}px) rotateX(${o.rx.toFixed(4)}rad) rotateY(${ry.toFixed(4)}rad) rotateZ(${rz.toFixed(4)}rad) scale(${k.toFixed(4)})`;e.style.setProperty("--dim",clamp(n*sp*.5,0,.72));e.style.zIndex=10-i})}else SP.set(0);
 for(const c of side){const o=RAW.x-c.at,near=Math.abs(g-c.at);c.s.to=near<.34?1:0;const k=c.s.step(dt),dir=g<c.at?1:-1;c.el.style.visibility=k>.01&&seen?"visible":"hidden";if(k>.01){const v=calm?1:clamp(o+.5);if(Math.abs(v-c.v)>.0004||c.lg!==document.documentElement.dataset.lang){c.v=v;c.lg=document.documentElement.dataset.lang;c.c.at(c.card,v)}c.el.style.transform=`translate3d(${((mx.x-.5)*-26).toFixed(1)}px,${((1-k)*dir*70-(calm?0:o*innerHeight*.3)).toFixed(1)}px,0) rotate(${((1-k)*dir*7-2+(calm?0:o*-7)).toFixed(2)}deg) scale(${(.7+.3*k).toFixed(3)})`;c.el.style.opacity=clamp(k*1.5)}}
 const cr=cardsS.getBoundingClientRect();HEAP.step(dt,cr.top<innerHeight&&cr.bottom>0);$("#rail").classList.toggle("q",cr.top<innerHeight*.9&&cr.bottom>innerHeight*.5);document.documentElement.classList.toggle("down",scrollY>24);document.documentElement.classList.toggle("tuck",phoneMode()&&cr.top<-24);endS.classList.toggle("on",endS.getBoundingClientRect().top<innerHeight*.55)}
const fit=()=>{measure();HEAP.resize();lay()};fit();addEventListener("resize",fit);document.addEventListener("somaflo-lang",fit);document.fonts&&document.fonts.ready.then(fit);
/* jump links and the brand in the header */
document.addEventListener("click",e=>{const a=e.target.closest("a[href^='#']");if(!a||a.classList.contains("skip"))return;const mi=marks.indexOf(a);if(mi>=0){e.preventDefault();scrollTo({top:topOf(mi)+1,behavior:calm?"auto":"smooth"});return}const el=$(a.getAttribute("href"));if(el){e.preventDefault();el.scrollIntoView({behavior:calm?"auto":"smooth"})}});
if(new URLSearchParams(location.search).has("hand"))window.__step=frame;
else{let last=0,slow=0,n=0,skip=4,low=0;requestAnimationFrame(function f(t){const gap=t-last;if(last&&!lite&&LIQ&&LIQ.ready&&gap<1200&&document.hasFocus()){if(skip>0)skip--;else{slow+=gap;n++;if(slow>900||n===45){const a=slow/n;if(a>23&&n>2){if(LIQ.part>.41){LIQ.less(a>45?.6:.8);skip=2}else if(a>50&&++low>1)goLite()}else low=0;slow=n=0}}}const dt=last?Math.min((t-last)/1000,.05):.016;last=t;frame(dt);requestAnimationFrame(f)})}

/* a flick of the wheel or a swipe is one page: the scroll that stopped between two chapters finishes the way it was going */
if(!calm){let by=0,y0=scrollY,dir=1,tm=0,touch=false;const stops=()=>{const s=CH.map((_,n)=>tour.offsetTop+(tour.offsetHeight-innerHeight)*n/(CH.length-1));if(cardsS.offsetHeight<=innerHeight*1.02)s.push(cardsS.offsetTop,document.documentElement.scrollHeight-innerHeight);return s};
 const settle=()=>{if(!by||touch)return;const s=stops(),y=scrollY;let i=-1;for(let n=0;n<s.length-1;n++)if(y>s[n]+2&&y<s[n+1]-2)i=n;if(i<0)return;const a=s[i],b=s[i+1],go=Math.min(50,(b-a)*.12);scrollTo({top:Math.round(dir>0?y-a>go?b:a:b-y>go?a:b),behavior:"smooth"})};
 const wait=()=>{clearTimeout(tm);tm=setTimeout(settle,150)};
 addEventListener("wheel",e=>{by=e.ctrlKey?0:1;},{passive:true});addEventListener("touchstart",()=>{touch=true;by=1},{passive:true});for(const n of["touchend","touchcancel"])addEventListener(n,()=>{touch=false;wait()},{passive:true});for(const n of["keydown","mousedown"])addEventListener(n,()=>{by=0});
 addEventListener("scroll",()=>{const y=scrollY;if(y!==y0)dir=y>y0?1:-1;y0=y;wait()},{passive:true})}
