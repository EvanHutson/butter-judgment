// Recipe engine: blending, scaling, unit formatting, swaps. Pure functions, no DOM.
/* eslint-disable */
import {applyGear,gearTemp} from './gear.js';
import {ING,GROUP,GLABEL,SW,R,AX} from './data.js';
import {sizeAt,dialFor,nearestKey,inTxt,tbspTxt,sizeSet} from './size.js';
import {CC,ccStyle} from './copycat.js';
let U='us',V=false;
export function eff(id,s){
 /* A copycat favorite bakes as its own fixed style until the baker moves a slider. */
 if(s.cc&&!s.pos&&CC[s.cc]?.id===id){s.style=CC[s.cc].base;return {st:ccStyle(s.cc),blend:null}}
 const r=R[id],A=AX[id],keys=Object.keys(r.styles),p=s.pos||A.pos[s.style];
 const d=keys.map(k=>Math.hypot(p[0]-A.pos[k][0],p[1]-A.pos[k][1]));let ni=0;d.forEach((x,i)=>{if(x<d[ni])ni=i});
 const nk=keys[ni],N=r.styles[nk];s.style=nk;if(d[ni]<.04||keys.length<2)return {st:N,blend:null};
 const w=d.map(x=>1/Math.pow(Math.max(x,.001),3)),W=w.reduce((a,b)=>a+b,0),wn=w.map(x=>x/W),S=keys.map(k=>r.styles[k]);
 const avg=f=>S.reduce((a,st,i)=>a+wn[i]*f(st),0);
 const ing={};for(const k in N.ing)ing[k]=Math.max(N.ing[k]*.5,avg(st=>blendAmt(k,N,st,r)));
 const look={...N.look};for(const k in N.look)if(typeof N.look[k]==='number')look[k]=avg(st=>typeof st.look[k]==='number'?st.look[k]:N.look[k]);
 const temp=Array.isArray(N.temp)?N.temp:Math.round(avg(st=>Array.isArray(st.temp)?st.temp[1]:st.temp)/25)*25;
 const b0=Math.round(avg(st=>st.bake[0])),b1=Math.max(b0+1,Math.round(avg(st=>st.bake[1])));
 const chill=N.chill?Math.max(15,Math.round(avg(st=>st.chill)/15)*15):0;
 const order=wn.map((x,i)=>[x,i]).sort((a,b)=>b[0]-a[0]),S2=S[order[1][1]];
 const st={...N,ing,look,temp,bake:[b0,b1],chill,piece:N.piece?Math.round(avg(st=>st.piece||N.piece)):N.piece,sheet:N.sheet?Math.round(avg(st=>st.sheet||N.sheet)):N.sheet,
  t:'Custom blend',sub:'Mostly '+N.t.toLowerCase()+', leaning '+S2.t.toLowerCase()};
 return {st,blend:{near:N,next:S2,share:Math.round(order[0][0]*100)}}}
/* Blending styles that use different ingredients for the same job (bread flour vs all-purpose, oil vs butter,
   milk vs water): a style's amount for that job is carried over to the nearest style's ingredients, so a blend
   never loses half its flour or fat while keeping all its liquid. f = how much of the job each gram does. */
