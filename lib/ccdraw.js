// Drawings for copycat favorites that need to look like the finished bake rather than the
// base recipe. Each one gets the copycat style (st), the setup (s), the recipe (r) and the base
// drawing function, and returns inner SVG markup for a 400×400 viewBox. Our own flat art:
// no logos, packaging or brand colours.
/* eslint-disable */
import {DRAW,shade} from './draw.js';
import {RS} from './size.js';
function rng(s){return()=>(s=(s*16807)%2147483647,(s-1)/2147483646)}
const K='stroke="#2a1a10" stroke-linejoin="round"';
const plate=y=>`<rect x="40" y="${y}" width="320" height="8" rx="4" fill="#ffffff" stroke="#2a1a10" stroke-width="3"/>`;
const f=n=>n.toFixed(1);
// A craggy closed outline around (cx,cy).
function blob(R0,cx,cy,rx,ry,wob,n=36){const p=[];for(let i=0;i<n;i++){const a=i/n*6.2832,q=1+(R0()-.5)*wob*2;p.push([cx+Math.cos(a)*rx*q,cy+Math.sin(a)*ry*q])}
 let d=`M${f((p[0][0]+p[n-1][0])/2)} ${f((p[0][1]+p[n-1][1])/2)}`;p.forEach((a,i)=>{const b=p[(i+1)%n];d+=` Q${f(a[0])} ${f(a[1])} ${f((a[0]+b[0])/2)} ${f((a[1]+b[1])/2)}`});return d+'Z'}
const walnut=(x,y,rot,z=1)=>`<path transform="translate(${f(x)} ${f(y)}) rotate(${rot|0}) scale(${z})" d="M-10 0Q-9-8-2-7Q0-10 4-7Q10-7 10 0Q9 7 2 6Q0 9-3 6Q-9 7-10 0Z" fill="#b98a54" stroke="#2a1a10" stroke-width="1.8"/><path transform="translate(${f(x)} ${f(y)}) rotate(${rot|0}) scale(${z})" d="M-6-1Q0 3 6-1" stroke="#7a5430" stroke-width="1.5" fill="none"/>`;
const chunk=(x,y,rot,c='#3a1f12',z=1)=>`<path transform="translate(${f(x)} ${f(y)}) rotate(${rot|0}) scale(${z})" d="M-8-5L6-7L9 4L-4 7Z" fill="${c}" stroke="#2a1a10" stroke-width="1.4"/>`;
const pepita=(x,y,rot)=>`<path transform="translate(${f(x)} ${f(y)}) rotate(${rot|0}) scale(1.35)" d="M0-8Q7-4 0 8Q-7-4 0-8Z" fill="#6f9a3c" stroke="#2a1a10" stroke-width="1.4"/>`;
const berry=(x,y,z=1)=>`<circle cx="${f(x)}" cy="${f(y)}" r="${f(8*z)}" fill="#3d3a7a" stroke="#2a1a10" stroke-width="2"/><circle cx="${f(x-2*z)}" cy="${f(y-2.5*z)}" r="${f(2.2*z)}" fill="#fff6"/>`;

// A thick bakery cookie seen from the side and above: tall craggy dome, walnuts and chunks.
function giantCookie(st,s,r){const R0=rng(201),cx=200,cy=200;let g=`<ellipse cx="${cx+6}" cy="${cy+112}" rx="150" ry="16" fill="#0004"/>`+plate(cy+100);
 g+=`<path d="${blob(R0,cx,cy+50,140,52,.04)}" fill="#a8692e" ${K} stroke-width="5"/>`;
 g+=`<path d="${blob(R0,cx,cy-6,138,98,.07)}" fill="#d69a52" ${K} stroke-width="5"/>`;
 g+=`<path d="M${cx-80} ${cy-62}Q${cx-20} ${cy-96} ${cx+50} ${cy-70}" stroke="#eab873" stroke-width="10" fill="none" stroke-linecap="round" opacity=".8"/>`;
 for(let i=0;i<5;i++){const a=R0()*6.283,d=40+R0()*50;g+=`<path d="M${f(cx+Math.cos(a)*d)} ${f(cy-6+Math.sin(a)*d*.6)}q${f(10+R0()*12)} ${f(R0()*10-5)} ${f(18+R0()*10)} ${f(R0()*14-7)}" stroke="#8f5524" stroke-width="3" fill="none" stroke-linecap="round"/>`}
 for(let i=0;i<9;i++){const a=R0()*6.283,d=Math.sqrt(R0())*105;g+=chunk(cx+Math.cos(a)*d,cy-6+Math.sin(a)*d*.7,R0()*180,'#3a1f12',1.3)}
 for(let i=0;i<7;i++){const a=R0()*6.283,d=Math.sqrt(R0())*100;g+=walnut(cx+Math.cos(a)*d,cy-6+Math.sin(a)*d*.7,R0()*180,1.2)}
 return g}
