// Finished size: the preset chips plus a free size dial, and the "your batch, to scale" picture.
// The dial only moves between anchors whose bake times have been checked: the three presets in data.js
// (exactly as before) plus a few extra end points listed here. Between anchors, dough per piece,
// bake-time shift, drawing scale and pieces per pan are interpolated, never extrapolated.
/* eslint-disable */
import {R} from './data.js';

// u: what the dial measures. in = finished width in inches; g = dough per piece (label shows real grams);
// x = scoop size relative to regular (label shows grams or tablespoons); tbsp = batter per piece.
// ext: extra checked end points beyond the presets. noExt: styles that stay within the presets.
const CK={u:'x',step:.05,v:{small:.6,regular:1,large:1.6},
 ext:[{v:.4,m:.4,dt:-3,rs:.7},{v:2,m:2,dt:5,rs:1.25}],noExt:['cutout','crisp']};
export const DIAL={
 'chocolate-chip-cookies':CK,'sugar-cookies':CK,'oatmeal-cookies':CK,snickerdoodles:CK,'peanut-butter-cookies':CK,gingerbread:CK,'peanut-butter-blossoms':CK,'crinkle-cookies':CK,
 'pizza-dough':{u:'in',step:1,v:{small:10,regular:12,large:14},ext:[{v:8,m:.44,dt:-2,rs:.7,per:1},{v:16,m:1.78,dt:2,rs:1.2,per:1}],
  noDial:['pan'],warn:[15,'Most home stones and steels are 14 to 16 in across. Check yours fits before you stretch this wide.']},
 biscuits:{u:'in',step:.5,v:{small:2,regular:3,large:4}},
 scones:{u:'in',step:.5,v:{small:2,regular:3,large:4}},
 pancakes:{u:'tbsp',step:1,v:{small:2,regular:4,large:8}},
 'cinnamon-rolls':{u:'in',step:.5,v:{small:2,regular:3.5,large:5}},
 croissants:{u:'in',step:.5,v:{small:3,regular:6,large:8}},
 bagels:{u:'g',step:10,v:{small:60,regular:110,large:150}},
 'dinner-rolls':{u:'g',step:5,v:{small:35,regular:55,large:80}}};

// Styles whose size is a pan, not a diameter (thick pan pizza bakes in a rectangular pan).
export const STYLE_SIZES={'pizza-dough':{pan:{
 small:{l:'8×8 in',s:'20 cm square',m:.55,dt:-2,rs:.85,per:1,p:'an 8×8 in (20 cm) square pan',g:{w:8,h:8}},
 regular:{l:'9×13 in',s:'23×33 cm or 10 in square',m:1,dt:0,rs:1,per:1,p:'a 9×13 in (23×33 cm) or 10 in (25 cm) square pan',g:{w:13,h:9}},
 large:{l:'Half sheet',s:'13×18 in (33×46 cm)',m:2,dt:2,rs:1.15,per:1,p:'a half sheet pan, 13×18 in (33×46 cm)',g:{w:18,h:13}}}}};

export const sizeSet=(id,style)=>STYLE_SIZES[id]?.[style]||R[id].sizes;
export function dialFor(id,style){const D=DIAL[id];if(!D||(D.noDial||[]).includes(style))return null;
 const pts=Object.keys(D.v).map(k=>({v:D.v[k],...R[id].sizes[k],key:k}));
 if(!(D.noExt||[]).includes(style))pts.push(...(D.ext||[]));
 pts.sort((a,b)=>a.v-b.v);return{...D,pts,lo:pts[0].v,hi:pts[pts.length-1].v}}
const snap=(v,D)=>Math.round(Math.min(D.hi,Math.max(D.lo,v))/D.step)*D.step;
export function nearestKey(D,v){let best='regular',bd=1e9;for(const k in D.v){const d=Math.abs(D.v[k]-v);if(d<bd){bd=d;best=k}}return best}

// The size in effect for this setup: {m, dt (whole minutes), rs, per, v (dial value or null), key, dial}.
export function sizeAt(id,s){const r=R[id];if(!r.sizes)return null;const SS=sizeSet(id,s.style),key=SS[s.size]?s.size:'regular',base=SS[key];
 const D=dialFor(id,s.style);if(!D)return{...base,key,v:null,dial:null};
 const v=snap(typeof s.dv==='number'&&isFinite(s.dv)?s.dv:D.v[key],D),P=D.pts;
 let i=0;while(i<P.length-2&&v>P[i+1].v)i++;const a=P[i],b=P[i+1],t=Math.min(1,Math.max(0,(v-a.v)/(b.v-a.v))),L=k=>a[k]+(b[k]-a[k])*t;
 const at=P.find(p=>Math.abs(p.v-v)<1e-9);
 return{l:base.l,s:base.s,m:at?at.m:L('m'),dt:at?at.dt:Math.round(L('dt')),rs:at?at.rs:L('rs'),per:a.per&&b.per?(at?at.per:Math.round(L('per'))):undefined,
  v:+v.toFixed(2),key:nearestKey(D,v),dial:D}}
export const RS=(r,s)=>{const id=Object.keys(R).find(k=>R[k]===r);return(id&&sizeAt(id,s)?.rs)||r.sizes?.[s.size]?.rs||1};

// Lengths: inches with ½ and ¼, centimeters to the nearest ½ under 15 cm.
const FI={'0.25':'¼','0.5':'½','0.75':'¾'};
export const inNum=v=>{const w=Math.floor(v+1e-9),f=+(v-w).toFixed(2);return (w||'')+(FI[String(f)]||(f?'.'+String(f).slice(2):''))||'0'};
export const cmNum=v=>{const c=v*2.54;return c<15?Math.round(c*2)/2:Math.round(c)};
export const inTxt=(v,metric)=>metric?cmNum(v)+' cm ('+inNum(v)+' in)':inNum(v)+' in ('+cmNum(v)+' cm)';
export const tbspTxt=(v,long)=>({2:long?'2 tablespoons':'2 tbsp',4:'¼ cup',8:'½ cup',12:'¾ cup'})[v]||(v+(long?' tablespoons':' tbsp'));

