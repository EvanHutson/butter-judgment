// Builds the wording that each recipe's method steps fill in (fat name, piece size, mix-ins…).
/* eslint-disable */
import {R,SW,PANTRY,ING,GROUP} from './data.js';
import {tbspTxt,inTxt,sizeSet} from './size.js';
import {swapFor,groupPresent,tempTxt,fmtMin,frac,gTxt} from './engine.js';

export const H1={'chocolate-chip-cookies':'Chocolate chip cookies, your way',brownies:'Brownies, from fudgy to cakey',muffins:'Muffins with a bakery dome (or not)',biscuits:'Buttermilk biscuits, layered or fluffy',
 pancakes:'Pancakes, from lacy to sky-high',banana:'Banana bread, moist or cakey',scones:'Scones, British or bakery-style',pie:'Pie crust, flaky or foolproof',
 'sugar-cookies':'Sugar cookies, soft, cut-out or crisp','oatmeal-cookies':'Oatmeal cookies, chewy, thick or lacy',snickerdoodles:'Snickerdoodles, puffy to crisp','peanut-butter-cookies':'Peanut butter cookies, chewy, soft or crisp',
 blondies:'Blondies, from fudgy to cakey',cupcakes:'Vanilla cupcakes, light, classic or moist',cornbread:'Cornbread, sweet or Southern skillet',waffles:'Waffles, crisp or fluffy',
 'cinnamon-rolls':'Cinnamon rolls, soft, gooey or tall','pizza-dough':'Pizza dough, New York to Neapolitan',
 croissants:'Croissants, flaky and honeycombed',bagels:'New York-style bagels',focaccia:'Focaccia, airy or crisp','sandwich-bread':'Sandwich bread, white, wheat or milk bread',
 'dinner-rolls':'Dinner rolls, soft or crusty','chocolate-cake':'Chocolate cake, classic, moist or fudgy',cheesecake:'Cheesecake, New York, creamy or Basque','pecan-pie':'Pecan pie, gooey, maple or chocolate bourbon','pumpkin-pie':'Pumpkin pie, classic or silky','monkey-bread':'Monkey bread, yeasted or quick','cranberry-orange-bread':'Cranberry orange bread, classic or extra moist','yule-log':'Yule log (bûche de Noël)',shortbread:'Shortbread, crisp or melt-away',gingerbread:'Gingerbread cookies, chewy, cut-out or snappy','peanut-butter-blossoms':'Peanut butter blossoms with a chocolate kiss',
 'lemon-bars':'Lemon bars, thin and tart to thick and custardy','carrot-cake':'Carrot cake, classic or moist and loaded','apple-pie':'Apple pie, classic, tall or crumb-topped',
 'apple-crisp':'Apple crisp, oat crisp, crunchy or crumble','soft-pretzels':'Soft pretzels, soft, chewy or buttery',quiche:'Quiche, classic, silky or light',
 'crinkle-cookies':'Chocolate crinkle cookies, fudgy to cakey',biscotti:'Biscotti, crunchy Italian to tender-crisp','vanilla-cake':'Vanilla birthday cake, classic, velvety or moist',
 'pound-cake':'Pound cake, classic, sour cream or cream cheese',cobbler:'Berry cobbler, biscuit-topped or Southern batter','coffee-cake':'Coffee cake, sour cream, crumb or one-bowl',
 'dutch-baby':'Dutch baby pancake, classic, custardy or apple cinnamon',granola:'Granola, big clusters, classic or lightly sweet',naan:'Naan, classic yogurt, pillowy or no-yeast','cream-puffs':'Cream puffs, classic, crisp or craquelin-topped',brioche:'Brioche, classic, extra rich or same-day'};