// Pink frosting with rainbow sprinkles on top of the base sugar cookie.
function sprinkled(st,s,r,base){const R0=rng(203),l=st.look,rad=Math.min(146,l.r*RS(r,s))*.62,cx=200,cy=162,cols=['#e84a5f','#3d8bd9','#f3c623','#5bbf6a','#ffffff','#a86bd1'];
 let g=base;for(let i=0;i<34;i++){const a=R0()*6.283,d=Math.sqrt(R0())*rad;g+=`<rect x="${f(cx+Math.cos(a)*d-5)}" y="${f(cy+Math.sin(a)*d-1.6)}" width="10" height="3.2" rx="1.6" fill="${cols[i%6]}" stroke="#2a1a10" stroke-width=".6" transform="rotate(${R0()*180|0} ${f(cx+Math.cos(a)*d)} ${f(cy+Math.sin(a)*d)})"/>`}
 return g}
// Craggy drop biscuits flecked with cheddar and parsley, shiny with garlic butter.
function cheddarDrops(st,s,r){const R0=rng(207);let g=`<ellipse cx="206" cy="318" rx="160" ry="15" fill="#0004"/>`+plate(308);
 for(const [cx,cy,w] of [[120,262,62],[280,262,62],[200,236,78]]){g+=`<path d="${blob(R0,cx,cy,w,w*.7,.14,28)}" fill="#dca35a" ${K} stroke-width="4.5"/>`;
  g+=`<path d="M${cx-w*.5} ${cy-w*.35}Q${cx} ${cy-w*.75} ${cx+w*.45} ${cy-w*.3}" stroke="#f0c47e" stroke-width="7" fill="none" stroke-linecap="round" opacity=".8"/>`;
  for(let i=0;i<9;i++){const a=R0()*6.283,d=Math.sqrt(R0())*w*.7;g+=`<rect x="${f(cx+Math.cos(a)*d-4)}" y="${f(cy+Math.sin(a)*d*.65-2)}" width="8" height="4" rx="1.5" fill="#f08a1c" stroke="#2a1a10" stroke-width=".8" transform="rotate(${R0()*180|0} ${f(cx+Math.cos(a)*d)} ${f(cy+Math.sin(a)*d*.65)})"/>`}
  for(let i=0;i<10;i++){const a=R0()*6.283,d=Math.sqrt(R0())*w*.75;g+=`<circle cx="${f(cx+Math.cos(a)*d)}" cy="${f(cy+Math.sin(a)*d*.65)}" r="2" fill="#3c7a3a"/>`}}
 return g}
// The base pan of rolls plus a little dish of cinnamon honey butter.
function rollsAndButter(st,s,r,base){let g=base;const x=318,y=318;
 g+=`<ellipse cx="${x+4}" cy="${y+30}" rx="62" ry="10" fill="#0004"/><path d="M${x-56} ${y}L${x-46} ${y+30}H${x+46}L${x+56} ${y}Z" fill="#fffaf0" ${K} stroke-width="4"/><ellipse cx="${x}" cy="${y}" rx="56" ry="14" fill="#fffaf0" ${K} stroke-width="4"/>`;
 g+=`<path d="M${x-42} ${y+2}Q${x-30} ${y-30} ${x} ${y-26}Q${x+30} ${y-30} ${x+42} ${y+2}Q${x} ${y+12} ${x-42} ${y+2}Z" fill="#e3b06a" ${K} stroke-width="3"/><path d="M${x-22} ${y-12}Q${x} ${y-24} ${x+20} ${y-10}" stroke="#a5642a" stroke-width="4" fill="none" stroke-linecap="round"/>`;
 for(const [dx,dy] of [[-18,-4],[6,-14],[22,-2],[-4,0]])g+=`<circle cx="${x+dx}" cy="${y+dy}" r="2.2" fill="#8a4a1c"/>`;
 return g}