/* ---------- Your batch, to scale ---------- */
// Real sizes in inches. kind: sheet (pieces on half-sheet trays), pan9x13 (rolls in pans), tin (muffin tins),
// solo (each piece shown by itself, like pizzas and pancakes). d: regular width; dim 2 = flat (width ∝ √mass), 3 = round (∝ ∛mass).
const VIS={
 'chocolate-chip-cookies':{k:'sheet',d:3,dim:2,c:'#c98a4b',dots:'#3a1f12'},'sugar-cookies':{k:'sheet',d:3,dim:2,c:'#f2d39b'},
 'oatmeal-cookies':{k:'sheet',d:3,dim:2,c:'#b98049',dots:'#5a3a22'},snickerdoodles:{k:'sheet',d:3,dim:2,c:'#e8c58f',dots:'#a8692f'},
 'peanut-butter-cookies':{k:'sheet',d:3,dim:2,c:'#c58a45',hatch:1},gingerbread:{k:'sheet',d:3,dim:2,c:'#8f522a'},'peanut-butter-blossoms':{k:'sheet',d:2.2,dim:2,c:'#d29a58',dots:'#3a1f12'},
 biscuits:{k:'sheet',c:'#e8b56a'},scones:{k:'sheet',c:'#deac65',wedge:1},croissants:{k:'sheet',c:'#d9963d',cres:1},
 bagels:{k:'sheet',d:4,dim:3,c:'#b97a3a',hole:1},'dinner-rolls':{k:'pan',d:2.5,dim:3,c:'#d9a05a'},'cinnamon-rolls':{k:'pan',c:'#d39b55',swirl:1},
 muffins:{k:'tin',c:'#c8894a'},cupcakes:{k:'tin',c:'#f4d7a1',top:'#f6c4d6'},
 pancakes:{k:'solo',d:4.5,dim:2,c:'#d99a4e',per:6,ppi:9},waffles:{k:'solo',c:'#e0a64c',grid:1,per:4,ppi:9},
 'pizza-dough':{k:'solo',c:'#e8b866',pizza:1},
 'soft-pretzels':{k:'sheet',d:5,dim:2,c:'#8a4a1e',hole:1},
 'crinkle-cookies':{k:'sheet',d:2.5,dim:2,c:'#3b2016',dots:'#ffffff'},biscotti:{k:'sheet',d:1.6,dim:2,c:'#e2b46a',slab:1},
 naan:{k:'sheet',d:7,dim:3,c:'#ecc483',dots:'#a8682a'},'cream-puffs':{k:'sheet',d:2.2,dim:2,c:'#d99a48'}};
const TIN={small:{n:24,cols:6,cup:1.75,w:15.5,h:10.5},regular:{n:12,cols:4,cup:2.75,w:15.5,h:10.5},large:{n:6,cols:3,cup:3.5,w:14,h:10}};
const WAF={small:{w:4.5,sq:1},regular:{w:7},large:{w:8,sq:1}};
// Pan shapes for pan recipes, in inches: w×h rectangles, d rounds, n vessels in one "pan" choice, loaf = sliced across.
export const PANG={brownies:{p8:{w:8,h:8},p9:{w:9,h:9},p913:{w:13,h:9},half:{w:18,h:13}},
 banana:{l95:{w:9,h:5,loaf:1},l85:{w:8.5,h:4.5,loaf:1},mini:{w:5.5,h:3,n:4,loaf:1}},
 pie:{p9:{d:9},p9d:{d:9,lid:1},p10:{d:10}},
 cornbread:{p8:{w:8,h:8},sk10:{d:10,handle:1},p913:{w:13,h:9},muf:{tin:12,w:15.5,h:10.5}},
 focaccia:{p913:{w:13,h:9},sk10:{d:10,handle:1},half:{w:18,h:13}},
 'sandwich-bread':{p95:{w:9,h:5,loaf:1},p84:{w:8.5,h:4.5,loaf:1},pull:{w:13,h:4,loaf:1}},
 'chocolate-cake':{r6:{d:6,n:2},r8:{d:8,n:2},r9:{d:9,n:2},p913:{w:13,h:9}},
 cheesecake:{s6:{d:6},s8:{d:8},s9:{d:9},s10:{d:10}},
 shortbread:{p8:{w:8,h:8},r9:{d:9},p913:{w:13,h:9}},
 'pecan-pie':{p9:{d:9},p9d:{d:9},p10:{d:10}},'pumpkin-pie':{p9:{d:9},p9d:{d:9},p10:{d:10}},
 'monkey-bread':{b12:{d:10,ring:1},b6:{d:7,ring:1},p913:{w:13,h:9}},
 'cranberry-orange-bread':{l95:{w:9,h:5,loaf:1},l85:{w:8.5,h:4.5,loaf:1},mini:{w:5.5,h:3,n:4,loaf:1}},
 'yule-log':{jr:{w:15,h:10},half:{w:18,h:13}},
 'pumpkin-bread':{l95:{w:9,h:5,loaf:1},l85:{w:8.5,h:4.5,loaf:1},mini:{w:5.5,h:3,n:4,loaf:1}},
 'carrot-cake':{r8:{d:8,n:2},r9:{d:9,n:2},p913:{w:13,h:9}},'apple-pie':{p9:{d:9},p9d:{d:9},p10:{d:10}},
 'apple-crisp':{d8:{w:8,h:8},sk10:{d:10,handle:1},d913:{w:13,h:9}},quiche:{p9:{d:9},t9:{d:9},p9d:{d:9}}};
