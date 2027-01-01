/* One body of liquid that takes the shape of one object after another. It stretches, breaks into drops and the drops run together as the next object. */
const LIQ=(()=>{const c=$("#pts"),gl=c.getContext("webgl",{antialias:false,alpha:true,premultipliedAlpha:true});if(!gl)return null;const N=9,hp=gl.getShaderPrecisionFormat(35632,36338);if(!hp||!hp.precision)return null;
/* one small program per transformation instead of a big one for all: the heart is ready many times sooner, the others follow in the background */
const fs=(a,b)=>`#define Ia ${a}
#define Ib ${b}
precision highp float;uniform vec2 V;uniform float Px,U,K,T,Al,Wa,Gz;uniform mat3 Ma,Mb;uniform vec4 Ca,Cb,Mo,Wv;uniform vec3 La;uniform vec4 D[${N}];uniform vec3 Pa[4],Pb[4];uniform vec4 Ra,Rb;uniform vec3 Qa,Qb;uniform vec2 Sw;uniform vec3 Up;uniform float Fi,Sl,Sp;uniform sampler2D Pic;
#define Tm T
float Gl=0.;
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float smax(float a,float b,float k){return -smin(-a,-b,k);}
float cyl(vec3 p,float h,float r,float e){vec2 d=abs(vec2(length(p.yz),p.x))-vec2(r,h)+e;return min(max(d.x,d.y),0.)+length(max(d,0.))-e;}
float cap(vec3 p,vec3 a,vec3 b,float r){vec3 q=p-a,d=b-a;return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.))-r;}
float rbox(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float ves(vec2 p,float r,float d){p=abs(p);float b=sqrt(r*r-d*d);return(p.y-b)*d>p.x*b?length(p-vec2(0.,b)):length(p-vec2(-d,0.))-r;}
float tor(vec2 p,float r,float t){return length(vec2(length(p),0.)-vec2(r,0.))-t;}
/* the leaf of the apple in its own space: x along, y across, z through */
vec3 leaf(vec3 p){vec3 l=p-vec3(.15,.3,.01);l.xy=mat2(.9,.436,-.436,.9)*l.xy;l.y+=l.x*l.x*1.6;return vec3(l.x,l.z*.9+l.y*.42,l.y*.9-l.z*.42);}
float heart(vec3 p){float R=length(p);p*=32.;float x=sqrt(p.x*p.x+3.4),y=p.y+2.;y=1.2*y-x*sqrt(max((20.-x)/15.,0.))+4.;float z=p.z*(2.-y/15.)*.92;return max((sqrt(x*x+y*y+z*z)-15.)/32.*.5,R-.57);}
float body(vec3 q,float lob){q.y=(q.y+.07)*.77;float r=length(q.xz),low=smoothstep(.14,-.24,q.y);r*=1.+.27*low;float b=length(vec2(r-.122,q.y))-.196;return smin(b,length(vec2(r,q.y*1.3))-.15,.05)*.8;}
float stem(vec3 p){vec3 c=p-vec3(0.,.06,0.);c.x-=c.y*c.y*.75-.004;float t=.0105+.011*smoothstep(.19,.26,c.y);return(cap(c,vec3(0.),vec3(0.,.245,0.),0.)-t)*.85;}
float lf(vec3 p){vec3 l=leaf(p);float w=ves(l.yx,.155,.088),th=abs(l.z+.1*abs(l.y)-.0025*sin(abs(l.y)*60.-l.x*50.)*smoothstep(0.,-.03,w))-.0045;float f=length(max(vec2(w,th),0.))+min(max(w,th),0.)-.003;return smin(f*.7,cap(p,vec3(.033,.285,0.),vec3(.031,.33,.008),.0055),.012);}
float shackle(vec3 k,float w,float r,float l){return max((k.y>0.?length(vec2(length(k.xy)-w,k.z)):length(vec2(abs(k.x)-w,k.z)))-r,-k.y-l);}
float hole(vec2 p,float k){p/=k;return min(length(p-vec2(0.,.02))-.026,rbox(vec3(p+vec2(0.,.022),0.),vec3(.0115,.038,.1),.007))*k;}
float steel(vec3 p){float co=cyl(vec3(p.y-.078,abs(p.x)-.138,p.z),.02,.054,.008);return min(co,shackle(p-vec3(0.,.155,0.),.138,.034,.07));}
float block(vec3 p){return rbox(p+vec3(0.,.13,0.),vec3(.255,.205,.125),.075);}
/* the glass is soft: it reaches for the cursor, Mq is the cursor in the space of the object */
vec4 Mq=vec4(0.);float solid(vec3 p){
#if Ib==7
return block(p);
#else
return body(p,0.);
#endif
}float skin(vec3 p){float b=solid(p);return Mq.w>.004?smin(b,length(p-Mq.xyz)-Mq.w,.03+2.6*Mq.w):b;}
/* the objects, one unit high, y looks up, z to the viewer */
float shape(int i,vec3 p){float R=length(p);
#if Ia==0||Ib==0
if(i==0){p.y-=.012;p*=32.;float x=sqrt(p.x*p.x+3.4),y=p.y+2.;y=1.2*y-x*sqrt(max((20.-x)/15.,0.))+4.;float z=p.z*(2.-y/15.)*.92;return max((sqrt(x*x+y*y+z*z)-15.)/32.*.5,R-.57);}
#endif

#if Ia==1||Ib==1
if(i==1){vec3 u=p-vec3(0.,.022,0.);return min(smin(body(p,0.),stem(u),.012),lf(u));}
#endif

#if Ia==2||Ib==2
if(i==2){float x=abs(p.x),r=length(p.yz);vec3 m=vec3(x,p.yz);float d=cyl(p,.415,.027,.008);d=min(d,cyl(p,.118,.0335,.014)-.0012*sin(p.x*260.)*smoothstep(.11,.1,x));
  d=min(d,cyl(m-vec3(.136,0.,0.),.012,.056,.006));
  float a=cyl(m-vec3(.198,0.,0.),.043,.222,.018);a=smax(a,-(max(abs(r-.128)-.05,.222-x)),.012);a=smax(a,-(max(abs(r-.128)-.05,x-.174)),.012);
  float b=cyl(m-vec3(.283,0.,0.),.036,.168,.016);b=smax(b,-(max(abs(r-.1)-.036,.305-x)),.012);d=min(d,min(a,b));return min(d,cyl(m-vec3(.337,0.,0.),.016,.05,.007))*.9;}
#endif

#if Ia==3||Ib==3
if(i==3){vec2 h=p.xy+vec2(.07,0.);float a=length(h)-.36,b=length(h-vec2(.2,.075))-.28,e=smax(a,-b,.03);vec2 w=vec2(e+.125,abs(p.z)*.92);float d=(length(max(w,0.))+min(max(w.x,w.y),0.)-.125)*.9;vec3 u=vec3(p.xy,abs(p.z));
  d=smax(d,-(length(u-vec3(-.3,.06,.175))-.085),.022);d=smax(d,-(length(u-vec3(-.215,-.17,.165))-.07),.02);d=smax(d,-(length(u-vec3(-.2,.215,.155))-.055),.016);d=smax(d,-(length(u-vec3(-.335,-.085,.125))-.036),.012);d=smax(d,-(length(u-vec3(-.09,-.27,.14))-.045),.014);return smax(d,-(length(u-vec3(-.265,.155,.135))-.026),.01);}
#endif

#if Ia==4||Ib==4
if(i==4){float d=cap(p,vec3(0.,-.2,0.),vec3(0.,.1,0.),.144);float c=max(cap(p,vec3(0.,-.1,0.),vec3(0.,.2,0.),.1525),-p.y-.006);c=smax(c,-(length(vec2(length(p.xz)-.156,p.y-.03))-.0055),.004);return min(d,c);}
#endif

#if Ia==5||Ib==5
/* the phone: the same outline as the real one that takes over, with a soft edge */if(i==5){vec2 h=abs(p.xy)-vec2(.1715,.4411);float o=length(max(h,0.))+min(max(h.x,h.y),0.)-.0708;vec2 w=vec2(o+.012,abs(p.z)-.005);return length(max(w,0.))+min(max(w.x,w.y),0.)-.012;}
#endif

#if Ia==7||Ib==7
if(i==7)return min(block(p),steel(p));
#endif

return 9.;}
vec3 la(vec3 p){vec3 q=Ma*(p-Ca.xyz)/Ca.w;q.y=-q.y;return q;}vec3 lb(vec3 p){vec3 q=Mb*(p-Cb.xyz)/Cb.w;q.y=-q.y;return q;}
float wob(vec3 p){return(sin(p.x*9.+T*.9)*sin(p.y*8.-T*.7)*sin(p.z*9.+T*.5));}
/* away from an object its ball is enough; closer than the liquid can reach, the exact shape */
float far(int i,vec3 q,float s){float b=(length(q)-.62)*s;return b>max(.23*s,Gz*1.5)?b:shape(i,q)*s;}
vec2 two(vec3 p){return vec2(Ia<0||Ca.w<.02?9.:far(Ia,la(p),Ca.w),Ib<0||Cb.w<.02?9.:far(Ib,lb(p),Cb.w));}
float map(vec3 p){vec2 s=two(p);float w=wob(p)*Wa,d=9.;for(int i=0;i<${N};i++)if(D[i].w>-.24)d=smin(d,length(p-D[i].xyz)-D[i].w,Gz);d=smin(d,s.x+w,Gz);d=smin(d,s.y+w,Gz);
 if(Mo.w>.01){float m=length(p-Mo.xyz)-.05*Mo.w,k=.01+.13*Mo.w;
#if Ia==1
/* only the glass reaches for the cursor, not the leaf */d=mix(min(d,smin(body(la(p),0.)*Ca.w,m,k)),smin(d,m,k),smoothstep(0.,.3,K));
#elif Ib==1||Ib==7
d=mix(smin(d,m,k),min(d,smin(solid(lb(p))*Cb.w,m,k)),smoothstep(.7,.95,K));
#else
d=smin(d,m,k);
#endif
}if(Wv.w>.01){float r=length(p.xy-Wv.xy)-Wv.z;d+=sin(r*22.)*exp(-r*r*36.)*.0045*Wv.w;}return d;}
/* a studio: one big window, a strip on the right, a warm floor; the rougher the surface, the softer their edges */
float win(vec3 d,vec3 l,vec2 h,float r){l=normalize(l);vec3 x=normalize(cross(vec3(0.,1.,0.),l)),y=cross(l,x);float z=dot(d,l);vec2 u=abs(vec2(dot(d,x),dot(d,y))/max(z,.05))-h;return(1.-smoothstep(-r,r,length(max(u,0.))+min(max(u.x,u.y),0.)-.06))*smoothstep(0.,.3,z)/(1.+r*1.3);}
vec3 env(vec3 d,float r){float a=.06+r*.9;vec3 c=mix(vec3(.1,.11,.14),vec3(.34,.38,.46),smoothstep(.6,-.9,d.y));c+=vec3(3.1,3.12,3.15)*win(d,vec3(-.62,-.72,.62),vec2(.5,.36),a);c+=vec3(.9,1.2,1.9)*win(d,vec3(1.,-.15,.12),vec2(.2,.95),a);c+=vec3(.62,.42,.34)*win(d,vec3(.15,1.,.35),vec2(.9,.3),a+.2)*.5;return c;}
vec3 pal(vec3 a,vec3 b,vec3 m,vec3 l,float g){return mix(mix(a,b,smoothstep(0.,.35,g)),mix(m,l,smoothstep(.66,1.05,g)),smoothstep(.25,.68,g));}
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float nz(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1.,0.,0.)),f.x),mix(h31(i+vec3(0.,1.,0.)),h31(i+vec3(1.,1.,0.)),f.x),f.y),mix(mix(h31(i+vec3(0.,0.,1.)),h31(i+vec3(1.,0.,1.)),f.x),mix(h31(i+vec3(0.,1.,1.)),h31(i+vec3(1.)),f.x),f.y),f.z);}
vec3 leafM(vec3 q,inout vec3 c){vec3 l=leaf(q);float w=ves(l.yx,.155,.088),v=smoothstep(.0035,.001,abs(l.y)),n=smoothstep(.75,1.,sin(abs(l.y)*95.-l.x*80.));c=mix(vec3(.13,.46,.2),vec3(.3,.66,.25),smoothstep(-.1,.12,l.x)+3.*l.y);c=mix(c,vec3(.55,.82,.42),max(v,n*.22));return vec3(.38,0.,.7);}
vec3 stemM(vec3 q,inout vec3 c){c=mix(vec3(.17,.1,.06),vec3(.36,.25,.14),nz(q*vec3(90.,22.,90.)));return vec3(.75,0.,0.);}
/* glass: y looks up in here; Mw takes the object back to the world */
vec3 E(vec3 d,float r){return env(vec3(d.x,-d.y,d.z),r);}
vec3 grad(vec3 q){float g=clamp(.5-.95*q.y+.68*q.x,0.,1.);vec3 c=mix(vec3(.66,.97,.8),vec3(.2,.78,.55),smoothstep(0.,.42,g));c=mix(c,vec3(.13,.38,.66),smoothstep(.42,.78,g));return mix(c,vec3(.6,.4,.95),smoothstep(.74,1.05,g));}
#if Ia==1||Ib==1
/* the surface: long waves, higher while the apple is being turned */
float lev(vec3 p){vec3 s=p-Up*dot(p,Up),m=Mq.xyz-Up*dot(Mq.xyz,Up)-s;return dot(p,Up)-mix(-.3,.15,Fi)-1.3*Mq.w*exp(-dot(m,m)*26.)-Sl*(.007*sin(s.x*13.+Tm*2.1)+.006*sin(s.z*11.-Tm*1.7+s.x*6.)+.003*sin(s.x*27.-Tm*3.1+s.z*19.));}
/* drops that jump out of the liquid when it is shaken */
float IN1(vec3 p){float l=lev(p),j=clamp(Sl-1.15,0.,1.);if(j>.01&&l<.2)for(int i=0;i<3;i++){float f=float(i),u=fract(Tm*.9+f*.37),a=f*2.3+floor(Tm*.9+f*.37)*1.7;vec3 o=vec3(cos(a)*.11,0.,sin(a)*.11)+Up*(mix(-.3,.15,Fi)+j*.3*u*(1.-u)*2.-.02);l=smin(l,length(p-o)-.02*sin(3.14*u)-.004,.035);}return smax(skin(p)+.02,l,.014);}
float stk(vec3 p){return max(stem(p-vec3(0.,.022,0.)),.108-p.y);}
vec3 INC1(vec3 q){return vec3(.3,.9,.6);}
/* silk: two slow flows that fold into each other and turn with the apple */
vec2 silk(vec3 p){float a=Sp+p.y*5.,c=cos(a),s=sin(a);p.xz=mat2(c,-s,s,c)*p.xz;p*=8.5;p.y-=Tm*.16;for(int i=0;i<3;i++){p+=.62*sin(p.yzx*1.25+vec3(0.,1.7,3.1)+Tm*.21);p=p.zxy*1.12;}return vec2(.5+.5*sin(p.x*1.3+p.y),.5+.5*sin(p.z*1.1-p.y*.7));}
/* what the eye meets on its way through the liquid: bubbles, light folds, the deep */
vec3 juice(vec3 x,vec3 d,vec3 n,vec3 L){vec3 c=vec3(0.);float a=1.,t=.004+.012*fract(sin(dot(gl_FragCoord.xy,vec2(12.9,78.2)))*43758.5),lv=mix(-.3,.15,Fi);for(int k=0;k<15;k++){vec3 z=x+d*t;if(k>0&&(skin(z)>-.002||lev(z)>.02))break;float h=clamp(-lev(z)/max(lv+.3,.12),0.,1.);vec2 f=silk(z);
  vec3 b=mix(vec3(.5,1.,.5),vec3(.1,.82,.56),smoothstep(0.,.34,h));b=mix(b,vec3(.03,.42,.6),smoothstep(.3,.72,h));b=mix(b,vec3(.2,.16,.62),smoothstep(.7,1.,h));
  float w=smoothstep(.72,.99,f.x),v=smoothstep(.72,1.,f.y);b=b*(.2+.42*f.y)+vec3(.5,1.,.6)*w*(1.-h*.8)*.95+vec3(.05,.42,.72)*v*.3;
  float o=.15+.16*w+.1*v;c+=b*a*o;a*=1.-o;t+=.027;}
 float u=max(0.,dot(n,L));c=c*(1.1+.45*u)+a*vec3(.02,.24,.27);
 for(int i=0;i<10;i++){float f=float(i),s=h31(vec3(f,3.,7.)),g=fract(Tm*(.05+.06*s)+s*7.),m=.006+.011*h31(vec3(f,9.,2.))*(.5+.5*g),an=f*2.4+sin(Tm*.7+f)*.25,ra=(.05+.17*h31(vec3(f,1.,5.)))*mix(.55,1.,g);vec3 o=vec3(cos(an)*ra,0.,sin(an)*ra)+Up*mix(-.27,lv-.012,g),e=o-x;float q=dot(e,d);if(q<0.||q>.4)continue;float y=length(e-d*q)/m;if(y>1.)continue;vec3 nb=normalize(-d*sqrt(max(0.,1.-y*y))+(d*q-e)/m);float e1=pow(y,4.);c=mix(c,c*1.15+vec3(.5,.9,.75)*e1*.7+vec3(1.)*smoothstep(.9,.97,dot(nb,L))+vec3(.3,.6,.5)*max(0.,-dot(nb,L))*.35,(1.-smoothstep(.9,1.,y))*exp(-q*3.5)*smoothstep(0.,.08,g));}
 return c;}
/* a tall window and a thin strip: on round glass they bend along its side */
vec3 EG(vec3 d){d.y=-d.y;vec3 c=mix(vec3(.05,.08,.1),vec3(.2,.27,.33),smoothstep(.5,-.9,d.y));float g=.35+.65*smoothstep(.5,-.8,d.y);c+=vec3(2.5,2.6,2.6)*g*win(d,vec3(-.9,-.3,.55),vec2(.13,.62),.05);c+=vec3(.5,.85,1.2)*win(d,vec3(1.,-.1,.1),vec2(.1,.8),.08);c+=vec3(1.5)*win(d,vec3(-.28,-.95,.45),vec2(.24,.06),.06);return c;}
#else
float IN1(vec3 p){return 9.;}vec3 INC1(vec3 q){return q;}
#endif
/* the heart leans to the cursor */vec3 lean(){return Mq.xyz*min(1.,Mq.w*14.)*vec3(.16,.16,0.);}
float IN7(vec3 p){p-=lean();p.y+=.128;float bt=pow(.5+.5*sin(Tm*3.),6.)*.02;float s=.315+bt*.6;float h=heart(p/s)*s+.0022*sin(p.x*34.+Tm*1.7)*sin(p.y*30.-Tm*1.3)*sin(p.z*30.+Tm);h=smax(h,-max(hole(p.xy-vec2(0.,.008),.8),.035-p.z),.006);for(int i=0;i<3;i++){float f=float(i),a=Tm*(.35+.1*f)+f*2.1;h=smin(h,length(p-vec3(cos(a)*.205,sin(a)*.155,sin(a*1.3)*.04))-.01-.004*f,.012);}return h;}
vec3 INC7(vec3 q){vec3 p=q-lean()+vec3(0.,.128,0.);if(p.z>.015&&hole(p.xy-vec2(0.,.008),.8)<.0015)return vec3(.03,.12,.16);return grad(p/.315)*1.08;}
vec3 shade(vec3 base,vec3 m,vec3 nW,vec3 dW,vec3 L,float ao,float sd,float thin){float nl=dot(nW,L),nv=max(0.,-dot(nW,dW)),F=pow(1.-nv,5.),wr=.28*m.z,df=max(0.,(nl+wr)/(1.+wr))*mix(.25,1.,sd);
 vec3 li=vec3(1.2,1.17,1.12)*df+mix(vec3(.24,.2,.24),vec3(.3,.36,.5),.5+.5*nW.y)*ao+vec3(.22,.34,.62)*max(0.,dot(nW,normalize(vec3(.9,.1,.05))))*ao;vec3 dif=base*li*mix(.55,1.,ao)+base*base*m.z*(.2+.55*thin)*(.35+.65*max(0.,-nl*.5+.5))*.55;
 vec3 f0=mix(vec3(.045),base,m.y),fr=f0+(max(vec3(1.-m.x),f0)-f0)*F;vec3 c=dif*(1.-m.y*.92)+E(reflect(dW,nW),m.x)*fr*mix(.35,1.,ao)*mix(.45,1.,sd)*mix(1.,1.25,m.y)*(1.+.8*(1.-m.y)*(1.-m.x));return c+mix(base,vec3(.45,.65,1.),.45)*pow(1.-nv,3.)*.22*ao*(1.-m.y);}

#if Ia==1||Ib==1
#define GI 1
#elif Ia==7||Ib==7
#define GI 7
#endif
#ifdef GI

#if GI==1
float gO(int i,vec3 p){return skin(p);}
#else
float gO(int i,vec3 p){return skin(p);}
#endif
float gI(int i,vec3 p){return GI==1?IN1(p):IN7(p);}
vec3 gC(int i,vec3 p){return GI==1?INC1(p):INC7(p);}
vec3 gN(int i,int w,vec3 p){vec3 n=vec3(0.);for(int j=0;j<4;j++){vec3 k=j==0?vec3(1.,-1.,-1.):j==1?vec3(-1.,-1.,1.):j==2?vec3(-1.,1.,-1.):vec3(1.);n+=k*(w==0?gO(i,p+k*.0016):gI(i,p+k*.0016));}return normalize(n);}
#if GI==1
vec4 glass(int i,vec3 q,vec3 d,vec3 n,mat3 Mw,vec3 L,float px,vec3 Rc){vec3 dW=d*Mw,nW=n*Mw,c;vec3 di=refract(d,n,1./1.14),p0=q-n*.006,x=p0,tint=vec3(.72,1.,.88);float s=0.,mg=1.,op=1.;vec3 xg=p0;int got=0;
   for(int k=0;k<64;k++){x=p0+di*s;float h=-skin(x),g=IN1(x),w=length(p0.xz)<.13?stk(x):9.;if(g<mg){mg=g;xg=x;}if(w<.0008){got=2;break;}if(g<.0008){got=1;break;}if(h<.0008&&s>.01)break;s+=clamp(min(min(h,w),g*.7),.0015,.05);}
   float nv=max(0.,-dot(nW,dW)),F=.04+.96*pow(1.-nv,5.),ed=pow(1.-nv,2.4);vec3 col=vec3(0.);vec3 li=normalize(Mw*L);
   if(got==1||got==0&&mg<px*1.8){vec3 xx=got==1?x:xg,ni=gN(i,1,xx);float top=smoothstep(.55,.9,dot(ni,Up)),ln=exp(-abs(lev(xx))*70.);vec3 j=juice(xx,refract(di,ni,1./1.12),ni,li);j=mix(j,vec3(.5,1.,.72)*(.62+.5*silk(xx).x),top*.6);j=mix(j,vec3(.2,.82,.55)*(.55+.6*max(0.,dot(ni,li))),smoothstep(.0,.02,lev(xx)));j+=vec3(.55,1.,.75)*ln*.4*(1.-top);j+=EG(reflect(normalize(di*Mw),ni*Mw))*(.05+.5*pow(1.-max(0.,-dot(ni,di)),4.));float cv=got==1?1.:1.-smoothstep(0.,px*1.8,mg);col=j*cv;op=cv;}
   else if(got==2){vec3 u=vec3(0.),z=x-vec3(0.,.022,0.);stemM(z,u);col=u*.75*tint;}
   else op=0.;
   if(op<1.){vec3 n2=-gN(i,0,x),dd=refract(di,n2,1.14);bool tir=dot(dd,dd)<.01;if(tir)dd=reflect(di,n2);vec3 w=normalize(dd*Mw),xw=x*Mw,cc=vec3(0.);float k=smoothstep(.02,.55,clamp(1.-dot(w,dW),0.,1.));vec3 ec=vec3(EG(w+nW*.07).r,EG(w).g,EG(w-nW*.07).b);cc=ec*tint*k*.8+EG(reflect(normalize(di*Mw),n2*Mw))*.1*tint;
    if(w.z<-.15){vec2 rp=(xw+w*((-.42-xw.z)/w.z)).xy;float a2=fract(atan(rp.x,rp.y)/6.2831853+1.);cc+=(a2<Fi?Rc:vec3(.17,.21,.28))*(1.-smoothstep(0.,.008,abs(length(rp)-.475)-.0095))*.8;}
    float o2=clamp(.05+s*.16+k*.5+ed*.25,0.,.96);cc+=vec3(.05,.17,.14)*o2;col=mix(cc,col,op);op=mix(o2,1.,op);}
   c=col*(1.-F)+EG(reflect(dW,nW))*(F+.03)*1.5+mix(tint,vec3(.6,.85,1.),.5)*ed*.42;op=min(1.,op+F*.6+dot(EG(reflect(dW,nW)),vec3(.02)));return vec4(c,op);}
#else
vec4 glass(int i,vec3 q,vec3 d,vec3 n,mat3 Mw,vec3 L,float px,vec3 Rc){vec3 dW=d*Mw,nW=n*Mw,c;float op=1.,io=GI==1?1.16:1.07;
   /* clear in the middle, rich at the edges: what the glass does not bend it lets through to the page */
   vec3 di=refract(d,n,1./io),p0=q-n*.006,x=p0,tint=GI==1?vec3(.72,1.,.88):vec3(.8,1.,.93);float s=0.,glow=0.,mg=1.;vec3 xg=p0;bool got=false;for(int k=0;k<64;k++){x=p0+di*s;float h=-gO(i,x),g=gI(i,x);glow+=exp(-max(g,0.)*26.)*.02;if(g<mg){mg=g;xg=x;}if(g<.0008){got=true;break;}if(h<.0008&&s>.01)break;s+=clamp(min(h,g*.75),.0015,.05);}
   float nv=max(0.,-dot(nW,dW)),F=.04+.96*pow(1.-nv,5.),ed=pow(1.-nv,2.2);vec3 col=vec3(0.);
   if(got){vec3 ni=gN(i,1,x);col=shade(gC(i,x),vec3(.05,0.,.9),ni*Mw,normalize(di*Mw),L,1.,1.,.45)*pow(tint,vec3(1.+s*3.));op=1.;}
   else{vec3 n2=-gN(i,0,x),dd=refract(di,n2,io);bool tir=dot(dd,dd)<.01;if(tir)dd=reflect(di,n2);vec3 w=normalize(dd*Mw),xw=x*Mw;float bend=clamp(1.-dot(w,dW),0.,1.),k=smoothstep(.015,.5,bend);
    /* a little rainbow where the light is bent most */vec3 ec=vec3(E(w+nW*.07,.07).r,E(w,.07).g,E(w-nW*.07,.07).b);col=ec*tint*k*(tir?.75:.95);
    /* the far wall shines too */col+=E(reflect(normalize(di*Mw),n2*Mw),.04)*.1*tint;
    if(w.z<-.15){vec2 rp=(xw+w*((-.42-xw.z)/w.z)).xy;float a2=fract(atan(rp.x,rp.y)/6.2831853+1.);col+=(a2<Fi?Rc:vec3(.17,.21,.28))*(1.-smoothstep(0.,.008,abs(length(rp)-.475)-.0095))*.8;}
    op=clamp(.1+s*.22+k*.55+ed*.25,0.,.96);col+=vec3(.05,.17,.14)*op;/* a soft edge for the thing inside */float cv=1.-smoothstep(0.,px*1.8,mg);if(cv>.01){vec3 ni=gN(i,1,xg);col=mix(col,shade(gC(i,xg),vec3(.05,0.,.9),ni*Mw,normalize(di*Mw),L,1.,1.,.45)*tint,cv);op=mix(op,1.,cv);}}
   col+=vec3(.25,.95,.66)*min(glow,.5)*(got?.1:.55);
   c=col*(1.-F)+E(reflect(dW,nW),.015)*(F+.035)*1.5+mix(tint,vec3(.55,.75,1.),.4)*ed*.3;op=min(1.,op+F*.6);return vec4(c,op);}
#endif

#endif
/* what an object is made of: c keeps the colour, the answer is roughness, metal, light passing through */
vec3 stuff(int i,vec3 q,vec3 d,vec3 lo,inout vec3 c){
#if Ia==0||Ib==0
if(i==0){c=mix(c,c*c*1.6,.22);return vec3(.03,0.,.75);}
#endif

#if Ia==1||Ib==1
if(i==1){vec3 u=q-vec3(0.,.022,0.);if(lf(u)<.004)return leafM(u,c);if(stem(u)<.004&&body(q,0.)>-.002)return stemM(u,c);Gl=1.;return vec3(.03,0.,.75);}
#endif

#if Ia==2||Ib==2
if(i==2){float r=length(q.yz),x=abs(q.x);if(r<.0575&&(x<.153||x>.318)){bool kn=x<.118;c=vec3(.66,.7,.77);if(kn){float a=atan(q.z,q.y)*12.;c*=.62+.38*smoothstep(-.5,.6,sin(q.x*260.+a)*sin(q.x*260.-a));}return vec3(kn?.42:.16,1.,0.);}
  c=mix(c,vec3(1.,.4,.14),.55);float face=x<.243?step(.078,r)*step(r,.178):step(.064,r)*step(r,.136);c*=mix(1.,.5,face);if(x<.243&&abs(r-.2)<.0035&&(x>.235||x<.161))c=vec3(1.,.86,.7);return vec3(.34,0.,.1);}
#endif

#if Ia==3||Ib==3
if(i==3){float n=nz(q*9.)*.6+nz(q*23.)*.4;c*=.84+.3*n;return vec3(.55,0.,.4);}
#endif

#if Ia==4||Ib==4
if(i==4){if(q.y>-.006){c=mix(c,vec3(.98,.34,.66),.55);return vec3(.07,0.,.5);}
  /* the lower half is a clear shell with grains inside */vec3 o=q,e=normalize(d+vec3(0.,0.,0.));c=vec3(.3,.15,.27);float t=.012;for(int k=0;k<30;k++){vec3 z=o+e*t;float ins=cap(z,vec3(0.,-.2,0.),vec3(0.,.1,0.),.122);vec3 w=z/.047;w.xz+=.5*mod(floor(w.y),2.);vec3 id=floor(w),f=fract(w)-.5-(vec3(h31(id),h31(id+5.),h31(id+9.))-.5)*.22;vec3 ce=(z/.047-f/1.)*.047;float b=cap(ce,vec3(0.,-.2,0.),vec3(0.,.1,0.),.117)>0.?.012:(length(f)-.37)*.047;if(b<.0012){vec3 n=normalize(f);float h=h31(id+2.);vec3 m=h<.45?vec3(1.,.93,.95):h<.8?vec3(.97,.42,.7):vec3(.62,.5,.96);c=m*(.34+.75*max(0.,dot(n,lo)))*mix(1.,.45,clamp(t/.28,0.,1.));break;}t+=clamp(b*.8,.002,.014);if(t>.33)break;}c=mix(c,vec3(1.,.8,.92),.1);return vec3(.05,0.,.05);}
#endif

#if Ia==7||Ib==7
if(i==7){if(steel(q)<block(q)){c=vec3(.92,.95,1.);return vec3(.15,1.,0.);}Gl=1.;return vec3(.03,0.,.75);}
#endif

 return vec3(.12,0.,.6);}
vec3 screen(vec3 q){vec2 h=vec2(.2304,.5);float e=length(max(abs(q.xy)-h+.0594,0.))-.0594;vec2 u=vec2(q.x/.4608+.5,.5-q.y);vec3 t=texture2D(Pic,u).rgb;return e<0.?t:e>.0102?vec3(.275,.32,.41):vec3(.02,.031,.05);}
/* the ring of the app, drawn flat behind the liquid */
vec4 ring(vec2 p,vec4 R,vec3 Q,vec3 col){if(R.w<.01)return vec4(0.);p-=R.xy;float s=R.z,r=length(p)/s,th=.0115,a=fract(atan(p.x,-p.y)/6.2831853+1.),n=Q.y,g=n>1.5?.028:0.,u=a*n,seg=fract(u),f=abs(r-.475)-th,px=Px/U/s;if(g>0.){float q=(min(seg,1.-seg)/n-g)*6.2832*.475;f=q<0.?length(vec2(max(-q,0.),r-.475))-th:f;}float al=1.-smoothstep(-px,px,f);if(al<.01)return vec4(0.);float on=1.-smoothstep(Q.x-.002,Q.x+.002,a);return vec4(mix(vec3(.17,.21,.28),col,on),1.)*al*R.w;}
void main(){vec2 uv=(vec2(gl_FragCoord.x,-gl_FragCoord.y)*Px+vec2(-V.x,V.y)*.5)/U;vec4 o=ring(uv,Ra,Qa,Pa[2]*1.05);vec4 o2=ring(uv,Rb,Qb,Pb[2]*1.05);o=o*(1.-o2.a)+o2;
 /* the eye stays in front of the object, also when it stands at the side: otherwise a wide screen stretches it */vec3 cam=vec3(Sw,max(1700./U,2.2)),d=normalize(vec3(uv,0.)-cam);float t=(cam.z-.8)/-d.z,end=(cam.z+.8)/-d.z,e=1.,mn=1.,tm=t;for(int i=0;i<110;i++){e=map(cam+d*t);if(e<mn){mn=e;tm=t;}if(e<.0008||t>end)break;t+=e*.72;}
 float pw=Px/U,al=1.;if(e>(t<end?.012:.0025)){al=1.-smoothstep(0.,pw*1.4,mn);t=tm;}
 if(al>.01){vec3 p=cam+d*t;/* loops, not repeated calls: Windows compiles the shader several times faster this way */vec3 n=vec3(0.);for(int i=0;i<4;i++){vec3 k=i==0?vec3(1.,-1.,-1.):i==1?vec3(-1.,-1.,1.):i==2?vec3(-1.,1.,-1.):vec3(1.);n+=k*map(p+k*.0018);}n=normalize(n);
  vec2 s=two(p);
#if Ia==1
Mq=vec4(la(Mo.xyz),.05*Mo.w/Ca.w);if(Mo.w>.01)s.x=min(s.x,smin(body(la(p),0.)*Ca.w,length(p-Mo.xyz)-.05*Mo.w,.01+.13*Mo.w));
#elif Ib==1||Ib==7
Mq=vec4(lb(Mo.xyz),.05*Mo.w/Cb.w);if(Mo.w>.01)s.y=min(s.y,smin(solid(lb(p))*Cb.w,length(p-Mo.xyz)-.05*Mo.w,.01+.13*Mo.w));
#endif
float cw=clamp(.5+(K-.5)*2.6+dot(p.xy,normalize(Cb.xy-Ca.xy+vec2(.0001)))*.35*step(.001,K)*step(K,.999),0.,1.);cw=K<.001?0.:mix(cw,smoothstep(-.16,.16,s.x-s.y),.4);cw=mix(cw,K<.5?0.:1.,smoothstep(.3,.5,abs(K-.5)));
  float ca=Ia<0?1.:0.,cb=Ib<0?1.:0.;cw=clamp(cw+ca-cb,0.,1.);vec3 ce=mix(Ca.xyz,Cb.xyz,cw);float sz=max(.5,mix(Ca.w,Cb.w,cw));vec3 r0=(p-ce)/sz;float g=clamp(.5-.84*r0.y-.68*r0.x+.1*sin(r0.x*5.+T*.3),0.,1.);
  vec3 c=mix(pal(Pa[0],Pa[1],Pa[2],Pa[3],g),pal(Pb[0],Pb[1],Pb[2],Pb[3],g),cw);vec3 qa=la(p),qb=lb(p),m=vec3(.1,0.,.8);float ga=0.,op=1.,ha=Ia<0?0.:(1.-smoothstep(.0,.22,K))*smoothstep(.02,.0,s.x),hb=Ib<0?0.:smoothstep(.74,.98,K)*smoothstep(.02,.0,s.y);
  if(ha>.01){vec3 u=c,e=Ma*d,lo=Ma*normalize(La);e.y=-e.y;lo.y=-lo.y;vec3 v=stuff(Ia,qa,e,lo,u);c=mix(c,u,ha);m=mix(m,v,ha);if(Gl>.5)ga=ha;}if(hb>.01){vec3 u=c,e=Mb*d,lo=Mb*normalize(La);e.y=-e.y;lo.y=-lo.y;vec3 v=stuff(Ib,qb,e,lo,u);c=mix(c,u,hb);m=mix(m,v,hb);if(Gl>.5&&ga<=0.)ga=-hb;}
  vec3 l=normalize(La);float nv=max(0.,-dot(n,d)),F=pow(1.-nv,5.),nl=dot(n,l);
  /* contact shade, a soft shadow from the window, light leaking through thin parts */
  float ao=0.,thin=0.;for(int k=0;k<3;k++){float o=k==0?.03:k==1?.09:-.09,h=map(p+n*o)/.09;if(k==0)ao+=h*1.5;else if(k==1)ao+=h*.5;else thin=clamp(1.+h,0.,1.);}ao=clamp(ao,0.,1.);float sd=1.,o1=.02;for(int k=0;k<11;k++){float h=map(p+n*.006+l*o1);sd=min(sd,.5+.5*h/(.16*o1+.004));o1+=clamp(h,.018,.07);if(sd<0.||o1>.6)break;}sd=clamp(sd,0.,1.);sd=sd*sd*(3.-2.*sd);sd=mix(1.,sd,step(0.,nl));/* a passing drop must not leave a dark spot on the smooth heart */if(Ia==0)sd=mix(1.,sd,.25+.75*K);
  vec3 base=c;float wr=.28*m.z;float df=max(0.,(nl+wr)/(1.+wr))*mix(.25,1.,sd);
  vec3 li=vec3(1.2,1.17,1.12)*df+mix(vec3(.24,.2,.24),vec3(.3,.36,.5),.5-.5*n.y)*ao+vec3(.22,.34,.62)*max(0.,dot(n,normalize(vec3(.9,-.1,.05))))*ao;vec3 dif=base*li*mix(.55,1.,ao);dif+=base*base*m.z*(.2+.55*thin)*(.35+.65*max(0.,dot(-n,l)*.5+.5))*.55;
  vec3 rf=env(reflect(d,n),m.x);float oc=mix(.35,1.,ao)*mix(.45,1.,sd);vec3 f0=mix(vec3(.045),base,m.y);vec3 fr=f0+(max(vec3(1.-m.x),f0)-f0)*F;c=dif*(1.-m.y*.92)+rf*fr*oc*mix(1.,1.25,m.y)*(1.+.8*(1.-m.y)*(1.-m.x));
  c+=mix(base,vec3(.45,.65,1.),.45)*pow(1.-nv,3.)*.22*ao*(1.-m.y);
#ifdef GI
if(abs(ga)>.01){bool A=ga>0.;mat3 M;if(A)M=Ma;else M=Mb;/* flip y on both sides: inside, the world looks up too */mat3 F2=mat3(1.,0.,0.,0.,-1.,0.,0.,0.,1.);M=F2*M*F2;vec3 f=vec3(1.,-1.,1.);vec4 v=glass(A?Ia:Ib,A?qa:qb,M*(d*f),M*(n*f),M,normalize(La*f),pw/max(A?Ca.w:Cb.w,.1),(A?Pa[2]:Pb[2])*1.05);ga=abs(ga);c=mix(c,v.rgb,ga);op=mix(1.,v.a,ga);}
#endif
c=c/(1.+max(vec3(0.),c-.75)*.45);c=pow(max(c,0.),vec3(.86));
  /* the last thing the liquid becomes is glass with the real screen on it */
  float ph=0.;
#if Ia==5||Ib==5
ph=Ib==5?smoothstep(.7,.87,K):Ia==5?1.-smoothstep(.0,.15,K):0.;if(ph>0.)c=mix(c,screen(Ib==5?qb:qa),ph);
#endif

  c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9,78.2)))*43758.5)-.5)*.022*(1.-ph);o=o*(1.-al*op)+vec4(c,op)*al;}
 gl_FragColor=o*Al;}`;
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o},par=gl.getExtension("KHR_parallel_shader_compile"),vs=sh(35633,"attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}");
/* 0…4 and 6: from one object to the next; H: the heart alone, the first thing to see */
const PR={H:[0,-1],0:[0,1],1:[1,2],2:[2,3],3:[3,4],4:[4,5],6:[-1,7]},LEFT=new Set(Object.keys(PR));let un,tex,q=1,blank=true,busy=[],near=0,bad=false,cur=null;
const start=(k)=>{LEFT.delete(k);const o=PR[k]={p:gl.createProgram(),f:sh(35632,fs(...PR[k])),t:performance.now(),ok:0};gl.attachShader(o.p,vs);gl.attachShader(o.p,o.f);gl.bindAttribLocation(o.p,0,"p");gl.linkProgram(o.p);busy.push(o)};
/* called in every frame: takes what is compiled, starts the one nearest to the page, two at a time */
const work=()=>{if(bad)return;busy=busy.filter(o=>{if(par&&!gl.getProgramParameter(o.p,par.COMPLETION_STATUS_KHR)&&performance.now()-o.t<60000)return true;if(!gl.getProgramParameter(o.p,gl.LINK_STATUS)){console.warn(gl.getShaderInfoLog(o.f));bad=true;document.documentElement.classList.add("flat");return false}o.un=new Proxy({},{get:(u,n)=>n in u?u[n]:u[n]=gl.getUniformLocation(o.p,n)});o.ok=1;return false});
 if(PR.H.ok&&busy.length<(par?2:1)&&LEFT.size){let b=null,m=1e9;for(const k of LEFT){const d=Math.abs(+k+.5-near);if(d<m){m=d;b=k}}start(b)}};
start("H");gl.bindBuffer(34962,gl.createBuffer());gl.bufferData(34962,new Float32Array([-1,-1,3,-1,-1,3]),35044);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,5126,false,0,0);
tex=gl.createTexture();gl.bindTexture(3553,tex);gl.texImage2D(3553,0,6408,1,1,0,6408,5121,new Uint8Array([15,20,30,255]));const im=new Image();im.onload=()=>{gl.bindTexture(3553,tex);gl.texImage2D(3553,0,6408,6408,5121,im);for(const[k,v]of[[10242,33071],[10243,33071],[10241,9729],[10240,9729]])gl.texParameteri(3553,k,v)};im.fetchPriority="low";im.src=(document.documentElement.dataset.lang==="en"?"img/en/home.webp":"img/home.webp");
/* the program for a place between two objects; where nothing is drawn, none is needed */
const pick=(g)=>{const i=clamp(Math.floor(g),0,6),k=g-i;if(i===5)return"none";const o=PR[i];return o.ok?o:i===0&&k<.4&&PR.H.ok?PR.H:null};
const hex=(h)=>[1,3,5].map(i=>Math.pow(parseInt(h.slice(i,i+2),16)/255,1.25)),P=(...a)=>new Float32Array(a.flatMap(hex));
/* accent, deep, main, light */
const PAL=[P("#a878f2","#2c68a6","#45bd97","#b9f5cf"),P("#2f7f8f","#14604f","#4fce98","#d0f7b8"),P("#8c4a9c","#a8453f","#ff9c6a","#ffdcae"),P("#3f6fd0","#4a3fa8","#a48ff4","#e0d2ff"),P("#5a55c8","#8a3f94","#e385d0","#ffd0e8"),P("#1b2540","#131a28","#1d2a3c","#4c6f8c"),P("#1b2540","#131a28","#1d2a3c","#4c6f8c"),P("#5f6fd8","#1d5a6c","#4cc79c","#b9f5cf")];
/* the liquid cannot fill its object to the ring: there is air for the drops */
const SIZE=[1,.98,.98,.98,.98,1,1,.94],SEG=[1,1,4,1,3,1,1,1];
const mat=([x,y,z=0])=>{const a=Math.cos(x),b=Math.sin(x),c1=Math.cos(y),d=Math.sin(y),e=Math.cos(z),f=Math.sin(z);/* the turned object seen from inside: the transposed matrix, by columns */return[c1*e,-c1*f,d,a*f+b*d*e,a*e-b*d*f,-b*c1,b*f-a*d*e,b*e+a*d*f,a*c1]};
const S=Array.from({length:N},(_,i)=>({a:i*2.4+.5,h:(i*.618)%1,r:.5+.5*((i*.377)%1),w:i%2?1:-1}));const st=(x,a,b)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
/* drops that swim around an object at rest: o is its index, i the drop */
const rest_=(o,i,t,p,u)=>{const big=o===0,s=S[i],k=p.s/u,n=big?5:o===5||o===6?0:3,a=s.a+t*(.16+.05*s.h)*s.w,R=(big?.61:.535)*k;return[p.cx+Math.cos(a)*R*(.94+.1*Math.sin(t*.5+i)),p.cy+Math.sin(a*.93+i)*R*(big?.86:.95),Math.sin(a)*.22*k,i<n?(big?.018+.02*s.r:.011+.011*s.r)*k:0]};
const ds=new Float32Array(N*4),SL={a:0,v:0,y:null,t:0,w:0,p:0};
/* the liquid in the glass apple: a pendulum pushed by every turn of the apple and by the cursor */
const slosh=(t,y,mv,kt)=>{const dt=Math.min(.05,Math.max(0,t-SL.t));SL.t=t;if(SL.y===null)SL.y=y;const dy=clamp(y-SL.y,-.5,.5);SL.y=y;/* the silk follows the apple a little late */SL.q=(SL.q||0)+dy*1.6;{const m=SL.q*Math.min(1,dt*1.6);SL.q-=m;SL.p+=m+dt*.06}SL.v+=dy*3.2+mv*dt*.012+(kt<dt*1.5?.9:0);SL.v+=(-SL.a*42-SL.v*2.1)*dt;SL.a=clamp(SL.a+SL.v*dt,-.42,.42);SL.w+=(Math.min(1.6,Math.abs(SL.v)*.9)-SL.w)*Math.min(1,dt*4);return SL.a+Math.sin(t*1.1)*.03};