export const ROLE={flour:{flour:1},bread:{flour:1},cake:{flour:1},tipo00:{flour:1},ww:{flour:1},
 water:{liquid:1},icewater:{liquid:1},milk:{liquid:.88},fmilk:{liquid:.88},buttermilk:{liquid:.9},yogurt:{liquid:.85},sourcream:{liquid:.72,fat:.2},cream:{liquid:.6,fat:.36},
 butter:{fat:.81,liquid:.16},shortening:{fat:1},oil:{fat:1},olive:{fat:1},coconut:{fat:1},white:{sugar:1},brown:{sugar:.97},psugar:{sugar:1},honey:{sugar:.82},
 sflour:{flour:1},sbutter:{fat:.81,liquid:.16},sbrown:{sugar:.97},halfhalf:{liquid:.8,fat:.12},ljuice:{liquid:1},maple:{sugar:.67,liquid:.32},ccheese:{fat:.34,liquid:.55},
 coffee:{liquid:1},ojuice:{liquid:.88},plantmilk:{liquid:.9},pyogurt:{liquid:.85},aquafaba:{liquid:.95},applesauce:{liquid:.88},evap:{liquid:.74,fat:.08},
 csyrup:{sugar:.77,liquid:.23},molasses:{sugar:.75,liquid:.22},dbrown:{sugar:.97},white2:{sugar:1},coconutsugar:{sugar:1},gf:{flour:1},vbutter:{fat:.8,liquid:.16},pjuice:{liquid:.88},
 zucchini:{liquid:.8},wbran:{flour:1},buckwheat:{flour:1},masa:{flour:1},lard:{fat:1},currants:{},gbeef:{meat:1},gturkey:{meat:1},gpork:{meat:1},isausage:{meat:1},beer:{liquid:1},kljuice:{liquid:1}};
const main=k=>{const o=ROLE[k];if(!o)return null;let b=null;for(const r in o)if(!b||o[r]>o[b])b=r;return b};
const toAmt=(k,g)=>{const d=ING[k];return d.cup?g:d.egg?g/d.egg:g/d.tsp};
/* A job is only shared within one part of a bake: the cream in a pie filling must never turn into extra crust
   water. Crust and topping keys have a part of their own; r.crust lists the keys that belong to a recipe's crust. */
const PART={icewater:'crust',crustbutter:'crust',graham:'crust',sflour:'top',sbutter:'top',sbrown:'top'};
export const partOf=(r,k)=>PART[k]||((r?.crust||[]).includes(k)?'crust':'main');
function blendAmt(k,N,st,r){const own=st.ing[k]||0,role=main(k);if(!role)return own;const pk=partOf(r,k);
 const eq=(o,f)=>Object.keys(o.ing).filter(j=>ROLE[j]?.[role]&&partOf(r,j)===pk&&f(j)).reduce((a,j)=>a+grams(j,o.ing[j])*ROLE[j][role],0);
 const extra=eq(st,j=>!(j in N.ing)),nEq=eq(N,j=>main(j)===role);if(!extra||!nEq)return own;
 return own+toAmt(k,extra*grams(k,N.ing[k])/nEq)}
export const AXW=(ax,v)=>v<.34?ax[1]:v>.66?ax[3]:ax[2];
const FR={'0.125':'⅛','0.25':'¼','0.333':'⅓','0.375':'⅜','0.5':'½','0.625':'⅝','0.667':'⅔','0.75':'¾','0.875':'⅞'};
export function frac(x,list){let w=Math.floor(x+1e-9),f=x-w,b=0;for(const n of list)if(Math.abs(f-n)<Math.abs(f-b))b=n;if(b===1){w++;b=0}
 const g=b?FR[String(+b.toFixed(3))]:'';return w?w+g:(g||'0')}
const CUPL=[0,.125,.25,.333,.375,.5,.625,.667,.75,.875,1],TSPL=[0,.125,.25,.5,.75,1];
export function tspTxt(t){if(t>=2.9){const tb=Math.floor(t/3+.04),r=Math.max(0,t-tb*3),rt=frac(r,[0,.25,.5,.75,1]);return tb+' tbsp'+(rt!=='0'?' + '+rt+' tsp':'')}if(t<.94){const b=[0,.125,.25,.375,.5,.625,.75,.875].reduce((x,y)=>Math.abs(y-t)<Math.abs(x-t)?y:x,0);
  /* Under a teaspoon, eighths keep leavening within about 15%: ⅜ tsp is written as the two spoons that make it. */
  if(!b)return 'a pinch';return ({'0.375':'¼ + ⅛ tsp','0.625':'½ + ⅛ tsp','0.875':'¾ + ⅛ tsp'})[String(b)]||FR[String(b)]+' tsp'}
 const f=frac(t,TSPL);return f+' tsp'}