export function buildCtx(id,c,units){
 const r=R[id],s=c.s,st=c.st,bake=c.b0+'–'+c.b1+' min';
 const fsw=swapFor('butter',c),osw=swapFor('oil',c),esw=swapFor('egg',c);
 const fat=!fsw?'butter':{short:'shortening',half:'butter and shortening',salted:'butter',brown:'browned butter',coco:'coconut oil',oil:'oil',vegan:'plant butter'}[fsw.id];
 const mixDef=r.mix[s.mix]||{},mixWord=(mixDef.l||'').toLowerCase();
 let piece='';
 // No kitchen scale: sizes are given by volume or by eye, never in grams.
 const noScale=c.gear?.pick?.scale==='no',vu=noScale?'us':units;
 if(noScale&&(id==='chocolate-chip-cookies'||r.pieceKind==='scoop'))piece=frac(c.piece/21,[0,.5,1])+'-tbsp';
 else if(noScale&&id==='biscuits'&&s.style==='drop')piece=frac(c.piece/240*1.6,[0,.25,.333,.5,.667,.75,1])+'-cup';
 else if(noScale&&r.pieceKind==='ball')piece=c.pieces+' equal';
 else if(id==='chocolate-chip-cookies')piece=units==='us'?frac(c.piece/21,[0,.5,1])+'-tbsp (about '+c.piece+' g)':c.piece+' g';
 else if(id==='biscuits')piece=s.style==='drop'?(units==='us'?frac(c.piece/240*1.6,[0,.25,.333,.5,.667,.75,1])+'-cup ('+c.piece+' g)':c.piece+' g'):(c.size?.v?inTxt(c.size.v,units==='metric'):r.sizes[s.size].l+' ('+r.sizes[s.size].s+')');
 else if(id==='pancakes')piece=vu==='us'?(c.size?.v?tbspTxt(c.size.v,1):c.piece<40?'2 tablespoons':c.piece<80?'¼ cup':'½ cup'):Math.round(c.piece)+' g';
 else if(id==='scones'){const v=c.size?.v??{small:2,regular:3,large:4}[s.size];piece=v<2.5?'small':v>3.5?'large':''}
 else if(r.pieceKind==='scoop')piece=units==='us'?frac(c.piece/21,[0,.5,1])+'-tbsp (about '+c.piece+' g)':c.piece+' g';
 else if(r.pieceKind==='batter')piece=vu==='us'?frac(c.piece/236,[0,.25,.333,.5,.667,.75,1])+' cup':c.piece+' g';
 else if(r.pieceKind==='ball')piece=Math.round(c.piece)+' g';
 else if(r.pieceKind==='count')piece=String(c.pieces);
 const foldName={nuts:'walnuts',chunks:'chocolate chunks',choc:'chocolate chips',pecan:'pecans',blue:'blueberries'}[s.mix];
 let mixIn='';
 if(id==='chocolate-chip-cookies'||id==='brownies')mixIn={nuts:', then fold in the walnuts',chunks:', then fold in the chocolate chunks',esp:'. Whisk the espresso powder in with the vanilla'}[s.mix]||'';
 else if(id==='muffins')mixIn=mixDef.add?' Fold in the '+(s.mix==='blue'?'blueberries':'chocolate chips')+' in the last few strokes.':'';
 else if(id==='pancakes')mixIn=mixDef.fold?' '+mixDef.fold:'';
 else if(id==='banana')mixIn=foldName?', then fold in the '+foldName:'';
 else if(mixDef.fold)mixIn=' '+mixDef.fold;
 const mixDry={ched:' and the cheddar and chives',pep:' and the pepper',blue:' and the blueberries',choc:' and the chocolate chips',lemon:' and the lemon zest'}[s.mix]||'';
 const tzG=25*c.sc,dbG=(c.ing.butter||0)*c.sc;
 const T=c.temp??st.temp,TA=Array.isArray(T)?T:[T,T];
 const ctx={t0:tempTxt(TA[0]),t1:tempTxt(TA[1]),t0F:TA[0]+'°F',tz:noScale?Math.max(2,Math.round(tzG/8))+' tablespoons':gTxt(tzG),doughButter:noScale?Math.max(1,Math.round(dbG/14.2))+' tbsp':gTxt(dbG),temp:tempTxt(c.temp??st.temp),bake,chill:fmtMin(st.chill),per:c.per,fat,
  oil:!osw?'oil':{mbutter:'melted butter',mcoco:'melted coconut oil',apple:'oil and applesauce'}[osw.id],
  egg:!esw?'eggs':{flax:'flax eggs',aqua:'aquafaba',yog:'yogurt'}[esw.id],
  piece,mix:(mixDef.names?.choc||'chocolate').toLowerCase().replace(/ \(70%\)|, chopped/g,'')+(s.ex.nuts?' and walnuts':''),
  mixIn,mixDry:id==='scones'||id==='biscuits'?mixDry:'',
  topIn:s.ex.coarse?', then sprinkle each with coarse sugar':'',
  bakeRest:Math.max(1,c.b0-5)+'–'+Math.max(2,c.b1-5)+' min',
  size:c.size?.dial?.u==='in'?inTxt(c.size.v,units==='metric'):(r.sizes?.[s.size]?.l)||'',
  pan:(r.sizes&&sizeSet(id,s.style)[s.size]?.p)||'',
  mixKey:s.mix,
  top:Object.entries(r.extras||{}).filter(([k])=>s.ex[k]).map(([k,v])=>v.step||'').join('')};
 if(id==='chocolate-chip-cookies'&&!mixDef.names)ctx.mix='chocolate';
 if(!esw&&c.ing.egg){const n=c.ing.egg*c.sc;ctx.egg=n<=1.25?'egg':'eggs'}
 return ctx}

export function activeSwaps(c){return Object.keys(SW).map(g=>[g,swapFor(g,c)]).filter(x=>x[1]&&groupPresent(x[0],c))}

export function allergens(c){
 const ks=Object.keys(c.ing),tag=t=>k=>ING[k]?.al===t&&!(GROUP[k]&&swapFor(GROUP[k],c)),has=f=>ks.some(f),al=[],gf=swapFor('flour',c)?.id==='gf';
 if((!gf&&has(k=>['flour','bread','cake','ww','tipo00','graham'].includes(k)))||has(tag('wheat')))al.push('wheat');
 if(has(k=>['butter','milk','buttermilk','yogurt','cheddar','hbutter','cream','sourcream','fbutter','fbutter2','fmilk','fcream','pcream','creamcheese','lbutter','ccheese','crustbutter','rbutter','kisses','pbutter','cbutter','evap','wcream','gcream','wchips'].includes(k))||has(tag('milk'))||['milk','white'].includes(c.s.mix))al.push('milk');
 if((has(k=>k==='egg'||k==='yolk')&&!swapFor('egg',c))||has(k=>k==='wash')||has(tag('eggs')))al.push('eggs');
 if(has(k=>k==='pb')||has(tag('peanuts')))al.push('peanuts');
 if(has(k=>k==='sesame'||(k==='everything'))||has(tag('sesame')))al.push('sesame');
 if(has(k=>k==='nuts'||k==='pecans'||k==='phalves'||k==='mac')||has(tag('tree nuts')))al.push('tree nuts');
 if(has(tag('fish')))al.push('fish');
 return 'Contains: '+(al.join(', ')||'check your ingredients')+'. Chocolate and other packaged ingredients can contain milk, soy or nuts, and swaps change this list. Always check labels.'}

export function pantryFor(c){return Object.keys(PANTRY).filter(g=>groupPresent(g,c))}