return{work,clear(){if(c.dirty){gl.disable(3089);gl.clear(16384);blank=true;c.dirty=0}},can(g){near=g;return!bad&&!!pick(g)},get ready(){return!bad&&!!PR.H.ok},get done(){return bad||!LEFT.size&&!busy.length},get part(){return q},less(k=.8){q=Math.max(.4,q*k)},
 draw(g,t,poses,al,mouse){const dp=Math.min(devicePixelRatio||1,2),W=VIEW.w,H=VIEW.h,res=Math.min((dp>1.4?dp*.78:1.3)*q,Math.sqrt(7e6/(W*H)))/* a browser silently shrinks a canvas that is too big */,w=Math.round(W*res),h=Math.round(H*res);if(c.width!==w||c.height!==h){c.width=w;c.height=h;gl.viewport(0,0,w,h);blank=true}
  const i=clamp(Math.floor(g),0,6);let k=clamp(g-i);if(k>.9985)k=1;if(k<.0015)k=0;/* nothing between the screens and the lock */if(al<.01||g>5.02&&g<6.02){if(!blank||c.dirty){gl.disable(3089);gl.clear(16384);blank=true;c.dirty=0}return}if(window.__dry)return;
  const pg=pick(g);if(!pg||pg==="none")return;if(cur!==pg){cur=pg;gl.useProgram(pg.p);un=pg.un}const A=poses[i],B=poses[i+1],U=poses[0].s;for(const o of[A,B]){o.cx=(o.x-W/2)/U;o.cy=(o.y-H/2)/U}const none=i===6,to6=i===5;if(none){/* in one column the text is below: the drops come from the side */const side=Math.abs(B.cx)<.01;A.cx=side?(W*.5+80)/U:B.cx;A.cy=side?B.cy:(H*.5+80)/U;A.s=U*.4}
  /* the old object shrinks while it runs out, the new one swells while the drops arrive */
  const go=none?0:1-st(k,.04,.56),come=st(k,.4,.94),sa=A.s/U*SIZE[i]*(none?0:Math.pow(go,.8)),sb=to6?0:B.s/U*SIZE[i+1]*Math.pow(come,.8)/* its glass is nearer to the eye than the flat real one */*(i+1===5?1-.017*B.s/U/Math.max(1700/U,2.2):1),m=Math.sin(Math.PI*k),e=st(k,.1,.9),pull=(1-go)*.34,push=(1-come)*.3,ax=mix(A.cx,B.cx,pull),ay=mix(A.cy,B.cy,pull)-m*.03,bx=mix(B.cx,A.cx,push),by=mix(B.cy,A.cy,push)+m*.03;
  const sv=(mouse.sv||0)/U,ga=i===1?1-st(k,.05,.3):i===0||i===6?st(k,.7,.95):0/* how much of the glass is here */,lo=i===6;let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;const box=(x,y,r)=>{x0=Math.min(x0,x-r);x1=Math.max(x1,x+r);y0=Math.min(y0,y-r);y1=Math.max(y1,y+r)};if(sa>.02)box(ax,ay,sa*.62);if(sb>.02)box(bx,by,sb*.62);if(A.f!==undefined&&k<.35)box(A.cx,A.cy,A.s/U*.52);if(B.f!==undefined&&k>.65)box(B.cx,B.cy,B.s/U*.52);
  for(let n=0;n<N;n++){const s=S[n],a=rest_(none?6:i,n,t,A,U),b=rest_(i+1,n,t,B,U),kk=clamp(k*1.55-n/N*.55),v=kk*kk*(3-2*kk),u=Math.sin(Math.PI*v),big=.036+.05*s.r,d=[];
   /* they leave from inside the object, swing out and dive into the next one */const sx=mix(a[0],A.cx+Math.cos(s.a)*.14,st(k,0,.25)),sy=mix(a[1],A.cy+Math.sin(s.a)*.14,st(k,0,.25)),ex=mix(B.cx+Math.cos(s.a+2)*.13,b[0],st(k,.78,1)),ey=mix(B.cy+Math.sin(s.a+2)*.13,b[1],st(k,.78,1)),an=s.a+t*.5+v*3.4*s.w;
   d[0]=mix(sx,ex,v)+Math.cos(an)*.13*u*(.5+s.h);d[1]=mix(sy,ey,v)+Math.sin(an)*.2*u*(.5+s.h)-u*.04+sv*.5*(s.r-.2)*(1+u);d[2]=mix(a[2],b[2],v)+Math.sin(an*1.3)*.15*u;const inA=st(k,0,.14),out=st(k,.86,1);d[3]=mix(mix(a[3],big,inA),b[3],out)*(none?st(k,.02,.3):1)*(to6?1-st(k,.0,.9):1)*(i===4?1-st(k,.6,.8):1);if(d[3]>.001)box(d[0],d[1],d[3]+.06);/* a vanishing drop sinks away smoothly and leaves no dent */d[3]-=.25*(1-st(d[3],0,.012));ds.set(d,n*4)}
  const mx=(mouse.x-W/2)/U,my=(mouse.y-H/2)/U/* above the shoulders there is only the leaf */,ab=ga?1-ga*st((i===1?ay:by)-my,(i===1?sa:sb)*(lo?.0:.17),(i===1?sa:sb)*(lo?.16:.33)):1,nr=ab*(i+1===5&&k>.6?0:mouse.k*(1-st(Math.min(Math.hypot(mx-ax,my-ay)-sa*.5,Math.hypot(mx-bx,my-by)-sb*.5),.02,.22)));/* the apple is thick: the cursor touches its front */const ao=i===1?sa:sb,ar=ga?Math.hypot(mx-(i===1?ax:bx),my-(i===1?ay:by)):0,mz=mix(.16,Math.sqrt(Math.max(0,Math.pow(ao*.3,2)-ar*ar))*(lo?.5:1),ga);if(nr>.01)box(mx,my,.16);
  const pad=.04;x0=Math.max(0,Math.floor(((x0-pad)*U+W/2)*res));x1=Math.min(w,Math.ceil(((x1+pad)*U+W/2)*res));const yb=Math.max(0,Math.floor((H/2-(y1+pad)*U)*res)),yt=Math.min(h,Math.ceil((H/2-(y0-pad)*U)*res));
  gl.disable(3089);gl.clear(16384);blank=false;c.dirty=1;if(x1<=x0||yt<=yb)return;gl.enable(3089);gl.scissor(x0,yb,x1-x0,yt-yb);
  const r=(n,o,a,v)=>{const on=o.f!==undefined;gl.uniform4f(un["R"+n],o.cx,o.cy,o.s/U,on?v:0);gl.uniform3f(un["Q"+n],o.f||0,SEG[a],0)};r("a",A,i,1-st(k,.03,.3));r("b",B,i+1,st(k,.7,.97));
  gl.uniform2f(un.V,W,H);gl.uniform2f(un.Sw,mix(A.cx,B.cx,e),mix(A.cy,B.cy,e));gl.uniform1f(un.Px,1/res);gl.uniform1f(un.U,U);gl.uniform1f(un.K,k);gl.uniform1f(un.T,t);gl.uniform1f(un.Al,al);const ph=i+1===5?1-st(k,.7,.95):i===5?0:1;gl.uniform1f(un.Wa,(.0006+.0165*m)*ph);gl.uniform1f(un.Gz,.01+(.022+.133*m)*Math.max(.05,ph));
  gl.uniformMatrix3fv(un.Ma,false,mat(A.r));gl.uniformMatrix3fv(un.Mb,false,mat(B.r));gl.uniform4f(un.Ca,ax,ay,0,sa);gl.uniform4f(un.Cb,bx,by,0,sb);
  gl.uniform4f(un.Mo,mx,my,mz,nr);const wk=mouse.kt<1.4?Math.pow(1-mouse.kt/1.4,1.6):0;gl.uniform4f(un.Wv,(mouse.kx-W/2)/U,(mouse.ky-H/2)/U,mouse.kt*1.1,wk*ph);const la=A.l||[-.45,-.6,.66],lb=B.l||[-.45,-.6,.66];gl.uniform3f(un.La,mix(la[0],lb[0],e),mix(la[1],lb[1],e),mix(la[2],lb[2],e));
  gl.uniform4fv(un["D[0]"],ds);gl.uniform3fv(un["Pa[0]"],PAL[none?7:i]);gl.uniform3fv(un["Pb[0]"],PAL[to6?5:i+1]);gl.uniform1i(un.Pic,0);{const o=poses[1],M=mat(o.r),a=slosh(t,o.r[1],mouse.vx||0,mouse.kt),x=Math.sin(a),y=-Math.cos(a);gl.uniform3f(un.Up,M[0]*x+M[3]*y,-(M[1]*x+M[4]*y),M[2]*x+M[5]*y);gl.uniform1f(un.Fi,i<2?o.f||0:.9);gl.uniform1f(un.Sl,.8+SL.w);gl.uniform1f(un.Sp,SL.p)}gl.drawArrays(4,0,3)}}})();