export function cupTxt(c){if(c<.22){const tb=c*16;return tb<1?tspTxt(tb*3):frac(tb,[0,.5,1])+' tbsp'}const f=frac(c,CUPL);return f+(f==='1'||/^[^0-9]*$/.test(f)?' cup':' cups')}
export const gTxt=g=>(g>=100?Math.round(g/5)*5:g>=10?Math.round(g):Math.round(g*10)/10)+' g';
export const F2C=f=>Math.round((f-32)*5/9/5)*5;
export const tempTxt=t=>Array.isArray(t)?t[0]+'°F → '+t[1]+'°F ('+F2C(t[0])+' → '+F2C(t[1])+'°C)':t+'°F ('+F2C(t)+'°C)';
/* Metric display of temperatures in free text: °C first, °F kept in brackets.
   Oven heats round to 5°C (as tempTxt does); food and dough temps stay exact,
   since doneness and safety readings (e.g. 165°F = 74°C) must not drift.
   Differences ("lower the oven by 25°F") convert as a change, not a reading. */
const CX=f=>f>=250?F2C(f):Math.round((f-32)*5/9);
const DX=d=>{const c=d*5/9;return c>=10?Math.round(c/5)*5:Math.round(c)};
const DEL_PRE=/(?:\bby|\boven|\bdown|\bdrop|\brun|\bruns|\bthen|\bor) (?:about )?$/i,DEL_POST=/^(?: too\b| off\b| drop\b| lower\b| hotter\b| cooler\b| higher\b)/i;
const TRE=/(\d+)°F → (\d+)°F \((\d+) → (\d+)°C\)|(\d+)((?:–|-| to | and )(\d+))?°F(?: \((about )?(\d+)°C\)|, (\d+)°C)?/g;
export function metricTemps(t){if(typeof t!=='string'||t.indexOf('°F')<0)return t;
 return t.replace(TRE,(m,a1,a2,c1,c2,A,rng,B,ab,gc,gc2,off,str)=>{
  if(a1)return c1+' → '+c2+'°C ('+a1+'°F → '+a2+'°F)';
  const fTxt=A+(rng?rng.slice(0,rng.length-B.length)+B:'')+'°F';
  if(gc)return (ab||'')+gc+'°C ('+fTxt+')';
  if(gc2)return gc2+'°C, '+fTxt;
  const sep=rng?rng.slice(0,rng.length-B.length):'';
  if(DEL_PRE.test(str.slice(Math.max(0,off-14),off))||DEL_POST.test(str.slice(off+m.length,off+m.length+8)))
   return DX(+A)+(rng?sep+DX(+B):'')+'°C ('+fTxt+')';
  return CX(+A)+(rng?sep+CX(+B):'')+'°C ('+fTxt+')';})}
export const tempsFor=t=>U==='metric'?metricTemps(t):t;
export const tempShort=t=>{const a=Array.isArray(t)?t:[t];return a.map(x=>U==='us'?x+'°':F2C(x)+'°').join('→')+(U==='us'?'F':'C')};
export const fmtMin=m=>m>=60?Math.floor(m/60)+' h'+(m%60?' '+m%60+' min':''):m+' min';
export function eggTxt(n,each,one,many){const r=Math.round(n*2)/2,g=Math.round(n*each),gs=MET()?' ('+g+' g)':'';
 if(r>=1){const w=Math.floor(r);return w+' '+(w>1?many:one)+(r%1?' + ½ beaten':'')+gs}
 return 'Part of 1 '+one+', beaten: '+(V?'about '+frac(g/15,[0,.5,1])+' tbsp':g+' g'+(!MET()?' (about '+frac(g/15,[0,.5,1])+' tbsp)':''))}
