// Flat 2D illustrations for each bake, returned as SVG markup built only from internal data.
/* eslint-disable */
import {RS} from './size.js';
function rng(s){return()=>(s=(s*16807)%2147483647,(s-1)/2147483646)}
function drawCookie(st,s,r){const l=st.look,rad=Math.min(146,l.r*RS(r,s)),R0=rng(7+rad|0),cx=200,cy=162,mc=r.mix[s.mix].c,cc=mc||'#3a1f12';
 let pts=[];for(let i=0;i<40;i++){const a=i/40*6.2832,q=rad*(1+(R0()-.5)*l.wob*2);pts.push([cx+Math.cos(a)*q,cy+Math.sin(a)*q])}
 let d='M'+((pts[0][0]+pts[39][0])/2).toFixed(1)+' '+((pts[0][1]+pts[39][1])/2).toFixed(1);
 pts.forEach((p,i)=>{const q=pts[(i+1)%40];d+=` Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${((p[0]+q[0])/2).toFixed(1)} ${((p[1]+q[1])/2).toFixed(1)}`});
 if(l.man){const u=rad/100,P=(x,y)=>`${(cx+x*u).toFixed(1)} ${(cy+y*u).toFixed(1)}`;
  d=`M${P(0,-96)} C${P(28,-96)} ${P(34,-62)} ${P(16,-48)} L${P(84,-34)} C${P(104,-30)} ${P(102,-6)} ${P(82,-6)} L${P(30,-10)} L${P(58,78)} C${P(64,98)} ${P(40,106)} ${P(30,88)} L${P(0,34)} L${P(-30,88)} C${P(-40,106)} ${P(-64,98)} ${P(-58,78)} L${P(-30,-10)} L${P(-82,-6)} C${P(-102,-6)} ${P(-104,-30)} ${P(-84,-34)} L${P(-16,-48)} C${P(-34,-62)} ${P(-28,-96)} ${P(0,-96)} Z`}
 let g='';
 if(l.man){const u=rad/100,X=x=>(cx+x*u).toFixed(1),Y=y=>(cy+y*u).toFixed(1),ice='#fffaf0';
  g+=`<circle cx="${X(-9)}" cy="${Y(-74)}" r="${(4*u).toFixed(1)}" fill="#2a1a10"/><circle cx="${X(9)}" cy="${Y(-74)}" r="${(4*u).toFixed(1)}" fill="#2a1a10"/><path d="M${X(-10)} ${Y(-62)} Q${X(0)} ${Y(-54)} ${X(10)} ${Y(-62)}" stroke="${ice}" stroke-width="${(4*u).toFixed(1)}" fill="none" stroke-linecap="round"/>`;
  for(const yy of [-26,0,26])g+=`<circle cx="${X(0)}" cy="${Y(yy)}" r="${(6*u).toFixed(1)}" fill="#c0392b" stroke="#2a1a10" stroke-width="2"/>`;
  for(const sx of [-1,1])g+=`<path d="M${X(sx*62)} ${Y(-28)} q${(sx*8*u).toFixed(1)} ${(6*u).toFixed(1)} 0 ${(12*u).toFixed(1)} q${(sx*8*u).toFixed(1)} ${(6*u).toFixed(1)} 0 ${(12*u).toFixed(1)}" stroke="${ice}" stroke-width="${(4*u).toFixed(1)}" fill="none" stroke-linecap="round"/><path d="M${X(sx*36)} ${Y(66)} q${(sx*8*u).toFixed(1)} ${(6*u).toFixed(1)} ${(sx*2*u).toFixed(1)} ${(12*u).toFixed(1)}" stroke="${ice}" stroke-width="${(4*u).toFixed(1)}" fill="none" stroke-linecap="round"/>`}
 if(l.kiss){const z=rad*.42;g+=`<path d="M${cx} ${(cy-z*1.15).toFixed(1)} C${(cx+z*.2).toFixed(1)} ${(cy-z*.5).toFixed(1)} ${(cx+z*1.05).toFixed(1)} ${(cy+z*.1).toFixed(1)} ${(cx+z*.85).toFixed(1)} ${(cy+z*.55).toFixed(1)} Q${cx} ${(cy+z*.85).toFixed(1)} ${(cx-z*.85).toFixed(1)} ${(cy+z*.55).toFixed(1)} C${(cx-z*1.05).toFixed(1)} ${(cy+z*.1).toFixed(1)} ${(cx-z*.2).toFixed(1)} ${(cy-z*.5).toFixed(1)} ${cx} ${(cy-z*1.15).toFixed(1)}Z" fill="${s.mix==='dark'?'#2a120a':'#4a2414'}" stroke="#2a1a10" stroke-width="4"/>${s.mix==='hug'?`<path d="M${(cx-z*.5).toFixed(1)} ${(cy+z*.3).toFixed(1)} Q${cx} ${(cy-z*.4).toFixed(1)} ${(cx+z*.5).toFixed(1)} ${(cy+z*.3).toFixed(1)}" stroke="#fff3dc" stroke-width="${(z*.18).toFixed(1)}" fill="none" stroke-linecap="round"/>`:''}<path d="M${(cx-z*.15).toFixed(1)} ${(cy-z*.6).toFixed(1)} Q${(cx-z*.45).toFixed(1)} ${(cy-z*.1).toFixed(1)} ${(cx-z*.5).toFixed(1)} ${(cy+z*.3).toFixed(1)}" stroke="#ffffff" stroke-width="5" opacity=".35" fill="none" stroke-linecap="round"/>`;
  for(let i=0;i<5;i++){const a=i/5*6.283+.4;g+=`<path d="M${(cx+Math.cos(a)*z*1.05).toFixed(1)} ${(cy+Math.sin(a)*z*1.05).toFixed(1)} l${(Math.cos(a)*z*.45).toFixed(1)} ${(Math.sin(a)*z*.45).toFixed(1)}" stroke="#2a1a10" stroke-width="3" stroke-linecap="round" opacity=".7"/>`}}
 if(l.icing||s.ex.frost)g+=`<path d="M${cx-rad*.74} ${cy}Q${cx-rad*.8} ${cy-rad*.78} ${cx} ${cy-rad*.76}Q${cx+rad*.82} ${cy-rad*.72} ${cx+rad*.74} ${cy}Q${cx+rad*.7} ${cy+rad*.76} ${cx} ${cy+rad*.74}Q${cx-rad*.76} ${cy+rad*.7} ${cx-rad*.74} ${cy}Z" fill="${l.icing||'#f6c4d6'}" stroke="#2a1a10" stroke-width="3.5"/>`;
 if(l.oats)for(let i=0;i<Math.round(rad/5);i++){const a=R0()*6.283,dd=Math.sqrt(R0())*rad*.85;g+=`<ellipse cx="${(cx+Math.cos(a)*dd).toFixed(1)}" cy="${(cy+Math.sin(a)*dd).toFixed(1)}" rx="7" ry="3.6" transform="rotate(${R0()*180|0} ${(cx+Math.cos(a)*dd).toFixed(1)} ${(cy+Math.sin(a)*dd).toFixed(1)})" fill="#f1dfb4" stroke="#2a1a10" stroke-width="1.4" opacity=".9"/>`}
 if(l.speck)for(let i=0;i<Math.round(rad*.5);i++){const a=R0()*6.283,dd=Math.sqrt(R0())*rad*.9;g+=`<circle cx="${(cx+Math.cos(a)*dd).toFixed(1)}" cy="${(cy+Math.sin(a)*dd).toFixed(1)}" r="${(1.2+R0()*1.6).toFixed(1)}" fill="${l.speck}" opacity=".8"/>`}
 if(l.lace)for(let i=0;i<Math.round(rad/4);i++){const a=R0()*6.283,dd=Math.sqrt(R0())*rad*.9;g+=`<circle cx="${(cx+Math.cos(a)*dd).toFixed(1)}" cy="${(cy+Math.sin(a)*dd).toFixed(1)}" r="${(1.5+R0()*3).toFixed(1)}" fill="#2a1a10" opacity=".3"/>`}
 if(l.fork)for(let k=0;k<2;k++)for(let i=-2;i<=2;i++){const o=i*rad*.13,ang=k?45:-45,x1=-rad*.55,x2=rad*.55;g+=`<path transform="translate(${cx} ${cy}) rotate(${ang})" d="M${x1.toFixed(1)} ${o.toFixed(1)}H${x2.toFixed(1)}" stroke="${l.c2}" stroke-width="4" stroke-linecap="round" opacity=".8"/>`}
 if(r.mix[s.mix].sprinkles){const pal=['#e4572e','#2e86de','#2ecc71','#f1c40f','#ff6fb5','#9b59b6'];for(let i=0;i<Math.round(rad*.32);i++){const a=R0()*6.283,dd=Math.sqrt(R0())*rad*.78;g+=`<rect x="${(cx+Math.cos(a)*dd).toFixed(1)}" y="${(cy+Math.sin(a)*dd).toFixed(1)}" width="9" height="3" rx="1.5" fill="${pal[i%6]}" transform="rotate(${R0()*180|0} ${(cx+Math.cos(a)*dd).toFixed(1)} ${(cy+Math.sin(a)*dd).toFixed(1)})"/>`}}
 const n=mc?Math.round(l.chips*rad/120):0;for(let i=0;i<n;i++){const a=R0()*6.283,dd=Math.sqrt(R0())*rad*.78,x=cx+Math.cos(a)*dd,y=cy+Math.sin(a)*dd,z=6+R0()*6;
  g+=`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${R0()*180|0})"><path d="M${-z} 1 Q${-z*.6} ${-z*.9} 0 ${-z*.8} Q${z*.9} ${-z*.5} ${z} 2 Q${z*.4} ${z*.9} ${-z*.3} ${z*.7}Z" fill="${cc}" stroke="#2a1a10" stroke-width="2"/><path d="M${-z*.4} ${-z*.4} Q0 ${-z*.65} ${z*.4} ${-z*.35}" stroke="#fff6" stroke-width="1.6" fill="none"/></g>`}
 if(s.ex.nuts)for(let i=0;i<6;i++){const a=R0()*6.283,dd=Math.sqrt(R0())*rad*.7;g+=`<path transform="translate(${(cx+Math.cos(a)*dd).toFixed(1)} ${(cy+Math.sin(a)*dd).toFixed(1)}) rotate(${R0()*180|0})" d="M-8 0Q-6-7 0-5Q6-8 8 0Q4 6 0 3Q-4 7-8 0Z" fill="#a8763f" stroke="#2a1a10" stroke-width="2"/>`}
 if(s.ex.flaky)for(let i=0;i<14;i++){const a=R0()*6.283,dd=Math.sqrt(R0())*rad*.8;g+=`<rect x="${(cx+Math.cos(a)*dd).toFixed(1)}" y="${(cy+Math.sin(a)*dd).toFixed(1)}" width="5" height="4" rx="1" fill="#fff" stroke="#2a1a10" stroke-width="1"/>`}
 if(l.crack)for(let i=0;i<6;i++){const a=R0()*6.283,x=cx+Math.cos(a)*rad*.35,y=cy+Math.sin(a)*rad*.35;g+=`<path d="M${x.toFixed(1)} ${y.toFixed(1)} q${(Math.cos(a)*20).toFixed(1)} ${(Math.sin(a)*8+6).toFixed(1)} ${(Math.cos(a)*38).toFixed(1)} ${(Math.sin(a)*34).toFixed(1)}" stroke="#2a1a10" stroke-width="3" fill="none" stroke-linecap="round" opacity=".55"/>`}
 const w=rad*1.9,h=l.h,b=372,a=cx-w/2,e=cx+w/2,k=Math.min(h,w/4);
 return `<defs><radialGradient id="cg" cx="45%" cy="40%" r="65%"><stop offset="0" stop-color="${l.c1}"/><stop offset=".75" stop-color="${l.c1}"/><stop offset="1" stop-color="${l.c2}"/></radialGradient><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${l.c1}"/><stop offset="1" stop-color="${l.c2}"/></linearGradient></defs>
 ${l.man?`<path d="${d}" transform="translate(6 12)" fill="#0005"/>`:`<ellipse cx="${cx+6}" cy="${cy+12}" rx="${rad}" ry="${rad*.96}" fill="#0005"/>`}<path d="${d}" fill="${l.c1}" stroke="#2a1a10" stroke-linejoin="round" stroke-width="5"/>${l.man?"":`<ellipse cx="${cx-rad*.28}" cy="${cy-rad*.32}" rx="${rad*.3}" ry="${rad*.16}" fill="#ffffff" opacity=".22" transform="rotate(-25 ${cx-rad*.28} ${cy-rad*.32})"/>`}${g}
 <rect x="40" y="${b}" width="320" height="8" rx="4" fill="#ffffff" stroke="#2a1a10" stroke-width="3"/><path d="M${a} ${b}Q${a} ${b-h} ${a+k} ${b-h}Q${cx} ${b-h-l.dome} ${e-k} ${b-h}Q${e} ${b-h} ${e} ${b}Z" fill="${l.c1}" stroke="#2a1a10" stroke-linejoin="round" stroke-width="4"/>${l.kiss?`<path d="M${cx-22} ${b-h-l.dome+6} Q${cx} ${b-h-l.dome-6} ${cx+22} ${b-h-l.dome+6} L${cx+4} ${b-h-l.dome-34} Q${cx} ${b-h-l.dome-40} ${cx-4} ${b-h-l.dome-34}Z" fill="${s.mix==='dark'?'#2a120a':'#4a2414'}" stroke="#2a1a10" stroke-width="3.5" stroke-linejoin="round"/>`:''}`}

