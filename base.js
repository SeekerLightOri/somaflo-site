"use strict";
const $=(s,e=document)=>e.querySelector(s),clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,k)=>a+(b-a)*k;
const calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
/* the size of the picture on the screen, read from the page itself: the size of the window lies while a phone browser zooms out */
const VIEW={w:0,h:0,el:$("#bg"),read(){const w=this.el.clientWidth,h=this.el.clientHeight,c=w!==this.w||h!==this.h;this.w=w;this.h=h;return c}};VIEW.read();
const out=(x)=>1-Math.pow(1-clamp(x),4),soft=(x)=>{x=clamp(x);return x*x*x*(x*(x*6-15)+10)};
/* a spring: f is its frequency in Hz, z how fast it calms down (1 = no overshoot) */
class Spring{constructor(x=0,f=1.4,z=1){this.x=this.to=x;this.v=0;this.f=f;this.z=z}
 step(dt){if(calm){this.x=this.to;return this.x}const w=6.283*this.f;for(let n=Math.ceil(dt/.008),h=dt/n;n--;){this.v+=(w*w*(this.to-this.x)-2*this.z*w*this.v)*h;this.x+=this.v*h}return this.x}
 set(x){this.x=this.to=x;this.v=0}}
const num=(v)=>Math.round(v).toLocaleString("ru-RU");
/* digits that turn like a counter, each with its own weight */
class Roll{constructor(el,len){this.el=el;el.classList.add("roll");this.d=[];for(let i=0;i<len;i++){const s=document.createElement("span");s.innerHTML="<i>0</i><div>"+Array.from({length:11},(_,n)=>`<s>${n%10}</s>`).join("")+"</div>";el.append(s);this.d.push({s,c:s.lastChild,sp:new Spring(0,1.15+.12*i,.78),w:new Spring(1,2,1),n:0})}}
 to(str,jump){str=String(str).padStart(this.d.length," ");this.d.forEach((d,i)=>{const c=str[i];d.w.to=c===" "?0:1;if(c!==" "){const n=+c,cur=((Math.round(d.sp.to)%10)+10)%10;let k=n-cur;if(k<-5)k+=10;if(k>5)k-=10;d.sp.to=Math.round(d.sp.to)+k}if(jump){d.sp.set(d.sp.to);d.w.set(d.w.to)}})}
 step(dt){for(const d of this.d){const x=((d.sp.step(dt)%10)+10)%10;d.c.style.transform=`translateY(${(-x).toFixed(3)}em)`;const w=d.w.step(dt);d.s.style.opacity=clamp(w);d.s.style.marginLeft=w<.995?`${(w-1)*.6}em`:""}}}