export const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
export const grams=(k,a)=>{const d=ING[k];return d.fixed?0:d.cup?a:d.egg?a*d.egg:d.each?a*d.each:a*d.tsp};
/* An ingredient's allergens as a list (ING[k].al is one tag or a list of tags). */
export const alOf=k=>{const a=ING[k]?.al;return !a?[]:Array.isArray(a)?a:[a]};
export function calc(id,s,gear){const r=R[id],E=eff(id,s),st=E.st,ing={...st.ing};
 const addAll=o=>{for(const k in o)ing[k]=(ing[k]||0)+o[k]};
 if(r.mix[s.mix].add)addAll(r.mix[s.mix].add);for(const e in r.extras)if(s.ex[e])addAll(r.extras[e].add);
 if(s.ls)for(const k of SUGARS)if(ing[k])ing[k]*=.75;
 let sc,piece=0,per=0,units,pieces,sz=null;
 if(r.batch==='count'){sz=sizeAt(id,s);piece=Math.round(st.piece*sz.m);let dough=0;for(const k in ing)if(!ING[k].top)dough+=grams(k,ing[k]);
  sc=s.count*piece/dough;per=sz.per||Math.max(4,Math.round((st.sheet||12)/sz.m**.85));units=Math.ceil(s.count/per);pieces=s.count}
 else{const P=r.pans[s.pan];sc=P.a*s.pans/(r.baseA||64);units=s.pans;pieces=P.sq*s.pans;sz={dt:P.dt||0}}
 const G=applyGear(id,gear,s.style);G.pieces=pieces;G.units=units;const rb0=Math.max(r.heat?1:2,st.bake[0]+(sz?sz.dt:0)),rb1=rb0+st.bake[1]-st.bake[0];
 const b0=Math.max(1,Math.round(rb0*G.tf)),b1=Math.max(b0+1,Math.round(rb1*G.tf)),rounds=Math.ceil(units/(r.slots||2));
 const total=(st.prep||15)+G.prep+st.chill+rounds*(b1+2);
 return{r,s,st,blend:E.blend,ing,sc,piece,per,units,pieces,b0,b1,total,temp:gearTemp(st.temp,G),gear:G,size:r.batch==='count'?{...sz,l:sizeLabel(sz,piece)}:null}}
/* The chosen size in words: a width, a batter amount, or dough per piece (by eye when there is no scale). */
export function sizeLabel(z,piece){const D=z.dial;if(!D)return z.l;if(D.u==='in')return inTxt(z.v,U==='metric');
 if(D.u==='tbsp')return MET()?Math.round(z.v*15)+' ml each':tbspTxt(z.v)+' each';
 if(V)return D.u==='x'?frac(piece/21,[0,.5,1])+'-tbsp scoop':z.dial.pts.find(p=>p.key===z.key).l+' size';return piece+' g each'}

export const SUGARS=['white','brown','psugar','fbrown','honey'];
/* One-tap diet versions: which swap to use for each ingredient group, in order of preference. */
export const DIETS={gf:{l:'Gluten-free',al:'wheat',groups:{flour:['gf']}},df:{l:'Dairy-free',al:'milk',groups:{butter:['vegan','coco','oil'],milk:['plant'],yogurt:['pyog'],buttermilk:['pbm']}},ef:{l:'Egg-free',al:'eggs',groups:{egg:['flax','aqua']}}};
/* A diet version is only offered when every ingredient carrying that allergen can be swapped: cheese, cream,
   egg wash or bread flour with no swap means the bake can't honestly be called dairy-, egg- or gluten-free. */