PANG['lemon-bars']=PANG.brownies;PANG['coffee-cake']=PANG.brownies;PANG['vanilla-cake']=PANG['carrot-cake'];PANG.cobbler=PANG['apple-crisp'];
PANG['pound-cake']={l95:{w:9,h:5,loaf:1},l85:{w:8.5,h:4.5,loaf:1},b10:{d:10,ring:1}};
PANG.blondies=PANG.brownies;
PANG['dutch-baby']={sk8:{d:8,handle:1},sk10:{d:10,handle:1},sk12:{d:12,handle:1}};PANG.granola={h1:{w:18,h:13},h2:{w:18,h:13,n:2}};
PANG.brioche={l95:{w:9,h:5,loaf:1},l85:{w:8.5,h:4.5,loaf:1},l95x2:{w:9,h:5,n:2,loaf:1}};
const CRUMB={brownies:'#5a3220',blondies:'#d9a35b',banana:'#a8692f',pie:'#e2b46a',cornbread:'#f0c75e',focaccia:'#e6b35a','sandwich-bread':'#d9a25a',
 'chocolate-cake':'#4a2a1c',cheesecake:'#f3e1b5',shortbread:'#f1d49a',
 'pecan-pie':'#8a4a1e','pumpkin-pie':'#d4762a','monkey-bread':'#c47a33','cranberry-orange-bread':'#d9a25a','pumpkin-bread':'#d98a44','yule-log':'#5a2e1a',
 'lemon-bars':'#f6d64a','carrot-cake':'#c9853f','apple-pie':'#d9a05a','apple-crisp':'#c98a45',quiche:'#f2d27a',
 'vanilla-cake':'#f2d38c','pound-cake':'#e7b864',cobbler:'#e2ac5c','coffee-cake':'#b9773a','dutch-baby':'#e3a24a',granola:'#c8873e',brioche:'#f6d98c'};
const INK='#2a1a10',f1=x=>(+x).toFixed(1);

// Width in inches of one finished piece for this setup.
export function pieceIn(id,c){const V=VIS[id],z=c.size;if(!V||!z)return 0;
 if(z.dial&&z.dial.u==='in')return z.v;
 if(V.d)return V.d*Math.pow(z.m,1/(V.dim||2));
 if(id==='biscuits'||id==='scones')return{small:2,regular:3,large:4}[z.key];
 if(id==='cinnamon-rolls')return{small:2,regular:3.5,large:5}[z.key];
 if(id==='croissants')return{small:3,regular:6,large:8}[z.key];
 if(V.k==='tin')return TIN[z.key].cup;if(id==='waffles')return WAF[z.key].w;return 3}

function piece(V,x,y,dIn,ppi,i){const r=dIn*ppi/2;if(r<1.2)return`<circle cx="${f1(x)}" cy="${f1(y)}" r="1.2" fill="${V.c}"/>`;
 const sw=Math.max(1,Math.min(2.2,r/9));let g='';
 if(V.pizza){g=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${V.c}" stroke="${INK}" stroke-width="${sw}"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r*.84)}" fill="#c8452c"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r*.76)}" fill="#f6d77a"/>`;
  for(let k=0;k<7;k++){const a=k*2.4+i,q=r*.45*((k%3)/2+.3);g+=`<circle cx="${f1(x+Math.cos(a)*q)}" cy="${f1(y+Math.sin(a)*q)}" r="${f1(r*.08)}" fill="#b5332a"/>`}return g}
 if(V.cres)return`<path d="M${f1(x-r)} ${f1(y+r*.15)}Q${f1(x)} ${f1(y-r*.95)} ${f1(x+r)} ${f1(y+r*.15)}Q${f1(x)} ${f1(y-r*.25)} ${f1(x-r)} ${f1(y+r*.15)}Z" fill="${V.c}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/>`;
 if(V.stick){const t=r*.26;let p=`<rect x="${f1(x-t)}" y="${f1(y-r)}" width="${f1(2*t)}" height="${f1(2*r)}" rx="${f1(t*.8)}" fill="${V.c}" stroke="${INK}" stroke-width="${sw}"/>`;if(r>8)p+=`<path d="M${f1(x)} ${f1(y-r+3)}V${f1(y+r-3)}" stroke="#8a4b22" stroke-width="1"/>`;return p}
 if(V.sq){let p=`<rect x="${f1(x-r)}" y="${f1(y-r)}" width="${f1(2*r)}" height="${f1(2*r)}" rx="${f1(r*.35)}" fill="#e8b860" stroke="${INK}" stroke-width="${sw}"/><rect x="${f1(x-r*.7)}" y="${f1(y-r*.7)}" width="${f1(1.4*r)}" height="${f1(1.4*r)}" rx="${f1(r*.4)}" fill="#fffaf0"/>`;return p}
 if(V.slab)return`<rect x="${f1(x-r*.38)}" y="${f1(y-r)}" width="${f1(r*.76)}" height="${f1(r*2)}" rx="${f1(r*.3)}" fill="${V.c}" stroke="${INK}" stroke-width="${sw}"/>`;
 if(V.wedge)return`<path d="M${f1(x)} ${f1(y-r)}L${f1(x+r*.9)} ${f1(y+r*.7)}L${f1(x-r*.9)} ${f1(y+r*.7)}Z" fill="${V.c}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/>`;
 if(V.grid){const h=r;g=`<rect x="${f1(x-h)}" y="${f1(y-h)}" width="${f1(2*h)}" height="${f1(2*h)}" rx="${f1(V.round?h:h*.25)}" fill="${V.c}" stroke="${INK}" stroke-width="${sw}"/>`;
  for(let k=1;k<4;k++)g+=`<path d="M${f1(x-h+k*h/2)} ${f1(y-h)}V${f1(y+h)}M${f1(x-h)} ${f1(y-h+k*h/2)}H${f1(x+h)}" stroke="#a8692f" stroke-width="${f1(sw*.8)}"/>`;return g}
 g=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${V.c}" stroke="${INK}" stroke-width="${sw}"/>`;
 if(V.hole)g+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r*.25)}" fill="#fff6df" stroke="${INK}" stroke-width="${f1(sw*.8)}"/>`;
 if(V.swirl)g+=`<path d="M${f1(x)} ${f1(y)}m0 ${f1(-r*.2)}a${f1(r*.2)} ${f1(r*.2)} 0 1 1 ${f1(-r*.2)} ${f1(r*.25)}a${f1(r*.45)} ${f1(r*.45)} 0 1 1 ${f1(r*.65)} ${f1(r*.2)}" fill="none" stroke="#8a4b22" stroke-width="${f1(Math.max(1,r*.09))}"/>`;
 if(V.top)g+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r*.7)}" fill="${V.top}"/>`;
 if(V.dots&&r>4)for(let k=0;k<5;k++){const a=k*1.3+i,q=r*.55*((k%2)?.5:.9);g+=`<circle cx="${f1(x+Math.cos(a)*q)}" cy="${f1(y+Math.sin(a)*q)}" r="${f1(Math.max(.8,r*.1))}" fill="${V.dots}"/>`}
 if(V.hatch&&r>5)g+=`<path d="M${f1(x-r*.5)} ${f1(y-r*.2)}h${f1(r)}M${f1(x-r*.5)} ${f1(y+r*.2)}h${f1(r)}M${f1(x-r*.2)} ${f1(y-r*.5)}v${f1(r)}M${f1(x+r*.2)} ${f1(y-r*.5)}v${f1(r)}" stroke="#7a4a20" stroke-width="1"/>`;
 return g}