function drawBrownie(st,s,r){const l=st.look,R0=rng(11),h=l.h,base=320,x0=70,x1=300,dx=50,dy=58,top=base-h;
 const sw=c=>s.sw.cocoa==='dutch'?shade(c,-14):c;const crumb=sw(l.crumb),tc=sw(l.top);
 let g='';for(let i=0;i<l.holes;i++){const x=x0+12+R0()*(x1-x0-24),y=top+10+R0()*(h-20),q=2+R0()*(l.holes>10?5:3);g+=`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${q.toFixed(1)}" ry="${(q*.7).toFixed(1)}" fill="#00000055"/>`}
 if(s.mix==='nuts')for(let i=0;i<5;i++){const x=x0+20+R0()*(x1-x0-40),y=top+12+R0()*(h-24);g+=`<path transform="translate(${x.toFixed(1)} ${y.toFixed(1)})" d="M-9 0Q-6-7 0-5Q6-8 9 0Q4 6 0 3Q-4 7-9 0Z" fill="#b3834c"/>`}
 if(s.mix==='chunks')for(let i=0;i<6;i++){const x=x0+16+R0()*(x1-x0-32),y=top+10+R0()*(h-22);g+=`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="13" height="9" rx="2" fill="#1c0d07"/><rect x="${(x+2).toFixed(1)}" y="${(y+1).toFixed(1)}" width="7" height="2" fill="#fff3"/>`}
 const bc=r.mix[s.mix]?.c;if(bc&&s.mix!=='nuts'&&s.mix!=='chunks')for(let i=0;i<8;i++){const x=x0+16+R0()*(x1-x0-32),y=top+10+R0()*(h-22);g+=`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="6" ry="4.5" fill="${bc}" stroke="#2a1a10" stroke-width="1.5"/>`}
 let cr='';if(l.cracks)for(let i=0;i<7;i++){const x=x0+30+R0()*(x1-x0-40),y=top-8-R0()*(dy-16);cr+=`<path d="M${(x+dx*(top-y)/dy*0).toFixed(1)} ${y.toFixed(1)} l${(14+R0()*16).toFixed(1)} ${(-4+R0()*8).toFixed(1)} l${(10+R0()*10).toFixed(1)} ${(-6+R0()*6).toFixed(1)}" stroke="#ffffff40" stroke-width="1.6" fill="none"/>`}
 let tf='';const tp=(t,u)=>[x0+dx*u+t*(x1-x0),top-dy*u];
 if(l.dimple)for(let i=0;i<14;i++){const [x,y]=tp(.08+R0()*.84,.15+R0()*.7);tf+=`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="7" ry="3.5" fill="${shade(tc,-22)}" stroke="#2a1a10" stroke-width="1.2" opacity=".85"/>`}
 if(l.prick)for(let i=1;i<6;i++)for(let j=1;j<4;j++){const [x,y]=tp(i/6,j/4);tf+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.2" fill="#2a1a10" opacity=".55"/>`}
 if(l.dimple&&r.mix[s.mix]?.c)for(let i=0;i<7;i++){const [x,y]=tp(.1+R0()*.8,.2+R0()*.6);tf+=`<circle cx="${x.toFixed(1)}" cy="${(y-3).toFixed(1)}" r="6" fill="${r.mix[s.mix].c}" stroke="#2a1a10" stroke-width="1.5"/>`}
 let fl='';if(s.ex.flaky)for(let i=0;i<12;i++){const t=R0(),u=R0();fl+=`<rect x="${(x0+dx*u+t*(x1-x0)).toFixed(1)}" y="${(top-dy*u).toFixed(1)}" width="4" height="3" fill="#fff"/>`}
 return `<defs><linearGradient id="bf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(crumb,12)}"/><stop offset="1" stop-color="${crumb}"/></linearGradient><linearGradient id="bt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${shade(tc,10+l.shine*30)}"/><stop offset=".5" stop-color="${tc}"/><stop offset="1" stop-color="${shade(tc,l.shine*20)}"/></linearGradient></defs>
 <ellipse cx="210" cy="${base+14}" rx="170" ry="16" fill="#0004"/><rect x="30" y="${base+8}" width="340" height="8" rx="4" fill="#ffffff" stroke="#2a1a10" stroke-width="3"/>
 <path d="M${x1} ${top}L${x1+dx} ${top-dy}L${x1+dx} ${base-dy}L${x1} ${base}Z" fill="${shade(crumb,-14)}" stroke="#2a1a10" stroke-linejoin="round" stroke-width="4"/>
 <path d="M${x0} ${top}L${x0+dx} ${top-dy}L${x1+dx} ${top-dy}L${x1} ${top}Z" fill="${tc}" stroke="#2a1a10" stroke-linejoin="round" stroke-width="4"/>${cr}${tf}${fl}
 <rect x="${x0}" y="${top}" width="${x1-x0}" height="${h}" fill="${crumb}" stroke="#2a1a10" stroke-linejoin="round" stroke-width="4"/>${g}<rect x="${x0}" y="${top}" width="${x1-x0}" height="6" fill="${shade(tc,8)}" stroke="#2a1a10" stroke-linejoin="round" stroke-width="3"/>`}

function drawMuffin(st,s,r){const l=st.look,z=RS(r,s),cx=200,R0=rng(5),ly=252,lw=170*z,lb=130*z,lh=105*z,w=l.w*z,dh=l.dh*z,yb=ly+lh;
 let pl='';for(let i=1;i<9;i++){const t=i/9,xt=cx-lw/2+lw*t,xb=cx-lb/2+lb*t;pl+=`<line x1="${xt.toFixed(1)}" y1="${ly}" x2="${xb.toFixed(1)}" y2="${yb.toFixed(1)}" stroke="#2a1a10" stroke-width="2" opacity=".35"/>`}
 const dome=`M${cx-w/2} ${ly}C${cx-w/2} ${ly-dh*.95} ${cx-w*.28} ${ly-dh} ${cx} ${ly-dh}C${cx+w*.28} ${ly-dh} ${cx+w/2} ${ly-dh*.95} ${cx+w/2} ${ly}Q${cx} ${ly+14} ${cx-w/2} ${ly}Z`;
 let g='';const mc=r.mix[s.mix].c;if(mc)for(let i=0;i<10;i++){const t=R0()*2-1,x=cx+t*w*.4,yy=Math.min(ly-10,ly-dh*(1-t*t)*.85+R0()*dh*.5+6);g+=s.mix==='blue'?`<circle cx="${x.toFixed(1)}" cy="${yy.toFixed(1)}" r="${7*z}" fill="${mc}" stroke="#2a1a10" stroke-width="2"/><circle cx="${(x-2).toFixed(1)}" cy="${(yy-2).toFixed(1)}" r="${2*z}" fill="#fff5"/>`:`<path transform="translate(${x.toFixed(1)} ${yy.toFixed(1)}) scale(${z})" d="M-6 3Q0-9 6 3Z" fill="${mc}"/>`}
 if(s.ex.coarse)for(let i=0;i<26;i++){const t=R0()*2-1,x=cx+t*w*.44,yy=ly-dh*(1-t*t)*.95+R0()*14;g+=`<rect x="${x.toFixed(1)}" y="${yy.toFixed(1)}" width="4" height="4" fill="#fffbe9" transform="rotate(30 ${x.toFixed(1)} ${yy.toFixed(1)})"/>`}
 const crack=l.crack?`<path d="M${cx-w*.18} ${ly-dh*.86}Q${cx} ${ly-dh*.98} ${cx+w*.2} ${ly-dh*.84}" stroke="${shade(l.c1,22)}" stroke-width="6" fill="none" stroke-linecap="round"/>`:'';
 return `<defs><radialGradient id="md" cx="45%" cy="25%" r="80%"><stop offset="0" stop-color="${shade(l.c1,10)}"/><stop offset=".6" stop-color="${l.c1}"/><stop offset="1" stop-color="${l.c2}"/></radialGradient></defs>
 <ellipse cx="${cx}" cy="${yb+6}" rx="${lb*.8}" ry="12" fill="#0004"/><path d="M${cx-lw/2} ${ly}L${cx+lw/2} ${ly}L${cx+lb/2} ${yb}L${cx-lb/2} ${yb}Z" fill="#ffffff" stroke="#2a1a10" stroke-linejoin="round" stroke-width="4"/>${pl}
 <path d="${dome}" fill="${l.c1}" stroke="#2a1a10" stroke-linejoin="round" stroke-width="5"/>${crack}${g}`}

function drawBiscuit(st,s,r){const l=st.look,z=RS(r,s),cx=200,R0=rng(9),w=l.w*z,h=l.h*z,base=320,top=base-h,ry=22*z;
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
export const DRAW={'chocolate-chip-cookies':drawCookie,brownies:drawBrownie,muffins:drawMuffin,biscuits:drawBiscuit};
const K='stroke="#2a1a10" stroke-linejoin="round"';
const plate=(y)=>`<rect x="40" y="${y}" width="320" height="8" rx="4" fill="#ffffff" stroke="#2a1a10" stroke-width="3"/>`;
function drawPancakes(st,s,r){const l=st.look,z=RS(r,s),cx=200,w=l.w*z,h=l.h*z,n=l.n,base=330,R0=rng(4);let g=`<ellipse cx="${cx}" cy="${base+10}" rx="${w*.62}" ry="12" fill="#0004"/>`+plate(base+2);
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
function drawScone(st,s,r){const l=st.look,z=RS(r,s),cx=200,base=320,w=l.w*z,h=l.h*z,R0=rng(12);let g=`<ellipse cx="${cx}" cy="${base+10}" rx="${w*.7}" ry="13" fill="#0004"/>`+plate(base+4);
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

/* ---- drawings for library expansion 2 ---- */
function drawCupcake(st,s,r){const l=st.look,z=RS(r,s),cx=200,ly=250,lw=165*z,lb=125*z,lh=100*z,w=l.w*z,dh=l.dh*z,R0=rng(21),mix=r.mix[s.mix]||{},c1=mix.bc||l.c1,c2=mix.bc?shade(mix.bc,-14):l.c2;
 let g=`<ellipse cx="${cx}" cy="${ly+lh+12}" rx="${lw*.62}" ry="12" fill="#0004"/>`;
 g+=`<path d="M${cx-lw/2} ${ly}L${cx-lb/2} ${ly+lh}H${cx+lb/2}L${cx+lw/2} ${ly}Z" fill="#f7a7c0" ${K} stroke-width="5"/>`;
 for(let i=1;i<8;i++){const t=i/8,xa=cx-lw/2+lw*t,xb=cx-lb/2+lb*t;g+=`<path d="M${xa.toFixed(1)} ${ly}L${xb.toFixed(1)} ${ly+lh}" stroke="#2a1a10" stroke-width="2" opacity=".35"/>`}
 g+=`<path d="M${cx-w/2} ${ly}Q${cx-w/2-6} ${ly-dh*.75} ${cx} ${ly-dh}Q${cx+w/2+6} ${ly-dh*.75} ${cx+w/2} ${ly}Z" fill="${c1}" ${K} stroke-width="5"/><path d="M${cx-w*.3} ${ly-dh*.62}Q${cx} ${ly-dh*.86} ${cx+w*.18} ${ly-dh*.7}" stroke="${shade(c1,18)}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
 if(s.ex.frost){const fw=w*.95;g+=`<path d="M${cx-fw/2} ${ly-dh*.35}Q${cx-fw/2} ${ly-dh-20*z} ${cx} ${ly-dh-14*z}Q${cx+fw/2} ${ly-dh-20*z} ${cx+fw/2} ${ly-dh*.35}Q${cx} ${ly-dh*.15} ${cx-fw/2} ${ly-dh*.35}Z" fill="#fff4e6" ${K} stroke-width="4.5"/><path d="M${cx-fw*.36} ${ly-dh-12*z}Q${cx} ${ly-dh-74*z} ${cx+fw*.36} ${ly-dh-12*z}Z" fill="#fff4e6" ${K} stroke-width="4.5"/><path d="M${cx-fw*.18} ${ly-dh-50*z}Q${cx} ${ly-dh-110*z} ${cx+fw*.18} ${ly-dh-50*z}Z" fill="#fff4e6" ${K} stroke-width="4"/>`}
 if(mix.sprinkles){const pal=['#e4572e','#2e86de','#2ecc71','#f1c40f','#ff6fb5'];for(let i=0;i<22;i++){const x=cx-w*.38+R0()*w*.76,y=ly-dh*.25-R0()*dh*(s.ex.frost?1.3:.6);g+=`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="9" height="3" rx="1.5" fill="${pal[i%5]}" transform="rotate(${R0()*180|0} ${x.toFixed(1)} ${y.toFixed(1)})"/>`}}
 if(s.mix==='lemon')for(let i=0;i<10;i++){const x=cx-w*.35+R0()*w*.7,y=ly-dh*.4-R0()*dh*.4;g+=`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="7" height="2" fill="#f3d23a"/>`}
 return g}
function drawWaffle(st,s,r){const l=st.look,z=RS(r,s),cx=200,cy=190,R0=rng(31),sz=(l.round?250:230)*z,d=l.depth*z,cells=l.round?6:5;
 let g=`<ellipse cx="${cx}" cy="${cy+sz/2+d+14}" rx="${sz*.6}" ry="14" fill="#0004"/>`+plate(cy+sz/2+d+6);
 const clip='wclip'+(l.round?1:0);
 if(l.round){g+=`<ellipse cx="${cx}" cy="${cy+d}" rx="${sz/2}" ry="${sz/2}" fill="${shade(l.c1,-16)}" ${K} stroke-width="5"/><defs><clipPath id="${clip}"><circle cx="${cx}" cy="${cy}" r="${sz/2}"/></clipPath></defs><circle cx="${cx}" cy="${cy}" r="${sz/2}" fill="${l.c1}" ${K} stroke-width="5"/>`}
 else{g+=`<rect x="${cx-sz/2}" y="${cy-sz/2+d}" width="${sz}" height="${sz}" rx="22" fill="${shade(l.c1,-16)}" ${K} stroke-width="5"/><defs><clipPath id="${clip}"><rect x="${cx-sz/2}" y="${cy-sz/2}" width="${sz}" height="${sz}" rx="22"/></clipPath></defs><rect x="${cx-sz/2}" y="${cy-sz/2}" width="${sz}" height="${sz}" rx="22" fill="${l.c1}" ${K} stroke-width="5"/>`}
 let grid='';const step=sz/cells;for(let i=0;i<cells;i++)for(let j=0;j<cells;j++){const x=cx-sz/2+i*step+step*.14,y=cy-sz/2+j*step+step*.14;grid+=`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(step*.72).toFixed(1)}" height="${(step*.72).toFixed(1)}" rx="5" fill="${shade(l.c1,-20)}" stroke="#2a1a10" stroke-width="2" opacity=".85"/><rect x="${(x+3).toFixed(1)}" y="${(y+3).toFixed(1)}" width="${(step*.3).toFixed(1)}" height="4" rx="2" fill="${l.c2}" opacity=".5"/>`}
 g+=`<g clip-path="url(#${clip})">${grid}</g>`;
 const mc=r.mix[s.mix]?.c;if(mc)for(let i=0;i<9;i++){const x=cx-sz*.32+R0()*sz*.64,y=cy-sz*.32+R0()*sz*.64;g+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${7*z}" fill="${mc}" stroke="#2a1a10" stroke-width="2"/>`}
 g+=`<rect x="${cx-24}" y="${cy-30}" width="48" height="28" rx="4" fill="#FFD23F" ${K} stroke-width="3.5"/><path d="M${cx-24} ${cy-30}l8 -8h48l-8 8z" fill="#FFE68A" ${K} stroke-width="3"/>`;
 if(s.ex.syrup)g+=`<path d="M${cx-sz*.3} ${cy-sz*.1}Q${cx-sz*.05} ${cy+sz*.05} ${cx+sz*.28} ${cy-sz*.12}Q${cx+sz*.3} ${cy+sz*.2} ${cx+sz*.1} ${cy+sz*.3}Q${cx-sz*.2} ${cy+sz*.2} ${cx-sz*.3} ${cy-sz*.1}Z" fill="#a0521c" opacity=".7" ${K} stroke-width="2"/>`;
 return g}
function drawRolls(st,s,r){const l=st.look,z=RS(r,s),cx=200,cy=185,R0=rng(41),rad=125*z;
 let g=`<ellipse cx="${cx+6}" cy="${cy+rad+16}" rx="${rad*1.05}" ry="16" fill="#0004"/>`+plate(cy+rad+8);
 if(l.tall)g+=`<ellipse cx="${cx}" cy="${cy+16}" rx="${rad}" ry="${rad*.98}" fill="${shade(l.c1,-18)}" ${K} stroke-width="5"/>`;
 g+=`<circle cx="${cx}" cy="${cy}" r="${rad}" fill="${l.c1}" ${K} stroke-width="5"/>`;
 let d='',turns=l.swirl,pts=120;for(let i=0;i<=pts;i++){const t=i/pts,a=t*turns*6.2832,rr=6+t*(rad-14);d+=(i?'L':'M')+(cx+Math.cos(a)*rr).toFixed(1)+' '+(cy+Math.sin(a)*rr).toFixed(1)}
 g+=`<path d="${d}" fill="none" stroke="${l.c2}" stroke-width="${(10*z).toFixed(1)}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#2a1a10" stroke-width="2" opacity=".35"/>`;
 if(l.gooey)g+=`<path d="M${cx-rad*.95} ${cy+rad*.3}Q${cx-rad*.9} ${cy+rad*.95} ${cx-rad*.2} ${cy+rad*1.02}L${cx-rad*.1} ${cy+rad*1.22}Q${cx+rad*.05} ${cy+rad*1.3} ${cx+rad*.1} ${cy+rad*1.08}Q${cx+rad*.8} ${cy+rad*.9} ${cx+rad*.95} ${cy+rad*.3}" fill="#9a4f1c" opacity=".55"/>`;
 if(s.mix==='pecan')for(let i=0;i<7;i++){const a=R0()*6.283,dd=R0()*rad*.7;g+=`<path transform="translate(${(cx+Math.cos(a)*dd).toFixed(1)} ${(cy+Math.sin(a)*dd).toFixed(1)}) rotate(${R0()*180|0})" d="M-9 0Q-6-7 0-5Q6-8 9 0Q4 6 0 3Q-4 7-9 0Z" fill="#8a5a2b" stroke="#2a1a10" stroke-width="1.6"/>`}
 if(l.glaze){let gl='';for(let i=0;i<5;i++){const y=cy-rad*.6+i*rad*.3;gl+=`<path d="M${(cx-rad*.75).toFixed(1)} ${y.toFixed(1)}Q${cx} ${(y-18+R0()*36).toFixed(1)} ${(cx+rad*.75).toFixed(1)} ${(y+R0()*10).toFixed(1)}" stroke="${l.glaze}" stroke-width="${(9*z).toFixed(1)}" fill="none" stroke-linecap="round" opacity=".95"/>`}g+=gl}
 return g}
function drawPizza(st,s,r){const l=st.look,z=RS(r,s),cx=200,cy=190,R0=rng(51);
 let g='';
 if(l.shape==='square'){const w=260,h=210,x=cx-w/2,y=cy-h/2;g+=`<rect x="${x+8}" y="${y+14}" width="${w}" height="${h}" rx="10" fill="#0004"/><rect x="${x-10}" y="${y-10}" width="${w+20}" height="${h+20}" rx="12" fill="#5d5d66" ${K} stroke-width="4"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${l.c1}" ${K} stroke-width="4"/><rect x="${x+10}" y="${y+10}" width="${w-20}" height="${h-20}" rx="6" fill="#c8402c" ${K} stroke-width="3"/>`;
  for(let i=0;i<18;i++){const px=x+20+R0()*(w-40),py=y+20+R0()*(h-40);g+=`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${(10+R0()*12).toFixed(1)}" fill="#fbe7a6" stroke="#2a1a10" stroke-width="1.5" opacity=".95"/>`}
  g+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="none" stroke="#7a3a12" stroke-width="7" opacity=".7"/>`;return g}
 const rad=150*z,rim=l.rim*z;
 g+=`<ellipse cx="${cx+6}" cy="${cy+12}" rx="${rad}" ry="${rad*.97}" fill="#0004"/><circle cx="${cx}" cy="${cy}" r="${rad}" fill="${l.c1}" ${K} stroke-width="5"/>`;
 if(rim>2)g+=`<circle cx="${cx}" cy="${cy}" r="${rad-rim*.5}" fill="none" stroke="${l.c2}" stroke-width="${(rim*.5).toFixed(1)}" opacity=".6"/>`;
 g+=`<circle cx="${cx}" cy="${cy}" r="${(rad-rim-4).toFixed(1)}" fill="#c8402c" ${K} stroke-width="3.5"/>`;
 const n=l.char?7:14;for(let i=0;i<n;i++){const a=R0()*6.283,dd=Math.sqrt(R0())*(rad-rim-24);g+=`<circle cx="${(cx+Math.cos(a)*dd).toFixed(1)}" cy="${(cy+Math.sin(a)*dd).toFixed(1)}" r="${(l.char?16+R0()*10:10+R0()*10).toFixed(1)}" fill="#fbf1d0" stroke="#2a1a10" stroke-width="1.5"/>`}
 if(l.char)for(let i=0;i<5;i++){const a=R0()*6.283,dd=Math.sqrt(R0())*(rad-rim-30);g+=`<path transform="translate(${(cx+Math.cos(a)*dd).toFixed(1)} ${(cy+Math.sin(a)*dd).toFixed(1)}) rotate(${R0()*180|0})" d="M0-9Q8-4 0 9Q-8-4 0-9Z" fill="#3c8a3a" stroke="#2a1a10" stroke-width="1.4"/>`}
 if(l.thin)for(let k=1;k<4;k++){const o=-rad+k*rad/2;g+=`<path d="M${cx+o} ${cy-Math.sqrt(rad*rad-o*o)+4}V${cy+Math.sqrt(rad*rad-o*o)-4}M${cx-Math.sqrt(rad*rad-o*o)+4} ${cy+o}H${cx+Math.sqrt(rad*rad-o*o)-4}" stroke="#2a1a10" stroke-width="2.5" opacity=".55"/>`}
 if(l.char)for(let i=0;i<16;i++){const a=R0()*6.283,dd=rad-rim*.45;g+=`<circle cx="${(cx+Math.cos(a)*dd).toFixed(1)}" cy="${(cy+Math.sin(a)*dd).toFixed(1)}" r="${(2.5+R0()*4).toFixed(1)}" fill="#2a1a10" opacity=".7"/>`}
 return g}
Object.assign(DRAW,{'sugar-cookies':drawCookie,'oatmeal-cookies':drawCookie,snickerdoodles:drawCookie,'peanut-butter-cookies':drawCookie,gingerbread:drawCookie,'peanut-butter-blossoms':drawCookie,blondies:drawBrownie,cornbread:drawBrownie,cupcakes:drawCupcake,waffles:drawWaffle,'cinnamon-rolls':drawRolls,'pizza-dough':drawPizza});

/* ---- drawings for library expansion 3 ---- */
function drawCroissant(st,s,r){const l=st.look,z=RS(r,s),cx=200,cy=200;
 let g=`<ellipse cx="${cx}" cy="${cy+92*z}" rx="${165*z}" ry="14" fill="#0004"/>`+plate(cy+84*z);
 const seg=(w,h,x,y,rot,col)=>`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot})"><path d="M${-w/2} ${h*.25}Q${-w/2} ${-h} 0 ${-h}Q${w/2} ${-h} ${w/2} ${h*.25}Q0 ${h*.55} ${-w/2} ${h*.25}Z" fill="${col}" ${K} stroke-width="4.5"/><path d="M${-w*.28} ${-h*.45}Q0 ${-h*.9} ${w*.26} ${-h*.5}" stroke="${l.flake}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".85"/></g>`;
 const parts=[[-146,22,58,34,-48,-14],[146,22,58,34,48,-14],[-102,4,82,56,-28,-6],[102,4,82,56,28,-6],[-52,-4,100,78,-14,0],[52,-4,100,78,14,0],[0,-12,112,92,0,8]];
 for(const [dx,dy,w,h,rot,sh] of parts)g+=seg(w*z,h*z,cx+dx*z,cy+dy*z+30*z,rot,shade(l.c1,sh));
 if(s.mix==='choc')g+=`<rect x="${cx-40*z}" y="${cy+36*z}" width="${80*z}" height="${12*z}" rx="4" fill="#2a140a" ${K} stroke-width="2.5"/>`;
 return g}
function drawBagel(st,s,r){const l=st.look,z=RS(r,s),cx=200,cy=190,R0=rng(61),ro=135*z,ri=34*z;
 let g=`<ellipse cx="${cx+6}" cy="${cy+ro+14}" rx="${ro}" ry="14" fill="#0004"/>`+plate(cy+ro+6);
 g+=`<circle cx="${cx}" cy="${cy}" r="${ro}" fill="${l.c1}" ${K} stroke-width="5"/><circle cx="${cx}" cy="${cy}" r="${ri}" fill="#fff8ec" ${K} stroke-width="4.5"/>`;
 g+=`<path d="M${cx-ro*.7} ${cy-ro*.45}Q${cx-ro*.2} ${cy-ro*.9} ${cx+ro*.45} ${cy-ro*.65}" stroke="${l.c2}" stroke-width="${12*z}" fill="none" stroke-linecap="round" opacity=".7"/>`;
 const top=s.mix==='everything'?['#2a1a10','#f4ecd8','#7a4a26','#e8d29b']:s.mix==='sesame'?['#f4e6c4','#eed9a6']:null;
 if(top)for(let i=0;i<70;i++){const a=R0()*6.283,dd=ri+8+R0()*(ro-ri-16);g+=`<ellipse cx="${(cx+Math.cos(a)*dd).toFixed(1)}" cy="${(cy+Math.sin(a)*dd).toFixed(1)}" rx="3.2" ry="1.8" transform="rotate(${R0()*180|0} ${(cx+Math.cos(a)*dd).toFixed(1)} ${(cy+Math.sin(a)*dd).toFixed(1)})" fill="${top[i%top.length]}" stroke="#2a1a10" stroke-width=".6"/>`}
 if(s.mix==='cinraisin')for(let i=0;i<10;i++){const a=R0()*6.283,dd=ri+14+R0()*(ro-ri-28);g+=`<ellipse cx="${(cx+Math.cos(a)*dd).toFixed(1)}" cy="${(cy+Math.sin(a)*dd).toFixed(1)}" rx="6" ry="4" fill="#4a1f2a" stroke="#2a1a10" stroke-width="1.4"/>`}
 for(let i=0;i<9;i++){const a=R0()*6.283,dd=ri+20+R0()*(ro-ri-40);g+=`<circle cx="${(cx+Math.cos(a)*dd).toFixed(1)}" cy="${(cy+Math.sin(a)*dd).toFixed(1)}" r="${(2+R0()*3).toFixed(1)}" fill="${shade(l.c1,-18)}" opacity=".6"/>`}
 return g}
function drawLoaf(st,s,r){const l=st.look,cx=165,base=300,w=230,h=110,R0=rng(71);
 let g=`<ellipse cx="210" cy="${base+14}" rx="170" ry="15" fill="#0004"/>`+plate(base+6);
 let top='';if(l.dome===3){top=`M${cx-w/2} ${base-h}Q${cx-w/2} ${base-h-60} ${cx-w/6} ${base-h-30}Q${cx} ${base-h-66} ${cx+w/6} ${base-h-30}Q${cx+w/2} ${base-h-60} ${cx+w/2} ${base-h}`}else{top=`M${cx-w/2} ${base-h}Q${cx-w/2} ${base-h-58} ${cx} ${base-h-58}Q${cx+w/2} ${base-h-58} ${cx+w/2} ${base-h}`}
 g+=`<path d="${top}L${cx+w/2} ${base}H${cx-w/2}Z" fill="${l.c1}" ${K} stroke-width="5"/>`;
 g+=`<path d="M${cx-w/2+14} ${base-h-20}Q${cx-30} ${base-h-50} ${cx+20} ${base-h-44}" stroke="${shade(l.c1,18)}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
 const sx=cx+w/2+30,sw=86;g+=`<path d="M${sx} ${base}V${base-h}Q${sx} ${base-h-50} ${sx+sw/2} ${base-h-50}Q${sx+sw} ${base-h-50} ${sx+sw} ${base-h}V${base}Z" fill="${l.c1}" ${K} stroke-width="4.5"/><path d="M${sx+8} ${base-6}V${base-h}Q${sx+8} ${base-h-40} ${sx+sw/2} ${base-h-40}Q${sx+sw-8} ${base-h-40} ${sx+sw-8} ${base-h}V${base-6}Z" fill="${l.c2}" stroke="#2a1a10" stroke-width="2"/>`;
 for(let i=0;i<16;i++){g+=`<circle cx="${(sx+16+R0()*(sw-32)).toFixed(1)}" cy="${(base-h-24+R0()*(h+10)).toFixed(1)}" r="${(1.5+R0()*2.5).toFixed(1)}" fill="${shade(l.c2,-16)}"/>`}
 if(s.mix==='cinswirl'){let d='';for(let i=0;i<=60;i++){const t=i/60,a=t*3*6.283,rr=4+t*28;d+=(i?'L':'M')+(sx+sw/2+Math.cos(a)*rr).toFixed(1)+' '+(base-h/2-10+Math.sin(a)*rr).toFixed(1)}g+=`<path d="${d}" stroke="#8f4f22" stroke-width="4" fill="none"/>`}
 if(s.mix==='seeds')for(let i=0;i<24;i++){const t=R0();g+=`<ellipse cx="${(cx-w/2+20+t*(w-40)).toFixed(1)}" cy="${(base-h-46+Math.abs(t-.5)*70+R0()*8).toFixed(1)}" rx="3" ry="1.7" fill="#f4e6c4" stroke="#2a1a10" stroke-width=".6"/>`}
 return g}
function drawDinnerRolls(st,s,r){const l=st.look,z=RS(r,s),R0=rng(81),n=3,rr=48*z,gap=l.soft?rr*1.78:rr*2.2,cx=200,cy=190;
 let g=`<ellipse cx="${cx+6}" cy="${cy+gap*1.5+26}" rx="${gap*1.9}" ry="16" fill="#0004"/>`;
 if(l.soft)g+=`<rect x="${cx-gap*1.5-14}" y="${cy-gap*1.5-14}" width="${gap*3+28}" height="${gap*3+28}" rx="14" fill="#7a7a84" ${K} stroke-width="4"/>`;else g+=plate(cy+gap*1.5+18);
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){const x=cx+(i-1)*gap,y=cy+(j-1)*gap;g+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(l.soft?rr*1.02:rr).toFixed(1)}" fill="${l.c1}" ${K} stroke-width="4"/><path d="M${(x-rr*.5).toFixed(1)} ${(y-rr*.35).toFixed(1)}Q${x.toFixed(1)} ${(y-rr*.8).toFixed(1)} ${(x+rr*.4).toFixed(1)} ${(y-rr*.45).toFixed(1)}" stroke="${l.c2}" stroke-width="${(7*z).toFixed(1)}" fill="none" stroke-linecap="round" opacity=".8"/>`;
  if(!l.soft)g+=`<path d="M${(x-rr*.45).toFixed(1)} ${(y+rr*.1).toFixed(1)}L${(x+rr*.45).toFixed(1)} ${(y-rr*.05).toFixed(1)}" stroke="${l.c2}" stroke-width="4" stroke-linecap="round"/>`;
  if(s.mix==='garlic')for(let k=0;k<4;k++)g+=`<circle cx="${(x-rr*.5+R0()*rr).toFixed(1)}" cy="${(y-rr*.5+R0()*rr).toFixed(1)}" r="2.2" fill="#3c7a3a"/>`}
 return g}
function drawCake(st,s,r){const l=st.look,cx=200,base=300,h=l.h,w=250,R0=rng(91),fr=s.ex.frost?l.frost:'#f3e6d0',lay=l.layers;
 let g=`<ellipse cx="200" cy="${base+14}" rx="170" ry="15" fill="#0004"/>`+plate(base+6);
 const x0=cx-w/2,x1=cx+w/2,top=base-h,lh=(h-10*(lay-1))/lay;
 g+=`<path d="M${x0} ${top}L${cx+20} ${top-56}L${x1+30} ${top-30}L${x1} ${top}Z" fill="${fr}" ${K} stroke-width="4.5"/>`;
 g+=`<path d="M${x1} ${top}L${x1+30} ${top-30}V${base-30}L${x1} ${base}Z" fill="${shade(fr,-8)}" ${K} stroke-width="4.5"/>`;
 g+=`<rect x="${x0}" y="${top}" width="${w}" height="${h}" fill="${fr}" ${K} stroke-width="4.5"/>`;
 for(let k=0;k<lay;k++){const y=top+6+k*(lh+10);g+=`<rect x="${x0+6}" y="${y.toFixed(1)}" width="${w-12}" height="${(lh-6).toFixed(1)}" rx="3" fill="${l.crumb}" stroke="#2a1a10" stroke-width="2"/>`;for(let i=0;i<14;i++)g+=`<circle cx="${(x0+14+R0()*(w-28)).toFixed(1)}" cy="${(y+6+R0()*(lh-18)).toFixed(1)}" r="${(1.5+R0()*2.5).toFixed(1)}" fill="${shade(l.crumb,-12)}"/>`}
 if(s.ex.frost)for(let i=0;i<6;i++){const x=x0+20+i*40;g+=`<path d="M${x} ${top-6}q10 -16 20 0" stroke="${shade(fr,14)}" stroke-width="4" fill="none" stroke-linecap="round"/>`}
 return g}
function drawCheesecake(st,s,r){const l=st.look,cx=200,base=300,h=l.h,w=260,R0=rng(95);
 let g=`<ellipse cx="200" cy="${base+14}" rx="170" ry="15" fill="#0004"/>`+plate(base+6);
 const x0=cx-w/2,x1=cx+w/2,top=base-h,cr=l.burnt?0:22;
 g+=`<path d="M${x0} ${top}L${cx-10} ${top-62}L${x1} ${top}Z" fill="${l.top}" ${K} stroke-width="4.5"/>`;
 g+=`<rect x="${x0}" y="${top}" width="${w}" height="${h-cr}" fill="${l.fill}" ${K} stroke-width="4.5"/>`;
 if(cr)g+=`<rect x="${x0}" y="${base-cr}" width="${w}" height="${cr}" fill="${l.crust}" ${K} stroke-width="4.5"/>`;
 if(l.burnt){g+=`<rect x="${x0}" y="${top}" width="${w}" height="14" fill="${l.top}" ${K} stroke-width="3"/><rect x="${x0}" y="${top}" width="10" height="${h}" fill="${l.top}"/><rect x="${x1-10}" y="${top}" width="10" height="${h}" fill="${l.top}"/>`}
 if(s.mix==='choc'){let d='';for(let i=0;i<5;i++){const y=top+20+i*(h-cr-30)/5;d+=`<path d="M${x0+20} ${y.toFixed(1)}Q${cx} ${(y-14+R0()*28).toFixed(1)} ${x1-20} ${(y+R0()*8).toFixed(1)}" stroke="${r.mix.choc.c}" stroke-width="5" fill="none" opacity=".8"/>`}g+=d}
 if(s.ex.berries)for(let i=0;i<7;i++){const x=x0+30+R0()*(w-90),y=top-10-R0()*40;g+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="9" fill="${i%2?'#3d3a7a':'#c8283c'}" ${K} stroke-width="2"/>`}
 return g}
Object.assign(DRAW,{croissants:drawCroissant,bagels:drawBagel,focaccia:drawBrownie,'sandwich-bread':drawLoaf,'dinner-rolls':drawDinnerRolls,'chocolate-cake':drawCake,cheesecake:drawCheesecake,shortbread:drawBrownie});

/* ---------- More holiday baking ---------- */
// A wedge of filled pie, side view: crust underneath and a crimped edge at the back, filling on top.
function drawPieSlice(st,s,r){const l=st.look,base=300,h=l.h,R0=rng(103);
 let g=`<ellipse cx="200" cy="${base+14}" rx="170" ry="15" fill="#0004"/>`+plate(base+6);
 const tip=[70,base-h*.55],bl=[90,base],br=[330,base],tr=[330,base-h],tl=[300,base-h-46];
 g+=`<path d="M${tip[0]} ${tip[1]}L${tl[0]} ${tl[1]}L${tr[0]+20} ${tr[1]-30}L${tr[0]} ${tr[1]}Z" fill="${l.top}" ${K} stroke-width="4.5"/>`;
 g+=`<path d="M${tip[0]} ${tip[1]}L${tr[0]} ${tr[1]}V${br[1]}H${bl[0]}Z" fill="${l.fill}" ${K} stroke-width="4.5"/>`;
 g+=`<path d="M${bl[0]} ${base}L${br[0]} ${base}V${base-16}L${bl[0]+6} ${base-14}Z" fill="${l.crust}" ${K} stroke-width="3.5"/>`;
 g+=`<path d="M${tr[0]} ${base}V${tr[1]-10}" stroke="${l.crust}" stroke-width="18" stroke-linecap="round"/><path d="M${tr[0]+9} ${base-2}V${tr[1]-10}" stroke="#2a1a10" stroke-width="3"/>`;
 for(let i=0;i<4;i++)g+=`<circle cx="${tr[0]+4}" cy="${(tr[1]-14+i*((h-4)/4)).toFixed(1)}" r="11" fill="${l.crust}" ${K} stroke-width="3"/>`;
 if(l.nuts){const n=s.mix==='chopped'?14:7;for(let i=0;i<n;i++){const t=(i+.5)/n,x=tip[0]+40+t*(tl[0]-tip[0]-30),y=tip[1]+(tl[1]-tip[1])*t*.9+6+R0()*8;
  if(s.mix==='chopped')g+=`<ellipse cx="${x.toFixed(1)}" cy="${(y-2).toFixed(1)}" rx="7" ry="4" fill="#5a2c10" ${K} stroke-width="1.5"/>`;
  else g+=`<g transform="translate(${x.toFixed(1)} ${(y-4).toFixed(1)}) rotate(${(-12+R0()*24).toFixed(0)})"><ellipse rx="15" ry="7" fill="#6a3412" ${K} stroke-width="2"/><path d="M-11 0H11M-6 -4l2 4M2 -4l2 4" stroke="#3a1a08" stroke-width="1.5"/></g>`}}
 if(l.choc)for(let i=0;i<6;i++)g+=`<rect x="${(110+R0()*190).toFixed(1)}" y="${(base-h*.7+R0()*h*.5).toFixed(1)}" width="9" height="7" rx="2" fill="#24100a"/>`;
 if(l.smooth)g+=`<path d="M${tip[0]+40} ${tip[1]-4}L${tl[0]-20} ${tl[1]+4}" stroke="${shade(l.top,12)}" stroke-width="5" stroke-linecap="round" opacity=".7"/>`;
 if(s.ex.cream)g+=`<path d="M170 ${base-h-28}q10 -26 26 -6q14 -24 28 0q16 -6 8 12q-30 10 -62 -6z" fill="#fffaf0" ${K} stroke-width="3.5"/>`;
 return g}
// Monkey bread: a ring of sticky balls, top view.
function drawMonkeyBread(st,s,r){const l=st.look,cx=200,cy=190,R0=rng(107);
 let g=`<ellipse cx="${cx+6}" cy="${cy+124}" rx="160" ry="14" fill="#0004"/><circle cx="${cx}" cy="${cy}" r="150" fill="#fff" ${K} stroke-width="3.5"/>`;
 g+=`<circle cx="${cx}" cy="${cy}" r="128" fill="${l.c2}" ${K} stroke-width="4"/><circle cx="${cx}" cy="${cy}" r="38" fill="#fff" ${K} stroke-width="4"/>`;
 const balls=[];for(const [rr,n] of [[108,18],[78,13],[56,9]])for(let i=0;i<n;i++){const a=i/n*6.283+rr*.01;balls.push([cx+Math.cos(a)*rr,cy+Math.sin(a)*rr*.96,rr>100?17:16])}
 balls.sort((a,b)=>a[1]-b[1]);
 for(const [x,y,b] of balls){g+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${b}" fill="${l.c1}" ${K} stroke-width="3"/><path d="M${(x-b*.5).toFixed(1)} ${(y-b*.3).toFixed(1)}q${b*.4} ${-b*.4} ${b*.9} ${-b*.1}" stroke="${shade(l.c1,16)}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  if(s.mix==='pecan'&&R0()<.35)g+=`<ellipse cx="${(x+4).toFixed(1)}" cy="${(y+5).toFixed(1)}" rx="7" ry="3.5" fill="#5a2c10" ${K} stroke-width="1.2"/>`}
 for(let i=0;i<10;i++){const a=R0()*6.283,rr=50+R0()*70;g+=`<path d="M${(cx+Math.cos(a)*rr).toFixed(1)} ${(cy+Math.sin(a)*rr).toFixed(1)}q4 8 0 14" stroke="${l.c2}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".85"/>`}
 if(s.ex.glaze){let d='';for(let i=0;i<=240;i++){const a=i/240*6.283,rr=84+Math.sin(a*11)*20;d+=(i?'L':'M')+(cx+Math.cos(a)*rr).toFixed(1)+' '+(cy+Math.sin(a)*rr).toFixed(1)}g+=`<path d="${d}" stroke="${l.glaze}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`}
 return g}
// Cranberry orange bread: the loaf drawing with cranberries in the slice and on the crust.
function drawCranLoaf(st,s,r){let g=drawLoaf(st,{...s,mix:'plain'},r);const R0=rng(109),cx=165,base=300,h=110,w=230,sx=cx+w/2+30,sw=86;
 for(let i=0;i<9;i++)g+=`<circle cx="${(sx+14+R0()*(sw-28)).toFixed(1)}" cy="${(base-h-20+R0()*(h+6)).toFixed(1)}" r="${(4+R0()*2).toFixed(1)}" fill="#b0213a" stroke="#2a1a10" stroke-width="1.2"/>`;
 for(let i=0;i<6;i++)g+=`<circle cx="${(cx-w/2+24+R0()*(w-48)).toFixed(1)}" cy="${(base-h-34+R0()*30).toFixed(1)}" r="5" fill="#a81e36" stroke="#2a1a10" stroke-width="1.5"/>`;
 if(s.mix==='pecan')for(let i=0;i<6;i++)g+=`<ellipse cx="${(sx+14+R0()*(sw-28)).toFixed(1)}" cy="${(base-h+R0()*h*.8).toFixed(1)}" rx="5" ry="3" fill="#6a3412"/>`;
 if(s.mix==='white')for(let i=0;i<7;i++)g+=`<rect x="${(sx+12+R0()*(sw-26)).toFixed(1)}" y="${(base-h+R0()*h*.8).toFixed(1)}" width="6" height="5" rx="1.5" fill="#fff6e0" stroke="#2a1a10" stroke-width=".8"/>`;
 if(s.ex.glaze){let d=`M${cx-w/2+6} ${base-h-30}`;for(let i=1;i<=8;i++){const x=cx-w/2+6+i*(w-12)/8;d+=`Q${(x-(w-12)/16).toFixed(1)} ${base-h-(i%2?6:40)} ${x.toFixed(1)} ${base-h-30}`}g+=`<path d="${d}" stroke="#fff8ea" stroke-width="7" fill="none" stroke-linecap="round"/>`}
 return g}
// Yule log: a ganache-covered roll with bark lines and a cut end showing the spiral.
function drawYuleLog(st,s,r){const l=st.look,base=290,R0=rng(113),x0=60,x1=300,rad=58,cy=base-rad;
 let g=`<ellipse cx="200" cy="${base+20}" rx="175" ry="15" fill="#0004"/>`+plate(base+12);
 g+=`<rect x="${x0}" y="${cy-rad}" width="${x1-x0}" height="${rad*2}" rx="${rad}" fill="${l.bark}" ${K} stroke-width="5"/>`;
 g+=`<path d="M170 ${cy-rad}q-6 -30 18 -44h26q18 14 6 44" fill="${l.bark}" ${K} stroke-width="4.5"/><ellipse cx="200" cy="${cy-rad-44}" rx="14" ry="7" fill="${l.crumb}" ${K} stroke-width="3"/>`;
 for(let i=0;i<7;i++){const y=cy-rad+16+i*14+R0()*4;g+=`<path d="M${x0+30+R0()*30} ${y.toFixed(1)}Q${160+R0()*40} ${(y+R0()*8-4).toFixed(1)} ${x1-50-R0()*30} ${y.toFixed(1)}" stroke="${shade(l.bark,14)}" stroke-width="3" fill="none" stroke-linecap="round"/>`}
 const ex=x1+4;g+=`<ellipse cx="${ex}" cy="${cy}" rx="${rad*.62}" ry="${rad}" fill="${l.bark}" ${K} stroke-width="5"/><ellipse cx="${ex}" cy="${cy}" rx="${rad*.52}" ry="${rad*.86}" fill="${l.crumb}" ${K} stroke-width="2.5"/>`;
 const fc=s.mix==='mocha'?'#e8cfa8':s.mix==='mint'?'#e4f4e8':l.cream;let d='';for(let i=0;i<=80;i++){const t=i/80,a=t*3*6.283,k=4+t*(rad*.78);d+=(i?'L':'M')+(ex+Math.cos(a)*k*.6).toFixed(1)+' '+(cy+Math.sin(a)*k).toFixed(1)}
 g+=`<path d="${d}" stroke="${fc}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
 g+=`<g transform="translate(110 ${cy-rad-4})"><path d="M0 0q-14 -18 -2 -30q8 10 2 30z" fill="#3c7a3a" ${K} stroke-width="2.5"/><path d="M4 0q18 -14 28 -2q-14 8 -28 2z" fill="#3c7a3a" ${K} stroke-width="2.5"/><circle cx="4" cy="2" r="5" fill="#c8283c" ${K} stroke-width="2"/><circle cx="12" cy="4" r="5" fill="#c8283c" ${K} stroke-width="2"/></g>`;
 if(s.ex.dust)for(let i=0;i<40;i++)g+=`<circle cx="${(x0+20+R0()*(x1-x0)).toFixed(1)}" cy="${(cy-rad+R0()*rad*.9).toFixed(1)}" r="${(1+R0()*1.6).toFixed(1)}" fill="#fff"/>`;
 return g}
Object.assign(DRAW,{'pecan-pie':drawPieSlice,'pumpkin-pie':drawPieSlice,'monkey-bread':drawMonkeyBread,'cranberry-orange-bread':drawCranLoaf,'pumpkin-bread':drawLoaf,'yule-log':drawYuleLog});

/* ---------- Library expansion to 50 ---------- */
// Pie slice extras: apple slices in the filling, a crumb top, and quiche fillings.
function drawPieSlice2(st,s,r){let g=drawPieSlice(st,s,r);const l=st.look,base=300,h=l.h,R0=rng(117);
 if(l.apple)for(let i=0;i<6;i++){const x=110+i*34+R0()*8,y=base-h*.25-R0()*h*.45;g+=`<path d="M${x.toFixed(1)} ${y.toFixed(1)}q14 -10 28 0" stroke="${shade(l.fill,-16)}" stroke-width="4" fill="none" stroke-linecap="round"/>`}
 if(l.crumb)for(let i=0;i<16;i++){const t=(i+.5)/16,x=80+t*215,y=base-h*.55-t*(h*.45+46)+8+R0()*6;g+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(6+R0()*5).toFixed(1)}" fill="${shade(l.top,R0()*16-8)}" ${K} stroke-width="2"/>`}
 const fl={lorraine:['#b5452c','#f6e7b0'],spinach:['#3c7a3a','#fffaf0'],broccoli:['#4f8f3a','#f0a020']}[s.mix];
 if(fl)for(let i=0;i<14;i++){const x=110+R0()*190,y=base-h*.85+R0()*h*.65;g+=`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(6+R0()*5).toFixed(1)}" height="5" rx="2" fill="${fl[i%2]}"/>`}
 if(s.ex.chives)for(let i=0;i<10;i++){const x=120+R0()*160,y=base-h-20-R0()*24;g+=`<path d="M${x.toFixed(1)} ${y.toFixed(1)}l6 -2" stroke="#3c8a3a" stroke-width="3" stroke-linecap="round"/>`}
 return g}
// Lemon bars: a square bar with a shortbread base and a thick curd layer, dusted on request.
function drawBars(st,s,r){const l=st.look,R0=rng(121),base=320,x0=70,x1=300,dx=50,dy=58,ch=l.ch,fh=l.fh,top=base-ch-fh;
 let g=`<ellipse cx="210" cy="${base+14}" rx="170" ry="16" fill="#0004"/>${plate(base+8)}`;
 g+=`<path d="M${x1} ${top}L${x1+dx} ${top-dy}L${x1+dx} ${base-dy}L${x1} ${base}Z" fill="${shade(l.fill,-12)}" ${K} stroke-width="4"/>`;
 g+=`<path d="M${x1} ${base-ch}L${x1+dx} ${base-ch-dy}L${x1+dx} ${base-dy}L${x1} ${base}Z" fill="${shade(l.crust,-12)}" ${K} stroke-width="3"/>`;
 g+=`<path d="M${x0} ${top}L${x0+dx} ${top-dy}L${x1+dx} ${top-dy}L${x1} ${top}Z" fill="${l.top}" ${K} stroke-width="4"/>`;
 g+=`<rect x="${x0}" y="${top}" width="${x1-x0}" height="${fh}" fill="${l.fill}" ${K} stroke-width="4"/><rect x="${x0}" y="${base-ch}" width="${x1-x0}" height="${ch}" fill="${l.crust}" ${K} stroke-width="4"/>`;
 for(let i=0;i<14;i++)g+=`<circle cx="${(x0+10+R0()*(x1-x0-20)).toFixed(1)}" cy="${(base-ch+6+R0()*(ch-12)).toFixed(1)}" r="${(1.2+R0()*1.8).toFixed(1)}" fill="${shade(l.crust,-20)}"/>`;
 if(s.mix==='lime')g+=`<path d="M${x0+20} ${top-20}h150" stroke="#9cc24a" stroke-width="3" opacity=".6"/>`;
 if(s.ex.dust)for(let i=0;i<60;i++){const t=R0(),u=R0();g+=`<circle cx="${(x0+dx*u+t*(x1-x0)).toFixed(1)}" cy="${(top-dy*u).toFixed(1)}" r="${(1+R0()*1.5).toFixed(1)}" fill="#fff"/>`}
 return g}
// Apple crisp: a scoop on a plate, fruit underneath and a crumbly topping, optional cream.
function drawCrisp(st,s,r){const l=st.look,R0=rng(127),cx=200,base=300,th=l.th,fh=70,top=base-fh-th;
 let g=`<ellipse cx="200" cy="${base+14}" rx="170" ry="15" fill="#0004"/>${plate(base+6)}`;
 g+=`<path d="M${cx-130} ${base}Q${cx-140} ${base-fh} ${cx-100} ${base-fh}H${cx+100}Q${cx+140} ${base-fh} ${cx+130} ${base}Z" fill="${l.fill}" ${K} stroke-width="4.5"/>`;
 for(let i=0;i<7;i++){const x=cx-100+i*32,y=base-fh*.55+R0()*20;g+=`<path d="M${x.toFixed(1)} ${y.toFixed(1)}q14 -12 28 0" stroke="${shade(l.fill,-18)}" stroke-width="4" fill="none" stroke-linecap="round"/>`}
 if(s.mix==='berry')for(let i=0;i<7;i++)g+=`<circle cx="${(cx-100+R0()*200).toFixed(1)}" cy="${(base-fh*.6+R0()*fh*.45).toFixed(1)}" r="7" fill="#3d3a7a" ${K} stroke-width="2"/>`;
 let d=`M${cx-112} ${base-fh+4}`;for(let i=0;i<=14;i++){const x=cx-112+i*16,y=top+Math.sin(i/14*Math.PI)*-10+R0()*(l.clumps?18:9);d+=` Q${(x-8).toFixed(1)} ${(y-8).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`}d+=` L${cx+112} ${base-fh+4}Z`;
 g+=`<path d="${d}" fill="${l.top}" ${K} stroke-width="4.5"/>`;
 for(let i=0;i<(l.clumps?12:18);i++){const x=cx-100+R0()*200,y=top+8+R0()*(th-10);g+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(l.clumps?6+R0()*6:2+R0()*3).toFixed(1)}" fill="${shade(l.top,(R0()*24-12)|0)}"${l.clumps?' stroke="#2a1a10" stroke-width="1.5"':''}/>`}
 if(l.oats)for(let i=0;i<12;i++){const x=cx-100+R0()*200,y=top+6+R0()*(th-8);g+=`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="6" ry="3" transform="rotate(${R0()*180|0} ${x.toFixed(1)} ${y.toFixed(1)})" fill="#f1dcae" stroke="#2a1a10" stroke-width="1"/>`}
 if(s.mix==='pecan')for(let i=0;i<6;i++){const x=cx-90+R0()*180,y=top+6+R0()*(th-12);g+=`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="8" ry="4" fill="#6a3412" ${K} stroke-width="1.5"/>`}
 if(s.ex.cream)g+=`<path d="M${cx+20} ${top-6}q10 -30 30 -8q16 -26 32 2q14 2 4 14q-34 10 -66 -8z" fill="#fffaf0" ${K} stroke-width="3.5"/>`;
 return g}
// Soft pretzel: the twisted rope with salt or toppings.
function drawPretzel(st,s,r){const l=st.look,z=RS(r,s),cx=200,cy=185,R0=rng(131),w=24*z;
 const P=(x,y)=>`${(cx+x*z).toFixed(1)} ${(cy+y*z).toFixed(1)}`;
 const d=`M${P(-118,10)} C${P(-150,-90)} ${P(-30,-120)} ${P(0,-30)} C${P(30,-120)} ${P(150,-90)} ${P(118,10)} C${P(100,90)} ${P(20,70)} ${P(-40,10)} M${P(40,10)} C${P(-20,70)} ${P(-100,90)} ${P(-118,10)} M${P(-40,10)} L${P(-70,96)} M${P(40,10)} L${P(70,96)}`;
 let g=`<ellipse cx="${cx}" cy="${(cy+112*z).toFixed(1)}" rx="${(150*z).toFixed(1)}" ry="14" fill="#0004"/>`+plate(cy+104*z);
 g+=`<path d="${d}" fill="none" stroke="#2a1a10" stroke-width="${(w+9).toFixed(1)}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${l.c1}" stroke-width="${w.toFixed(1)}" stroke-linecap="round" stroke-linejoin="round"/>`;
 g+=`<path d="M${P(-110,-20)} C${P(-120,-80)} ${P(-50,-100)} ${P(-14,-50)}" fill="none" stroke="${shade(l.c1,16)}" stroke-width="${(w*.25).toFixed(1)}" stroke-linecap="round" opacity=".7"/>`;
 const pts=[[-110,-30],[-80,-80],[-30,-70],[30,-70],[80,-80],[110,-30],[90,40],[40,40],[-40,40],[-90,40],[-60,80],[60,80],[0,-20]];
 const top=s.mix==='everything'?['#2a1a10','#f4ecd8','#7a4a26']:s.mix==='cinnamon'?['#c08a4a','#f3e2c0']:['#ffffff'];
 for(let i=0;i<46;i++){const p=pts[i%pts.length],x=cx+(p[0]+R0()*20-10)*z,y=cy+(p[1]+R0()*14-7)*z;g+=`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(4*z).toFixed(1)}" height="${(3.4*z).toFixed(1)}" rx="1" fill="${top[i%top.length]}" stroke="#2a1a10" stroke-width=".7"/>`}
 if(l.shine)g+=`<path d="M${P(30,-90)} C${P(70,-110)} ${P(110,-80)} ${P(116,-30)}" fill="none" stroke="#fff" stroke-width="${(w*.18).toFixed(1)}" stroke-linecap="round" opacity=".45"/>`;
 return g}
Object.assign(DRAW,{'lemon-bars':drawBars,'carrot-cake':drawCake,'apple-pie':drawPieSlice2,'apple-crisp':drawCrisp,'soft-pretzels':drawPretzel,quiche:drawPieSlice2});
// Crinkle cookies: the cookie drawing, then white powdered-sugar plates split by dark cracks.
function drawCrinkle(st,s,r){let g=drawCookie(st,s,r);const l=st.look,rad=Math.min(146,l.r*RS(r,s)),cx=200,cy=162,R0=rng(137);
 for(let i=0;i<22;i++){const a=R0()*6.283,dd=Math.sqrt(R0())*rad*.78,x=cx+Math.cos(a)*dd,y=cy+Math.sin(a)*dd,w=rad*(.16+R0()*.14),h=w*(.55+R0()*.3);
  g+=`<path transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${R0()*180|0})" d="M${(-w).toFixed(1)} 0Q${(-w*.6).toFixed(1)} ${(-h).toFixed(1)} 0 ${(-h*.9).toFixed(1)}Q${(w*.8).toFixed(1)} ${(-h*.8).toFixed(1)} ${w.toFixed(1)} 0Q${(w*.5).toFixed(1)} ${h.toFixed(1)} 0 ${(h*.8).toFixed(1)}Q${(-w*.7).toFixed(1)} ${(h*.9).toFixed(1)} ${(-w).toFixed(1)} 0Z" fill="#fbf6ee" opacity=".93"/>`}
 return g}
// Biscotti: three long, slanted slices leaning on each other.
function drawBiscotti(st,s,r){const l=st.look,R0=rng(139),base=300;let g=`<ellipse cx="200" cy="${base+14}" rx="170" ry="15" fill="#0004"/>`+plate(base+6);
 const nut=s.mix==='almond'?['#c58a4a','#f1dcae']:s.mix==='pistachio'?['#8db04a','#a8213a']:['#2a140a','#3a1f12'];
 for(let k=0;k<3;k++){const x=70+k*80,w=64,h=150-k*4,top=base-h;
  g+=`<g transform="rotate(${-8+k*8} ${x+w/2} ${base})"><path d="M${x} ${base}L${x+6} ${top+12}Q${x+w/2} ${top-10} ${x+w-6} ${top+12}L${x+w} ${base}Z" fill="${l.c1}" ${K} stroke-width="4.5"/><path d="M${x+6} ${top+12}Q${x+w/2} ${top-10} ${x+w-6} ${top+12}" stroke="${l.c2}" stroke-width="8" fill="none" stroke-linecap="round"/>`;
  for(let i=0;i<5;i++){const nx=x+12+R0()*(w-24),ny=top+30+R0()*(h-50);g+=`<ellipse cx="${nx.toFixed(1)}" cy="${ny.toFixed(1)}" rx="7" ry="4.5" fill="${nut[i%2]}" stroke="#2a1a10" stroke-width="1.5"/>`}
  for(let i=0;i<10;i++)g+=`<circle cx="${(x+8+R0()*(w-16)).toFixed(1)}" cy="${(top+20+R0()*(h-30)).toFixed(1)}" r="${(1.2+R0()*1.6).toFixed(1)}" fill="${shade(l.c1,-18)}"/>`;
  if(s.ex.dip)g+=`<path d="M${x+2} ${base-40}H${x+w-2}V${base}H${x}Z" fill="#2a140a" ${K} stroke-width="3"/>`;
  g+='</g>'}
 return g}
// Coffee cake: the square-slice drawing with streusel clumps heaped on top.
function drawCoffeeCake(st,s,r){let g=drawBrownie(st,{...s,mix:'none',ex:{}},r);const l=st.look,R0=rng(149),base=320,x0=70,x1=300,dx=50,dy=58,top=base-l.h,n=l.streusel>1?44:28,big=l.streusel>1?11:7;
 for(let i=0;i<n;i++){const t=R0(),u=R0(),x=x0+dx*u+t*(x1-x0),y=top-dy*u-2;g+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(big*.6+R0()*big*.7).toFixed(1)}" fill="${shade(l.top,(R0()*22-11)|0)}" stroke="#2a1a10" stroke-width="1.4"/>`}
 for(let i=0;i<(l.streusel>1?10:6);i++){const x=x0+8+R0()*(x1-x0-16),y=top-4-R0()*8;g+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(big*.7+R0()*big*.5).toFixed(1)}" fill="${shade(l.top,(R0()*20-10)|0)}" stroke="#2a1a10" stroke-width="1.4"/>`}
 if(s.mix==='blue')for(let i=0;i<6;i++)g+=`<circle cx="${(x0+14+R0()*(x1-x0-28)).toFixed(1)}" cy="${(top+12+R0()*(l.h-24)).toFixed(1)}" r="6" fill="#3d3a7a" stroke="#2a1a10" stroke-width="1.5"/>`;
 if(s.ex.glaze)g+=`<path d="M${x0+30} ${top-24}q40 -14 80 0t80 0t60 -6" stroke="#fffaf0" stroke-width="5" fill="none" stroke-linecap="round"/>`;
 return g}
// Pound cake: the loaf, with a lemon glaze drip on request.
function drawPound(st,s,r){let g=drawLoaf(st,{...s,mix:'plain'},r);const cx=165,base=300,w=230,h=110;
 g+=`<path d="M${cx-60} ${base-h-50}Q${cx} ${base-h-68} ${cx+60} ${base-h-50}" stroke="${shade(st.look.c1,-22)}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
 if(s.ex.glaze){let d=`M${cx-w/2+8} ${base-h-26}`;for(let i=1;i<=8;i++){const x=cx-w/2+8+i*(w-16)/8;d+=`Q${(x-(w-16)/16).toFixed(1)} ${base-h-(i%2?2:44)} ${x.toFixed(1)} ${base-h-26}`}g+=`<path d="${d}" stroke="#fffaf0" stroke-width="7" fill="none" stroke-linecap="round"/>`}
 if(s.mix==='lemon')for(let i=0;i<6;i++)g+=`<rect x="${cx+w/2+44+i*9}" y="${base-h+20+(i%3)*24}" width="6" height="2" fill="#f3d23a"/>`;
 return g}
// Cobbler: the crisp drawing with round biscuit cobbles when the style has them.
function drawCobbler(st,s,r){const l=st.look;if(!l.biscuit){return drawCrisp({...st,look:{...l,oats:0}},{...s,mix:'none',ex:{}},r)+sugar(st,s)}
 const R0=rng(151),cx=200,base=300,fh=70;let g=`<ellipse cx="200" cy="${base+14}" rx="170" ry="15" fill="#0004"/>${plate(base+6)}`;
 g+=`<path d="M${cx-130} ${base}Q${cx-140} ${base-fh} ${cx-100} ${base-fh}H${cx+100}Q${cx+140} ${base-fh} ${cx+130} ${base}Z" fill="${l.fill}" ${K} stroke-width="4.5"/>`;
 for(let i=0;i<9;i++)g+=`<circle cx="${(cx-110+R0()*220).toFixed(1)}" cy="${(base-fh*.5+R0()*fh*.4).toFixed(1)}" r="${(6+R0()*3).toFixed(1)}" fill="${shade(l.fill,(R0()*30-10)|0)}" ${K} stroke-width="1.5"/>`;
 for(const [x,w] of [[-80,70],[0,80],[80,70]]){const y=base-fh-4;g+=`<path d="M${cx+x-w/2} ${y+10}Q${cx+x-w/2-4} ${y-l.th} ${cx+x} ${y-l.th-6}Q${cx+x+w/2+4} ${y-l.th} ${cx+x+w/2} ${y+10}Z" fill="${l.top}" ${K} stroke-width="4"/>`;
  for(let i=0;i<4;i++)g+=`<circle cx="${(cx+x-w*.3+R0()*w*.6).toFixed(1)}" cy="${(y-l.th*.6+R0()*l.th*.5).toFixed(1)}" r="${(3+R0()*4).toFixed(1)}" fill="${shade(l.top,-14)}"/>`}
 return g+sugar(st,s)}
const sugar=(st,s)=>{if(!s.ex.sugar)return'';const R0=rng(157);let g='';for(let i=0;i<30;i++)g+=`<rect x="${(90+R0()*220).toFixed(1)}" y="${(170+R0()*50).toFixed(1)}" width="4" height="4" fill="#fffbe9" stroke="#2a1a10" stroke-width=".7"/>`;return g};
Object.assign(DRAW,{'crinkle-cookies':drawCrinkle,biscotti:drawBiscotti,'vanilla-cake':drawCake,'pound-cake':drawPound,cobbler:drawCobbler,'coffee-cake':drawCoffeeCake});
// Dutch baby: a skillet seen from a low angle, with the puffed, ruffled walls standing above the rim.
function drawDutchBaby(st,s,r){const l=st.look,R0=rng(163),cx=190,base=300,w=280,ph=46,h=60+50*l.h;
 let g=`<ellipse cx="200" cy="${base+16}" rx="180" ry="16" fill="#0004"/>`;
 g+=`<rect x="${cx+w/2-6}" y="${base-ph+8}" width="70" height="16" rx="8" fill="#2f2f33" ${K} stroke-width="4"/>`;
 g+=`<path d="M${cx-w/2} ${base-ph}L${cx-w/2+14} ${base}H${cx+w/2-14}L${cx+w/2} ${base-ph}Z" fill="#3a3a40" ${K} stroke-width="4.5"/>`;
 let d=`M${cx-w/2+8} ${base-ph}`;const n=9;for(let i=0;i<n;i++){const x0=cx-w/2+8+i*(w-16)/n,x1=x0+(w-16)/n,pk=base-ph-h*(.7+R0()*.35)*(i===0||i===n-1?1:.85+(Math.abs(i-n/2)/n));d+=`Q${(x0+(x1-x0)/2).toFixed(1)} ${(pk-14).toFixed(1)} ${x1.toFixed(1)} ${(base-ph-h*(.25+R0()*.2)).toFixed(1)}`}
 d+=`L${cx+w/2-8} ${base-ph}Z`;g+=`<path d="${d}" fill="${l.c1}" ${K} stroke-width="4"/>`;
 g+=`<path d="M${cx-w/2+40} ${base-ph-4}Q${cx} ${base-ph-30} ${cx+w/2-40} ${base-ph-4}" fill="${l.c2}" ${K} stroke-width="3"/>`;
 for(let i=0;i<8;i++)g+=`<circle cx="${(cx-w/2+30+R0()*(w-60)).toFixed(1)}" cy="${(base-ph-h*.12-R0()*h*.2).toFixed(1)}" r="${(3+R0()*4).toFixed(1)}" fill="${shade(l.c1,-24)}" opacity=".7"/>`;
 if(l.apple)for(let i=0;i<7;i++){const x=cx-80+i*26;g+=`<path d="M${x} ${base-ph-8}a13 9 0 0 1 24 0z" fill="#f3d58a" stroke="#2a1a10" stroke-width="2"/><path d="M${x+2} ${base-ph-10}a11 7 0 0 1 20 0" stroke="#a8213a" stroke-width="2" fill="none"/>`}
 if(l.cheese)for(let i=0;i<7;i++)g+=`<ellipse cx="${(cx-60+R0()*120).toFixed(1)}" cy="${(base-ph-12+R0()*8).toFixed(1)}" rx="10" ry="4" fill="#f4d35e" stroke="#2a1a10" stroke-width="1.2"/>`;
 if(s.mix==='berry'&&!l.cheese)for(let i=0;i<9;i++)g+=`<circle cx="${(cx-70+R0()*140).toFixed(1)}" cy="${(base-ph-14+R0()*10).toFixed(1)}" r="7" fill="${i%3?'#c2253a':'#3d3a7a'}" stroke="#2a1a10" stroke-width="1.5"/>`;
 if(s.mix==='lemon'&&!l.cheese){g+=`<path d="M${cx+50} ${base-ph-20}a22 22 0 0 1 44 0z" fill="#f6d64a" ${K} stroke-width="3"/>`;for(let i=0;i<40;i++)g+=`<circle cx="${(cx-w/2+30+R0()*(w-60)).toFixed(1)}" cy="${(base-ph-6-R0()*h*.3).toFixed(1)}" r="1.6" fill="#fffdf5"/>`}
 return g}
// Granola: a bowl heaped with clusters, nuts and the odd cranberry.
function drawGranola(st,s,r){const l=st.look,R0=rng(167),cx=200,base=300;let g=`<ellipse cx="200" cy="${base+12}" rx="150" ry="14" fill="#0004"/>`;
 g+=`<path d="M60 220Q70 ${base+6} 200 ${base+6}Q330 ${base+6} 340 220Z" fill="#f4efe6" ${K} stroke-width="5"/>`;
 const n=Math.round(40/l.cl);for(let i=0;i<n;i++){const a=R0()*Math.PI,x=cx+Math.cos(a)*(R0()*130),y=222-Math.sin(a)*(30+R0()*40),rr=(7+R0()*7)*l.cl;
  g+=`<path d="M${(x-rr).toFixed(1)} ${y.toFixed(1)}q${(rr*.3).toFixed(1)} ${(-rr).toFixed(1)} ${rr.toFixed(1)} ${(-rr*.8).toFixed(1)}t${rr.toFixed(1)} ${(rr*.9).toFixed(1)}q${(-rr*.4).toFixed(1)} ${(rr*.9).toFixed(1)} ${(-rr).toFixed(1)} ${(rr*.6).toFixed(1)}z" fill="${shade(R0()<.5?l.c1:l.c2,(R0()*20-10)|0)}" stroke="#2a1a10" stroke-width="1.8"/>`}
 const nut=s.mix==='seeds'?'#5f8a3a':'#9a5a2a';for(let i=0;i<10;i++){const x=cx-110+R0()*220,y=200-R0()*50;g+=`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="7" ry="4" transform="rotate(${R0()*180|0} ${x.toFixed(1)} ${y.toFixed(1)})" fill="${nut}" stroke="#2a1a10" stroke-width="1.4"/>`}
 if(s.ex.fruit)for(let i=0;i<7;i++)g+=`<circle cx="${(cx-100+R0()*200).toFixed(1)}" cy="${(205-R0()*40).toFixed(1)}" r="5" fill="#a8213a" stroke="#2a1a10" stroke-width="1.3"/>`;
 if(s.ex.choc)for(let i=0;i<7;i++){const x=cx-100+R0()*200,y=205-R0()*40;g+=`<path d="M${x.toFixed(1)} ${(y-6).toFixed(1)}l5 9h-10z" fill="#3a1f12"/>`}
 g+=`<path d="M60 220Q200 236 340 220" stroke="#2a1a10" stroke-width="5" fill="none"/>`;return g}
// Naan: a teardrop flatbread with puffed bubbles and charred spots.
function drawNaan(st,s,r){const l=st.look,z=RS(r,s),R0=rng(173),cx=200,cy=175,w=150*z,h=95*z;
 let g=`<ellipse cx="${cx+6}" cy="${cy+h+18}" rx="${w*1.05}" ry="14" fill="#0004"/>`;
 g+=`<path d="M${cx-w} ${cy}Q${cx-w} ${cy-h} ${cx-w*.2} ${cy-h*.9}Q${cx+w*.7} ${cy-h*.7} ${cx+w} ${cy}Q${cx+w*.7} ${cy+h*.7} ${cx-w*.2} ${cy+h*.9}Q${cx-w} ${cy+h} ${cx-w} ${cy}Z" fill="${l.c1}" ${K} stroke-width="5"/>`;
 for(let i=0;i<14;i++){const x=cx-w*.8+R0()*w*1.5,y=cy-h*.6+R0()*h*1.2,rr=(6+R0()*12)*z;g+=`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${rr.toFixed(1)}" ry="${(rr*.7).toFixed(1)}" fill="${shade(l.c1,8)}" stroke="${shade(l.c2,10)}" stroke-width="2"/><ellipse cx="${(x+rr*.3).toFixed(1)}" cy="${(y-rr*.2).toFixed(1)}" rx="${(rr*.45).toFixed(1)}" ry="${(rr*.3).toFixed(1)}" fill="${l.c2}" opacity=".85"/>`}
 if(s.mix==='garlic')for(let i=0;i<14;i++)g+=`<path d="M${(cx-w*.7+R0()*w*1.4).toFixed(1)} ${(cy-h*.5+R0()*h).toFixed(1)}l6 -4l2 6z" fill="#3f8a3a"/>`;
 if(s.mix==='nigella')for(let i=0;i<30;i++)g+=`<ellipse cx="${(cx-w*.75+R0()*w*1.5).toFixed(1)}" cy="${(cy-h*.55+R0()*h*1.1).toFixed(1)}" rx="2.2" ry="1.4" fill="#1d1612"/>`;
 g+=`<path d="M${cx-w*.7} ${cy-h*.4}Q${cx-w*.3} ${cy-h*.8} ${cx+w*.2} ${cy-h*.6}" stroke="#fff6" stroke-width="6" fill="none" stroke-linecap="round"/>`;return g}
// Cream puff: a golden shell split open with the filling showing; craquelin gets a crackled lid.
function drawPuff(st,s,r){const l=st.look,z=RS(r,s),R0=rng(179),cx=200,base=290,w=120*z,h=70*z,fh=34*z;
 const fill=s.mix==='choc'?'#7a4a32':s.mix==='ice'?'#fbf3dc':'#fffaf0';
 let g=`<ellipse cx="${cx}" cy="${base+12}" rx="${w*1.2}" ry="14" fill="#0004"/>`+plate(base+4);
 g+=`<path d="M${cx-w} ${base}Q${cx-w*1.05} ${base-h*.9} ${cx-w*.6} ${base-h}H${cx+w*.6}Q${cx+w*1.05} ${base-h*.9} ${cx+w} ${base}Z" fill="${l.c1}" ${K} stroke-width="4.5"/>`;
 g+=`<path d="M${cx-w*.95} ${base-h}`+Array.from({length:9},(_,i)=>`Q${(cx-w*.95+(i+.5)*w*1.9/9).toFixed(1)} ${(base-h-fh*1.4).toFixed(1)} ${(cx-w*.95+(i+1)*w*1.9/9).toFixed(1)} ${(base-h).toFixed(1)}`).join('')+`Z" fill="${fill}" ${K} stroke-width="3.5"/>`;
 const ty=base-h-fh*.9;g+=`<path d="M${cx-w*1.02} ${ty}Q${cx-w*1.05} ${ty-h*1.2} ${cx} ${ty-h*1.25}Q${cx+w*1.05} ${ty-h*1.2} ${cx+w*1.02} ${ty}Q${cx} ${ty+10} ${cx-w*1.02} ${ty}Z" fill="${l.c1}" ${K} stroke-width="4.5"/>`;
 if(l.crack){for(let i=0;i<10;i++){const x=cx-w*.8+R0()*w*1.6,y=ty-h*.3-R0()*h*.7;g+=`<path d="M${x.toFixed(1)} ${y.toFixed(1)}l${(R0()*16-8).toFixed(1)} ${(6+R0()*8).toFixed(1)}l${(R0()*14-7).toFixed(1)} 6" stroke="${shade(l.c1,-40)}" stroke-width="2" fill="none"/>`}}
 else g+=`<path d="M${cx-w*.6} ${ty-h*.8}Q${cx-w*.1} ${ty-h*1.15} ${cx+w*.4} ${ty-h*.95}" stroke="${shade(l.c1,22)}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
 if(s.ex.glaze)g+=`<path d="M${cx-w*.95} ${ty-h*.35}Q${cx-w*.9} ${ty-h*1.2} ${cx} ${ty-h*1.22}Q${cx+w*.9} ${ty-h*1.2} ${cx+w*.95} ${ty-h*.35}q-20 14 -30 2t-30 6t-40 -2t-40 6t-40 -4t-30 2z" fill="#3a1f12" ${K} stroke-width="3"/>`;
 return g}
Object.assign(DRAW,{'dutch-baby':drawDutchBaby,granola:drawGranola,naan:drawNaan,'cream-puffs':drawPuff,brioche:drawLoaf});
/* 100-recipe expansion (lib/data-100.js) */
Object.assign(DRAW,{'zucchini-bread':drawLoaf,'beer-bread':drawLoaf,'irish-soda-bread':drawScone,'magic-bars':drawBars,'red-velvet-cake':drawCake,'olive-oil-cake':drawCake,'key-lime-pie':drawPieSlice,'cherry-pie':drawPieSlice,'baked-oatmeal':drawBrownie,'no-knead-bread':drawLoaf});
Object.assign(DRAW,{'blueberry-pie':drawPieSlice,'sweet-potato-pie':drawPieSlice,'chocolate-cream-pie':drawPieSlice,'lemon-meringue-pie':drawPieSlice,galette:drawPieSlice,'chicken-pot-pie':drawPieSlice,'angel-food-cake':drawCake,'pineapple-upside-down-cake':drawCake,'tres-leches-cake':drawBrownie,'flourless-chocolate-cake':drawCake});
Object.assign(DRAW,{challah:drawLoaf,ciabatta:drawLoaf,pita:drawNaan,baguettes:drawLoaf,'burger-buns':drawDinnerRolls,'cinnamon-swirl-bread':drawLoaf,'garlic-knots':drawDinnerRolls,babka:drawLoaf,'sticky-buns':drawRolls});
function drawThumb(st,s,r){const l=st.look,rad=Math.min(146,l.r*RS(r,s)),jc=r.mix[s.mix].c||'#b3263a';return drawCookie(st,s,r)+`<ellipse cx="200" cy="160" rx="${(rad*.34).toFixed(1)}" ry="${(rad*.3).toFixed(1)}" fill="${jc}" stroke="#2a1a10" stroke-width="3"/><ellipse cx="${(200-rad*.1).toFixed(1)}" cy="${(160-rad*.1).toFixed(1)}" rx="${(rad*.1).toFixed(1)}" ry="${(rad*.06).toFixed(1)}" fill="#fff" opacity=".45"/>`}
Object.assign(DRAW,{'thumbprint-cookies':drawThumb,'coconut-macaroons':drawCookie,'snowball-cookies':drawCrinkle,'raspberry-crumb-bars':drawBars,'spritz-cookies':drawCookie,'monster-cookies':drawCookie,'lava-cakes':drawPuff,madeleines:drawCookie,'strawberry-shortcake':drawBiscuit});
Object.assign(DRAW,{popovers:drawMuffin,'bran-muffins':drawMuffin,'lemon-poppy-seed-muffins':drawMuffin,'double-chocolate-muffins':drawMuffin,'baked-donuts':drawBagel,'sheet-pan-pancakes':drawBrownie,'french-toast-casserole':drawCrisp,'breakfast-strata':drawBrownie,'cheese-danish':drawPuff,'egg-bites':drawMuffin,'breakfast-cookies':drawCookie});

Object.assign(DRAW,{crepes:drawPancakes,'english-muffins':drawPancakes,crumpets:drawPancakes,'flour-tortillas':drawNaan,'corn-tortillas':drawNaan,'scallion-pancakes':drawNaan,'welsh-cakes':drawCookie,'skillet-flatbread':drawNaan});
Object.assign(DRAW,{churros:drawBiscotti,beignets:drawDinnerRolls,'yeast-doughnuts':drawBagel});

/* Dinner: a roast chicken (also used for chicken thighs) and casseroles drawn like the strata. */
function drawRoast(st,s,r){const l=st.look,z=RS(r,s),cx=200,cy=200,w=130*z,h=90*z;
 return `<ellipse cx="${cx}" cy="${cy+h*.75}" rx="${w*1.25}" ry="${h*.35}" fill="#00000022"/>`+
 `<ellipse cx="${cx-w*.8}" cy="${cy+h*.35}" rx="${w*.32}" ry="${h*.28}" fill="${shade(l.c1,-10)}" ${K} stroke-width="4"/><ellipse cx="${cx+w*.8}" cy="${cy+h*.35}" rx="${w*.32}" ry="${h*.28}" fill="${shade(l.c1,-10)}" ${K} stroke-width="4"/>`+
 `<ellipse cx="${cx}" cy="${cy}" rx="${w}" ry="${h}" fill="${l.c1}" ${K} stroke-width="5"/><ellipse cx="${cx-w*.25}" cy="${cy-h*.4}" rx="${w*.45}" ry="${h*.28}" fill="#ffffff2e"/>`+
 `<path d="M${cx} ${cy-h*.9}Q${cx+6} ${cy} ${cx} ${cy+h*.9}" stroke="${shade(l.c1,-25)}" stroke-width="3" fill="none" opacity=".5"/>`}
Object.assign(DRAW,{'mac-and-cheese':drawBrownie,lasagna:drawBrownie,meatloaf:drawLoaf,'sheet-pan-chicken':drawRoast,'roast-chicken':drawRoast,'baked-ziti':drawBrownie});
Object.assign(DRAW,{'shepherds-pie':drawBrownie,enchiladas:drawBrownie,'roast-salmon':drawRoast,'pork-tenderloin':drawRoast});

/* Stovetop cooking: a bowl, seen from the side, filled with the dish. */
function drawBowl(st,s,r){const l=st.look,cx=200,cy=230,w=150;
 return `<ellipse cx="${cx}" cy="${cy+92}" rx="${w*.8}" ry="14" fill="#00000022"/>`+
 `<ellipse cx="${cx}" cy="${cy-6}" rx="${w*.92}" ry="30" fill="${l.c1}" ${K} stroke-width="4"/>`+
 `<ellipse cx="${cx-30}" cy="${cy-14}" rx="${w*.3}" ry="8" fill="#ffffff30"/>`+
 `<path d="M${cx-w} ${cy}Q${cx-w+10} ${cy+90} ${cx} ${cy+90}Q${cx+w-10} ${cy+90} ${cx+w} ${cy}Q${cx} ${cy+34} ${cx-w} ${cy}Z" fill="${l.c2}" ${K} stroke-width="5"/>`}
Object.assign(DRAW,{chili:drawBowl,'pan-seared-chicken':drawRoast,'fried-rice':drawBowl,risotto:drawBowl,'tomato-sauce':drawBowl});
