// Flat 2D illustrations for each bake, returned as SVG markup built only from internal data.
/* eslint-disable */
function rng(s){return()=>(s=(s*16807)%2147483647,(s-1)/2147483646)}
function drawCookie(st,s,r){const l=st.look,rad=Math.min(146,l.r*(r.sizes[s.size]?.rs||1)),R0=rng(7+rad|0),cx=200,cy=162,cc=r.mix[s.mix].c||'#3a1f12';
 let pts=[];for(let i=0;i<40;i++){const a=i/40*6.2832,q=rad*(1+(R0()-.5)*l.wob*2);pts.push([cx+Math.cos(a)*q,cy+Math.sin(a)*q])}
 let d='M'+((pts[0][0]+pts[39][0])/2).toFixed(1)+' '+((pts[0][1]+pts[39][1])/2).toFixed(1);
 pts.forEach((p,i)=>{const q=pts[(i+1)%40];d+=` Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${((p[0]+q[0])/2).toFixed(1)} ${((p[1]+q[1])/2).toFixed(1)}`});
 let g='';const n=Math.round(l.chips*rad/120);for(let i=0;i<n;i++){const a=R0()*6.283,dd=Math.sqrt(R0())*rad*.78,x=cx+Math.cos(a)*dd,y=cy+Math.sin(a)*dd,z=6+R0()*6;
  g+=`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${R0()*180|0})"><path d="M${-z} 1 Q${-z*.6} ${-z*.9} 0 ${-z*.8} Q${z*.9} ${-z*.5} ${z} 2 Q${z*.4} ${z*.9} ${-z*.3} ${z*.7}Z" fill="${cc}" stroke="#2a1a10" stroke-width="2"/><path d="M${-z*.4} ${-z*.4} Q0 ${-z*.65} ${z*.4} ${-z*.35}" stroke="#fff6" stroke-width="1.6" fill="none"/></g>`}
 if(s.ex.nuts)for(let i=0;i<6;i++){const a=R0()*6.283,dd=Math.sqrt(R0())*rad*.7;g+=`<path transform="translate(${(cx+Math.cos(a)*dd).toFixed(1)} ${(cy+Math.sin(a)*dd).toFixed(1)}) rotate(${R0()*180|0})" d="M-8 0Q-6-7 0-5Q6-8 8 0Q4 6 0 3Q-4 7-8 0Z" fill="#a8763f" stroke="#2a1a10" stroke-width="2"/>`}
 if(s.ex.flaky)for(let i=0;i<14;i++){const a=R0()*6.283,dd=Math.sqrt(R0())*rad*.8;g+=`<rect x="${(cx+Math.cos(a)*dd).toFixed(1)}" y="${(cy+Math.sin(a)*dd).toFixed(1)}" width="5" height="4" rx="1" fill="#fff" stroke="#2a1a10" stroke-width="1"/>`}
 if(l.crack)for(let i=0;i<6;i++){const a=R0()*6.283,x=cx+Math.cos(a)*rad*.35,y=cy+Math.sin(a)*rad*.35;g+=`<path d="M${x.toFixed(1)} ${y.toFixed(1)} q${(Math.cos(a)*20).toFixed(1)} ${(Math.sin(a)*8+6).toFixed(1)} ${(Math.cos(a)*38).toFixed(1)} ${(Math.sin(a)*34).toFixed(1)}" stroke="#2a1a10" stroke-width="3" fill="none" stroke-linecap="round" opacity=".55"/>`}
 const w=rad*1.9,h=l.h,b=372,a=cx-w/2,e=cx+w/2,k=Math.min(h,w/4);
 return `<defs><radialGradient id="cg" cx="45%" cy="40%" r="65%"><stop offset="0" stop-color="${l.c1}"/><stop offset=".75" stop-color="${l.c1}"/><stop offset="1" stop-color="${l.c2}"/></radialGradient><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${l.c1}"/><stop offset="1" stop-color="${l.c2}"/></linearGradient></defs>
 <ellipse cx="${cx+6}" cy="${cy+12}" rx="${rad}" ry="${rad*.96}" fill="#0005"/><path d="${d}" fill="${l.c1}" stroke="#2a1a10" stroke-linejoin="round" stroke-width="5"/><ellipse cx="${cx-rad*.28}" cy="${cy-rad*.32}" rx="${rad*.3}" ry="${rad*.16}" fill="#ffffff" opacity=".22" transform="rotate(-25 ${cx-rad*.28} ${cy-rad*.32})"/>${g}
 <rect x="40" y="${b}" width="320" height="8" rx="4" fill="#ffffff" stroke="#2a1a10" stroke-width="3"/><path d="M${a} ${b}Q${a} ${b-h} ${a+k} ${b-h}Q${cx} ${b-h-l.dome} ${e-k} ${b-h}Q${e} ${b-h} ${e} ${b}Z" fill="${l.c1}" stroke="#2a1a10" stroke-linejoin="round" stroke-width="4"/>`}