function grid(n,w,h){let cols=Math.max(1,Math.round(Math.sqrt(n*w/h)));let rows=Math.ceil(n/cols);while(cols>1&&(cols-1)*rows>=n)cols--;return[cols,Math.ceil(n/cols)]}
// Lay out up to 4 containers (2 per row) of real size wIn×hIn, filled by fill(i, x, y, ppi).
function containers(count,wIn,hIn,maxW,fill,round){const show=Math.min(count,4),perRow=show>1?2:1,gap=14,W=400;
 const ppi=Math.min(perRow===1?18:13,(W-gap*(perRow+1))/(perRow*maxW)),cw=wIn*ppi,ch=hIn*ppi,rows=Math.ceil(show/perRow);
 let g='';for(let i=0;i<show;i++){const row=Math.floor(i/perRow),inRow=Math.min(perRow,show-row*perRow),x0=(W-(inRow*cw+(inRow-1)*gap))/2+(i%perRow)*(cw+gap),y0=gap+row*(ch+gap);g+=fill(i,x0,y0,ppi,cw,ch)}
 return{g,H:gap+rows*(ch+gap),ppi,more:count-show}}
const ruler=(y,ppi)=>{const L=6*ppi;let g=`<path d="M20 ${f1(y)}h${f1(L)}" stroke="${INK}" stroke-width="2"/>`;for(let k=0;k<=6;k++)g+=`<path d="M${f1(20+k*ppi)} ${f1(y-(k%3?3:6))}v${k%3?3:6}" stroke="${INK}" stroke-width="1.5"/>`;
 return g+`<text x="${f1(24+L)}" y="${f1(y+4)}" font-size="12" font-family="Nunito Sans,sans-serif" fill="${INK}">6 in (15 cm)</text>`};