// Long soft breadsticks with a butter shine and garlic salt.
function breadsticks(st,s,r){const R0=rng(211);let g=`<ellipse cx="206" cy="322" rx="165" ry="15" fill="#0004"/>`+plate(312);
 const sticks=[[200,170,-14],[205,208,-6],[198,246,4],[208,284,-2]];
 for(const [cx,cy,rot] of sticks){g+=`<g transform="translate(${cx} ${cy}) rotate(${rot})"><rect x="-150" y="-19" width="300" height="38" rx="19" fill="#e0a24e" ${K} stroke-width="4.5"/><path d="M-130 -9Q0 -18 130 -9" stroke="#f3c983" stroke-width="7" fill="none" stroke-linecap="round" opacity=".9"/>`;
  for(let i=0;i<24;i++)g+=`<circle cx="${f(-135+R0()*270)}" cy="${f(-12+R0()*16)}" r="${f(1.3+R0()*1.4)}" fill="#fffbe9" stroke="#2a1a10" stroke-width=".4"/>`;
  g+=`</g>`}
 return g}
// Sweet rolls with a deep, glossy golden top.
function hawaiian(st,s,r){return DRAW['dinner-rolls']({...st,look:{...st.look,c1:'#c97a34',c2:'#efb468'}},s,r)}
// A heavy cap of cream cheese frosting over the swirl.
function frostedRoll(st,s,r,base){const z=RS(r,s),cx=200,cy=185,rad=125*z,R0=rng(213);let g=base;
 g+=`<path d="${blob(R0,cx,cy-4,rad*.78,rad*.74,.07,30)}" fill="#fffaf0" ${K} stroke-width="3.5"/>`;
 for(let i=0;i<5;i++){const a=.4+i*.55,x=cx+Math.cos(a)*rad*.74,y=cy-4+Math.sin(a)*rad*.7;g+=`<path d="M${f(x-8)} ${f(y-4)}Q${f(x)} ${f(y+18+R0()*12)} ${f(x+8)} ${f(y-4)}Z" fill="#fffaf0" stroke="#2a1a10" stroke-width="2"/>`}
 g+=`<path d="M${f(cx-rad*.45)} ${f(cy-rad*.35)}Q${cx} ${f(cy-rad*.62)} ${f(cx+rad*.3)} ${f(cy-rad*.4)}" stroke="#ffffff" stroke-width="8" fill="none" stroke-linecap="round"/>`;
 return g}
// A round deep pan pizza: dark pan, fried golden edge, browned cheese.
function panPizza(st,s,r){const R0=rng(217),cx=200,cy=190,rad=150;
 let g=`<ellipse cx="${cx+6}" cy="${cy+14}" rx="${rad+14}" ry="${rad+10}" fill="#0004"/><circle cx="${cx}" cy="${cy}" r="${rad+12}" fill="#4d4d55" ${K} stroke-width="4"/>`;
 g+=`<circle cx="${cx}" cy="${cy}" r="${rad}" fill="#c8812e" ${K} stroke-width="4"/><circle cx="${cx}" cy="${cy}" r="${rad-6}" fill="none" stroke="#e7a74f" stroke-width="5" opacity=".8"/>`;
 g+=`<circle cx="${cx}" cy="${cy}" r="${rad-20}" fill="#c8402c" ${K} stroke-width="3.5"/><circle cx="${cx}" cy="${cy}" r="${rad-28}" fill="#f7dc8e" stroke="#2a1a10" stroke-width="2"/>`;
 for(let i=0;i<16;i++){const a=R0()*6.283,d=Math.sqrt(R0())*(rad-46);g+=`<ellipse cx="${f(cx+Math.cos(a)*d)}" cy="${f(cy+Math.sin(a)*d)}" rx="${f(8+R0()*10)}" ry="${f(6+R0()*7)}" fill="#d9a24a" opacity=".75"/>`}
 for(let i=0;i<10;i++){const a=i/10*6.283,d=rad-32+R0()*8;g+=`<circle cx="${f(cx+Math.cos(a)*d)}" cy="${f(cy+Math.sin(a)*d)}" r="${f(5+R0()*5)}" fill="#a55a1e" opacity=".8"/>`}
 for(let k=0;k<4;k++){const a=k*Math.PI/4;g+=`<path d="M${f(cx-Math.cos(a)*(rad-4))} ${f(cy-Math.sin(a)*(rad-4))}L${f(cx+Math.cos(a)*(rad-4))} ${f(cy+Math.sin(a)*(rad-4))}" stroke="#2a1a10" stroke-width="2.5" opacity=".5"/>`}
 return g}