/* colour fields and light waves, one shader */
const BG=(()=>{const c=$("#bg"),gl=c.getContext("webgl",{antialias:false,alpha:false});if(!gl)return{to(){},draw(){}};/* never black before the first picture */gl.clearColor(.043,.063,.094,1);gl.clear(gl.COLOR_BUFFER_BIT);
const vs="attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}",fs=`precision highp float;uniform vec2 R;uniform float T,W,M;uniform vec2 P;uniform vec4 B[5];uniform vec3 C[5];
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
vec3 pal(float x){x=fract(x)*5.;vec3 a=vec3(.37,.84,.66),b=vec3(.37,.76,.95),c=vec3(.64,.56,.96),d=vec3(1.,.47,.31),e=vec3(.97,.76,.45);
 return x<1.?mix(a,b,x):x<2.?mix(b,c,x-1.):x<3.?mix(c,d,x-2.):x<4.?mix(d,e,x-3.):mix(e,a,x-4.);}
vec3 silk(vec2 u,float ph,float w,float o,float s){float t=T*.11;float x=u.x+(P.x-.5)*.03;
 float pull=exp(-pow((u.x-P.x)*3.2,2.))*(P.y-.4)*.16*M;
 float cy=.36+sin(x*4.2+ph+t*1.3)*.16-x*.05+pull;float tw=cos(x*3.6+ph*1.7+sin(x*2.+ph+t)*.9+t*1.6);
 float ww=w*tw;float a=abs(ww);float k=(u.y-cy)/max(a,.0009);float px=1.2/(R.y*max(a,.0009));
 float in_=1.-smoothstep(.5-px,.5+px,abs(k));float edge=pow(clamp(abs(k)*2.,0.,1.),3.);
 float thread=.9+.1*sin(k*260.);float dens=min(.055/max(a,.004),2.6);
 return pal(x*.8+s*.2+.02*T)*in_*(.16+.95*edge)*dens*thread*o;}
void main(){vec2 u=gl_FragCoord.xy/R;u.y=1.-u.y;float as=R.x/R.y;vec3 c=vec3(.043,.063,.094);
 vec2 q=u+.035*vec2(sin(u.y*5.+T*.23)+sin(u.y*2.3-T*.17),cos(u.x*4.3+T*.19)+sin(u.x*2.1+T*.13));
 for(int i=0;i<5;i++){vec2 d=(q-B[i].xy)*vec2(max(as,1.),1.)/B[i].z;c=mix(c,C[i],exp(-dot(d,d)*2.1)*B[i].w);}
 if(W>.003){vec3 s=silk(u,0.,.34,1.,0.)+silk(u,2.1,.29,.8,1.)+silk(u,4.4,.38,.7,2.);c+=s*W*1.45*(1.-c*.4);}
 c+=(h(gl_FragCoord.xy+fract(T)*61.)-.5)*.02;gl_FragColor=vec4(c,1.);}`;
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.warn(gl.getShaderInfoLog(o));return o},pr=gl.createProgram();gl.attachShader(pr,sh(35633,vs));gl.attachShader(pr,sh(35632,fs));gl.linkProgram(pr);gl.useProgram(pr);
gl.bindBuffer(34962,gl.createBuffer());gl.bufferData(34962,new Float32Array([-1,-1,3,-1,-1,3]),35044);const l=gl.getAttribLocation(pr,"p");gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,5126,false,0,0);
const U=(n)=>gl.getUniformLocation(pr,n),u={R:U("R"),T:U("T"),W:U("W"),M:U("M"),P:U("P"),B:U("B"),C:U("C")};
const b=new Float32Array(20),col=new Float32Array(15),b1=new Float32Array(20),c1=new Float32Array(15);let w=0,w1=0,first=true;
return{to(list,wave=0){list.forEach(([x,y,r,hex,a],i)=>{b1.set([x,y,r,a],i*4);c1.set([1,3,5].map(n=>parseInt(hex.slice(n,n+2),16)/255),i*3)});for(let i=list.length;i<5;i++)b1[i*4+3]=0,b1[i*4+2]=1;w1=wave;if(first){b.set(b1);col.set(c1);first=false}},
 draw(t,dt,m,speed=2.2){const k=calm?1:1-Math.exp(-dt*speed);for(let i=0;i<20;i++)b[i]+=(b1[i]-b[i])*k;for(let i=0;i<15;i++)col[i]+=(c1[i]-col[i])*k;w+=(w1-w)*(calm?1:1-Math.exp(-dt*1.8));
  const q=w>.01?Math.min(devicePixelRatio||1,1.5):.5,W=Math.round(VIEW.w*q),H=Math.round(VIEW.h*q);if(c.width!==W||c.height!==H){c.width=W;c.height=H;gl.viewport(0,0,W,H)}
  gl.uniform2f(u.R,W,H);gl.uniform1f(u.T,t);gl.uniform1f(u.W,w);gl.uniform1f(u.M,1);gl.uniform2f(u.P,m.x,m.y);gl.uniform4fv(u.B,b);gl.uniform3fv(u.C,col);gl.drawArrays(4,0,3)}}})();