// Returns {svg, h, cap} for the chosen size and count, drawn to a fixed scale so a bigger size looks bigger.
export function drawBatch(id,c,units){const metric=units==='metric';const r=R[id],V=VIS[id];
 if(r.batch==='pan'){const G=PANG[id]?.[c.s.pan];if(!G)return null;const all=Object.values(PANG[id]),uw=x=>x.d?x.d*(x.n||1)+(x.n>1?1:0)+(x.handle?3:0):x.w*(x.n>2?2:x.n||1)+(x.n>1?1:0);
  const maxW=Math.max(...all.map(uw)),n=G.n||1,cols=n>2?2:n,vw=G.d||G.w,vh=G.d||G.h,wIn=uw(G),hIn=(n>2?2:1)*vh+(n>2?1:0),q=Math.max(1,Math.round(r.pans[c.s.pan].sq/n)),fill=CRUMB[id]||'#d9a25a';
  const L=containers(c.units,wIn,hIn,maxW,(i,x0,y0,ppi)=>{let g='';for(let j=0;j<n;j++){const x=x0+(j%cols)*(vw+1)*ppi,y=y0+Math.floor(j/cols)*(vh+1)*ppi,sw=2;
   if(G.tin){const[cc,rr]=[4,3],cw=G.w*ppi/cc,chh=G.h*ppi/rr;g+=`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(G.w*ppi)}" height="${f1(G.h*ppi)}" rx="6" fill="#c9ced6" stroke="${INK}" stroke-width="${sw}"/>`;
    for(let k=0;k<12;k++)g+=`<circle cx="${f1(x+cw*(k%cc+.5))}" cy="${f1(y+chh*(Math.floor(k/cc)+.5))}" r="${f1(Math.min(cw,chh)*.4)}" fill="${fill}" stroke="${INK}" stroke-width="1.2"/>`;continue}
   if(G.d){const R2=G.d*ppi/2,cx=x+R2,cy=y+R2;if(G.handle)g+=`<rect x="${f1(cx+R2-2)}" y="${f1(cy-R2*.12)}" width="${f1(3.2*ppi)}" height="${f1(R2*.24)}" rx="3" fill="#3b3b3b"/>`;
    g+=`<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(R2)}" fill="${G.handle?'#3b3b3b':'#c9ced6'}" stroke="${INK}" stroke-width="${sw}"/><circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(R2-3)}" fill="${fill}"/>`;
    if(G.lid)g+=`<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(R2-3)}" fill="none" stroke="#a8692f" stroke-width="1.5" stroke-dasharray="4 4"/>`;
    if(ITEMS[id]){g+=ITEMS[id]({round:1,cx,cy,R:R2-3,x:cx-R2,y:cy-R2,w:2*R2,h:2*R2,ppi,q,j});continue}
    for(let k=0;k<q&&q>1;k++){const a=k/q*6.2832-1.5708;g+=`<path d="M${f1(cx)} ${f1(cy)}L${f1(cx+Math.cos(a)*(R2-3))} ${f1(cy+Math.sin(a)*(R2-3))}" stroke="${INK}" stroke-opacity=".45" stroke-width="1.2"/>`}continue}
   const w=G.w*ppi,h=G.h*ppi;g+=`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${G.loaf?8:4}" fill="#c9ced6" stroke="${INK}" stroke-width="${sw}"/><rect x="${f1(x+3)}" y="${f1(y+3)}" width="${f1(w-6)}" height="${f1(h-6)}" rx="${G.loaf?6:2}" fill="${fill}"/>`;
   if(ITEMS[id]){g+=ITEMS[id]({x:x+3,y:y+3,w:w-6,h:h-6,ppi,q,j});continue}
   const[cc,rr]=G.loaf?[q,1]:grid(q,G.w,G.h);let p='';for(let k=1;k<cc;k++)p+=`M${f1(x+3+k*(w-6)/cc)} ${f1(y+3)}V${f1(y+h-3)}`;for(let k=1;k<rr;k++)p+=`M${f1(x+3)} ${f1(y+3+k*(h-6)/rr)}H${f1(x+w-3)}`;
   if(p)g+=`<path d="${p}" stroke="${INK}" stroke-opacity=".45" stroke-width="1.2"/>`}return g},!!G.d);
  const H=L.H+18;return{svg:L.g+ruler(H-12,L.ppi),h:H,more:L.more,cap:capPan(r,c)}}
 if(!V||!c.size)return null;
 const z=c.size,dIn=pieceIn(id,c);let L;
 if(id==='pizza-dough'&&STYLE_SIZES[id][c.s.style]){const G=sizeSet(id,c.s.style)[z.key].g;
  L=containers(c.units,G.w,G.h,18,(i,x0,y0,ppi)=>`<rect x="${f1(x0)}" y="${f1(y0)}" width="${f1(G.w*ppi)}" height="${f1(G.h*ppi)}" rx="4" fill="#3b3b3b" stroke="${INK}" stroke-width="2"/><rect x="${f1(x0+4)}" y="${f1(y0+4)}" width="${f1(G.w*ppi-8)}" height="${f1(G.h*ppi-8)}" rx="3" fill="#f6d77a" stroke="#c8452c" stroke-width="4"/>`)}
 else if(V.k==='solo'){const n=c.pieces,maxD=V.pizza?16:id==='waffles'?8:V.d*Math.pow(2,1/(V.dim||2)),per=V.pizza?(n>2?3:n):V.per,show=Math.min(n,V.pizza?6:12),rows=Math.ceil(show/per),gap=12;
  const ppi=V.pizza?(n===1?20:n===2?11:7.4):Math.min(V.ppi,(400-gap*(per+1))/(per*maxD)),cell=maxD*ppi;let g='';
  for(let i=0;i<show;i++){const row=Math.floor(i/per),inRow=Math.min(per,show-row*per),x=(400-(inRow*cell+(inRow-1)*gap))/2+(i%per)*(cell+gap)+cell/2,y=gap+row*(cell+gap)+cell/2;
   g+=piece(id==='waffles'&&!WAF[z.key].sq?{...V,round:1}:V,x,y,dIn,ppi,i)}
  L={g,H:gap+rows*(cell+gap),ppi,more:n-show}}
 else if(V.k==='tin'){const T=TIN[z.key];L=containers(c.units,T.w,T.h,15.5,(i,x0,y0,ppi)=>{const filled=Math.min(T.n,c.pieces-i*T.n),rows=T.n/T.cols,cw=T.w*ppi/T.cols,chh=T.h*ppi/rows;
  let g=`<rect x="${f1(x0)}" y="${f1(y0)}" width="${f1(T.w*ppi)}" height="${f1(T.h*ppi)}" rx="8" fill="#c9ced6" stroke="${INK}" stroke-width="2"/>`;
  for(let k=0;k<T.n;k++){const x=x0+cw*(k%T.cols+.5),y=y0+chh*(Math.floor(k/T.cols)+.5);g+=k<filled?piece(V,x,y,T.cup,ppi,k):`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(T.cup*ppi/2)}" fill="#9aa1ab" stroke="${INK}" stroke-width="1"/>`}return g})}
 else if(r.heat==='pan'||r.heat==='oil'){const oil=r.heat==='oil',D=oil?10:12,per=Math.max(1,Math.min(c.per||6,c.pieces));
  L=containers(1,D+(oil?0:3),D,D+3,(i,x0,y0,ppi)=>{const R2=D*ppi/2,cx=x0+R2,cy=y0+R2,side=(R2-6)*1.36,[cols,rows]=V.stick?[per,1]:grid(per,1,1),cw=side/cols,chh=side/rows;
   let g=oil?`<rect x="${f1(x0-8)}" y="${f1(cy-6)}" width="16" height="12" rx="4" fill="#3b3b3b"/><rect x="${f1(x0+2*R2-8)}" y="${f1(cy-6)}" width="16" height="12" rx="4" fill="#3b3b3b"/>`:`<rect x="${f1(cx+R2-2)}" y="${f1(cy-R2*.1)}" width="${f1(3*ppi)}" height="${f1(R2*.2)}" rx="3" fill="#3b3b3b"/>`;
   g+=`<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(R2)}" fill="#3b3b3b" stroke="${INK}" stroke-width="2"/><circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(R2-4)}" fill="${oil?'#e9b949':'#55524f'}"/>`;
   for(let k=0;k<per;k++)g+=piece(V,cx-side/2+cw*(k%cols+.5),cy-side/2+chh*(Math.floor(k/cols)+.5),dIn,ppi,k);return g},true)}
 else{const pan=V.k==='pan',w=pan?13:18,h=pan?9:13,per=c.per||12;
  L=containers(c.units,w,h,18,(i,x0,y0,ppi)=>{const n=Math.min(per,c.pieces-i*per),[cols,rows]=grid(per,w,h),cw=w*ppi/cols,chh=h*ppi/rows,d=pan?Math.min(dIn,Math.min(w/cols,h/rows)*.98):dIn;
   let g=`<rect x="${f1(x0)}" y="${f1(y0)}" width="${f1(w*ppi)}" height="${f1(h*ppi)}" rx="${pan?4:6}" fill="${pan?'#c9ced6':'#d8dce2'}" stroke="${INK}" stroke-width="2"/>`;
   for(let k=0;k<n;k++)g+=piece(V,x0+cw*(k%cols+.5),y0+chh*(Math.floor(k/cols)+.5),d,ppi,k);return g})}
 const H=L.H+18;return{svg:L.g+ruler(H-12,L.ppi),h:H,more:L.more,cap:capCount(id,r,c,dIn,metric)}}