// The pound-cake loaf, yellow, under a thick coat of white icing that drips down the sides.
function icedLemon(st,s,r){const st2={...st,look:{...st.look,c1:'#f1cd5e',c2:'#f8e39a'}};let g=DRAW['pound-cake'](st2,{...s,ex:{}},r);
 const cx=165,base=300,w=230,h=110,top=base-h,R0=rng(219);
 let d=`M${cx-w/2-4} ${top+2}Q${cx-w/2-4} ${top-62} ${cx} ${top-62}Q${cx+w/2+4} ${top-62} ${cx+w/2+4} ${top+2}`;
 for(let i=8;i>=0;i--){const x=cx-w/2+i*w/8,dr=i%2?14+R0()*26:6;d+=`L${f(x+6)} ${top+2}Q${f(x+6)} ${f(top+dr+8)} ${f(x)} ${f(top+dr+8)}Q${f(x-6)} ${f(top+dr+8)} ${f(x-6)} ${top+2}`}
 g+=`<path d="${d}Z" fill="#fffdf4" ${K} stroke-width="4"/><path d="M${cx-70} ${top-34}Q${cx} ${top-60} ${cx+50} ${top-44}" stroke="#ffffff" stroke-width="8" fill="none" stroke-linecap="round"/>`;
 const sx=cx+w/2+30,sw=86;g+=`<path d="M${sx-2} ${top+4}V${top}Q${sx-2} ${top-52} ${sx+sw/2} ${top-52}Q${sx+sw+2} ${top-52} ${sx+sw+2} ${top}V${top+4}Q${sx+sw/2} ${top+16} ${sx-2} ${top+4}Z" fill="#fffdf4" ${K} stroke-width="3.5"/>`;
 for(let i=0;i<8;i++)g+=`<rect x="${f(cx-80+R0()*150)}" y="${f(top-40+R0()*30)}" width="7" height="2.2" rx="1" fill="#f2c51c"/>`;
 return g}
// Pumpkin loaf with a row of green pepitas baked on top.
function pepitaLoaf(st,s,r,base){const R0=rng(223),cx=165,base0=300,w=230,h=110,top=base0-h;let g=base;
 for(let i=0;i<18;i++){const t=R0(),x=cx-w/2+18+t*(w-36),y=top-58*Math.sin(Math.PI*(x-(cx-w/2))/w)+8+R0()*14;g+=pepita(x,y,R0()*180)}
 const sx=cx+w/2+30,sw=86;for(let i=0;i<4;i++){const x=sx+14+i*(sw-28)/3;g+=pepita(x,top-30-Math.sin(Math.PI*(x-sx)/sw)*14,R0()*180)}
 return g}
// Muffin with a swirl of cream cheese baked into the top and pepitas around it.
function creamCheeseMuffin(st,s,r){const sx={...s,mix:'plain'};let g=DRAW.muffins(st,sx,r);const l=st.look,z=RS(r,s),cx=200,ly=252,dh=l.dh*z,w=l.w*z,R0=rng(227),cy=ly-dh*.72;
 g+=`<path d="${blob(R0,cx,cy,w*.3,dh*.26,.1,20)}" fill="#fffaf0" ${K} stroke-width="3.5"/><path d="M${f(cx-w*.1)} ${f(cy-dh*.06)}Q${cx} ${f(cy-dh*.16)} ${f(cx+w*.08)} ${f(cy-dh*.05)}" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>`;
 for(let i=0;i<9;i++){const t=(i/8)*2-1,x=cx+t*w*.4,y=ly-dh*(1-t*t)*.8+8+R0()*10;if(Math.abs(t)>.28||y>cy+dh*.25)g+=pepita(x,y,R0()*180)}
 return g}
// Petite triangle scones, lying flat, under a white vanilla glaze with vanilla-bean specks.
function glazedScones(st,s,r){const R0=rng(229);let g=`<ellipse cx="204" cy="318" rx="160" ry="14" fill="#0004"/>`+plate(310);
 const one=(x,y,sc,rot)=>{let q=`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${sc})"><path d="M-70 4L70 4L70 26L-70 26Z" fill="#c88c45" ${K} stroke-width="4.5"/><path d="M-70 4L0 -44L70 4Z" fill="#e6b46a" ${K} stroke-width="4.5"/>`;
  q+=`<path d="M-62 2L0 -38L62 2L62 10Q56 20 50 10Q42 22 34 10Q24 18 14 10Q4 22-6 10Q-16 18-26 10Q-36 22-44 10Q-52 18-62 10Z" fill="#fffaf0" ${K} stroke-width="3"/>`;
  for(let i=0;i<14;i++){const u=R0(),v=R0()*(1-u),xx=-52*(1-u-v)+52*u,yy=4-38*v;q+=`<circle cx="${f(xx)}" cy="${f(yy)}" r="1.5" fill="#2a1a10"/>`}
  return q+'</g>'};
 g+=one(120,272,.9,-6)+one(282,276,.9,5)+one(200,236,1.05,0);
 return g}