export function dietSw(c,key){const D=DIETS[key],sw={},missing=[],lock=c.r.lock||[];
 for(const g in D.groups){if(!groupPresent(g,c))continue;const o=!lock.includes(g)&&(SW[g]||[]).find(x=>D.groups[g].includes(x.id)&&offered(c,x)&&(!x.ok||x.ok(c.st)));if(o)sw[g]=o.id;else missing.push(g)}
 const stuck=Object.keys(c.ing).filter(k=>alOf(k).includes(D.al)&&!(GROUP[k]&&D.groups[GROUP[k]]));
 /* Every group carrying the allergen needs a swap: a dairy-free button that leaves the buttermilk in isn't dairy-free. */
 return{sw,missing:[...missing,...stuck.map(k=>ING[k].n)],possible:Object.keys(sw).length>0&&!missing.length&&!stuck.length}}
/* Swaps a recipe leaves out (e.g. gluten-free flour in a yeast dough), and groups it locks entirely. */
export const offered=(c,o)=>!(c.r.nosw||[]).includes(o.id);
export function dietOn(c,key){const d=dietSw(c,key);return d.possible&&Object.entries(d.sw).every(([g,id])=>c.s.sw[g]===id)}
export function swapFor(g,c){const id=c.s.sw[g];if(!id||!SW[g]||(c.r.lock||[]).includes(g))return null;const o=SW[g].find(x=>x.id===id);return o&&offered(c,o)&&(!o.ok||o.ok(c.st))?o:null}
export const FATNOTE={butter:{melted:'melted and cooled',cold:'cold, cut into cubes',soft:'softened to room temperature',oil:'melted'},shortening:{melted:'melted',cold:'cold, in small pieces',soft:'at room temperature',oil:'melted'},coconut:{melted:'melted',cold:'chilled until firm, in pieces',soft:'cool and scoopable, not liquid',oil:'melted'},vbutter:{melted:'melted and cooled',cold:'cold, cut into cubes',soft:'softened',oil:'melted'}};
/* The ingredient list after swaps, as raw amounts: [{k, a (engine units), name?, note?, sw?, from? (swap group), src? (original key)}]. */
export function finalIng(c){const out=[],adj={};let eggEq=0,eggSw=null;const push=(it)=>{const f=out.find(o=>o.k===it.k&&!it.name&&!o.name);if(f){f.a+=it.a;f.sw=f.sw||it.sw}else out.push({...it})};
 for(const k in c.ing){const a=c.ing[k]*c.sc,g=GROUP[k],sw=g&&swapFor(g,c);
  if(g==='egg'&&sw){eggEq+=k==='egg'?a:a*.4;eggSw=sw;continue}
  if(sw){const sub=ING[k].sub;sw.make(a).forEach(it=>push({...it,sw:1,from:g,src:k,...(sub?{name:(it.name||ING[it.k].n)+sub}:{})}));if(sw.adj){const d=sw.adj(a);for(const x in d)adj[x]=(adj[x]||0)+d[x]}}
  else push({k,a,from:g,src:k})}
 if(eggSw)eggSw.make(eggEq).forEach(it=>push({...it,sw:1,from:'egg'}));
 for(const x in adj){const o=out.find(i=>i.k===x);if(o)o.a=Math.max(0,o.a+adj[x])}
 return out}