const plural=(n,w)=>n+' '+w+(n===1?'':/(ch|sh|s)$/.test(w)?'es':'s');
const count=(n,u)=>/s$/.test(u)?plural(n,u.replace(/s$/,'')):n+' '+u;
function capCount(id,r,c,dIn,metric){const V=VIS[id],z=c.size,pan=id==='pizza-dough'&&STYLE_SIZES[id][c.s.style];
 const stove=(r.heat==='pan'||r.heat==='oil')&&V.k!=='solo',per=Math.max(1,Math.min(c.per||6,c.pieces)),bt=Math.ceil(c.pieces/per);
 const where=stove?(r.heat==='oil'?'fry ':'cook ')+per+' at a time'+(bt>1?' ('+bt+' batches)':''):V.k==='solo'?'':V.k==='tin'?plural(c.units,(z.key==='small'?'mini ':z.key==='large'?'jumbo ':'')+'muffin tin')+' ('+TIN[z.key].n+' cups each)':plural(c.units,V.k==='pan'?'9×13 in pan':'sheet pan');
 const each=pan?sizeSet(id,c.s.style)[z.key].l+' pan':id==='pizza-dough'?'each '+inTxt(z.v,metric)+' across':V.k==='tin'||!dIn?'':'each about '+inTxt(Math.round(dIn*4)/4,metric)+(V.stick?' long':' across');
 return [count(c.pieces,r.unit),where,each].filter(Boolean).join(' · ')}
function capPan(r,c){return [count(c.pieces,r.unit),c.units>1?c.units+' × '+r.pans[c.s.pan].l:r.pans[c.s.pan].l].join(' · ')}
/* 100-recipe expansion (lib/data-100.js) */
const LOAFG={l95:{w:9,h:5,loaf:1},l85:{w:8.5,h:4.5,loaf:1},mini:{w:5.5,h:3,n:4,loaf:1}};
Object.assign(PANG,{'zucchini-bread':LOAFG,'beer-bread':LOAFG,'irish-soda-bread':{round:{d:8},two:{d:6,n:2},big:{d:9.5}},'magic-bars':PANG.brownies,'red-velvet-cake':PANG['carrot-cake'],
 'olive-oil-cake':{r9:{d:9},sp10:{d:10},l95:{w:9,h:5,loaf:1}},'key-lime-pie':{p9:{d:9},p9d:{d:9}},'cherry-pie':PANG['apple-pie'],'baked-oatmeal':PANG['apple-crisp'],'no-knead-bread':{do5:{d:10},do3:{d:8}}});
Object.assign(CRUMB,{'zucchini-bread':'#c99a5a','beer-bread':'#ecc98e','irish-soda-bread':'#f3e2bd','magic-bars':'#6b3a1c','red-velvet-cake':'#a3202a','olive-oil-cake':'#efcf78','key-lime-pie':'#eee6a2','cherry-pie':'#8e1b2a','baked-oatmeal':'#d9b27a','no-knead-bread':'#f3e2bd'});
Object.assign(PANG,{'blueberry-pie':PANG['apple-pie'],'sweet-potato-pie':PANG['apple-pie'],'chocolate-cream-pie':PANG['apple-pie'],'lemon-meringue-pie':PANG['apple-pie'],galette:{one:{d:10},two:{d:7,n:2},big:{d:12}},
 'chicken-pot-pie':{p9d:{d:9},d8:{w:8,h:8},d913:{w:13,h:9}},'angel-food-cake':{t10:{d:10,ring:1},t9:{d:9,ring:1},l95:{w:9,h:5,n:2,loaf:1}},'pineapple-upside-down-cake':{sk10:{d:10,handle:1},r9:{d:9},p913:{w:13,h:9}},
 'tres-leches-cake':{p913:{w:13,h:9},p9:{w:9,h:9}},'flourless-chocolate-cake':{sp9:{d:9},sp8:{d:8},r9:{d:9}}});
Object.assign(CRUMB,{'blueberry-pie':'#3e2f6e','sweet-potato-pie':'#c9682a','chocolate-cream-pie':'#5a2e1a','lemon-meringue-pie':'#f2d23a',galette:'#e89a3c','chicken-pot-pie':'#f0d9a0','angel-food-cake':'#fbf1dc','pineapple-upside-down-cake':'#f2cf7a','tres-leches-cake':'#f6e6c3','flourless-chocolate-cake':'#3a1c10'});
Object.assign(PANG,{'cinnamon-swirl-bread':LOAFG,babka:PANG.brioche,'sticky-buns':{p913:{w:13,h:9},r9:{d:9,n:2},p9:{w:9,h:9}}});
Object.assign(CRUMB,{challah:'#f6d98c',ciabatta:'#f3e6c8',pita:'#f3dfb4',baguettes:'#f3e2bd','burger-buns':'#f6dfb0','cinnamon-swirl-bread':'#f6e6c3','garlic-knots':'#f6dfb0',babka:'#f6d98c','sticky-buns':'#f2d5a0'});
const SH=(...k)=>Object.fromEntries(k.map(x=>[x,{w:18,h:13}]));
Object.assign(PANG,{challah:SH('one','two','round'),ciabatta:SH('two','rolls','big'),pita:SH('eight','twelve','big'),baguettes:SH('three','six','two'),'burger-buns':SH('eight','twelve','big'),'garlic-knots':SH('sixteen','twelve','big')});
Object.assign(VIS,{'thumbprint-cookies':{k:'sheet',d:2,dim:2,c:'#f3d69e',dots:'#b3263a'},'coconut-macaroons':{k:'sheet',d:2,dim:2,c:'#f2ddb0'},'snowball-cookies':{k:'sheet',d:1.75,dim:2,c:'#fbf6ec'},'spritz-cookies':{k:'sheet',d:1.75,dim:2,c:'#f3d69e'},'monster-cookies':{k:'sheet',d:3.5,dim:2,c:'#d8913a',dots:'#c83a2a'}});
Object.assign(PANG,{'raspberry-crumb-bars':PANG.brownies,'lava-cakes':{r4:{d:3.5,n:4},r6:{d:3,n:6},r8:{d:3.5,n:8}},madeleines:{m12:{w:14,h:7,tin:1},m24:{w:14,h:7,n:2,tin:1},mini:{w:12,h:6,tin:1}},'strawberry-shortcake':SH('eight','twelve','sixteen')});
Object.assign(CRUMB,{'raspberry-crumb-bars':'#9e1f3a','lava-cakes':'#3a1a10',madeleines:'#e8b86a','strawberry-shortcake':'#f6e2bd'});
const TING={tin12:{w:15.5,h:10.5,tin:1},mini:{w:15.5,h:10.5,tin:1},jumbo:{w:14,h:10,tin:1}};
Object.assign(VIS,{'breakfast-cookies':{k:'sheet',d:3,dim:2,c:'#c99350',dots:'#5a3a22'}});
Object.assign(PANG,{popovers:{pop6:{w:11,h:7,tin:1},tin12:{w:15.5,h:10.5,tin:1},pop12:{w:11,h:7,n:2,tin:1}},'bran-muffins':TING,'lemon-poppy-seed-muffins':TING,'double-chocolate-muffins':TING,'baked-donuts':{d12:{w:11,h:7,n:2,tin:1},d6:{w:11,h:7,tin:1},mini:{w:12,h:8,tin:1}},
 'sheet-pan-pancakes':{half:{w:18,h:13},quarter:{w:13,h:9},two:{w:18,h:13,n:2}},'french-toast-casserole':{d913:{w:13,h:9},d8:{w:8,h:8},d913x2:{w:13,h:9,n:2}},'breakfast-strata':{d913:{w:13,h:9},d8:{w:8,h:8},d913x2:{w:13,h:9,n:2}},'cheese-danish':SH('eight','four','sixteen'),'egg-bites':{tin12:{w:15.5,h:10.5,tin:1},mold7:{d:8},tin24:{w:15.5,h:10.5,n:2,tin:1}}});