// Cheesecake slice with the white sour cream layer across the top.
function sourCreamTop(st,s,r,base){const l=st.look,cx=200,b=300,h=l.h,w=260,x0=cx-w/2,x1=cx+w/2,top=b-h;
 return base+`<path d="M${x0} ${top}L${cx-10} ${top-62}L${x1} ${top}Z" fill="#fffdf6" ${K} stroke-width="4.5"/><rect x="${x0}" y="${top}" width="${w}" height="16" fill="#fffdf6" ${K} stroke-width="4"/>`}
// Croissant dough baked in a sugared muffin cup: caramel base, flaky crown, cheesecake and blueberries.
function croissantCup(st,s,r){const R0=rng(233),cx=200;let g=`<ellipse cx="${cx+4}" cy="324" rx="130" ry="14" fill="#0004"/>`+plate(314);
 g+=`<path d="M${cx-112} 196L${cx-88} 314H${cx+88}L${cx+112} 196Z" fill="#a6602a" ${K} stroke-width="5"/>`;
 for(let i=1;i<6;i++){const y=196+i*20,dx=112-i*4.8;g+=`<path d="M${f(cx-dx+4)} ${y}Q${cx} ${y+8} ${f(cx+dx-4)} ${y}" stroke="#d9934a" stroke-width="4" fill="none" opacity=".9"/>`}
 for(let i=0;i<14;i++)g+=`<rect x="${f(cx-90+R0()*180)}" y="${f(270+R0()*38)}" width="4" height="4" fill="#f6d79a" opacity=".9"/>`;
 const lob=[[-104,190,44,40,-20],[104,190,44,40,20],[-70,168,50,46,-10],[70,168,50,46,10],[-28,156,46,44,-4],[28,156,46,44,4]];
 for(const [dx,y,rx,ry,rot] of lob)g+=`<g transform="translate(${cx+dx} ${y}) rotate(${rot})"><ellipse rx="${rx}" ry="${ry}" fill="#d9944a" ${K} stroke-width="4.5"/><path d="M${-rx*.6} ${-ry*.35}Q0 ${-ry*.9} ${rx*.55} ${-ry*.4}" stroke="#f0bf7a" stroke-width="5" fill="none" stroke-linecap="round"/></g>`;
 g+=`<path d="${blob(R0,cx,186,70,30,.05,24)}" fill="#fffaf0" ${K} stroke-width="4"/>`;
 for(const [x,y] of [[-38,180],[-14,172],[14,186],[38,176],[0,196],[-26,196],[28,198]])g+=berry(cx+x,y,1.05);
 g+=`<path d="M${cx-40} 166Q${cx} 158 ${cx+30} 166" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>`;
 return g}

export const CCDRAW={
 'levain-walnut':giantCookie,
 'lofthouse-frosted':sprinkled,
 'red-lobster-biscuits':cheddarDrops,
 'texas-roadhouse-rolls':rollsAndButter,
 'olive-garden-breadsticks':breadsticks,
 'kings-hawaiian-rolls':hawaiian,
 'cinnabon-rolls':frostedRoll,
 'pizza-hut-pan':panPizza,
 'starbucks-lemon-loaf':icedLemon,
 'starbucks-pumpkin-bread':pepitaLoaf,
 'starbucks-pumpkin-muffins':creamCheeseMuffin,
 'starbucks-vanilla-scones':glazedScones,
 'cheesecake-factory-original':sourCreamTop,
 'costco-blueberry-cheesecake-croissants':croissantCup,
};
/** The lab's caption under the drawing, for copycats whose drawing is not the base one's view. */
export const CCCAP={
 'levain-walnut':'One cookie, side view','red-lobster-biscuits':'A few biscuits, side view','texas-roadhouse-rolls':'A pan of rolls, with the butter',
 'olive-garden-breadsticks':'A few breadsticks','cinnabon-rolls':'One roll, top view','pizza-hut-pan':'One pizza in its pan, top view',
 'starbucks-vanilla-scones':'A few scones','costco-blueberry-cheesecake-croissants':'One croissant cup, side view',
};
/** Draw a recipe, using the copycat's own drawing when the style is a copycat that has one. */
export function drawAny(id,st,s,r){const base=DRAW[id](st,s,r),fn=st&&st.cc&&CCDRAW[st.cc];return fn?fn(st,s,r,base):base}