function drawBrownie(st,s,r){const l=st.look,R0=rng(11),h=l.h,base=320,x0=70,x1=300,dx=50,dy=58,top=base-h;
 const sw=c=>s.sw.cocoa==='dutch'?shade(c,-14):c;const crumb=sw(l.crumb),tc=sw(l.top);
 let g='';for(let i=0;i<l.holes;i++){const x=x0+12+R0()*(x1-x0-24),y=top+10+R0()*(h-20),q=2+R0()*(l.holes>10?5:3);g+=`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${q.toFixed(1)}" ry="${(q*.7).toFixed(1)}" fill="#00000055"/>`}
 if(s.mix==='nuts')for(let i=0;i<5;i++){const x=x0+20+R0()*(x1-x0-40),y=top+12+R0()*(h-24);g+=`<path transform="translate(${x.toFixed(1)} ${y.toFixed(1)})" d="M-9 0Q-6-7 0-5Q6-8 9 0Q4 6 0 3Q-4 7-9 0Z" fill="#b3834c"/>`}
 if(s.mix==='chunks')for(let i=0;i<6;i++){const x=x0+16+R0()*(x1-x0-32),y=top+10+R0()*(h-22);g+=`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="13" height="9" rx="2" fill="#1c0d07"/><rect x="${(x+2).toFixed(1)}" y="${(y+1).toFixed(1)}" width="7" height="2" fill="#fff3"/>`}
 let cr='';if(l.cracks)for(let i=0;i<7;i++){const x=x0+30+R0()*(x1-x0-40),y=top-8-R0()*(dy-16);cr+=`<path d="M${(x+dx*(top-y)/dy*0).toFixed(1)} ${y.toFixed(1)} l${(14+R0()*16).toFixed(1)} ${(-4+R0()*8).toFixed(1)} l${(10+R0()*10).toFixed(1)} ${(-6+R0()*6).toFixed(1)}" stroke="#ffffff40" stroke-width="1.6" fill="none"/>`}
 let fl='';if(s.ex.flaky)for(let i=0;i<12;i++){const t=R0(),u=R0();fl+=`<rect x="${(x0+dx*u+t*(x1-x0)).toFixed(1)}" y="${(top-dy*u).toFixed(1)}" width="4" height="3" fill="#fff"/>`}
 return `<defs><linearGradient id="bf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(crumb,12)}"/><stop offset="1" stop-color="${crumb}"/></linearGradient><linearGradient id="bt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${shade(tc,10+l.shine*30)}"/><stop offset=".5" stop-color="${tc}"/><stop offset="1" stop-color="${shade(tc,l.shine*20)}"/></linearGradient></defs>
 <ellipse cx="210" cy="${base+14}" rx="170" ry="16" fill="#0004"/><rect x="30" y="${base+8}" width="340" height="8" rx="4" fill="#ffffff" stroke="#2a1a10" stroke-width="3"/>
 <path d="M${x1} ${top}L${x1+dx} ${top-dy}L${x1+dx} ${base-dy}L${x1} ${base}Z" fill="${shade(crumb,-14)}" stroke="#2a1a10" stroke-linejoin="round" stroke-width="4"/>
 <path d="M${x0} ${top}L${x0+dx} ${top-dy}L${x1+dx} ${top-dy}L${x1} ${top}Z" fill="${tc}" stroke="#2a1a10" stroke-linejoin="round" stroke-width="4"/>${cr}${fl}
 <rect x="${x0}" y="${top}" width="${x1-x0}" height="${h}" fill="${crumb}" stroke="#2a1a10" stroke-linejoin="round" stroke-width="4"/>${g}<rect x="${x0}" y="${top}" width="${x1-x0}" height="6" fill="${shade(tc,8)}" stroke="#2a1a10" stroke-linejoin="round" stroke-width="3"/>`}