export function lines(c){return finalIng(c).map(it=>{const d=ING[it.k];let name=it.name||c.st.names?.[it.k]||c.r.mix[c.s.mix].names?.[it.k]||d.n,note=it.note||'',amt;
  if(!note&&FATNOTE[it.k]&&(it.from==='butter'||it.from==='oil')){note=(it.k==='butter'&&!it.sw&&c.st.bn)||FATNOTE[it.k][c.st.bstate]||''}
  if(!note)note=c.r.notes?.[it.k]||'';
  if(d.fixed)amt=MET()&&d.fixedM?d.fixedM:d.fixed;
  else if(d.egg){const W={egg:['large egg','large eggs'],yolk:['egg yolk','egg yolks'],eggwhite:['egg white','egg whites'],mwhite:['egg white, for the meringue','egg whites, for the meringue'],fyolk:['egg yolk, for the filling','egg yolks, for the filling']}[it.k]||['egg yolk','egg yolks'];amt=eggTxt(it.a,d.egg,W[0],W[1]);name=''}
  else if(d.each){const n=Math.max(1,Math.round(it.a/d.each));amt=String(n)}
  else if(d.tsp)amt=tspTxt(it.a)+(MET()?' · '+gTxt(it.a*d.tsp):'');
  else if(d.lb&&!MET()){const p=it.a/453.6;amt=p>=.9?frac(p,[0,.25,.5,.75,1])+' lb':Math.max(1,Math.round(it.a/28.35))+' oz'}
  else if(MET())amt=gTxt(it.a);
  else{amt=cupTxt(it.a/d.cup);if(d.stick){const n=it.a/113.4;amt+=' ('+frac(n,[0,.125,.25,.375,.5,.625,.75,.875,1])+(n>1.1?' sticks':' stick')+')'}if(d.oz)amt+=' ('+frac(it.a/28.35,[0,.5,1])+' oz)'}
  if(d.cnt){const n=Math.max(1,Math.round(it.a/d.cnt[0]));amt+=' (about '+n+' '+(n>1?d.cnt[2]:d.cnt[1])+')'}
  return{k:it.k,amt,name,note,sw:it.sw}})}

export function groupPresent(g,c){return Object.keys(c.ing).some(k=>GROUP[k]===g)}
export function setupTags(c){const s=c.s,t=[c.blend?'Custom blend (near '+c.blend.near.t+')':c.st.t];if(c.size)t.push(c.size.l);if(c.r.mix[s.mix])t.push(c.r.mix[s.mix].l);
 Object.keys(SW).forEach(g=>{const o=swapFor(g,c);if(o&&groupPresent(g,c))t.push(o.l)});if(s.ls)t.push('25% less sugar');return t.slice(0,8)}
export const swSig=c=>[...Object.keys(SW).map(g=>groupPresent(g,c)&&swapFor(g,c)?swapFor(g,c).id:''),c.s.ls?'ls':''].filter(Boolean).join('+');
export const swapCount=c=>Object.keys(SW).filter(g=>groupPresent(g,c)&&swapFor(g,c)).length;
export function normalize(id,s0){const r=R[id],s={...(s0||{})},k=Object.keys(r.styles);
 const posOk=Array.isArray(s.pos)&&s.pos.length===2&&s.pos.every(v=>v>=0&&v<=1);
 if(s.cc){const C=CC[s.cc];if(!C||C.id!==id||posOk)delete s.cc;else s.style=C.base}
 if(!r.styles[s.style])s.style=k[0];if(r.sizes&&!r.sizes[s.size])s.size='regular';if(r.sizes){const D=dialFor(id,s.style);if(D){let v=typeof s.dv==='number'&&isFinite(s.dv)?s.dv:D.v[s.size];v=Math.min(D.hi,Math.max(D.lo,v));s.dv=v;if(s0&&typeof s0.dv==='number')s.size=nearestKey(D,v)}else if(typeof s.dv!=='number'||!isFinite(s.dv))delete s.dv}if(!(s.count>=r.min&&s.count<=r.max))s.count=r.def;
 if(r.pans&&!r.pans[s.pan])s.pan=r.panDef||Object.keys(r.pans)[0];if(!(s.pans>=1&&s.pans<=4))s.pans=1;if(!r.mix[s.mix])s.mix=Object.keys(r.mix)[0];
 s.ex={...(s.ex||{})};s.sw={...(s.sw||{})};s.ls=!!s.ls;for(const g in s.sw)if(!s.sw[g])delete s.sw[g];if(!(Array.isArray(s.pos)&&s.pos.length===2&&s.pos.every(v=>v>=0&&v<=1)))s.pos=null;return s}
export function setUnits(u,noScale){U=u==='metric'?'metric':'us';V=!!noScale}
const MET=()=>U==='metric'&&!V;
export {GLABEL};