Object.assign(CRUMB,{popovers:'#f3e2bd','bran-muffins':'#8a5229','lemon-poppy-seed-muffins':'#f0cf78','double-chocolate-muffins':'#3e2216','baked-donuts':'#f3d7a8','sheet-pan-pancakes':'#f2d38c','french-toast-casserole':'#e8c27a','breakfast-strata':'#e8c27a','cheese-danish':'#f6ecd2','egg-bites':'#f2d06b'});

// Stovetop bakes (lib/data-stove.js): one piece at a time in the pan, shown by itself.
Object.assign(VIS,{crepes:{k:'solo',d:8,dim:2,c:'#ecc27e',per:4,ppi:9},'english-muffins':{k:'solo',d:3.5,dim:2,c:'#d9a45e',per:6,ppi:9},crumpets:{k:'solo',d:3.5,dim:2,c:'#f3dfb4',per:6,ppi:9,dots:'#a8692f'},'flour-tortillas':{k:'solo',d:8,dim:2,c:'#f0d9a8',per:4,ppi:9,dots:'#b98245'},'corn-tortillas':{k:'solo',d:6,dim:2,c:'#efd27a',per:4,ppi:9,dots:'#a8742f'},'scallion-pancakes':{k:'solo',d:8,dim:2,c:'#d9a24e',per:3,ppi:9,dots:'#5a8a2a'},'welsh-cakes':{k:'sheet',d:2.5,dim:2,c:'#d9a45e',dots:'#3a1f14'},'skillet-flatbread':{k:'solo',d:8,dim:2,c:'#ecc483',per:3,ppi:9,dots:'#a8682a'}});
Object.assign(CRUMB,{crepes:'#f6e2bd','english-muffins':'#f3e2bd',crumpets:'#f3dfb4','flour-tortillas':'#f3dfb4','corn-tortillas':'#efd27a','scallion-pancakes':'#f0d6a0','welsh-cakes':'#f0d6a0','skillet-flatbread':'#f3dcb0'});
Object.assign(VIS,{churros:{k:'sheet',d:4,dim:1,c:'#c9822f',stick:1},beignets:{k:'sheet',d:3,dim:2,c:'#f3e2bd',grid:0,sq:1},'yeast-doughnuts':{k:'sheet',d:3,dim:2,c:'#d9a04e',hole:1}});
Object.assign(CRUMB,{churros:'#f3d7a6',beignets:'#f6e8c8','yeast-doughnuts':'#f6e8c8'});
Object.assign(PANG,{'mac-and-cheese':{d913:{w:13,h:9},d8:{w:8,h:8},d913x2:{w:13,h:9,n:2}},lasagna:{d913:{w:13,h:9},d8:{w:8,h:8},d913x2:{w:13,h:9,n:2}},'baked-ziti':{d913:{w:13,h:9},d8:{w:8,h:8},d913x2:{w:13,h:9,n:2}},meatloaf:{l95:{w:9,h:5,loaf:1},free:{w:9,h:5,loaf:1},l95x2:{w:9,h:5,n:2,loaf:1},free2:{w:9,h:5,n:2,loaf:1}},'sheet-pan-chicken':{half:{w:18,h:13},quarter:{w:13,h:9},two:{w:18,h:13,n:2}},'roast-chicken':{one:{d:12,handle:1},two:{w:16,h:13}}});
Object.assign(CRUMB,{'mac-and-cheese':'#f2c14e',lasagna:'#c8572f',meatloaf:'#7a3420','sheet-pan-chicken':'#f0d6a0','roast-chicken':'#f0d6a0','baked-ziti':'#c8572f'});
Object.assign(PANG,{'shepherds-pie':{d913:{w:13,h:9},d8:{w:8,h:8},d913x2:{w:13,h:9,n:2}},enchiladas:{d913:{w:13,h:9},d8:{w:8,h:8},d913x2:{w:13,h:9,n:2}},'roast-salmon':{half:{w:18,h:13},quarter:{w:13,h:9},two:{w:18,h:13,n:2}},'pork-tenderloin':{one:{d:12,handle:1},half:{d:10,handle:1}}});
Object.assign(CRUMB,{'shepherds-pie':'#f0cf8a',enchiladas:'#a8351e','roast-salmon':'#f6c3a8','pork-tenderloin':'#f2c0a8'});
Object.assign(PANG,{chili:{pot6:{d:11},pot4:{d:9},pot8:{d:12}},'pan-seared-chicken':{s12:{d:12,handle:1},s10:{d:10,handle:1}},'fried-rice':{wok:{d:14},half:{d:10,handle:1}},risotto:{pot:{d:11},half:{d:9}},'tomato-sauce':{pot:{d:9},double:{d:11}}});
Object.assign(CRUMB,{chili:'#8a2a18','pan-seared-chicken':'#f2dcb4','fried-rice':'#e8c66a',risotto:'#ecd9a6','tomato-sauce':'#b8301e'});