function drawMuffin(st,s,r){const l=st.look,z=r.sizes[s.size].rs,cx=200,R0=rng(5),ly=252,lw=170*z,lb=130*z,lh=105*z,w=l.w*z,dh=l.dh*z,yb=ly+lh;
 let pl='';for(let i=1;i<9;i++){const t=i/9,xt=cx-lw/2+lw*t,xb=cx-lb/2+lb*t;pl+=`<line x1="${xt.toFixed(1)}" y1="${ly}" x2="${xb.toFixed(1)}" y2="${yb.toFixed(1)}" stroke="#2a1a10" stroke-width="2" opacity=".35"/>`}
 const dome=`M${cx-w/2} ${ly}C${cx-w/2} ${ly-dh*.95} ${cx-w*.28} ${ly-dh} ${cx} ${ly-dh}C${cx+w*.28} ${ly-dh} ${cx+w/2} ${ly-dh*.95} ${cx+w/2} ${ly}Q${cx} ${ly+14} ${cx-w/2} ${ly}Z`;
 let g='';const mc=r.mix[s.mix].c;if(mc)for(let i=0;i<10;i++){const t=R0()*2-1,x=cx+t*w*.4,yy=Math.min(ly-10,ly-dh*(1-t*t)*.85+R0()*dh*.5+6);g+=s.mix==='blue'?`<circle cx="${x.toFixed(1)}" cy="${yy.toFixed(1)}" r="${7*z}" fill="${mc}" stroke="#2a1a10" stroke-width="2"/><circle cx="${(x-2).toFixed(1)}" cy="${(yy-2).toFixed(1)}" r="${2*z}" fill="#fff5"/>`:`<path transform="translate(${x.toFixed(1)} ${yy.toFixed(1)}) scale(${z})" d="M-6 3Q0-9 6 3Z" fill="${mc}"/>`}
 if(s.ex.coarse)for(let i=0;i<26;i++){const t=R0()*2-1,x=cx+t*w*.44,yy=ly-dh*(1-t*t)*.95+R0()*14;g+=`<rect x="${x.toFixed(1)}" y="${yy.toFixed(1)}" width="4" height="4" fill="#fffbe9" transform="rotate(30 ${x.toFixed(1)} ${yy.toFixed(1)})"/>`}
 const crack=l.crack?`<path d="M${cx-w*.18} ${ly-dh*.86}Q${cx} ${ly-dh*.98} ${cx+w*.2} ${ly-dh*.84}" stroke="${shade(l.c1,22)}" stroke-width="6" fill="none" stroke-linecap="round"/>`:'';
 return `<defs><radialGradient id="md" cx="45%" cy="25%" r="80%"><stop offset="0" stop-color="${shade(l.c1,10)}"/><stop offset=".6" stop-color="${l.c1}"/><stop offset="1" stop-color="${l.c2}"/></radialGradient></defs>
 <ellipse cx="${cx}" cy="${yb+6}" rx="${lb*.8}" ry="12" fill="#0004"/><path d="M${cx-lw/2} ${ly}L${cx+lw/2} ${ly}L${cx+lb/2} ${yb}L${cx-lb/2} ${yb}Z" fill="#ffffff" stroke="#2a1a10" stroke-linejoin="round" stroke-width="4"/>${pl}
 <path d="${dome}" fill="${l.c1}" stroke="#2a1a10" stroke-linejoin="round" stroke-width="5"/>${crack}${g}`}

