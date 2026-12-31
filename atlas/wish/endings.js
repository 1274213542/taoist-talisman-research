/* Codex · 2026-12-30 · Constellations after the gesture */
(()=>{
'use strict';
let day100=document.documentElement.dataset.draft55==='line';
window.addEventListener('paperchange',e=>{day100=e.detail==='line'});
const {sin,cos,min,max,abs,hypot,exp,sqrt,pow,PI}=Math,T=PI*2;
const sat=x=>min(1,max(0,x)),smooth=x=>(x=sat(x),x*x*(3-2*x)),mix=(a,b,u)=>a+(b-a)*u;
function scores(W,H,X,Y){
 const S=min(W,H),D=hypot(W,H);
 return [
 ...[
 {id:'comet-lullaby',name:'长夜流星',duration:10.8,palette:['#c7e5fa','#9eb9e1','#f6dab5','#d7cdf1'],
 path(p,t,o){
  // One slow, sweeping lead with a loose wake. The shorter visitors arrive out of phase.
  const n=p.i%15,k=n<5?0:n<7?1:n<9?2:n<10?3:n<11?4:5;
  if(k===5){
   o.x=W*(p.a+.075*(.55-t)*p.d);o.y=H*(p.b+.09*t*p.d)+S*.013*sin(p.c*T+t*3);
   o.s=.52+.75*p.f;o.c=p.e<.15?2:1;o.a=.22+.29*p.f+.14*sin(p.c*T+t*8);o.depth=.6+p.d*.42;o.trail=0;return
  }
  const wait=k===0?.06:k===1?.255:k===2?.032:k===3?.45:.31;
  const time=k===0?.92:k===1?.59:k===2?.62:k===3?.67:.47;
  const q=(t-wait)/time,lag=p.a*(k===0?.45:k===1?.29:k===2?.22:k===3?.18:.11);
  const u=1.27*q-.085-lag,head=exp(-p.a*7);
  const y=k===0?.088:k===1?.31:k===2?.53:k===3?-.007:.434;
  const b=k===0?.49:k===1?.45:k===2?.345:k===3?.285:.51;
  const fuzz=(.004+lag*(.08+.32*p.d*p.d))*(p.b+p.e-1);
  o.x=W*(1-u)+S*(fuzz*.63+.003*(p.c-.5));
  o.y=H*(y+b*u+.107*sin(u*PI-.18))+S*(fuzz+.004*sin(T*p.d+t*6)*p.a);
  // A wave lifts the original cluster, then curves through the lower field.
  if(k===0){
   const travel=(t-.064)*1.18-lag;
   o.x=X+W*(.42*sin(PI*travel*1.46)-.112*travel)+S*fuzz;
   o.y=Y+H*(.77*travel-.284*sin(PI*travel*1.43))+S*fuzz;
  }
  o.a=(.38+.5*head+.12*p.j)*(.77+.22*sin(t*8+p.f*T))*smooth((q+.15)*7);
  o.c=p.f<.12?3:k===1||k===4?2:p.e<.42?1:0;
  o.s=.58+.63*p.j+head*(k===0?.96:.53);o.depth=k===0?1.26:k===2?.78:.96;
  o.trail=p.a<.035?.061:p.f>.86?.012+p.j*.022:0
 }},
 {id:'comet-confluence',name:'星桥相逢',duration:9.8,palette:['#abdef3','#d0c7f5','#f7d3ac','#daeafa'],
 path(p,t,o){
  const l=p.i%2?1:-1,lag=.36*p.a,q=(t-.08)*1.33-lag+.08*l;
  const x=(q-.505)*1.18,near=exp(-x*x*46),wake=smooth((q-.47)*4);
  const fan=(.01+.22*p.a+.21*wake)*(p.c+p.d-1)*(.24+.8*p.f);
  o.x=W*(.48+l*x)+S*(.03*(p.b-.5)+fan*.41);
  o.y=H*(.49-l*(.28*x+.18*sin(4.8*x))-.14*x)+S*(fan+.08*wake*cos(p.j*T+t*4));
  o.c=near>.88?3:l>0?(p.b>.42?0:1):2;
  o.a=.3+.28*(1-p.a)+.19*near+.15*p.j;o.s=.51+.62*p.e+.88*exp(-9*p.a)+.26*near;
  o.depth=.81+.38*wake+.25*p.f;o.trail=p.a<.05?.059:p.f>.89?.023:0
 }},
 {id:'comet-perseids',name:'英仙雨',duration:9.6,palette:['#e1ecfb','#acc6ee','#e9cce2','#f2d6af'],
 path(p,t,o){
  // Separate radiants and widely spaced arrival times, not a single flash.
  const k=p.i%59,m=.5+.5*cos(k*11.19),a=.5+.5*sin(k*5.58);
  const delay=.025+.53*(.5+.5*sin(k*27.31)),span=.29+.43*m;
  const q=(t-delay)/span-.073*p.a-.051*p.c;
  const scatter=(p.b+p.e-1)*(.004+.023*p.a);
  o.x=W*(.16+.89*a-(.09+.33*m)*q-.073*q*q)+scatter*S;
  o.y=H*(-.13+.23*cos(k*24.74)+q*(.92+.41*m))+S*scatter*.6;
  o.c=k%11===1?3:k%6===0?2:k%2;
  o.s=.51+.51*m+.62*p.f+.37*(1-p.a);o.depth=.58+.97*m;
  o.a=(.27+.63*(1-p.a)*(.62+.38*m))*smooth((q+.25)*4)*smooth((1.23-q)*3);
  o.trail=p.a<.12?.024+.033*m:p.f>.79?.012:0
 }},
 {id:'comet-skipping',name:'星落浅湾',duration:10.2,palette:['#b9e7f1','#b3c8f2','#f5dbb3','#ede4f4'],
 path(p,t,o){
  // A long flight followed by lighter skips, each leaving a hanging spray.
  const q=(t-.075)*1.29-.28*p.a;
  const u=q<.435?q/.435:q<.76?(q-.435)/.325:(q-.76)/.24;
  const h=q<.435?.445:q<.76?.248:.127;
  const spray=p.i%3===0,hit=p.i%2?.435:.76,d=sat((q-hit)*3.6);
  const keep=spray?smooth(d*3):0;
  o.x=W*(.01+.98*mix(q,hit+(p.b-.47)*.38*d,keep))+S*.042*p.a*(p.c-.5);
  o.y=H*(.713-h*4*u*(1-u)*(1-keep)-keep*d*(1-d)*p.f*1.12)
    +S*(p.e+p.j-1)*(.012+.14*p.a+.19*keep);
  o.c=spray?1:p.b<.24?2:p.f>.81?3:0;o.a=(.36+.54*(1-p.a))*(1-.71*keep*d);
  o.s=.62+.61*p.j+.7*exp(-8*p.a);o.depth=.78+.47*p.d;o.trail=p.f>.81&&!spray?.022:0
 }},
 {id:'comet-fission',name:'一星化雨',duration:10.1,palette:['#c5ddf9','#e4c6e7','#e9d5bc','#a1cbe8'],
 path(p,t,o){
  const k=p.i%13,b=sin(k*4.39),q=1.29*t-.12-.33*p.a;
  const split=smooth((q-.23)*1.43),s=(.42*b+.07*sin(7*q+k))*(.8+.2*sin(k*7.31));
  const r=(p.e+p.c-1)*(.014+.18*p.a+.09*split);
  o.x=W*(1.005-q+.12*split*cos(k*4.23))+S*(.028*(p.d-.5)+r*.57);
  o.y=H*(.124+.57*q+.118*sin(PI*q)+split*s)+S*r;
  o.a=.21+.41*(1-p.a)+.2*split+.12*p.j;o.s=.46+.69*p.b+.79*exp(-9*p.a);
  o.c=p.a<.23?0:k%4;o.depth=.84+.33*split+.22*p.e;o.trail=p.a<.078?.039:p.f>.91?.015:0
 }},
 {id:'comet-cascade',name:'天河垂落',duration:10.4,palette:['#bbe8eb','#91bfdf','#cfbfe9','#ecdcc6'],
 path(p,t,o){
  // Falling arcs comb out into wind at different heights.
  const k=p.i%21,dx=.5+.5*sin(k*8.12),dy=.5+.5*cos(k*5.32);
  const q=(t-.05-.24*dy)*1.42-.29*p.a,u=smooth((q-.24-.12*dx)*1.54);
  const curl=sin(5.6*q+2.7*dx),breeze=(p.e+p.c-1)*(.014+.096*p.a+.17*u);
  o.x=W*(.04+.74*dx+.09*curl*(1-u)+u*(.49-.14*dy))+S*breeze;
  o.y=H*(-.062+q*1.38+u*(-.53+.21*dy+.09*curl))+S*(.02*(p.b-.5)+breeze*.57);
  o.a=.27+.47*(1-p.a)+.13*cos(t*6+p.d*T);
  o.s=.61+.57*p.f+.58*exp(-5*p.a);o.c=dy>.92?3:dx>.71?2:k%2;
  o.depth=.66+.77*dy;o.trail=p.a<.072?.041:p.d>.87?.021:0
 }},
 {id:'comet-swifts',name:'燕归暮空',duration:9.7,palette:['#f4d2ad','#d3c7ee','#a3cfe9','#c4e5f6'],
 path(p,t,o){
  const k=p.i%9,b=.5+.5*cos(k*1.64),q=(t-.065)*1.35-.29*p.a-.12*sin(k*1.37);
  const bend=smooth((q-.335-.16*b)*1.94);
  const wing=(p.d+p.c-1)*(.015+.14*p.a);
  o.x=W*(.023+1.07*q-bend*(.17+.43*b))+S*wing;
  o.y=H*(.64+.14*sin(4.35*q+k*.26)+.13*b-bend*(.42+.35*b))+
   S*(wing*.72+.04*sin(p.e*T+q*9)*p.a);
  o.c=k%4;o.s=.58+.52*p.f+.79*exp(-8*p.a);
  o.a=(.28+.45*(1-p.a)+.16*p.b)*(.85+.13*sin(k+t*8));o.depth=.83+.58*bend;
  o.trail=p.a<.043?.049:p.f>.83?.018:0
 }},
 {id:'comet-lake',name:'星渡镜湖',duration:10.9,palette:['#a5cbef','#e5c7d6','#eed6af','#bec8f1'],
 path(p,t,o){
  const image=p.i%5<2,k=p.i%3,b=cos(k*3.1),q=(t-.03-k*.12)*1.38-.37*p.a;
  const height=.102+.16*k+.134*cos(q*3.58+.17*k)+.024*b;
  const fog=(p.b+p.c-1)*(.013+.16*p.a);
  const ripple=sin(22*p.d+17*t)*(.014+.1*p.d);
  const y=height*(image?.71:-1);
  o.x=W*(1.03-q+.074*b+(image?ripple:0))+S*(.03*(p.e-.5)+fog*.28);
  o.y=H*(.601+y)+S*(fog+(image?.058*(p.j-.5):0));
  o.a=(image?.39+.17*cos(t*12+p.e*T):.92)*(.38+.54*(1-p.a));
  o.s=.61+.57*p.f+.73*exp(-11*p.a);o.c=image?k%2:k===0?2:k===1?3:0;
  o.depth=image?.72:1.14;o.trail=!image&&p.e>.76?.018+.026*p.f:0
 }},
 {id:'comet-hush',name:'雪落星息',duration:10.8,palette:['#c1dcf5','#e4d1ec','#f3d9ba','#b0c4e9'],
 path(p,t,o){
  // Long falls linger at individual depths before an updraft lifts their dust.
  const k=p.i%76,l=.5+.5*sin(11.51*k),d=.5+.5*cos(4.5*k);
  const q=t-.16*sin(k*19.4)-.064*p.a;
  const drop=smooth((q+.034)/(.49+.24*d)),rise=smooth((q-.58-.12*d)*2.65);
  const spread=.009+.119*drop+.168*rise;
  o.x=W*(l*.96+.018+.11*sin(3*q+T*d)+rise*.12)+S*spread*(p.e+p.j-1);
  o.y=H*(-.15+drop*(.33+.73*d)-rise*(.14+.37*p.b))+S*spread*(p.f+p.c-1);
  o.c=k%7===0?2:k%2?0:p.b>.36?3:1;
  o.a=(.33+.45*p.f)*(.78+.2*cos(6*t+T*p.d));o.s=.54+.55*p.b+.57*p.f;
  o.depth=.6+.69*d+.28*rise;o.trail=p.a<.19?.042*(1-.66*drop):0
 }}
],
...[
  // Codex · 2026-12-30. One continuous fold carries light from the foot to the crown.
  {id:'tide-borealis',name:'极光舒卷',duration:10.6,palette:['#9ae3d2','#afc6ff','#c6b3f2','#e3fff8'],
   path(p,t,o){
     const k=p.j<.56?0:p.j<.84?1:2,h=p.c*p.c,r=p.a-.5,
       open=smooth((t-.02-.12*abs(r))/.45),lift=smooth((t-.15-.23*p.a)/.52),
       v=4.75*r+.39*k-3.95*t+.44*sin(5.2*t+p.b*.15),f=sin(v+.8*sin(2.33*v+.6*t)),
       base=.72-.19*lift+.128*f+.052*sin(13*r-6.2*t+k*.81)+.117*(k-.74),
       y=base-h*(.16+.35*lift+.058*cos(9*r+3*t))+(p.d-.5)*(.052+.04*h),
       x=.5+r*(.46+.78*open)+.067*sin(2.74*v+3*t)+.076*h*cos(v+.4)-.097*h;
     o.x=mix(X,W*x,.54+.46*open);o.y=mix(Y,H*y,.4+.6*open)-.16*H*smooth((t-.72)/.32)*(1-p.d);
     o.a=(.46+.54*(1-h))*(.76+.24*cos(p.a*107+8*t+k))*(1-.12*k);
     o.s=.71+.63*p.f+.25*(1-h);o.depth=1.30-.27*k+.22*p.d;
     o.c=h>.55?2:p.f>.86?3:k===1||p.b<.29?1:0;o.trail=p.f>.79?.013+p.b*.009:0
   }},
  {id:'tide-foam',name:'星浪翻雪',duration:9.1,palette:['#74b7cd','#b8e5ec','#a4adf2','#fff1db'],
   path(p,t,o){
     // Shoaling front overtakes the trough. High flecks detach, lift, then fall.
     const r=p.a-.5,z=p.b,age=t-.19*p.a-.105*z,open=smooth((t-.015)/.39),
       phase=8.5*age+.86*sin(5*r)-1.62*z,crest=.5+.5*sin(phase),
       toss=smooth((age-.27)/.44),h=p.c*p.c,
       x=.5+r*(.49+.73*open)+.087*cos(phase)*(1+.32*crest)+toss*(.14*h+.055*(p.d-.5)),
       y=.70-.49*crest+.20*(z-.45)+.034*sin(15*r+3*z)+.063*(p.d-.5)
         -h*(.065+.29*crest)*sin(PI*toss)+.29*toss*toss*(.4+p.e);
     o.x=mix(X,x*W,.59+.41*open);o.y=mix(Y,y*H,.66+.34*open);
     o.a=.44+.27*crest+.25*p.f;o.s=.67+.52*p.e+.44*crest;
     o.depth=.71+.91*z;o.c=p.f>.88?3:crest>.62?1:z<.43?2:0;
     o.trail=p.f>.78?.018+p.e*.013:0
   }},
  {id:'tide-gap',name:'银幕初霁',duration:9.8,palette:['#9baddb','#bacbe4','#e6d2df','#faf0d2'],
   path(p,t,o){
     // A vertical slit widens successively at different heights.
     const side=p.a>.5?1:-1,v=p.b-.5,d=p.c*p.c,q=t-.12*(side+1)*.5,
       flow=4.4*v-3.2*t+1.15*d,part=smooth((q-.17-.18*(.5+v))/.42),
       close=smooth((t-.61-.18*(.5-v))/.34),step=part*(1-.79*close),
       mid=.5+.086*sin(flow)+.081*v+.034*sin(9*v+4.8*t),
       width=.021+.36*d+.205*step*(1+.24*sin(6*v+3*q))+.017*sin(22*d+flow*2),
       reach=.31+.89*smooth((t-.02)/.33);
     o.x=W*(mid+side*width+.046*(p.e-.5));
     o.y=mix(Y,H*.5,smooth(t/.4))+H*(v*reach+.078*side*cos(4*d+3*t)+.12*close*(p.j-.5));
     o.a=(.54+.46*(1-d))*(.83+.16*cos(8*t+9*d+3*v));
     o.s=.59+.63*p.f+.34*(1-d);o.depth=.66+.87*p.j;
     o.c=d<.087&&p.e>.43?3:side>0?2:p.d>.57?1:0;o.trail=p.j>.88?.026:0
   }},
  {id:'tide-hills',name:'遥山起伏',duration:10.8,palette:['#a3b9ee','#aca6db','#e9c3da','#ffead0'],
   path(p,t,o){
     const k=(p.a*5)|0,z=k*.25,u=p.b-.5,q=t-.058*k,
       unfurl=smooth((q+.08)/.41),wind=(.74+z)*t*3.58,
       ridge=.19+.147*k+.157*sin(5.3*u+wind+2.34*k)+.039*cos(14*u-3*wind+1.93*k),
       drift=.068*sin(2.1*t+k)+.08*z*t,tail=p.c*p.c;
     o.x=mix(X,W*(.5+1.27*u+drift),.38+.62*unfurl);
     o.y=mix(Y,H*(ridge+.16*tail+.06*(p.d-.5)),.15+.85*unfurl)-H*.23*smooth((q-.5)/.42);
     o.a=(.39+.58*(1-tail))*(.62+.38*unfurl);o.s=.68+.49*p.f+.29*z;
     o.depth=.65+z*.98;o.c=tail<.055&&p.j>.37?3:k<2?0:k<4?1:2;
     o.trail=p.j>.89?.024:0
   }},
  {id:'tide-glimmer',name:'海天微光',duration:10.1,palette:['#9db7db','#95cdd8','#e5c4a2','#fff1dd'],
   path(p,t,o){
     const sky=p.a<.29,u=p.b-.5,z=p.c*p.c,
       horizon=.395-.065*sin(3.36*t),ripple=sin(34*p.c-8.3*t+1.25*sin(11*p.c+3*t)),
       x0=.37+.18*sin(t*3.12-1.08),pour=smooth((t-.105-.29*p.c)/.43),
       gleam=p.j<.66,span=gleam?.18+.81*z:1.32,
       x=sky?.5+1.23*u:x0+u*span+.079*ripple*(.38+z)+.07*sin(8*z-3.8*t),
       y=sky?horizon-.46*z-.12*t:horizon+z*(.14+.65*pour)+(.024+.016*z)*ripple+.026*(p.e-.5);
     o.x=mix(X,W*x,.34+.66*smooth(t/.42));o.y=mix(Y,H*y,.4+.6*smooth(t/.39));
     o.a=sky?.37+.39*p.e:(.44+.51*(.5+.5*ripple))*(gleam?1:.63);
     o.s=.58+.51*p.f+(sky?.06:.58*z);o.c=sky?0:gleam?(p.d<.52?2:3):1;
     o.depth=sky?.68:.72+1.06*z;o.trail=!sky&&p.f>.74?.012:0
   }},
  {id:'tide-weft',name:'织光',duration:9.6,palette:['#a0d8e2','#beaff2','#efc2ce','#f8e8d0'],
   path(p,t,o){
     // Oblique ribbons cross at shifting depths, with different speeds at each edge.
     const side=p.j>.48?1:-1,u=p.a-.5,r=p.b-.5,
       a=6.35*u+side*4.65*t+1.92*r+.42*sin(6*t+side),
       z=.5+.5*cos(a),rise=smooth((t-.08-.12*p.c)/.58),
       x=.5+1.27*u-.092*side*sin(a)+.12*(t-.45)*side,
       y=.5+side*(.65*u+.168*sin(a)+.187*r)+.076*(p.d-.5)+.17*(.54-rise);
     o.x=mix(X,x*W,.42+.58*smooth((t-.02)/.39));
     o.y=mix(Y,y*H,.38+.62*smooth((t+.02)/.46));
     o.depth=.65+.96*z;o.a=.39+.41*z+.19*p.f;o.s=.61+.49*z+.42*p.e;
     o.c=p.f>.92?3:side>0?0:p.c>.45?1:2;o.trail=p.f>.8?.021:0
   }},
  {id:'tide-caustic',name:'水底流辉',duration:9.4,palette:['#83b9cb','#b2e0db','#b1bdec','#e9e3f1'],
   path(p,t,o){
     // Two displaced refraction fields create shifting concentrations of starlight.
     const u=p.a-.5,v=p.b-.5,spread=.29+.9*smooth((t-.01)/.45),
       m=10.7*u+3.65*t+1.93*sin(6*v-4.96*t),n=9.3*v+4.11*t+1.4*cos(7*u+3.3*t),
       a=cos(m),b=sin(n),e=.5+.5*sin(m+n),ref=.64+.36*p.c,
       x=.5+u*spread+.117*a*ref+.045*sin(n+4.1*t)+.041*(p.e-.5),
       y=.5+v*spread+.132*b*ref-.045*cos(m+3.5*t)+.044*(p.j-.5);
     o.x=mix(X,W*x,.38+.62*smooth(t/.34));o.y=mix(Y,H*y,.4+.6*smooth(t/.34));
     o.a=.36+.34*e+.26*p.f;o.s=.59+.56*p.d+.39*e;o.depth=.63+1.03*p.f;
     o.c=p.c>.82?3:e>.68?1:a>b?0:2;o.trail=p.d>.9?.015:0
   }},
  {id:'tide-meadow',name:'萤原',duration:10.5,palette:['#8ed6c7','#aebbdc','#efd39e','#f7ecd7'],
   path(p,t,o){
     const u=p.a-.5,d=p.e,r=p.b,
       shoot=smooth((t-.01-.21*(u+.5)-.13*d)/.42),
       bend=sin(3.4*t+7*u+.63*sin(19*u-5.5*t)),off=smooth((t-.52-.17*p.f)/.36),
       h=r*shoot*(.6+.14*bend+.16*cos(11*u+2.7*t)),light=r>.72,
       x=.5+1.19*u+.215*h*h*bend+.031*sin(34*u-.63*h)+off*(p.j-.43)*.28,
       y=.87+.23*(d-.5)-h-.09*shoot+.041*sin(10*u+2*t)-off*(.12+.39*p.c);
     o.x=mix(X,W*x,.32+.68*smooth(t/.29));o.y=mix(Y,H*y,.29+.71*smooth(t/.41));
     o.a=(.41+.53*r)*(.83+.17*sin(7.4*t+20*p.f));o.s=.65+.61*p.j+.45*r*r;
     o.c=light?(p.j<.62?2:3):d>.58?1:0;o.depth=.65+.98*d;o.trail=light&&p.j>.54?.024:0
   }},
  {id:'tide-estuary',name:'星河入海',duration:10.3,palette:['#99b6e8','#a2d9e7','#cebbef','#fff0da'],
   path(p,t,o){
     const z=p.a,d=p.b-.5,k=(p.c*3)|0,flow=6.05*z-3.95*t,
       widening=smooth((t+.09-.42*z)/.52),v=z*z,
       spill=(.048+.22*v+.047*sin(7*z+4*t))*(.4+.6*widening),
       x=.5+(.149+.088*widening)*sin(flow+.63*sin(3*z+2*t))
         +spill*(d*1.76+(k-1)*(.74+.34*sin(6*z+1.96*t)))+.042*(p.d-.5),
       y=-.105+1.21*z+.067*cos(flow*1.85+.74*k)-.14*(.49-t);
     o.x=mix(X,W*x,.35+.65*smooth(t/.47));
     o.y=mix(Y,H*y,.32+.68*smooth((t-.04)/.33));
     o.a=.38+.32*(1-abs(d*1.8))+.26*p.e;o.s=.62+.56*p.f+.56*v;o.depth=.66+v*1.22;
     o.c=p.e>.87?3:k;o.trail=p.f>.83?.027:0
   }}
],
...[
{
 id:'orb-m51',name:'旋臂初生',duration:10.1,palette:['#f9e9c8','#c1d5fa','#bcb6e8','#e8c8d1'],
 path(p,t,o){
  const u=smooth((t-.06)/.47),v=smooth((t-.42)/.53),r=pow(p.a,1.19),w=p.d+p.e-1;
  const a=(p.i%3)*T/3+5.1*r+(p.i%5===0?T*p.c:w*(.43+.48*r))+.54*p.c+(.65+1.3/(.35+r))*(t+.45*u)-.53;
  const b=.67+.54*v-.27*u,rx=r*(.16+.64*u+.21*v)*(.87+.27*p.f);
  const x=rx*cos(a),z=rx*sin(a),y=z*cos(b)+(.07*p.c+.052)*(p.b+p.j-1)*sin(b);
  const m=1/max(.57,1-.48*z*sin(b)),l=-.7+.37*u+.53*v;
  o.x=mix(X,W*(.47+.09*v),u)+(.49*W+.54*S)*m*(cos(l)*x-sin(l)*y);
  o.y=mix(Y,H*(.54-.09*v),u)+(.45*H+.52*S)*m*(sin(l)*x+cos(l)*y);
  o.a=(.51+.38*p.b)*(.73+.27*u);o.s=.66+.54*p.c+.58*p.j**8;o.depth=m;
  o.c=r<.16?0:p.f>.86?3:1+(p.i%2);o.trail=p.j>.93?.014:0
 }
},
{
 id:'orb-companion',name:'双星潮遇',duration:10.7,palette:['#ffdfbc','#ebbbce','#c0e3ff','#c7bcf2'],
 path(p,t,o){
  const k=p.i%2?1:-1,u=smooth((t-.015)/.36),v=smooth((t-.34)/.48),h=smooth((t-.66)/.31);
  const phi=-.55+1.05*t+1.56*v,dist=(.064+.232*u)*(1-.75*v+.43*h);
  const r=p.a*p.a*.36+.02*p.b,q=smooth((t-.28-.19*p.c)/.34)*r;
  const a=T*p.b+(.54+1.93/(.51+r*5))*t*k+.67*k*u;
  const x=k*dist+r*cos(a)*(.35+.62*u)+k*q*.93,y=r*sin(a)*(.38+.28*v)+(.042+.07*r)*(p.c+p.f-1)-k*q*1.54;
  const z=k*.27*cos(phi)+r*sin(a)*.81,m=1/(1-.67*z);
  o.x=mix(X,.5*W,u)+W*m*(x*cos(phi)-y*sin(phi));
  o.y=mix(Y,.5*H,u)+H*m*(x*sin(phi)+y*cos(phi))*.92;
  o.a=.52+.37*p.e;o.s=.61+.67*p.d+.52*p.j**9;o.depth=m;
  o.c=(k>0?0:2)+(p.f>.55?1:0);o.trail=p.j>.88?.016:0
 }
},
{
 id:'orb-crossing',name:'横越银盘',duration:9.4,palette:['#f5ddbd','#a7ccf4','#eeddea','#d1caf8'],
 path(p,t,o){
  const u=smooth((t-.035)/.39),v=smooth((t-.32)/.52);
  const a=T*p.a+(.63+.9*p.f)*t+.67*v,r=(.08+.73*sqrt(p.b))*(.34+.66*u);
  const x=r*cos(a),z=r*sin(a),incl=.34-.64*v,thick=(p.d+p.e-1)*(.047+.129*p.f**3);
  const m=1/max(.53,1-.63*z-.14*v),y=z*incl+thick+.046*sin(x*5+3*t);
  o.x=mix(X,W*(.47+.08*v),u)+W*m*x;
  o.y=mix(Y,H*(.62-.21*v),u)+H*m*(y+x*(.27-.45*u+.19*v));
  o.a=(.51+.42*p.c)*(.78+.2*u);o.s=.57+.68*p.e+.62*p.j**8;o.depth=m;
  o.c=p.b<.32?0:p.c>.8?2:p.i%2?1:3;o.trail=p.j>.83?.023:0
 }
},
{
 id:'orb-periapsis',name:'近星折返',duration:9.6,palette:['#ffe6c9','#efcbd8','#cfdeff','#b9c3f0'],
 path(p,t,o){
  const u=smooth((t-.02)/.4),tau=t-.31-.35*p.a-.14*(p.d-.5);
  const r=1.41*Math.atan(5.9*tau),s=sin(r),c=cos(r),h=.21+.22*p.b;
  const x=(c-.45)*h,y=s*(.25+.18*p.c),phi=-.66+.82*t+(.57+1.67*smooth((t-.37)/.51))*(p.e+p.f-1);
  const z=y*sin(phi*2+.83)+.39*(p.b-.5),m=1/max(.62,1-.45*z);
  o.x=mix(X,W*(.48-.13*u+.24*smooth((t-.55)/.38)),u)+W*m*(x*cos(phi)-.83*y*sin(phi));
  o.y=mix(Y,H*(.55-.18*smooth((t-.43)/.45)),u)+H*m*(y*cos(phi)+.77*x*sin(phi));
  o.a=.52+.35*p.f;o.s=.68+.63*p.e+.43*p.j**7;o.depth=m;o.c=p.i%4;
  o.trail=p.j>.74?.028:0
 }
},
{
 id:'orb-loft',name:'星云升流',duration:9.7,palette:['#c0d5fa','#d3c7ed','#efdae7','#f7e0bf'],
 path(p,t,o){
  const u=smooth((t-.04)/.45),v=smooth((t-.39)/.57);
  const q=(p.a-.51)*(.31+u*1.01)-.27*v+.13*(1-u);
  const a=(p.i%3)*T/3+q*(6.9-1.3*v)+3.5*t+.9*(p.b+p.f-1)+.47*sin(q*6);
  const r=(.085+.74*abs(q)+.061*v)*(.65+.56*p.d);
  const z=r*sin(a),m=1/max(.54,1-z*.64);
  o.x=mix(X,W*(.52-.07*v),u)+W*m*(r*cos(a)+.14*sin(q*5+t*2)-.21*q);
  o.y=mix(Y,H*(.5+.085*v),u)+H*m*(q+.09*z+.064*(p.c+p.e-1));
  o.a=.5+.4*p.e;o.s=.53+.67*p.j+.41*p.c**7;o.depth=m;
  o.c=p.c<.77?p.i%3:3;o.trail=p.j>.83?.02:0
 }
},
{
 id:'orb-cluster',name:'球团浮沉',duration:10.5,palette:['#efe3ca','#d6ecff','#b8cce9','#ead1d7'],
 path(p,t,o){
  const u=smooth(t/.36),v=smooth((t-.29)/.33),h=smooth((t-.58)/.4),a=T*p.a+.8*t+2.3*v;
  const b=2*p.b-1,d=sqrt(1-b*b);
  const r=pow(p.c,1.38)*(.08+.46*u-.21*v+.62*h)+.054*p.f;
  const x=r*cos(a),y=r*sin(a)*b,z=r*sin(a)*d,phi=T*p.d+.57*t;
  const m=1/max(.52,1-z*.81+.14*u-.18*h);
  o.x=mix(X,W*(.41+.18*v-.12*h),u)+W*m*(x*cos(phi)-y*sin(phi));
  o.y=mix(Y,H*(.56-.16*v+.13*h),u)+H*m*(y*cos(phi)+x*sin(phi));
  o.a=(.48+.38*p.e)*(.93-.29*v+.36*h);o.s=.57+.64*p.f+.61*p.j**6;o.depth=m;
  o.c=p.c<.36?0:p.j<.22?3:1+(p.i%2);o.trail=p.j>.9?.014:0
 }
},
{
 id:'orb-eddy',name:'回潮星湾',duration:10.6,palette:['#f1cfdc','#c0d5f4','#ebddb9','#bbc6ed'],
 path(p,t,o){
  const u=smooth(t/.36),v=smooth((t-.33)/.65),q=(p.a-.5)*(.37+u*.98);
  const wing=q>0?1:-1,wave=smooth((abs(q)+.77*t-.43)*2.28);
  const a=wave*(3.6+1.52*p.b)-1.33+t*1.07+.52*(p.c+p.j-1);
  const r=(.136+.089*p.f)*(.3+.7*wave),z=r*sin(a)+.36*q;
  const x=q*.68+wing*r*cos(a),y=wing*(.225*wave+r*sin(a))+.069*(p.c+p.d-1);
  const m=1/max(.55,1-z*.78),phi=.2-.86*v;
  o.x=mix(X,W*.49,u)+W*m*(x*cos(phi)-y*sin(phi));
  o.y=mix(Y,H*.51,u)+H*m*(y*cos(phi)+x*sin(phi));
  o.a=.43+.39*p.e;o.s=.73+.53*p.d+.44*p.e**8;o.depth=m;
  o.c=p.c<.68?(wing<0?0:1):p.i%2+2;o.trail=p.j>.93?.019:0
 }
},
{
 id:'orb-drift',name:'群岛巡游',duration:10.9,palette:['#cee1fe','#edd9b7','#c6bce7','#e5c9cc'],
 path(p,t,o){
  const j=p.i%11,phi=2.39996*j+.77*t+sin(j*7)*.26,s=.5+.5*cos(j*1.29);
  const u=smooth((t-.012*j)/.42),v=smooth((t-.37-.012*j)/.52);
  const dist=sqrt((j+.55)/11)*(.43+.085*v)*u;
  const a=T*p.a+(1.55+3.78*s)*t,r=(.031+.154*p.c*p.c)*(.48+.62*s+.75*v);
  const x=dist*cos(phi)+r*cos(a),z=dist*sin(phi)*.57+r*sin(a)+.15*sin(j*3+t*4);
  const y=dist*sin(phi)+r*(sin(a)*(.25+.54*s)+.62*(p.b+p.f-1));
  const m=1/max(.54,1-.66*z-.06*v);
  o.x=mix(X,W*(.54-.12*v),u)+W*x*m;
  o.y=mix(Y,H*(.44+.11*v),u)+H*y*m;
  o.a=(.53+.34*p.e)*(.75+.25*cos(6*t+j));o.s=.64+.63*p.d+.45*p.j**8;o.depth=m;
  o.c=p.f>.75?p.i%4:j%4;o.trail=p.j>.89?.016:0
 }
},
{
 id:'orb-tilt',name:'穿行星涡',duration:9.9,palette:['#c5d5f7','#dad3ee','#f6e0c6','#bedde9'],
 path(p,t,o){
  const u=smooth(t/.42),v=smooth((t-.21)/.72),z=p.a*1.78-1.28+.93*v;
  const a=4.85*z+.23*sin(9*z)+.45*T*(p.i%2)+.72*(p.b+p.c-1)+.93*t+(p.i%5===1?T*p.j:0);
  const r=(.08+.28*u)*(.44+p.f*.85+.23*sin(a*2));
  const x=r*cos(a),y=r*sin(a),m=1/max(.13,1-.93*z),q=.18*sin(z*2.4+v*1.47);
  o.x=mix(X,W*(.61-.19*v),u)+W*m*(x+q-.08);
  o.y=mix(Y,H*(.43+.16*v),u)+H*m*(y*.84+.09*cos(z*3+v));
  o.a=(.47+.43*p.d)*(1-smooth((m-1.81)/2.4));o.s=.65+.64*p.e+.58*p.j**7;
  o.depth=min(2,max(.5,m));o.c=p.i%4;o.trail=p.j>.85?.016:0
 }
}
],
...[
 {id:'bloom-thistledown',name:'蒲绒初绽',duration:10.7,palette:['#f8e1ae','#f3bfa8','#b7dcef','#d7c7f4'],
 path(p,t,o){
  // Pauses between successive airy seed heads. Each tuft lifts on its own breeze.
  const k=p.i%71,id=k%3,b=.5+.5*cos(k*13.27),a=k*2.39+.43*sin(k*5.28);
  const open=smooth((t-.046-id*.092-b*.079)/(.39+.13*b));
  const burst=smooth((t-.31-id*.105-.08*p.c)/.265),drift=smooth((t-.54-.17*b)/.37);
  const r=(.17+.285*b+.055*sin(3*a))*(.89+.13*p.e)*open;
  const ray=a+.26*open*sin(k*9.36),tuft=p.a*T+1.6*drift;
  const spread=(.007+.069*burst+.079*(1-open))*(.12+.88*sqrt(p.b));
  const z=.7+.58*p.d+.16*drift;
  o.x=W*(.454+cos(ray)*r+.133*drift)+S*(spread*cos(tuft)+.033*sin(t*8+p.j*5)*drift);
  o.y=H*(.601+sin(ray)*r*.86-.126*open-.167*drift*p.b)+S*spread*sin(tuft);
  o.a=(.18+.56*open+.19*burst)*(.61+.38*p.j)*(.92+.08*cos(p.f*T+t*9));
  o.s=.56+.55*p.e+.57*p.f*p.f+.24*burst;o.depth=z;o.c=p.a<.19?2:id===2?3:id;o.trail=p.e>.93?.012:0
 }},
 {id:'bloom-weeping-gold',name:'垂柳金雨',duration:10.9,palette:['#f5d99e','#f1b598','#f7e9c8','#bdb9ee'],
 path(p,t,o){
  // Unequal drag and gravity carry each golden strand past a different summit.
  const k=p.i%49,a=k*2.40,h=.5+.5*cos(k*8.67),lag=p.a*(.105+.095*h);
  const q=sat((t-.075-.066*h-lag)*1.18),u=1-exp(-3.7*q),view=sin(a);
  const reach=cos(a)*(.20+.30*h)*u,fall=q*q*(.805+.22*h);
  const fire=.67-(.46+.215*h+.13*view)*u+fall;
  const spread=.005+.061*q*q+.085*(1-u);
  o.x=W*(.48+reach+.083*fall+.02*q*sin(5*q+8*h))+S*spread*(p.d+p.e-1);
  o.y=H*fire+S*(spread*(p.c+p.f-1)+.037*q*sin(4*q+a));
  o.a=(.13+.78*smooth(q/.24))*(.54+.46*(1-p.a))*(.84+.14*sin(13*t+T*p.j));
  o.s=.51+.67*p.d+.63*(1-p.a);o.depth=.99+.27*view+.17*h;
  o.c=p.f<.086?3:p.j<.18?2:h>.3?0:1;o.trail=p.a<.13?.018+.013*h:p.e>.93?.013:0
 }},
 {id:'bloom-skygarden',name:'云上花信',duration:10.5,palette:['#f2cb96','#e9b4cb','#b4d9f6','#bcdfcb'],
 path(p,t,o){
  // Successive puffs peel off an ascending, bending carrier.
  const k=p.i%11,release=.13+.043*k,b=.5+.5*sin(k*9.11),side=k%2?1:-1;
  const u=min(t,release),q=sat((t-release)*2.56),open=smooth(q*1.4);
  const fork=(p.i%46)*2.405+.31*sin(p.i%17),dist=(.042+.101*p.d)*(1-exp(-5*q));
  const sub=smooth((q-.27-.19*p.e)/.49),puff=(.004+.055*sub)*p.j;
  const a=fork+side*.46*q,j=p.a*T+q*1.44;
  const x=.461+.142*sin(8*u-.95)+side*(.091+.197*b)*open;
  const y=.883-1.22*u-.081*open+.087*q*q;
  o.x=W*x+S*(dist*cos(a)+puff*cos(j)+(.035+.114*(1-open))*(p.f-.5));
  o.y=H*y+S*(dist*sin(a)+puff*sin(j)+(.035+.114*(1-open))*(p.c-.5));
  o.a=(.13+.74*open+.12*sub)*(1-.65*smooth((q-.62)/.38))*(.59+.41*p.b);
  o.s=.58+.87*p.b+.35*sub;o.depth=.66+.67*b;o.c=k%4;
  o.trail=p.b>.92?.012:0
 }},
 {id:'bloom-afterglow',name:'隔空回响',duration:10.6,palette:['#f3bda8','#afddf1','#c5b7f1','#f6dea7'],
 path(p,t,o){
  // Five scattered fragments hesitate, then flower again before drifting apart.
  const k=p.i%5,dx=k===0?-.242:k===1?.191:k===2?.269:k===3?-.206:-.018;
  const dy=k===0?-.16:k===1?.18:k===2?-.231:k===3?.226:-.019;
  const lift=smooth((t-.03-.051*p.e)/(.26+.014*k));
  const q=sat((t-.37-.071*k-.046*p.a)/.34),open=1-(1-q)*(1-q)*(1-q);
  const layer=.28+.72*sqrt(p.c),ang=p.d*T+.41*q+.34*sin(p.d*17);
  const r=.198*layer*(.17*lift+.94*open);
  o.x=W*(.51+dx*lift+.087*sin(lift*PI+k*PI)*.91+cos(ang)*r)+S*.027*(p.b-.5);
  o.y=H*(.493+dy*lift-.12*sin(lift*PI)+sin(ang)*r*.87+.104*q*q)+S*.031*(p.j-.5);
  o.a=(.31+.29*lift-.26*smooth((t-.28)/.16)+.56*smooth(q*3))*(.61+.38*p.f);
  o.s=.54+.71*p.f+.53*open;o.c=p.j<.22?3:k%4;o.depth=.64+.76*p.b;o.trail=p.f>.9?.019:0
 }},
 {id:'bloom-silk',name:'绢色牡丹',duration:10.3,palette:['#f2b3bd','#e5b7e0','#f4d3ae','#afc9e8'],
 path(p,t,o){
  // A folded silk surface unpleats in staggered layers. Curl the unsupported rim.
  const layer=p.i%4,q=sat((t-.038-.066*layer-.08*p.d)/.61);
  const lift=smooth(q*1.34),curl=smooth((q-.47)*1.9);
  const a=T*p.a+1.17*lift-.38*layer,phase=4.64*a+.83*layer+.54*sin(3*a);
  const edge=.49+.51*sqrt(p.b),radius=(.49-.063*layer)*edge*lift;
  const fold=.15*sin(phase)+.08*sin(7.3*a+t*5)+.057*(p.d-.5);
  const u=cos(a)*(1+.48*fold)*radius,v=sin(a)*radius*.8;
  const sag=fold*lift*edge+.15*curl*edge*edge-.077*lift;
  o.x=W*(.487+u+.31*v+.24*sag)+S*.036*(p.e-.5);
  o.y=H*(.537+v-.43*u+sag)+S*.039*(p.f-.5);
  o.a=(.15+.62*lift)*(.62+.37*p.j)*(.89+.1*sin(phase+.33));
  o.c=p.j>.83?2:layer;o.s=.51+.71*p.e+.36*edge;o.depth=.98+.49*v+.26*edge;
  o.trail=p.e>.95?.013:0
 }},
 {id:'bloom-plumes',name:'风卷绒羽',duration:10.8,palette:['#cad0f6','#f3ceb1','#97d7d3','#e5bcd9'],
 path(p,t,o){
  // Featherlets turn independently along a few sweeping, bent trajectories.
  const k=p.i%14,ang=k*2.39,weight=.5+.5*cos(ang*3.03);
  const open=smooth((t-.071-.14*weight)/.48),uncurl=smooth((t-.26-.176*p.a)/.49);
  const r=(.266+.157*weight)*open,hand=k%2?1:-1;
  const arc=ang+hand*(.62*open+.34*uncurl),spin=arc+hand*uncurl*(1.47+3.88*p.a);
  const w=uncurl*(.027+.136*p.a),barb=(p.e-.5)*(.008+.092*uncurl)*sin(PI*p.a);
  o.x=W*(.48+r*cos(arc)) + S*(w*cos(spin)+barb*sin(spin)+(.022+.142*(1-open))*(p.b-.5));
  o.y=H*(.56+r*sin(arc)-.158*open+.123*uncurl*p.f)+S*(w*sin(spin)-barb*cos(spin)+(.025+.125*(1-open))*(p.d-.5));
  o.a=(.23+.49*open+.21*uncurl)*(.51+.49*p.j);
  o.s=.53+.7*p.c+.44*p.b;o.c=k%4;o.depth=.69+.71*p.j;o.trail=p.c>.87?.016:0
 }},
 {id:'bloom-mist',name:'星尘吐息',duration:11,palette:['#aacafa','#b3dfdc','#dcb9dd','#f4cea3'],
 path(p,t,o){
  // Loosely bound cloudlets billow and turn over near the top of the plume.
  const k=p.i%37,h=.5+.5*sin(k*4.175),q=sat((t-.056*h)/.92);
  const breathe=smooth(q*2.19)-.29*smooth((q-.45)*4)+.46*smooth((q-.65)*3.1);
  const rise=1-exp(-2.1*q),eddy=k*2.4+q*(2.28*h-.97);
  const a=p.b*T+q*2.23*(h-.32),density=1.01-p.d*.51;
  const spread=(.021+.183*breathe)*sqrt(p.c);
  const x=.471+cos(eddy)*(.129+.183*h)*breathe+.082*q;
  const y=.733-rise*.545+(.27*sin(eddy)+.18*h)*breathe;
  o.x=W*(x+spread*cos(a)+.036*sin(4*a+5*q)*breathe);
  o.y=H*(y+spread*sin(a)*.81+.042*breathe*cos(a*3+q*5)) + S*.021*(p.f-.5);
  o.a=density*(.32+.35*rise+.14*sin(8*t+p.j*T));
  o.s=.57+.81*p.e+.41*p.d;o.depth=.59+.82*p.f;o.c=p.e>.89?3:k%3;o.trail=0
 }},
 {id:'bloom-petalfall',name:'落英随风',duration:10.8,palette:['#fac0bf','#f2d7bd','#d8c0e9','#99cfcd'],
 path(p,t,o){
  // Wind pulls small clusters off the crown at different times.
  const k=p.i%103,h=.5+.5*sin(5.616*k),v=.5+.5*cos(k*3.77);
  const up=smooth((t-.048*v)/(.315+.126*h));
  const age=sat((t-.249-.214*h-.038*p.a)*1.72),drop=age*(.51+.29*v);
  const turn=k*1.54+age*(5+6*v),leaf=p.c*T+turn;
  const dust=.006+.044*up+.047*age;
  o.x=W*(.531+up*(.838*h-.421)+.118*age+.109*sin(turn)*age)+S*dust*p.f*cos(leaf);
  o.y=H*(.605-up*(.186+.36*v)+drop*age+.079*age*cos(turn*.84))+S*dust*sqrt(p.b)*sin(leaf);
  o.a=(.18+.69*up)*(.53+.44*p.d)*(.85+.15*cos(leaf));
  o.s=.71+.74*p.j+.18*sin(leaf);o.c=k%7===2?3:k%3;
  o.depth=.64+.73*p.e+.23*drop;o.trail=p.f>.92?.01:0
 }},
 {id:'bloom-nacre',name:'珠光流转',duration:10.4,palette:['#a8ded5','#f5c1b4','#cfbbf1','#f2d9a8'],
 path(p,t,o){
  // Opalescent knots drift on a tilted spinning shell. Uneven lift and gravity.
  const k=p.i%89,level=.5+.5*cos(k*6.71),rise=smooth((t-.08-.13*level)/.41);
  const opening=smooth((t-.281-.191*p.d)/.47),g=smooth((t-.55)/.505);
  const a=k*2.4+rise*.64+t*(1.46+.77*level),tilt=1.31*sin(k*13.17)+.51*t;
  const r=.152+.275*level,du=cos(tilt)*cos(a),dv=sin(tilt),z=cos(tilt)*sin(a);
  const w=(.008+.041*rise+.061*opening+.077*(1-rise))*pow(p.a,.73),brush=p.e*T+g*2.18;
  const depth=1+.362*z*rise;
  o.x=W*(.498+r*rise*(du*.851-dv*.42)*depth)+S*w*cos(brush);
  o.y=H*(.615-.163*rise+r*rise*(dv*.79+.35*du)*depth+g*.106)+S*w*sin(brush);
  o.s=.56+.72*p.j+.57*(1-p.a);o.c=p.b>.827?3:k%3;
  o.a=(.23+.52*rise+.11*opening)*(.6+.37*p.c)*(.88+.12*sin(brush+4*t));
  o.depth=depth;o.trail=p.j>.913?.013:0
 }}
],
...(()=>{
 // Transport a real camera past one large field of luminous grains. No mesh
 // objects in the field. Every lane has a distinct camera and world function.
 const take=[
 ['star-rider','随星入夜',11.8,['#9bd6ff','#b8aeef','#96f7ea','#ffe6ba']],
 ['tidal-passage','潮汐隧道',11.4,['#c6d1ff','#c3acfe','#68c7ef','#ffd5cc']],
 ['dust-corridor','云间航道',12,['#8fbaf3','#ffbab9','#c6a7f0','#ffd792']],
 ['ascending-veil','星幕升空',11.2,['#b9e3ff','#fbcbf5','#ffcc8d','#9bdce4']],
 ['pearl-surface','逆光出海',11.8,['#74d3db','#76bef9','#f5d7bc','#d1efff']],
 ['celestial-crossing','银河侧航',11.6,['#8dbbf6','#b0dffb','#ffd987','#ffb0a9']],
 ['binary-chase','双星引路',11.8,['#85e3ff','#f6aacf','#c7b4fb','#fcdbac']],
 ['violet-swell','光潮回卷',11.4,['#b2b5f6','#e2b2de','#f4dba9','#86dcfc']],
 ['quiet-arrival','远岸天光',12.2,['#80a5ee','#ffb88b','#ffc5dc','#94dbf9']]
 ];
 const lens=.69*min(D*.68,S*1.33);
 return take.map(([id,name,duration,palette],scene)=>({
  id,name,duration,palette,flight:true,
  path(p,t,o){
   const pass=smooth((t-.42)/.57),s=t*1.22-.11*smooth(t/.24);
   const u=p.a*T,fast=smooth(t/.37)*(1-pass*.82);
   let g=0,z=0,x=0,y=0,tilt=0,angle=0,px=0,py=0,b=0;
   const c=p.i%5, n=p.i%9;
   // Stars at infinity reveal the motion of the nearby clouds.
   let light=.69+.31*p.f,weight=.76+p.b*.54,trail=.006+p.j*.018;
   let hue=n<4?0:n<7?1:p.d>.52?2:3;
   if(scene===0){
    // A low chase. The camera catches up with the original ember, then
    // continues down its path as the grains stream past both shoulders.
    const r=p.b**1.76*.95+.09;
    g=p.c*6.7;z=.64+g-6.86*s;
    x=r*sin(u)+.37*sin(g*1.47)-.37*sin(6.86*s*1.47);
    y=r*cos(u)+.3*cos(g*1.94)-.3*cos(6.86*s*1.94);
    angle=-.38*cos(9.96*s);tilt=.38*sin(12.89*s);
    if(n===0){
     const ahead=.74-1.11*pass+.33*p.e;
     z=ahead+.32*(p.f-.5);
     x=.24*sin(8*s+.4)+.17*(p.a-.5)*p.c;
     y=.19*cos(11*s)+.13*(p.d-.5)*p.c;
     hue=p.j>.47?3:2;weight*=.76;trail=.03
    }
    b=.47*sin(4*s);
   }else if(scene===1){
    // The rings are irregular cross-sections of a bending tunnel.
    g=8.5*p.c;z=.54+g-s*8.22;
    const a=u+.91*g+s*1.75,r=(.41+.07*cos(a*3+g)+.13*p.d)*(.82+.23*cos(g*3));
    x=.44*(cos(g*1.1)-cos(9.042*s))+r*cos(a);
    y=.34*(sin(g*1.31)-sin(10.77*s))+r*sin(a);
    angle=.34*sin(9*s);tilt=-.23*cos(10.77*s);
    b=-1.8*s;hue=p.j<.15?3:p.a<.44?1:p.a<.73?0:2;trail=.014+.018*p.f;
   }else if(scene===2){
    // Two different banks of suspended dust. Climb over the upper bank.
    g=5.39*p.c;z=.26+g-4.99*s;
    const side=p.a<.5?1:-1,ux=side*(.26+p.b**2*.72);
    x=ux+.33*sin(1.4*g)-.33*sin(6.986*s);
    y=.29*sin(5*ux-g*2.1)+.52*(p.d+p.j-1)+.82*pass;
    weight=.91+2.4*p.e**8;hue=side>0?(n>4?0:2):(n>5?1:3);
    b=-.32*sin(T*s);trail*=.51;angle=.19*cos(6.986*s);
   }else if(scene===3){
    // A vertical ascent through billowing veils. Roll out over their tops.
    g=p.c*4.36;
    const sx=(p.a-.5)*2.96;
    x=sx+.19*sin(g*1.54);y=3.56-g-4.49*(1-s);
    z=.5+(.56+.31*sin(3.32*sx+1.3*g)+p.b*.19)*(1+1.21*(n%3))-.57*s;
    y+=.32*cos(sx*3.16+.92*g);
    b=.46*sin(s*PI);tilt=.19-.58*pass;
    hue=n%3;weight=.6+1.6*p.f;trail=.018+.019*p.d;
   }else if(scene===4){
    // Crossing the underside of an undulating plane into a brilliant horizon.
    g=p.c*6.17;z=.17+g-4.77*s;
    x=(p.a-.5)*5.67;y=-.83+1.41*s+.12*cos(4*x+3*g-4*t)+.12*sin(7*x-1.7*g)+(p.e-.5)*.13;
    if(n<2)y*=2.8*p.d;
    tilt=.26*cos(s*PI);b=-.14*cos(7*s);hue=g>4.31?2:n<4?0:1;
    weight+=.74*p.e;trail*=.78
   }else if(scene===5){
    // Start inside an arm, bank downward and see the entire luminous disk.
    const a=u+.56*sin(3*u)+.41*t,r=.06+2.91*p.c**1.25;
    x=r*cos(a)-1.93*cos(2.67*s)*(1-pass);
    z=r*sin(a)+.23+.92*s+2.33*pass;
    y=.13*(p.b+p.d-1)*(.42+r*.46)+.07*cos(a*4+r)+.41*s;
    tilt=.54-.92*s;angle=-.48+.48*pass;b=-.73+1.08*s;
    hue=r<.82?(n%2?2:3):(n%2?0:1);weight+=.59;trail*=.7
   }else if(scene===6){
    // Side-by-side flight; the two heads separate, exchange sides, then rise.
    const side=c<2?1:-1;
    const lag=p.c**1.84,phase=7.7*s-5.2*lag;
    z=.82+2.63*lag-.61*pass;
    x=side*.562*cos(phase)+(.065+.81*lag)*(p.a-.5);
    y=.32*side*sin(phase)+.19*cos(phase*.57)+(.042+.74*lag)*(p.b-.5)-.38*pass;
    b=.41*sin(s*6.1);weight*=1.22;hue=side===1?(n>5?3:0):(n>5?2:1);
    trail=.016+.028*p.d;
    if(c===4){x=2.81*(p.a-.5);y=2.34*(p.b-.5);z=4*p.c-3.74*s}
   }else if(scene===7){
    // A breaking wave curls overhead while the viewpoint skims its crest.
    const a=(.22+p.c*1.31)*PI-.9*s;
    g=p.a*7.36;
    const r=.37+.54*(.6+.4*sin(2.3*g))+p.j*.12;
    z=g-6.64*s;
    x=r*cos(a)+.29*sin(g*1.7)-.28;
    y=r*sin(a)+.43-.74*s;
    b=.36-1.6*s;hue=a>2?(p.e>.53?0:1):(n>5?2:3);weight+=.35;trail*=1.23;
   }else{
    // Race over ridges, then slow as distant bands come into focus.
    g=9*p.c;z=g-5.66*s;
    x=4.44*(p.a-.5);y=.22+.25*cos(3.24*x+g*.64)*sin(g*2.9)+.13*sin(g*7.5+x*8)+(p.d-.5)*.08;
    y+=.42*sin(3.54*s)-.07*g;
    if(n<=1)y=-y-.15;
    hue=g<4?0:g<5.5?3:n%2?2:1;weight=.85+1.3*p.e;
    b=-.22*sin(t*PI);tilt=-.13*sin(T*s);trail=.006+.014*p.j
   }
   if(p.i%7===6){
    x=(p.a-.5)*8.6;y=(p.d-.5)*10.96;z=2.07+4.1*p.c-3.57*s;
    weight=.74;hue=n%4;trail*=.43;light*=.63
   }
   const nx=x*cos(angle)+z*sin(angle),nz=z*cos(angle)-x*sin(angle);
   const ny=y*cos(tilt)+nz*sin(tilt),depth=nz*cos(tilt)-y*sin(tilt);
   const inv=1/max(.077,depth);
   o.x=W*.5+mix((X-W*.5)*.39,0,smooth(t/.43))+lens*(nx*cos(b)-ny*sin(b))*inv;
   o.y=H*.49+mix((Y-H*.49)*.39,0,smooth(t/.43))+lens*(nx*sin(b)+ny*cos(b))*inv;
   o.depth=min(2.48,.55+.57*inv);
   o.c=hue;o.a=smooth((depth-.08)/.32)*light*min(1,.78+inv*.4);
   o.s=min(2.4,weight*(.75+.5*inv));o.trail=trail*fast
  }
 }))
})()
 ,{id:'sakura-fall',name:'樱花瀑',duration:13.4,palette:['#f1bcca','#94b8ed','#ffe7e0','#c6c7f7'],
 path(p,t,o){
   // Lanes ride the raised lip of the shell. A droplet breaks into a
   // short chain of separate petals. The front chain crosses the lens.
   const lead=p.i<168,col=p.i%29,beam=sin(col*14.79+4.7),wide=cos(col*3.86);
   const arc=lead?.098:((col+.38+.49*beam)/29-.5)*1.035;
   const top=.294-.118*arc-.36*arc*arc;
   const depth=.82+.37*wide+.68*p.d**3;
   const lag=.36*p.a+.64*p.a**3,batch=p.i%3,canopy=!lead&&p.i%5===0;
   const when=lead?.373+.087*p.a+.007*p.e: .165+.07*(1+beam)+.072*lag+.145*batch;
   const age=max(0,t-when),fallTime=lead?.25:.29+.043*wide+.15*batch;
   const h=age/fallTime,y=h*h*(1.02+.025*p.d);
   const lift=1-(1-sat((t-.003-.018*p.b)/.22))**1.5;
   const spread=smooth((t-.018)/.108)*(1-smooth((t-.14)/.165));
   const radius=spread*(.106+.335*p.j)*(.75+.24*cos(25*arc+4*p.c));
   const angle=T*p.d+.49*(p.j-.5)+.272*sin(t*8+p.c*13);
   const bend=lead?-.061*smooth(h/.83):.011*sin(31*arc+4*h);
   const lens=lead?smooth((t-.426-.016*p.b)/.173):0;
   const breeze=bend+(p.c-.5)*(.011+.03*p.e**2)*(.38+.72*h)+.003*sin(5*h+p.f*9);
   const gather=smooth((t-.129)/.156);
   const dx=arc*W*(.12+.88*gather)+S*radius*cos(angle);
   const dy=top*H-Y+.93*S*radius*sin(angle)+(p.f-.5)*S*(.008+.015*p.e**2);
   const tide=sin(4*h+6*arc)*S*.032*h*(lead?.18:1);
   const near=lead?W*lens**2*(.57+.85*p.e)*(p.f-.5):0;
   const afloat=canopy?(1-smooth((t-.406)/.30)):0;
   o.x=X+lift*(W*.5-X+dx+S*breeze)+tide+near
        +W*(p.a-.5)*.062*(1-smooth(h/.53))*lift;
   if(canopy)o.x+=S*.21*afloat*(p.b-.5)*lift;
   o.y=Y+lift*dy+H*y*(1-afloat);
   o.depth=lead?1.15+4*lens:depth*(1.13+.61*smooth(h));
   o.s=(.76+.91*p.f**2)*(1+.87*spread+.29*smooth(h));
   o.c=p.j<.36?0:p.j<.61?1:p.j<.86?2:3;
   o.a=(.52+.46*p.e)*(.85+.15*sin(t*64+p.c*27))*(1-.67*afloat*lift);
   o.trail=(.011+.019*p.j)*(lead?1.17:.69)+spread*.039
 }}


 ].map((s,i)=>({...s,i}));
}
window.scoreList81=scores;
// Local palette hints only. A new wish still has the full deck.
// Codex · 2026-12-30. Use the wish, then the chosen topic. Store only a tone key.
window.wishTone81=(row,words='',confirmed=false)=>{
 const s=String(words||'').normalize('NFKC').toLowerCase();
 if(/欺凌|霸凌|家暴|骚扰|騷擾|虐待|別れ|分手|失恋|失戀|离婚|離婚|去小人|远离|遠離|いじめ|ハラスメント|abuse|break[ -]?up/.test(s))return 'none';
 if(confirmed)return window.wishTone81(row);
 const kin=/家宅|家人|宝宝|寶寶|お母さん|お父さん|一家平安|全家|一家人|家族|家庭|家内|亲人|親人|亲情|親情|父母|父亲|父親|母亲|母親|爸|妈|媽|爹娘|双亲|雙親|両親|親子|親孝行|家里人|家裡人|実家|親戚|爷爷|奶奶|外公|外婆|祖父|祖母|姥姥|姥爷|子女|孩子|儿子|兒子|女儿|女兒|子供|子ども|息子|娘|兄弟|姐妹|姉妹|姐姐|哥哥|妹妹|弟弟|夫妇|夫婦|夫妻|丈夫|妻子|老公|老婆|家眷|大切な人|\b(family|parents?|mother|father|mum|mom|dad|grandparents?|siblings?|brother|sister|son|daughter|kids?|children|wife|husband)\b/.test(s);
 // A family member can be the subject of an exam or a job wish. A job can
 // just be context for the wish to come home. Specific purposes take priority.
 if(/和睦|和好|相爱|和谐|和諧|团圆|團圓|团聚|團聚|阖家|闔家|仲良|円満|仲直り|和解|親睦|家族団らん|帰省|harmony|reunion/.test(s)||
    (kin&&/陪|相聚|回家|相伴|平安|安康|健康|安心|幸福|見守|一緒に過ご|会いたい|元気|無事|time with|see my|healthy|safe\b/.test(s)))return 'home';
 if(/恋爱|戀愛|恋人|爱情|愛情|姻缘|姻緣|良缘|良縁|恋愛|好きな人|両思い|結婚|结婚|脱单|桃花|romance|\blove\b/.test(s))return 'affection';
 if(/生意|签单|收入|积蓄|積蓄|貯金|商売|工作|面试|面試|求职|求職|就职|入职|职位|職位|事业|事業|加薪|升职|升職|晋升|晉升|项目|項目|业绩|業績|签约|簽約|创业|創業|实习|實習|就活|転職|就職|面接|仕事|昇進|昇給|内定|職場|プロジェクト|学业|学業|学習|学习|學習|考试|考試|考研|考上|升学|升學|录取|錄取|成绩|成績|论文|論文|答辩|答辯|研究発表|合格|受験|試験|入試|勉強|進学|理性|客观|客觀|\b(career|job|work|interview|promotion|project|business|exam|exams|study|studies|graduation|offer)\b/.test(s))return 'cool';
 if(kin||[5,7,22,23,24].includes(row))return 'home';
 return [0,1,2,3,9,10].includes(row)?'cool':'none'
};
function accents(tone){
 const heart=Math.random()<(tone==='affection'?.34:tone==='home'?.22:0);
 return {heart,tint:'clear',glass90:skin90(tone)}
}
// Eighteen grains follow very short arcs, gather, then rejoin the current.
function mote(p,u,o,W,H,phase){
 const s=min(12,min(W,H)*.022),a=(p.i-9)*T/18;
 const enter=smooth((u-.37)/.105),leave=smooth((u-.533)/.114);
 const pull=enter*(1-leave),halo=1-pull;
 const cx=W*(.68+.047*sin(phase))+s*(u-.48)*4,cy=H*(.393+.054*cos(phase))-s*(u-.48)*6;
 const dx=sin(a)**3,dy=(-13*cos(a)+5*cos(2*a)+2*cos(3*a)+cos(4*a)-2)/16;
 const q=a+p.d+u*2;
 const px=cx+s*(dx+halo*(cos(q)*(1.8+p.a*6))),py=cy+s*(dy+halo*(sin(q)*(2+p.b*6)));
 const f=smooth((u-.34)/.056)*(1-smooth((u-.61)/.069));
 if(f<1){
  o.a*=1-smooth(f*2);
  if(f<.5)return false
 }
 o.a=(.8+.2*p.f)*smooth((f-.5)*2);
 o.x=px;o.y=py;o.trail=0;o.depth=1;o.s=(.95+.33*p.b)*(1+.2*pull);return true
}

// Codex · 2026-12-30. Cache two optically thin layers for the life of this sky.
// Turbulence breaks up each lane into knots, with warm pinpoints and blue shadows.

// Codex · 2026-12-30 JST. Only the foremost skin of the passing light
// changes temperature. No change of track, lane, plume, source or afterglow.
const glass90=[
 [3,-12,32],[-35,4,32],[-36,17,9],[31,14,-39],[35,10,-32],[33,-10,5]
];
const frame90=[
 [2,5,13,19,23,34,38,44], [1,6,9,11,18,27,37,42], [4,8,10,16,25,33,36,41],
 [3,12,17,21,24,29,31,40], [7,14,22,26,28,39,45], [15,20,30,32,35,43,46]
];
const fallback90=new Map(frame90.flatMap((ids,n)=>ids.map(id=>[id-1,n])));
function glassFor90(score){
 // Re-opened wishes retain their foreground. The numbered sampler is deterministic.
 // Prevent a saturated source lane from shifting the front from gold into
 // green. Retain its local luminance variations and some of its grain colour.
 if(score.glass90===3)return [34,9,-38,.68];
 if(score.glass90===1)return [-34,4,31,.52];
 const saved=score.grade89;
 return glass90[saved]||glass90[fallback90.get(score.i)]||[0,0,0]
}
function skin90(tone){
 if(tone==='cool')return 1;
 if(tone==='home'||tone==='affection')return 3;
}
function screenPigment90(pixels,k,opacity,r,g,b,cast){
 // Opacity is that of the actual contributing particles at this pixel.
 // Keep their native chroma until the image is covered and let it reappear
 // along each moving edge as the foreground moves past the camera.
 const w=smooth((opacity-.37)/.63);
 if(day100){
   const y=.26*r+.62*g+.12*b;
   const pearl=min(224,154+y*.33),s=.88-.26*w;
   pixels[k]=min(246,pearl-13+(r-y)*s+cast[0]*(.35+.38*w));
   pixels[k+1]=min(244,pearl-2+(g-y)*s+cast[1]*(.27+.37*w));
   pixels[k+2]=min(251,pearl+13+(b-y)*s+cast[2]*(.35+.42*w));
   return
 }
 if(cast[3]&&w>0){
   const y=.26*r+.62*g+.12*b,amount=cast[3]*w;
   r+=amount*(y-r);g+=amount*(y-g);b+=amount*(y-b)
 }
 pixels[k]=min(239,r+w*cast[0]);
 pixels[k+1]=min(239,g+w*cast[1]);
 pixels[k+2]=min(239,b+w*cast[2])
}

function cirrus(width,height,seed,near,tint){
 const a=document.createElement('canvas'),long=near?728:562;
 const d=long/max(width,height),w=a.width=Math.ceil(width*d),h=a.height=Math.ceil(height*d);
 const g=a.getContext('2d'),m=min(w,h);
 let n=seed>>>0;
 const random=()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296);
 const bell=()=>random()+random()+random()-1.5;
 const c=['#7caafb','#90dfec','#ab90f6','#f6a3c6','#ffc88f','#ffebc0'];
 const star=c.map(k=>sprite(k,false));
 const phase=T*random(),turn=2.2+random()*2,sign=random()<.5?-1:1;
 const broad=random()*.16+.20;
 const pick=(t,j)=>{
  const band=sin(14*t+phase+3*j)+.46*sin(25*t+phase);
  if(tint==='ice'&&random()<.17)return random()<.55?0:1;
  if(tint==='pearl'&&random()<.15)return random()<.55?3:5;
  return random()<.37?Math.floor(random()*6):band>.78?4:band>.28?3:band<-.74?1:band<0?0:2
 };
 g.globalCompositeOperation='screen';
 for(let j=0;j<(near?16:27);j++){
  const t=random(),z=bell()*.19,off=.48+sign*(t-.5)*.74+.16*sin(phase+t*turn)+z;
  const x=(w>h?t:off)*w,y=(w>h?off:t)*h;
  const span=m*broad*(.42+random()*.68),k=pick(t,z);
  for(let l=0;l<14;l++){
   const b=bell(),v=bell(),p=x+span*b,q=y+span*(sign*.54*b+v*.34);
   const r=span*(.14+.74*random()**2),ink=c[random()<.72?k:pick(t+.18*b,z+.11*v)];
   const grad=g.createRadialGradient(p,q,0,p,q,r);
   grad.addColorStop(0,ink+'ff');grad.addColorStop(.44,ink+'65');grad.addColorStop(1,ink+'00');
   g.fillStyle=grad;g.globalAlpha=(near?.072:.117)*(.45+random());
   g.fillRect(p-r,q-r,r*2,r*2)
  }
  for(let l=0;l<(near?46:84);l++){
   const b=bell(),v=bell(),p=x+span*b,q=y+span*(sign*.55*b+v*.39);
   const i=random()<.48?k:Math.floor(random()*6),flash=random()**13;
   const r=(.36+flash*1.22)*(near?1.24:1);
   g.globalAlpha=.22+random()*.64;g.fillStyle=c[i];g.fillRect(p,q,r,r);
   if(flash>.2){
    g.globalAlpha=.36+flash*.43;
    const s=r*(3.8+random()*3.1);g.drawImage(star[i],p-s,q-s,s*2,s*2)
   }
  }
 }
 return a
}
function chroma(W,H,score){
 const phase=score.i*.598+(score.jitter??.47)*T,seed=Math.floor(phase*9757433);
 const far=cirrus(W,H,seed,false,score.tint),near=cirrus(W,H,seed+937771,true,score.tint);
 return (g,t,light)=>{
  if(light<.003)return;
  g.save();g.globalCompositeOperation='screen';
  g.translate(W*.5,H*.5);
  for(let i=0;i<2;i++){
   g.save();
   const k=.5-t,z=1.19+t*(i?.76:.29);
   g.translate(W*k*(i?.23:.091)*sin(phase+2*t),H*k*(i?.34:.083)*cos(phase+t));
   g.rotate(k*(i?.21:-.093)*sin(phase));
   g.globalAlpha=light*(i?.60:.84);
   g.drawImage(i?near:far,-W*z/2,-H*z/2,W*z,H*z);g.restore()
  }
  g.restore()
 }
}

const catalog=scores(1,1,.5,.5),key='atlas.starlight.81';
let memory={};
window.stellarMotion=(layer,mode)=>{
 const prior=layer.replay81;
 if(prior&&prior.mode===mode&&catalog[prior.i]?.id===prior.id&&Number.isFinite(prior.jitter)){
  layer.dataset.coda=prior.id;return {...catalog[prior.i],...prior}
 }
 let deck=memory;
 try{deck=JSON.parse(localStorage.getItem(key))||memory}catch{}
 let bag=deck.bag;
 if(Array.isArray(bag)&&bag.length&&deck.size==null&&!bag.includes(45))bag=[...bag,45];
 if(!Array.isArray(bag)||!bag.length||bag.some(i=>!Number.isInteger(i)||!catalog[i])||new Set(bag).size!==bag.length)bag=catalog.map(s=>s.i);
 const first=[0,14,18,9,28,2,33,23,36][mode];
 let pool=bag.filter(i=>Math.floor(i/9)!==Math.floor(deck.last/9));
 if(!pool.length)pool=bag;
 const used=Array.isArray(deck.used)?deck.used:[];
 const directed=layer.wishTone81==='home'||layer.wishTone81==='affection'||layer.wishTone81==='cool';
 const i=!directed&&pool.includes(first)&&!used.includes(mode)?first:pool[Math.floor(Math.random()*pool.length)];
 memory={size:catalog.length,bag:bag.filter(j=>j!==i),used:[...new Set(used.concat(mode))],last:i};
 try{localStorage.setItem(key,JSON.stringify(memory))}catch{}
 layer.dataset.coda=catalog[i].id;
 const choice={mode,i,id:catalog[i].id,jitter:Math.random(),...accents(layer.wishTone81)};
 if(layer.id==='finish'&&layer.isConnected&&history.state?.rite65){
  try{history.replaceState({...history.state,sky81:choice},'')}catch{}
 }
 return {...catalog[i],...choice}
};
// Chroma is lifted in the halo only. Points keep the pale, ink-like core.
function halo(c,soft){
 const rgb=c.slice(1).match(/../g).map(v=>parseInt(v,16)),hi=max(...rgb);
 return '#'+rgb.map(n=>Math.round(max(25,hi-(hi-n)*(soft?1.76:3.1))).toString(16).padStart(2,'0')).join('')
}
function pigment83(c){
 const [r,g,b]=c.slice(1).match(/../g).map(v=>parseInt(v,16));
 const k=sat((min(r,b)-g-5)/38),y=r*.26+g*.62+b*.12;
 return '#'+[r,g,b].map(n=>Math.round(mix(n,y,.095+.49*k)).toString(16).padStart(2,'0')).join('')
}
// Codex · 2026-12-30. The light sky uses optical density on paper.
// Project the same ink samples with their own depth, colour and velocity.
function paperSprite100(c, cloud=false){
 const r=cloud?48:28,cv=document.createElement('canvas');cv.width=cv.height=r*2;
 const ctx=cv.getContext('2d'),rad=ctx.createRadialGradient(r,r,0,r,r,r);
 for(const [x,a] of (cloud?[[0,'ce'],[.26,'83'],[.6,'2a'],[1,'00']]:
   [[0,'ff'],[.105,'ff'],[.175,'fc'],[.24,'c2'],[.32,'64'],[.49,'26'],[.70,'0a'],[1,'00']])){
   rad.addColorStop(x,c+a)
 }
 ctx.fillStyle=rad;ctx.fillRect(0,0,r*2,r*2);return cv
}
function ink100(hex){
 // Retain the original hue families, including yellow and red, with a denser
 // optical centre than the old light sources had on the night field.
 const r=parseInt(hex.slice(1,3),16),g=parseInt(hex.slice(3,5),16),b=parseInt(hex.slice(5,7),16);
 if(max(r,g,b)-min(r,g,b)<10)return '#31508a';
 if(r>=max(g,b))return b>g+5?'#bf5285':g>b+29?'#d28229':g>b+6?'#e76356':'#bf515f';
 if(g>=max(r,b))return '#118c94';
 return r>g+14?'#7955bb':r>g-7?'#6a56d4':b-g>24?'#3753bc':g>r+34?'#08789e':'#286bc2'
}
function sprite(color,cloud,soft=false){
 if(day100)return paperSprite100(ink100(color),cloud);
 if(soft)color=pigment83(color);
 const s=document.createElement('canvas'),r=cloud?112:24;
 s.width=s.height=r*2;
 const c=s.getContext('2d'),grad=c.createRadialGradient(r,r,0,r,r,r);
 for(const [stop,a] of cloud?[[0,'df'],[.28,'9d'],[.59,'41'],[.85,'09'],[1,'00']]:[[0,'ff'],[.085,'ff'],[.19,'cb'],[.31,'5b'],[.52,'1c'],[.82,'04'],[1,'00']])grad.addColorStop(stop,(stop>.09||cloud?halo(color,soft):color)+a);
 c.fillStyle=grad;c.fillRect(0,0,r*2,r*2);return s
}
// Keep the selected score, stroke origins and elapsed time on a palette switch.
window.carryStars67=options=>{
 let tone=day100,paint=build134(options);
 const step=elapsed=>{
  if(tone!==day100){tone=day100;paint=build134(options)}
  paint(elapsed)
 };
 step.duration=paint.duration;
 return step
};
const build134=({g,W,H,seeds=[],mode,score})=>{
 const S=min(W,H),D=hypot(W,H),scale=min(1.65,max(.74,S/498));
 const count=score.flight?(W<570?2260:3360):(W<570?1330:2120);
 let state=~~(19909+(score.jitter??.47)*2147483647);
 const rand=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
 let sources=seeds.filter(v=>isFinite(v.x)&&isFinite(v.y));
 if(!sources.length)sources=[{x:W*.5,y:H*.5}];
 const mean=(prop,s)=>min(.8*s,max(.2*s,sources.reduce((u,v)=>u+v[prop],0)/sources.length));
 const X=mean('x',W),Y=mean('y',H);
 const {duration,path,palette,flight}=scores(W,H,X,Y)[score.i];
 const vapour86=['tide-borealis','tide-caustic','orb-loft','bloom-skygarden','dust-corridor','quiet-arrival'].includes(score.id);
 const dust=day100?null:chroma(W,H,score);
 const glints=['#ffa9c5','#ffdfb4','#b6efff','#ceabff','#90fde2'].map(c=>sprite(c,false));
 const sprites=palette.map(c=>sprite(c,false)),mists=palette.map(c=>sprite(c,true));
 const calm83=palette.map(c=>sprite(c,false,true)),hues83=palette.map(day100?ink100:pigment83);
 const gleam83=['#eecdc9','#f0d8b7','#bbe8f1','#cdc5e4','#b6dedf'].map(c=>sprite(c,false,true));
 const wisps83=palette.map(c=>sprite(c,true,true));
 const points=Array.from({length:count},(_,i)=>{
  const v=sources[i<sources.length?Math.floor(i*sources.length/min(sources.length,count)):Math.floor(rand()*sources.length)];
  return {i,u:i/count,a:rand(),b:rand(),c:rand(),d:rand(),e:rand(),f:rand(),j:rand(),x:v.x,y:v.y,
   vx:max(-S,min(S,v.vx||0)),vy:max(-S,min(S,v.vy||0)),intensity:min(1,v.intensity||.68),bit:v.bit??(i&1),child83:i>=sources.length,warm83:v.shade==="#ffb096"}
 });
 const o={},tail={},color=['#b5dbf6','#eed6ef','#b5e2e6','#f9ddb7'];
 // At the fork each daughter inherits a point on the moving plate, including its
 // velocity. Keep the pigment until the star opens. Neither a centre nor a new
 // emitter is introduced at the cut.
 const layer83=g.canvas.closest('#finish')||g.canvas.parentElement;
 const local83=mode===4?'#cbe9f8':mode===2?'#b5e3ec':mode===0?'#acd4f9':'#c1e5f7';
 const young83=[sprite(local83,false),sprite('#efae9c',false)];
 const hue83=score.i*2.399963;
 const phase83=duration*(.504+.018*cos(hue83));
 const cast90=glassFor90(score);
 const lanes83=[.105,.22,.37,.16,.46,.09];
 const fan83=lanes83[Math.floor(score.i/9)]*(score.i%2?1:-1);
 let fresh83=true,stamp83=-1;
 // Recompute from the same phase on seeking, resizing, and switching grades.
 function branch83(p,t,r){
    const born=.025+.047*p.j,split=smooth((t-born)/.15);
    const wind=(1-exp(-3.25*t*duration))/3.25;
    const x=p.x+p.vx*wind,y=p.y+p.vy*wind;
    const q=sin(split*PI)*(.007+.073*p.f)*S,ang=p.i*2.399963+p.f*2;
    r.x=mix(x,r.x,split)+q*cos(ang);
    r.y=mix(y,r.y,split)+q*sin(ang);
    r.a=mix(p.intensity*(p.child83?.67*smooth((t-born+.035)/.066):.91),r.a,split);
    r.s=mix(.79,r.s,split);
    r.depth=mix(1,r.depth,split);
    r.trail*=split
 }
 // Codex 2026-12-30 JST. The point, its tail and its projected light all use
 // the same continuous clock. Each phase is where that score reaches the lens.
 const cue87=[
  .575,.578,.565,.68,.68,.64,.576,.678,.635,
  .655,.64,.54,.679,.69,.632,.602,.634,.638,
  .666,.567,.612,.665,.651,.565,.635,.62,.511,
  .624,.629,.586,.69,.642,.654,.637,.668,.665,
  .49,.47,.46,.596,.483,.72,.604,.493,.486,.57
 ][score.i];
 const s87=score.i,pass87=phase83+.21;
 const out87=[3,13,21,34].includes(s87);
 const long87=s87===6||s87===7;
 const lane87=[.38,-.26,.61,-.47,.30,-.15][Math.floor(s87/9)];
 const lensNow87=(p,x)=>{
   const pr=sat((x+2.31-.49*p.e)/(2.49-.49*p.e));
   const lean=pr*pr*pr*(1+.24*pr);
   return lean*(.66+.34*p.f)
 };
 // An unbroken, staggered fly-by for selected leading streams only.
 function outside87(p,t,r){
   const k=p.i%7;
   if(k>3)return;
   const u=(t-.152-.093*p.a-.014*k)/.78;
   if(u<=0||u>=1)return;
   const dx=sin(PI*u)**2;
   const swell=dx*(1.28+.08*sin(k*1.8));
   const lean=sin(T*u)*dx;
   if(s87===3){r.x+=W*swell;r.y-=H*(.14*dx+.21*lean)}
   if(s87===13){r.y-=H*swell;r.x+=W*(.17*dx-.37*lean)}
   if(s87===21){r.x-=W*swell;r.y+=H*(.13*dx+.38*lean)}
   if(s87===34){r.y+=H*swell;r.x+=W*(.28*lean-.15*dx)}
   r.trail=max(r.trail,.025*dx);
   r.depth*=1+dx*.66
 }
 function inbound87(p,t,r){
   const sec=t*duration,ratio=sec/pass87;
   const phase=cue87*ratio*(1+.12*(1-ratio));
   path(p,phase,r);
   if(out87)outside87(p,ratio,r);
   if(s87===29||s87===30){
     const drift=smooth((phase-.12)/.22);
     r.x+=S*drift*(.04+.05*p.f)*sin(6.7*phase+4.14*(p.i%9));
     r.y-=H*drift*(.12*phase+.035*sin(9*phase+5.1*(p.i%7)))
   }
   const x=sec-phase83,front=lensNow87(p,x);
   const dolly=ratio*ratio*ratio;
   const near=1+(long87?.32:flight?.11:.25)*dolly;
   r.x=W*.5+(r.x-W*.5)*near;
   r.y=H*.5+(r.y-H*.5)*near;
   if(s87===6){r.x+=.098*W*dolly;r.y+=.121*H*dolly}
   if(s87===7){r.x-=.08*W*dolly;r.y+=.014*H*dolly}
   // Maintain motion in the distance, even at the turning points of the ribbon.
   const whorl=(s87%2?1:-1)*.32;
   r.x+=.044*S*ratio*sin(4.2*ratio+hue83+whorl);
   r.y+=.036*S*ratio*cos(4.6*ratio+.5*hue83-whorl);
   const head=long87?exp(-6*p.a):p.j**4;
   const depth=sat((r.depth-.3)*.77);
   // Apparent angular separation increases with the zoom. This widens
   // the existing bundle; each side retains its leading and trailing grains.
   const reach=smooth((x+1.76)/1.96);
   const width=S*reach*reach*(long87?.105:.043)*(.33+.67*depth);
   r.x+=width*(p.d+p.e-1);
   r.y+=width*(p.f+p.j-1);
   if(long87){
      r.trail=max(r.trail,p.a<.096?.027+.018*p.e:p.j>.77?.017:0);
      r.a*=1+.38*head
   }
   r.s*=1+front*(.19+.35*p.c);
   r.depth=min(15,r.depth*(.89+.18*depth+front*(1.07+1.39*depth+3.53*head)));
   r.trail=min(.054,r.trail*(1+.59*front));
   if(t<.25)branch83(p,t,r);
 }
 // Store the incoming tangent at the lens. The point keeps moving across
 // the handoff. Lateral dispersion can only begin on the far side.
 function land87(p){
   if(p.hit87)return p.hit87;
   const snap=t=>{
      const r={a:1,s:1,depth:1,trail:0,c:p.i%4};
      inbound87(p,t/duration,r);return r
   };
   const hit=snap(pass87),prev=snap(pass87-.009);
   const dx=(hit.x-prev.x)/.009,dy=(hit.y-prev.y)/.009;
   hit.vx=dx;hit.vy=dy;
   const ax=hit.x-W*.5,ay=hit.y-H*.5,rad=hypot(ax,ay);
   hit.rad=rad;
   hit.theta=rad>.001?Math.atan2(ay,ax):p.i*2.4;
   hit.grain=sin(p.i*74.723+hue83);
   p.hit87=hit;return hit
 }
 function drift83(p,t,r){
   const d=t*duration-pass87;
   if(d<=0){inbound87(p,t,r);return}
   const h=land87(p),age=d/(duration-pass87);
   const gliss=.217*(1-exp(-d/.217)),sn=smooth(d/.92);
   const dx=h.vx*gliss,dy=h.vy*gliss;
   const z=.14+p.e*.86;
   const lens=1/max(.29,1-(.29+.54*z)*age);
   const phase=(sqrt(1+age*age*97)-1)/8.9;
   const mag=D*phase*lens*(.041+.47*z*z+.098*p.b)*(flight?1.34:1.08);
   const bend=phase*(lane87+.48*h.grain+.19*sin(7*age+p.i*.59));
   const theta=h.theta+bend;
   const side=mag*sin(h.grain+lane87+.55*cos(p.i*4.96+hue83));
   const rho=h.rad+mag*(.48+.49*p.c);
   r.x=W*.5+rho*cos(theta)-side*sin(theta)+dx;
   r.y=H*.5+rho*sin(theta)+side*cos(theta)+dy;
   r.s=mix(h.s,.75+.49*p.b+.43*p.c,sn);
   r.a=h.a*(1-.15*age);
   r.c=h.c;
   r.depth=mix(h.depth,min(6.6,(.88+.66*z)*lens*(1+3.22*p.j**6)),sn);
   r.trail=mix(h.trail,p.f>.76?.004+.014*p.c:0,sn)
 }

 // A near pass belongs to an existing star. Projected light footprints
 // accumulate light per pixel. Their support opens outward on the far side.
 const photos85=hues83.map(h=>h.slice(1).match(/../g).map(n=>parseInt(n,16)));
 let pupil85;
 function build85(){
   const k=(day100?144:192)/max(W,H),w=Math.ceil(W*k),h=Math.ceil(H*k),n=w*h;
   const sheet=document.createElement('canvas');sheet.width=w;sheet.height=h;
   const ctx=sheet.getContext('2d'),pix=ctx.createImageData(w,h);
   const jets=[],r={};
   // Measure the actual leading tips on the focus plane. No second population.
   for(let j=0;j<count;j++){
     const p=points[j],c=land87(p);
     if(c.a<.14||c.x<.015*W||c.x>.985*W||c.y<.01*H||c.y>.99*H)continue;
     const quality=c.a*min(8,c.depth)*min(2,c.s)*(.53+.47*p.b);
     jets.push({p,quality})
   }
   jets.sort((a,b)=>b.quality-a.quality);
   if(jets.length>60)jets.length=60;
   return {w,h,n,k,ctx,pix,sheet,jets,film:new Float32Array(n*4)}
 }


 // Compute each grain's near-camera blur in a small buffer. The original
 // coordinates drive the moving front AND the trailing edge, even on seek.
 const cascade89=score.id==='sakura-fall';
 let retina89;
 function fall89(t){
   if(t<.409||t>.956)return;
   const k=(day100?144:176)/max(W,H),w=Math.ceil(W*k),h=Math.ceil(H*k),n=w*h;
   if(!retina89){
     const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
     const c=canvas.getContext('2d'),pix=c.createImageData(w,h);
     retina89={c,canvas,pix,grain:new Float32Array(n),hue:new Float32Array(n)}
   }
   const {c,canvas,pix,grain,hue}=retina89;
   grain.fill(0);hue.fill(0);
   let count=0;
   for(let j=0;j<168;j+=2){
     const p=points[j];path(p,t,o);
     const z=smooth((t-.457-.029*p.a-.019*p.f)/.114);
     const amp=(.26+.74*z*z)*(.55+.78*p.e);
     if(amp<.003)continue;
     const ix=k*o.x,iy=k*o.y;
     const rx=w*(.45+.35*p.c)*(.005+z**3.34);
     const ry=h*(1.22+.36*p.j)*(.004+z**4.1);
     const x0=max(0,Math.floor(ix-rx)),x1=min(w,Math.ceil(ix+rx));
     const y0=max(0,Math.floor(iy-ry)),y1=min(h,Math.ceil(iy+ry));
     if(x0>=x1||y0>=y1)continue;
     const x2=1/(rx*rx),y2=1/(ry*ry),pigment=(p.j-.5)*2;
     count++;
     for(let y=y0;y<y1;y++){
       const v=1-(y+.5-iy)**2*y2;
       let pos=y*w+x0;
       for(let x=x0;x<x1;x++,pos++){
         const m=v-(x+.5-ix)**2*x2;
         if(m<=0)continue;
         const glow=amp*m*m*m;
         grain[pos]+=glow;hue[pos]+=glow*pigment
       }
     }
   }
   if(!count)return;
   const data=pix.data;
   let lo=255,avg=0;
   for(let i=0;i<n;i++){
     const q=grain[i],l=q/(4.5+q),a=Math.round(255*smooth((q-.013)/.99));
     const tint=114+98*l,d=hue[i]/(.01+q)*22;
     screenPigment90(data,4*i,a/255,tint+3-d,tint-5,tint+8+d,cast90);
     data[4*i+3]=a;
     lo=min(lo,a);avg+=a
   }
   c.putImageData(pix,0,0);
   g.save();g.globalAlpha=1;g.globalCompositeOperation='source-over';
   g.drawImage(canvas,0,0,W,H);
   g.canvas.lens85=[lo,avg/n,count,t];
   for(let i=1;i<168;i+=2){
     const p=points[i];path(p,t,o);
     const r=scale*(.9+4.55*p.b)*o.depth,light=smooth((t-.424)/.064)*(1-smooth((t-.683)/.105));
     if(o.y<0||o.y>H+r||o.x< -r||o.x>W+r)continue;
     g.globalCompositeOperation='screen';
     g.globalAlpha=light*.22;g.drawImage(calm83[o.c],o.x-r*3,o.y-r*3,6*r,6*r);
     petal89(p,r*.63,o.x,o.y,o.c,light*(.56+.38*p.j),t)
   }
   g.restore()
 }
 // A folding petal has a notched tip. Its projected minor axis turns over
 // under drag while the centroid continues on its trajectory.
 function petal89(p,r,x,y,i,alpha,t){
   const turn=T*p.d+t*(7+16*p.j),tilt=turn*.59+.62*sin(8*t+p.c*17);
   const aspect=.19+.81*abs(cos(turn)),dx=sin(tilt),dy=cos(tilt);
   const a=r*aspect;
   g.globalAlpha=alpha;
   g.fillStyle=hues83[i];g.beginPath();
   g.moveTo(x+r*dy,y+r*dx);
   g.quadraticCurveTo(x+1.36*a*dx+.14*r*dy,y-1.36*a*dy+.14*r*dx,
                      x+.26*a*dx-.92*r*dy,y-.26*a*dy-.92*r*dx);
   g.lineTo(x-.64*r*dy,y-.64*r*dx);
   g.lineTo(x-.26*a*dx-.92*r*dy,y+.26*a*dy-.92*r*dx);
   g.quadraticCurveTo(x-1.36*a*dx+.14*r*dy,y+1.36*a*dy+.14*r*dx,x+r*dy,y+r*dx);
   g.fill()
 }


 function close85(sec,t){
    const x=sec-phase83;
    if(!fresh83||x< -1.12||x>2.55)return;
    const {w,h,n,k,ctx,pix,sheet,jets,film}=pupil85||(pupil85=build85());
    film.fill(0);
    const diag=D*k;
    g.save();g.globalAlpha=1;g.globalCompositeOperation='source-over';
    let drawn=0;
    for(let l=0;l<jets.length;l++){
      const p=jets[l].p;
      sample(p,t,o);
      const i=o.c&3;
      if(o.a<.02)continue;
      const big=l<11;
      const focal=x+(p.j-.5)*.21;
      const open=smooth((focal+(big?.80:1.12))/(big?1.04:1.34));
      const leave=smooth((focal-.83-.22*p.c)/(1+.26*p.f));
      const q=open*(1-leave);
      const energy=(.48+.20*p.a)*q*q*min(1,o.a/.135);
      if(energy<.001)continue;
      const ix=o.x*k,iy=o.y*k;
      const far=hypot(max(ix,w-ix),max(iy,h-iy));
      const radius=big?far*(.014+1.94*open**2.6)*(1-.43*leave):diag*(.007+.18*(.38+.65*p.d)*open*open)*(1-.43*leave);
      const left=max(0,Math.floor(ix-radius)),right=min(w,Math.ceil(ix+radius));
      const top=max(0,Math.floor(iy-radius)),bot=min(h,Math.ceil(iy+radius));
      if(left>=right||top>=bot)continue;
      drawn++;
      const inv=1/(radius*radius),col=photos85[i];
      const cr=col[0],cg=col[1],cb=col[2];
      for(let yy=top;yy<bot;yy++){
         const v=1-(yy+.5-iy)**2*inv;
         let offset=4*(yy*w+left);
         for(let xx=left;xx<right;xx++,offset+=4){
           const m=v-(xx+.5-ix)**2*inv;
           if(m<=0)continue;
           const light=energy*m*m*m;
           film[offset]+=light;film[offset+1]+=light*cr;
           film[offset+2]+=light*cg;film[offset+3]+=light*cb
         }
      }
    }
    if(drawn){
      const data=pix.data;
      let lo=255,avg=0;
      for(let s=0;s<4*n;s+=4){
         const q=film[s];
         const a=smooth((q-.115)*.57);
         const alpha=Math.round(255*a);
         data[s+3]=alpha;
         lo=min(lo,alpha);avg+=alpha;
         if(q<=.001)continue;
         const f=q/(2.74+q),contrast=.79-.53*f;
         const lum=(film[s+1]*.26+film[s+2]*.62+film[s+3]*.12)/q;
         const tint=138+f*79+min(9,q*5);
         screenPigment90(data,s,a,
            tint-4+contrast*(film[s+1]/q-lum),
            tint+1+contrast*(film[s+2]/q-lum),
            tint+6+contrast*(film[s+3]/q-lum),cast90)
      }
      ctx.putImageData(pix,0,0);
      g.globalAlpha=1;g.imageSmoothingEnabled=true;
      g.drawImage(sheet,0,0,W,H);
      g.canvas.lens85=[lo,avg/n,jets.length,x]
    }
    // The occluding surface is made from the same moving tips in both themes.
    // Leave the main stars behind it. A few near neighbours catch the light
    // in front, using their own position, bearing and staggered focal depth.
    if(!day100 && drawn && x>-.32 && x<1.79){
      const cover=smooth((g.canvas.lens85[1]/255-.21)/.76);
      g.globalCompositeOperation='screen';
      for(let j=0;j<jets.length;j++){
        const p=jets[j].p,h=p.hit87;
        const z=(x+.32-.52*p.f)/(1.08+.47*p.e);
        if(z<=0||z>=1)continue;
        const focus=sin(PI*z),a=cover*focus*focus*(.41+.47*p.j);
        if(a<.003)continue;
        sample(p,t,o);
        const depth=1/(1-.58*z),theta=h.theta+.31*h.grain;
        const push=S*(depth-1)*(.15+.5*p.c);
        const px=o.x+push*cos(theta),py=o.y+push*sin(theta);
        const size=scale*depth*(2.1+5.2*p.d*p.d),r=size*(1.3+2.2*p.b);
        if(px< -r||px>W+r||py< -r||py>H+r)continue;
        const i=o.c&3;
        g.globalAlpha=a*.24;
        g.drawImage(wisps83[i],px-r,py-r,2*r,2*r);
        g.globalAlpha=a;
        g.drawImage(calm83[i],px-size,py-size,2*size,2*size);
      }
    }
    // Keep the leading grains in sharp focus in front of their own spill.
    // Sample the actual curve at earlier times for each trace, including
    // the arc's re-entry. No detached radial spray or second origin.
    const visibility=smooth((x+1.06)/.51)*(1-smooth((x+.09)/.33))+
      smooth((x-.94)/.72)*(1-smooth((x-1.77)/.54));
    if(!day100&&visibility>.001){
      g.globalCompositeOperation='screen';
      for(let j=0;j<jets.length;j++){
        const p=jets[j].p;
        sample(p,t,o);
        const r=min(S*.19,scale*o.s*o.depth*(2.7+1.21*p.d));
        if(o.x< -r||o.x>W+r||o.y< -r||o.y>H+r||o.a<=0)continue;
        const opacity=visibility*sat(o.a)*(.52+.48*p.e);
        for(let m=8;m>=0;m--){
          const frac=m/8;
          sample(p,t-frac*(long87?.035:.013),tail);
          if(hypot(o.x-tail.x,o.y-tail.y)>.3*D)continue;
          const size=r*(1-.76*frac);
          g.globalAlpha=opacity*(m?.26*(1-frac):.82);
          g.drawImage(calm83[tail.c&3],tail.x-size,tail.y-size,size*2,size*2)
        }
      }
    }
    g.restore()
 }
 if(layer83){
   layer83.repaint83=()=>{
     if(stamp83>1.8&&stamp83<duration){
       g.clearRect(0,0,W,H);draw(stamp83)
     }
   }
 }

 const sample=(p,t,r)=>{
  r.a=r.s=r.depth=1;r.trail=0;r.c=p.i%4;
  if(cascade89){
    path(p,t,r);
    if(t<.218)branch83(p,t*1.4,r);
    return
  }
  if(fresh83){drift83(p,t,r);return}
  path(p,t,r);
  if(t<.29){
   const u=smooth((t-.054*p.f)/(.157+.055*p.e)),momentum=.32*(1-exp(-t*duration*3.12));
   r.x=mix(p.x+p.vx*momentum,r.x,u);r.y=mix(p.y+p.vy*momentum,r.y,u);
   r.a=mix(p.intensity*.64,r.a,u);r.s=mix(.68,r.s,u)
  }
 };
 // The original stars keep coasting during the crest. Several diffuse planes
 // light the edges in turn. There is no additive white overlay.
function prism100(){
 const ink=palette.map(ink100),cores=ink.map(c=>paperSprite100(c)),mist=ink.map(c=>paperSprite100(c,true));
 const sparks=['#a74f74','#dc8738','#1588b3','#7962c3','#177b7b'].map(c=>paperSprite100(c));
 const bits=document.createElement('canvas');bits.width=112;bits.height=68;
 const pen=bits.getContext('2d');pen.font='500 54px Menlo, monospace';pen.fillStyle='#193f7a';pen.textAlign='center';pen.textBaseline='middle';pen.fillText('0',28,36);pen.fillText('1',84,36);
 const dot=(cv,x,y,r,a)=>{g.globalAlpha=sat(a);g.drawImage(cv,x-r,y-r,r*2,r*2)};
 const aspect=max(.82,min(1.35,S/540));

 const center={};let warm=0;
 function tip(p,x,y,i,r,a){
   const s=min(.042*S,max(1,r*.88)),sz=1.2+s*.26;
   dot(mist[i],x,y,r*2.2,a*.16);
   dot(cores[i],x,y,r*1.29,a);
   // A short point-spread cross and a clear centre stay attached to the tip.
   g.globalAlpha=min(1,a*.9);g.fillStyle='#ffffff';g.fillRect(x-sz*.53,y-sz*.53,sz,sz);
   g.globalAlpha=a*.67;g.fillRect(x-s*1.05,y-.38,s*2.1,.76);g.fillRect(x-.32,y-s*1.42,.64,s*2.84);
   if(p.j>.56&&r>7){
     const z=min(32,5+r*.46);
     g.globalAlpha=a*.83;g.drawImage(bits,(!!p.bit !== (p.f>.5))?56:0,0,56,68,x+sz,y-z*.5,z*.75,z)
   }
 }
 function light(t,elapsed,fade){
   if(cascade89){fall89(t);return}
   const age=elapsed-phase83;
   if(age<-1.12||age>2.54)return;
   close85(elapsed,t);
   const cover=(g.canvas.lens85?.[1]||0)/255;
   const approach=smooth((age+1.12)/1.03)*(1-smooth((age-.10)/.82));
   const exit=smooth((age-.77)/.85)*(1-smooth((age-1.55)/.92));
   const force=approach+exit;
   if(force<.01)return;
   const jets=pupil85.jets;
   g.save();g.lineCap='round';
   for(let n=0;n<jets.length;n++){
     const p=jets[n].p;sample(p,t,center);
     const i=center.c&3,amp=force*fade*sat(center.a*1.3)*(.66+.34*p.a);
     if(amp<.015)continue;
     const ax=center.x,ay=center.y;
     const start=.99-.42*p.d;
     const flight=smooth((age+start)/1.08);
     const zoom=1+flight*(.26+3.42*p.j);
     const x=W*.5+(ax-W*.5)*zoom,y=H*.5+(ay-H*.5)*zoom;
     const radius=min(.125*S,aspect*(1.63+2.08*p.d)*max(.94,center.s*center.depth)*(.51+.69*force)*zoom);
     if(x<-radius||x>W+radius||y<-radius||y>H+radius)continue;
     // Trace the same head backwards. Project the tail with its earlier depth.
     const a=amp*(1-smooth((age-.09)/.52)*smooth((1.47-age)/.57)*cover);
     const focus=flight*(1-flight)*4;
     const rush=focus*focus;
     let px=x,py=y;
     g.strokeStyle=ink[i];
     for(let j=1;j<=7;j++){
       const d=j/7,sec=d*(long87?.36:.20)*(.58+.56*p.c);
       sample(p,t-sec/duration,tail);
       const zs=1+smooth((age-sec+start)/1.08)*(.26+3.42*p.j);
       const tx=W*.5+(tail.x-W*.5)*zs,ty=H*.5+(tail.y-H*.5)*zs;
       if(abs(tx-px)+abs(ty-py)>.24*D)break;
       g.globalAlpha=a*(1-d)**1.45*.71;g.lineWidth=max(.35,radius*(1-d)*.29);
       g.beginPath();g.moveTo(px,py);g.lineTo(tx,ty);g.stroke();px=tx;py=ty
     }
     tip(p,x,y,i,radius,a);
     if(rush>.01&&n%3===0){
       const r=radius*(.72+1.88*rush),near=rush*amp;
       dot(mist[i],x,y,r,near*.44);
       // The brightest part is the wavefront of the moving particle.
       const rr=r*(.37+.44*p.b),fl=((p.e*8.7)%1)*PI;
       g.save();g.translate(x,y);g.rotate(fl);
       const grad=g.createLinearGradient(-rr,0,rr,0);
       grad.addColorStop(0,'#ffffff00');grad.addColorStop(.5,'#ffffff');grad.addColorStop(1,'#ffffff00');
       g.globalAlpha=near;g.fillStyle=grad;g.fillRect(-rr,-.73,rr*2,1.46);
       g.fillStyle='#fff';g.beginPath();g.arc(0,0,min(8,rr*.15),0,T);g.fill();g.restore();
       if(n%2===0){
         const b=min(S*.185,r*(1.39+1.25*p.d));
         g.globalAlpha=near*.91;g.drawImage(bits,(!!p.bit !== (p.f>.5))?56:0,0,56,68,x+b*.12,y-b*.58,b*.78,b);
       }
     }
   }
   g.restore()
 }
 return function draw100(elapsed){
   if(elapsed<0||elapsed>=duration)return;
   stamp83=elapsed;g.canvas.lens85=null;
   const rich=!!layer83?.original83;
   const t=elapsed/duration,fade=1-smooth((t-.765)/.235),hr=elapsed-phase83;
   const lift=smooth(t/.152)*fade,incoming=smooth((hr+2.64)/2.68)*(1-smooth((hr-.51)/1.78));
   // Precompute only a slice of the lens intersections per frame.
   if(!cascade89&&warm<count){
     const end=min(count,warm+Math.ceil(count/40));for(;warm<end;warm++)land87(points[warm])
   }
   g.save();g.globalCompositeOperation='source-over';
   const deep=smooth(t/.27)*fade*(rich?1.82:1);
   // Transparent washes follow representative points in the actual path.
   for(let n=0;n<12;n++){
     const p=points[11+n*83];sample(p,t,o);
     const radius=S*(.22+.32*p.b);
     dot(mist[o.c&3],o.x,o.y,radius,deep*(.024+.054*p.d+.042*incoming)*(vapour86?1.55:1))
   }
   const step=count>2400?2:1;
   for(let n=0;n<count;n++){
     const p=points[n];sample(p,t,o);
     const secret=score.heart&&n>=9&&n<27&&t>.34&&t<.481&&mote(p,t,o,W,H,hue83);
     const x=o.x,y=o.y,z=o.depth,i=o.c&3;
     if(x<-60||y<-60||x>W+60||y>H+60||o.a<.018)continue;
     const a=fade*sat(o.a*1.38)*(.905+.094*sin(elapsed*(3.77+p.f)+6*p.j));
     if(a<.02)continue;
     const v=max(.59,aspect*o.s*(.69+1.04*p.d)*z),r=min(.106*S,1.52+Math.pow(v,.76)*(2.05+.74*p.e));
     const reach=smooth((t-.04-.035*p.d)/(cascade89?.104:.213));
     const hero=p.j>.908||secret,far=z<.82&&p.f<.66;
     if(o.trail>.0007&&t>.032&&a>.075&&(hero||p.f>.64||v>2.9)&&(!cascade89||p.j>.8)){
       let px=x,py=y;
       const layers=hero?5:step===2?2:3;
       const len=min(t,o.trail*(hero?1.06:.71))*smooth(t/.10);
       g.strokeStyle=ink[i];g.lineCap='round';
       for(let m=1;m<=layers;m++){
        const f=m/layers;sample(p,t-f*len,tail);
        if(abs(px-tail.x)+abs(py-tail.y)>D*.118)break;
        g.globalAlpha=a*(1-.85*f)**1.56*(rich?.93:hero?.79:.54);
        g.lineWidth=max(.46,min(3.6,v*(1.29-f)*.53));
        g.beginPath();g.moveTo(px,py);g.lineTo(tail.x,tail.y);g.stroke();px=tail.x;py=tail.y
       }
     }
     const focus=a*(far?.70:p.child83?.9:1);
     if(reach<1)dot(young83[+p.warm83],x,y,r,focus*(1-reach));
     const gem=secret||p.j<.19?sparks[n%5]:cores[i];
     if(reach>.001)dot(gem,x,y,r,focus*reach);
     if(hero&&v>1.14&&p.e>.22)tip(p,x,y,i,r*.86,focus*.86*lift);
     if((n%37===3||v>3&&n%17===5)&&t<.87){
        const q=min(29,max(7,6.7+v*2.98));
        g.globalAlpha=.87*focus;g.drawImage(bits,(!!p.bit !== (p.f>.5))?56:0,0,56,68,x-q*.38,y-q*.56,q*.78,q)
     }
     if(cascade89&&n<400&&p.b>.29&&t>.075){
       petal89(p,scale*z*(1.1+2.65*p.f+.54*p.b)*smooth((t-.067)/.069),x,y,i,a,t)
     }
   }
   g.restore();light(t,elapsed,fade)
 }
}







 function draw(elapsed){
  if(elapsed<0||elapsed>=duration)return;
  stamp83=elapsed;fresh83=!layer83?.original83;
  g.canvas.lens85=null;
  const u=sat(elapsed/duration),t=(fresh83||cascade89)?u:u+.119*sin(T*u);
  const fog83=fresh83?wisps83:mists,stars83=fresh83?calm83:sprites;
  const glint83=fresh83?gleam83:glints;
  const core83=fresh83?smooth((u-.21)/.23)*(1-smooth((u-.56)/.26)):0;
  const lift=smooth(u/.045),fade=1-smooth((u-.78)/.22);
  const crest=smooth((u-.205)/.245)*(1-smooth((u-.52)/.34));
  const wash=lift*fade*(.13+.87*crest);
  g.save();g.globalCompositeOperation='source-over';
  const k=score.i*2.39;
  // Deepen the distance without changing the brightness of the foreground strokes.
  if(fresh83){
    g.globalAlpha=(vapour86?.33:.72)*smooth(u/.21)*(1-smooth((u-.74)/.26));
    g.fillStyle='#010615';g.fillRect(0,0,W,H);g.globalAlpha=1
  }
  dust(g,t,(fresh83?(vapour86?.47:.165):1)*fade*smooth((u-.02)/.27)*(.45+.55*crest));
  // A trail of coloured air stays near the original mark as the leading
  // lights travel away. Its direction follows the first moving points.
  if((!fresh83&&!cascade89)||vapour86){
  for(let j=0;j<14;j++){
   sample(points[(j*127+5)%count],t,o);
   const r=S*(.27+.19*points[j].e);
   g.globalAlpha=sat(o.a)*lift*fade*(.039+.032*crest)*(fresh83?.53:1);
   g.drawImage(fog83[o.c&3],o.x-r,o.y-r,2*r,2*r)
  }
  for(let j=0;j<7;j++){
   const th=j*2.4+k+t*(1.13+j*.107);
   const cx=W*(.5+.448*cos(th)),cy=H*(.5+.427*sin(th*1.05)),r=D*(.48+.088*cos(th*2));
   g.globalAlpha=wash*(fresh83?.042+.028*cos(th):.217+.054*cos(th));
   g.drawImage(fog83[j%4],cx-r,cy-r,2*r,2*r)
  }
  if(flight){
   // Central planes of fog and near swirling wisps move at different rates
   // from the stars. Project the constituent grains, never a stock sky plate.
   const thick=score.id==='dust-corridor'||score.id==='quiet-arrival';
   for(let i=0;i<174;i++){
    const p=points[i*11];sample(p,t,o);
    if(o.a<.1||o.x<-S||o.y<-S||o.x>W+S||o.y>H+S)continue;
    const r=S*(.053+.227*p.e)*o.depth;
    g.globalAlpha=lift*fade*sat(o.a)*(thick?.122:.073)*(fresh83?.49:1);
    g.drawImage(fog83[o.c&3],o.x-r,o.y-r,r*2,r*2)
   }
  }
  }
  for(let n=0;n<points.length;n++){
   const p=points[n];sample(p,t,o);
   const secret=!cascade89&&score.heart&&n>=9&&n<27&&u>.34&&u<(fresh83?.481:.679)&&mote(p,u,o,W,H,k);
   const x=o.x,y=o.y,i=o.c&3,depth=o.depth;
   const tw=.91+.089*sin(4.2*elapsed+p.j*11+p.b*elapsed);
   const far86=fresh83?sat((1.53-depth)*(.78+.21*p.e))*(1-smooth((elapsed-phase83+2.3)/2.01)):0;
   const a=(fresh83?1:lift)*fade*sat(o.a*1.15)*tw*(1-far86*(vapour86?.44:.20));
   if(a<.012||x<-46||y<-46||x>W+46||y>H+46)continue;
   const size=scale*o.s*depth*(cascade89?1+.72*sin(sat(t/.142)*PI):1)*(.81+p.d*.41)*(1+.32*core83);
   const r=max(1.18,size*(fresh83?2.87+2.7*p.e**5:2.96+4.22*p.e**5));
   if((!flight||p.j>.61||size>1.56)&&(!cascade89||p.j>.66)&&o.trail>.0005&&t>.026&&a>.073){
    const count=o.trail>.027?9:5;
    const length=min(t,o.trail)*smooth(t/.12);
    let bx=x,by=y;
    g.strokeStyle=fresh83?hues83[i]:palette[i];g.lineCap='round';
    for(let j=1;j<=count;j++){
     const l=j/count;sample(p,t-l*length,tail);
     if(abs(bx-tail.x)+abs(by-tail.y)>D*.069)break;
     g.globalAlpha=a*(1-l*.97)**1.76*.69;
     g.lineWidth=max(.21,min(5.5,size*(1.23-l)*.62));
     g.beginPath();g.moveTo(bx,by);g.lineTo(tail.x,tail.y);g.stroke();
     bx=tail.x;by=tail.y
    }
   }
   if(fresh83&&far86>.01&&p.f>.63){
    const h=r*(1.3+far86*1.52);
    g.globalAlpha=a*far86*(vapour86?.23:.102);
    g.drawImage(wisps83[i],x-h,y-h,2*h,2*h)
   }
   if(p.f>.913){
    const h=r*(fresh83?(vapour86?2.85:1.68):3.1+3*p.c);
    g.globalAlpha=a*(.151+.201*crest)*(fresh83?(vapour86?.58:.23):1);
    g.drawImage(fog83[i],x-h,y-h,2*h,2*h)
   }
   if(n%51===3&&t<.75&&depth>.8){
    const pt=max(6,min(15,7.6*size));
    g.font=pt+'px Menlo,monospace';g.fillStyle=color[i];
    g.globalAlpha=a*.83*(1-smooth((t-.62)/.13));g.fillText(p.bit?'1':'0',x-pt*.3,y+pt*.32)
   }
   g.globalAlpha=a;
   const gem=secret?glint83[n%2]:p.j<.17?glint83[n%5]:
    p.j<.31&&score.tint==='ice'?glint83[2+(n%2)*2]:
    p.j<.31&&score.tint==='pearl'?glint83[n%2]:stars83[i];
   const dye83=cascade89?smooth((t-.012)/.108):fresh83?smooth((t-.04-.028*p.d)/.24):1;
   if(dye83<1){
     g.globalAlpha=a*(1-dye83);
     g.drawImage(young83[+p.warm83],x-r,y-r,2*r,2*r);
     g.globalAlpha=a*dye83
   }
   g.drawImage(gem,x-r,y-r,2*r,2*r);
   if(cascade89&&p.b>.31&&t>.075){
    const radius=scale*o.depth*(1.12+2.65*p.f+.54*p.b)*smooth((t-.067)/.069);
    petal89(p,radius,x,y,i,a,t)
   }
   if(fresh83&&r>1.5&&a>.18&&dye83>.05){
     const h=min(2.1,max(.52,r*.115));
     g.globalAlpha=a*.70*dye83;
     g.fillStyle=hues83[i];g.beginPath();g.arc(x,y,h,0,T);g.fill()
   }
  }
  g.restore();if(cascade89)fall89(t);else close85(elapsed,t)
 }
 if(day100){draw=prism100();}
 draw.duration=duration;
 return draw
};
})();