/* Image audit (15 Dec 2026): savory pans show what is really in them, to scale, instead of cake-style cut lines. */
const rnd=s=>()=>(s=(s*16807)%2147483647,(s-1)/2147483646);
const lay=(n,x,y,w,h)=>{const[c,r2]=grid(n,w,h),out=[];for(let k=0;k<n;k++)out.push([x+w/c*(k%c+.5),y+h/r2*(Math.floor(k/c)+.5)]);return out};
const blob=(x,y,a,b,rot,fill,sw=1.5)=>`<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(a)}" ry="${f1(b)}" transform="rotate(${rot|0} ${f1(x)} ${f1(y)})" fill="${fill}" stroke="${INK}" stroke-width="${sw}"/>`;
const potEars=o=>o.round?`<rect x="${f1(o.cx-o.R-14)}" y="${f1(o.cy-6)}" width="12" height="12" rx="4" fill="#3b3b3b"/><rect x="${f1(o.cx+o.R+2)}" y="${f1(o.cy-6)}" width="12" height="12" rx="4" fill="#3b3b3b"/>`:'';
const speck=(o,n,col,rr,seed)=>{const R0=rnd(seed);let g='';for(let k=0;k<n;k++){const a=R0()*6.283,d=Math.sqrt(R0())*o.R*.9;g+=`<circle cx="${f1(o.cx+Math.cos(a)*d)}" cy="${f1(o.cy+Math.sin(a)*d)}" r="${f1(rr*o.ppi)}" fill="${col}"/>`}return g};
const ITEMS={
 'sheet-pan-chicken':o=>{const R0=rnd(3+o.j),n=o.q*2;let g='';for(const[x,y]of lay(n*2,o.x,o.y,o.w,o.h))g+=blob(x+(R0()-.5)*8,y+(R0()-.5)*8,.8*o.ppi,.6*o.ppi,R0()*180,'#f0d27a',1);
  for(const[x,y]of lay(n,o.x,o.y,o.w,o.h))g+=blob(x,y,2*o.ppi,1.5*o.ppi,(R0()-.5)*40,'#c0782e');return g},
 'roast-salmon':o=>{let g='';for(const[x,y]of lay(o.q,o.x,o.y,o.w,o.h))g+=`<rect x="${f1(x-2.6*o.ppi)}" y="${f1(y-1.4*o.ppi)}" width="${f1(5.2*o.ppi)}" height="${f1(2.8*o.ppi)}" rx="${f1(.9*o.ppi)}" fill="#e88a62" stroke="${INK}" stroke-width="1.5"/><path d="M${f1(x-1.2*o.ppi)} ${f1(y-1.2*o.ppi)}v${f1(2.4*o.ppi)}M${f1(x)} ${f1(y-1.3*o.ppi)}v${f1(2.6*o.ppi)}M${f1(x+1.2*o.ppi)} ${f1(y-1.2*o.ppi)}v${f1(2.4*o.ppi)}" stroke="#f6c3a8" stroke-width="1.5"/>`;return g},
 'pork-tenderloin':o=>{const n=Math.max(1,Math.round(o.q/3)),L=Math.min(9.5,o.R*1.7/o.ppi)*o.ppi;let g='';for(let k=0;k<n;k++){const y=o.cy+(k-(n-1)/2)*2.6*o.ppi;g+=`<rect x="${f1(o.cx-L/2)}" y="${f1(y-1*o.ppi)}" width="${f1(L)}" height="${f1(2*o.ppi)}" rx="${f1(o.ppi)}" fill="#b9703e" stroke="${INK}" stroke-width="1.5"/>`}return g},
 'pan-seared-chicken':o=>{let g='';const pts=o.q<=2?[[-1,0],[1,0]].slice(0,o.q):[[-1,-1],[1,-1],[-1,1],[1,1]].slice(0,o.q);for(const[a,b]of pts)g+=blob(o.cx+a*o.R*.42,o.cy+b*o.R*.42,(o.q<=2?3:2.6)*o.ppi,1.6*o.ppi,a*b*25,'#c88a3e');return g},
 'roast-chicken':o=>{const n=Math.max(1,Math.round(o.q/4));let g='';for(const[x,y]of lay(n,o.x,o.y,o.w,o.h)){g+=blob(x-2.6*o.ppi,y+1.6*o.ppi,1.4*o.ppi,.8*o.ppi,-30,'#a8692f')+blob(x+2.6*o.ppi,y+1.6*o.ppi,1.4*o.ppi,.8*o.ppi,30,'#a8692f')+blob(x,y,3.6*o.ppi,2.8*o.ppi,0,'#c98a3a',2);
  g+=`<path d="M${f1(x)} ${f1(y-2.4*o.ppi)}V${f1(y+2.4*o.ppi)}" stroke="#7a4a20" stroke-width="1.2"/>`}return g},
 enchiladas:o=>{const n=o.q,rows=n>12?2:1,per=Math.ceil(n/rows),tw=o.w/per,th=o.h/rows;let g='';for(let k=0;k<n;k++){const x=o.x+tw*(k%per),y=o.y+th*Math.floor(k/per);g+=`<rect x="${f1(x+1)}" y="${f1(y+3)}" width="${f1(tw-2)}" height="${f1(th-6)}" rx="${f1(Math.min(tw,th)/2-1)}" fill="#c8572f" stroke="${INK}" stroke-width="1.2"/>`}
  return g+`<path d="M${f1(o.x+o.w*.1)} ${f1(o.y+o.h*.4)}Q${f1(o.x+o.w*.5)} ${f1(o.y+o.h*.2)} ${f1(o.x+o.w*.9)} ${f1(o.y+o.h*.45)}" stroke="#f6e2a8" stroke-width="5" fill="none" stroke-linecap="round" opacity=".9"/>`},
 chili:o=>potEars(o)+speck(o,40,'#5a1a12',.35,7)+speck(o,14,'#f2a81e',.2,8),
 'tomato-sauce':o=>potEars(o)+speck(o,26,'#8a1a10',.3,9)+speck(o,4,'#3f8a3a',.35,10),
 risotto:o=>potEars(o)+speck(o,70,'#fbf3dc',.16,11),
 'fried-rice':o=>speck(o,60,'#fff6df',.13,12)+speck(o,22,'#6aa83a',.17,13)+speck(o,14,'#e8742a',.15,14)+speck(o,12,'#f6d24a',.22,15)};