function drawBiscuit(st,s,r){const l=st.look,z=r.sizes[s.size].rs,cx=200,R0=rng(9),w=l.w*z,h=l.h*z,base=320,top=base-h,ry=22*z;
 let body='',det='';
 if(l.craggy){let d=`M${cx-w/2} ${base}`;for(let i=0;i<=12;i++){const t=i/12,x=cx-w/2+w*t,y=base-h*(Math.sin(t*Math.PI)*.85+.12)-R0()*22*z;d+=` Q${(x-w/24).toFixed(1)} ${(y-12*z).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`}d+=` L${cx+w/2} ${base}Z`;
  body=`<path d="${d}" fill="${l.c1}" stroke="#2a1a10" stroke-linejoin="round" stroke-width="5"/>`;for(let i=0;i<8;i++){const x=cx-w*.4+R0()*w*.8,y=base-h*.85+R0()*h*.4;det+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(4+R0()*6)*z}" fill="${shade(l.c1,-12)}" opacity=".7"/>`}}
 else{body=`<path d="M${cx-w/2} ${top}L${cx-w/2} ${base}A${w/2} ${ry} 0 0 0 ${cx+w/2} ${base}L${cx+w/2} ${top}Z" fill="${l.c2}" stroke="#2a1a10" stroke-linejoin="round" stroke-width="5"/><ellipse cx="${cx}" cy="${top}" rx="${w/2}" ry="${ry}" fill="${l.c1}" stroke="#2a1a10" stroke-linejoin="round" stroke-width="5"/>`;
  if(l.layers)for(let i=1;i<=l.layers;i++){const y=top+h*i/(l.layers+1);det+=`<path d="M${cx-w/2} ${y.toFixed(1)}Q${cx-w/4} ${(y+ry*.9+R0()*4).toFixed(1)} ${cx} ${(y+ry).toFixed(1)}T${cx+w/2} ${y.toFixed(1)}" stroke="#c99a5a" stroke-width="2" fill="none" opacity=".7"/>`}
  if(l.peel)det+=`<path d="M${cx+w*.05} ${top-ry*.2}Q${cx+w*.3} ${top-ry*1.6} ${cx+w*.46} ${top-ry*.9}" stroke="${shade(l.c1,-8)}" stroke-width="${7*z}" fill="none" stroke-linecap="round"/>`;
  if(l.soft)det+=`<path d="M${cx-w/2} ${top+8}L${cx-w/2} ${base-6}" stroke="#fff6" stroke-width="10"/>`}
 if(s.mix==='ched')for(let i=0;i<12;i++){const x=cx-w*.42+R0()*w*.84,y=top-ry*.6+R0()*(h*.9);det+=`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="7" height="4" rx="2" fill="#f0a020"/>`;if(i%2)det+=`<rect x="${(x+10).toFixed(1)}" y="${(y+6).toFixed(1)}" width="7" height="2" fill="#3f7a2c"/>`}
 if(s.mix==='pep')for(let i=0;i<22;i++){const x=cx-w*.44+R0()*w*.88,y=top-ry*.6+R0()*(h*.95);det+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="1.8" fill="#2b2016"/>`}
 if(s.ex.honey)det+=`<ellipse cx="${cx-w*.12}" cy="${top-ry*.25}" rx="${w*.22}" ry="${ry*.35}" fill="#fff" opacity=".35"/>`;
 return `<defs><radialGradient id="bg2" cx="45%" cy="30%" r="75%"><stop offset="0" stop-color="${shade(l.c1,12)}"/><stop offset="1" stop-color="${shade(l.c1,-14)}"/></radialGradient></defs>
 <ellipse cx="${cx}" cy="${base+10}" rx="${w*.62}" ry="14" fill="#0004"/><rect x="40" y="${base+12}" width="320" height="8" rx="4" fill="#ffffff" stroke="#2a1a10" stroke-width="3"/>${body}${det}`}
export function shade(hex,p){const n=parseInt(hex.slice(1),16),f=v=>Math.max(0,Math.min(255,Math.round(v+(p/100)*255)));return '#'+[f(n>>16),f(n>>8&255),f(n&255)].map(v=>v.toString(16).padStart(2,'0')).join('')}
export const DRAW={cookies:drawCookie,brownies:drawBrownie,muffins:drawMuffin,biscuits:drawBiscuit};
const K='stroke="#2a1a10" stroke-linejoin="round"';
const plate=(y)=>`<rect x="40" y="${y}" width="320" height="8" rx="4" fill="#ffffff" stroke="#2a1a10" stroke-width="3"/>`;
function drawPancakes(st,s,r){const l=st.look,z=r.sizes[s.size]?.rs||1,cx=200,w=l.w*z,h=l.h*z,n=l.n,base=330,R0=rng(4);let g=`<ellipse cx="${cx}" cy="${base+10}" rx="${w*.62}" ry="12" fill="#0004"/>`+plate(base+2);
 for(let i=0;i<n;i++){const y=base-i*(h+2),ww=w*(1-(R0()*.06)),x=cx-ww/2+(R0()-.5)*10;
  g+=`<rect x="${x.toFixed(1)}" y="${(y-h).toFixed(1)}" width="${ww.toFixed(1)}" height="${h.toFixed(1)}" rx="${Math.min(h/2,14)}" fill="${l.c1}" ${K} stroke-width="4"/><path d="M${(x+10).toFixed(1)} ${(y-h*.45).toFixed(1)}H${(x+ww-10).toFixed(1)}" stroke="${l.c2}" stroke-width="${Math.max(2,h*.18)}" stroke-linecap="round" opacity=".8"/>`;
  if(l.lace)for(let j=0;j<5;j++){const lx=x+R0()*ww;g+=`<circle cx="${lx.toFixed(1)}" cy="${(y-h/2).toFixed(1)}" r="2" fill="#2a1a10" opacity=".35"/>`}}
 const top=base-(n-1)*(h+2)-h,mc=r.mix[s.mix]?.c;
 if(mc)for(let i=0;i<7;i++){const x=cx-w*.35+R0()*w*.7;g+=`<circle cx="${x.toFixed(1)}" cy="${(top+4).toFixed(1)}" r="${6*z}" fill="${mc}" stroke="#2a1a10" stroke-width="2"/>`}
 g+=`<rect x="${cx-22}" y="${top-26}" width="44" height="26" rx="4" fill="#FFD23F" ${K} stroke-width="3.5"/><path d="M${cx-22} ${top-26}l8 -8h44l-8 8z" fill="#FFE68A" ${K} stroke-width="3"/>`;
 if(s.ex.syrup)g+=`<path d="M${cx-w*.32} ${top+2}Q${cx} ${top+12} ${cx+w*.32} ${top+2}L${cx+w*.36} ${top+40}Q${cx+w*.4} ${top+56} ${cx+w*.34} ${top+50}Z" fill="#a0521c" opacity=".85" ${K} stroke-width="2"/>`;
 return g}
function drawBanana(st,s,r){const l=st.look,cx=200,base=320,w=300,h=l.h,x0=cx-w/2,top=base-h,R0=rng(8);
 const dome=l.dome?36:18;let g=`<ellipse cx="${cx}" cy="${base+12}" rx="180" ry="14" fill="#0004"/>`+plate(base+6);
 g+=`<path d="M${x0} ${base}L${x0+8} ${top+20}Q${cx} ${top-dome} ${x0+w-8} ${top+20}L${x0+w} ${base}Z" fill="${l.c1}" ${K} stroke-width="5"/>`;
 g+=`<path d="M${x0+8} ${top+40}H${x0+w-8}" stroke="${l.c2}" stroke-width="5" opacity=".5"/>`;
 if(l.crack)g+=`<path d="M${cx-90} ${top+8}Q${cx} ${top-dome+16} ${cx+90} ${top+8}" stroke="${l.c2}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M${cx-90} ${top+8}Q${cx} ${top-dome+16} ${cx+90} ${top+8}" stroke="#2a1a10" stroke-width="2.5" fill="none" opacity=".6"/>`;
 g+=`<ellipse cx="${cx+40}" cy="${top-dome/2+4}" rx="34" ry="11" fill="#f6e7a8" ${K} stroke-width="3" transform="rotate(-8 ${cx+40} ${top})"/>`;
 const mc=r.mix[s.mix]?.c;if(mc||s.mix==='nuts'||s.mix==='pecan')for(let i=0;i<9;i++){const x=x0+30+R0()*(w-60),y=top+50+R0()*(h-70);g+=mc?`<path transform="translate(${x.toFixed(1)} ${y.toFixed(1)})" d="M-6 3Q0-9 6 3Z" fill="${mc}" stroke="#2a1a10" stroke-width="1.5"/>`:`<path transform="translate(${x.toFixed(1)} ${y.toFixed(1)})" d="M-8 0Q-6-7 0-5Q6-8 8 0Q4 6 0 3Q-4 7-8 0Z" fill="#a8763f" stroke="#2a1a10" stroke-width="1.5"/>`}
 if(s.ex.coarse)for(let i=0;i<16;i++){const t=R0(),x=x0+30+t*(w-60);g+=`<rect x="${x.toFixed(1)}" y="${(top+12-Math.sin(t*Math.PI)*dome*.7).toFixed(1)}" width="4" height="4" fill="#fffbe9" stroke="#2a1a10" stroke-width=".8"/>`}
 return g}
function drawScone(st,s,r){const l=st.look,z=r.sizes[s.size]?.rs||1,cx=200,base=320,w=l.w*z,h=l.h*z,R0=rng(12);let g=`<ellipse cx="${cx}" cy="${base+10}" rx="${w*.7}" ry="13" fill="#0004"/>`+plate(base+4);
 if(l.round){const ry=18*z;g+=`<path d="M${cx-w/2} ${base-h}L${cx-w/2} ${base}A${w/2} ${ry} 0 0 0 ${cx+w/2} ${base}L${cx+w/2} ${base-h}Z" fill="${l.c2}" ${K} stroke-width="5"/><ellipse cx="${cx}" cy="${base-h}" rx="${w/2}" ry="${ry}" fill="${l.c1}" ${K} stroke-width="5"/>`}
 else{const a=cx-w/2,b=cx+w/2,t=base-h;g+=`<path d="M${a} ${base}L${a+16} ${t+10}L${b-30} ${t-6}L${b} ${base-8}Z" fill="${l.c1}" ${K} stroke-width="5"/><path d="M${b-30} ${t-6}L${b+24} ${t+24}L${b+24} ${base}L${b} ${base-8}Z" fill="${l.c2}" ${K} stroke-width="5"/>`;
  if(!l.soft)for(let i=1;i<4;i++)g+=`<path d="M${a+10} ${base-h*i/4}H${b-6}" stroke="#2a1a10" stroke-width="2" opacity=".25"/>`}
 const mc=r.mix[s.mix]?.c;if(mc)for(let i=0;i<8;i++){const x=cx-w*.38+R0()*w*.7,y=base-h*.85+R0()*h*.7;g+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${5*z}" fill="${mc}" stroke="#2a1a10" stroke-width="1.5"/>`}
 if(s.mix==='lemon')for(let i=0;i<10;i++){const x=cx-w*.38+R0()*w*.7,y=base-h*.85+R0()*h*.7;g+=`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="6" height="2" fill="#f3d23a"/>`}
 if(s.ex.coarse)for(let i=0;i<20;i++){const x=cx-w*.4+R0()*w*.75;g+=`<rect x="${x.toFixed(1)}" y="${(base-h-4+R0()*10).toFixed(1)}" width="4" height="4" fill="#fffbe9" stroke="#2a1a10" stroke-width=".8"/>`}
 return g}
function drawPie(st,s,r){const l=st.look,cx=200,base=300,R0=rng(3);let g=`<ellipse cx="${cx}" cy="${base+30}" rx="170" ry="14" fill="#0004"/>`;
 g+=`<path d="M40 ${base-40}L80 ${base+20}H320L360 ${base-40}" fill="#cfe3f0" ${K} stroke-width="4" opacity=".9"/>`;
 g+=`<path d="M52 ${base-44}L88 ${base+10}H312L348 ${base-44}" fill="none" stroke="${l.c1}" stroke-width="22" stroke-linejoin="round"/><path d="M52 ${base-44}L88 ${base+10}H312L348 ${base-44}" fill="none" stroke="#2a1a10" stroke-width="3" opacity=".5"/>`;
 let crimp='';for(let i=0;i<10;i++){const x=46+i*31;crimp+=`<circle cx="${x+15}" cy="${base-52}" r="15" fill="${l.c1}" ${K} stroke-width="3.5"/>`}g+=crimp;
 const dbl=s.pan==='p9d';if(dbl)g+=`<path d="M60 ${base-56}Q200 ${base-120} 340 ${base-56}Z" fill="${l.c1}" ${K} stroke-width="4"/><path d="M180 ${base-80}l8 -14l8 14M210 ${base-84}l8 -14l8 14" stroke="#2a1a10" stroke-width="3" fill="none"/>`;
 const bx=110,by=base-180,bw=180,bh=70;g+=`<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="10" fill="#fff" ${K} stroke-width="3.5"/>`;
 g+=`<rect x="${bx+14}" y="${by+16}" width="${bw-28}" height="${bh-32}" rx="6" fill="${l.c1}" ${K} stroke-width="3"/>`;
 if(l.layers)for(let i=1;i<=l.layers;i++){const y=by+16+(bh-32)*i/(l.layers+1);g+=`<path d="M${bx+18} ${y.toFixed(1)}Q${bx+bw/2} ${(y+3*(R0()-.5)).toFixed(1)} ${bx+bw-18} ${y.toFixed(1)}" stroke="${l.c2}" stroke-width="2.5" fill="none"/>`}
 if(l.crumbly)for(let i=0;i<18;i++){g+=`<circle cx="${(bx+20+R0()*(bw-40)).toFixed(1)}" cy="${(by+20+R0()*(bh-40)).toFixed(1)}" r="${(1.5+R0()*2).toFixed(1)}" fill="${l.c2}"/>`}
 g+=`<text x="${cx}" y="${by-10}" text-anchor="middle" font-size="14" font-weight="700" fill="#fff" font-family="Nunito Sans,sans-serif">${l.layers?'flaky layers, up close':'tender crumb, up close'}</text>`;
 return g}
Object.assign(DRAW,{pancakes:drawPancakes,banana:drawBanana,scones:drawScone,pie:drawPie});
