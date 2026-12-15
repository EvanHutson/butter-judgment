// Builds the wording that each recipe's method steps fill in (fat name, piece size, mix-ins…).
/* eslint-disable */
import {R,SW,PANTRY,ING,GROUP} from './data.js';
import {tbspTxt,inTxt,sizeSet} from './size.js';
import {swapFor,groupPresent,tempTxt,fmtMin,frac,gTxt,lines,alOf} from './engine.js';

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
 'dutch-baby':'Dutch baby pancake, classic, custardy or apple cinnamon',granola:'Granola, big clusters, classic or lightly sweet',naan:'Naan, classic yogurt, pillowy or no-yeast','cream-puffs':'Cream puffs, classic, crisp or craquelin-topped',brioche:'Brioche, classic, extra rich or same-day','pumpkin-bread':'Pumpkin bread, classic or extra moist'};
Object.assign(H1,{
 popovers:'Popovers, classic or Gruyère','bran-muffins':'Bran muffins, classic molasses or honey whole wheat','lemon-poppy-seed-muffins':'Lemon poppy seed muffins, classic butter or extra moist','double-chocolate-muffins':'Double chocolate muffins, classic or bakery mocha','baked-donuts':'Baked donuts, vanilla glazed or cinnamon sugar',
 chili:'Chili, beef or turkey','pan-seared-chicken':'Pan-seared chicken, garlic butter or lemon pan sauce','fried-rice':'Fried rice, egg or chicken',risotto:'Risotto, Parmesan or mushroom','tomato-sauce':'Tomato sauce, garlic marinara or butter and onion',
 'shepherds-pie':'Shepherd\'s pie, lamb or beef (cottage pie)',enchiladas:'Enchiladas, chicken or black bean','roast-salmon':'Roast salmon, lemon herb or honey garlic','pork-tenderloin':'Pork tenderloin, garlic herb or brown sugar Dijon',
 'mac-and-cheese':'Baked mac and cheese, creamy or Southern',lasagna:'Lasagna, classic meat or spinach and three cheese',meatloaf:'Meatloaf, beef or turkey','sheet-pan-chicken':'Sheet-pan chicken thighs, lemon garlic or smoky paprika','roast-chicken':'Roast chicken, whole or spatchcocked','baked-ziti':'Baked ziti, sausage or three cheese',
 churros:'Churros, bakery-style or Spanish',beignets:'Beignets, same-day or overnight','yeast-doughnuts':'Yeast doughnuts, glazed or cinnamon sugar',crepes:'Crepes, sweet or buckwheat','english-muffins':'English muffins, same-day or overnight',crumpets:'Crumpets, spongy and full of holes','flour-tortillas':'Flour tortillas, lard or butter','corn-tortillas':'Corn tortillas, classic or extra pliable','scallion-pancakes':'Scallion pancakes, flaky or chewy','welsh-cakes':'Welsh cakes, griddled with currants','skillet-flatbread':'Skillet flatbread, white or half whole wheat',
 'sheet-pan-pancakes':'Sheet-pan pancakes, classic milk or buttermilk','french-toast-casserole':'French toast casserole, overnight or same-day','breakfast-strata':'Breakfast strata, sausage and cheddar or spinach and Gruyère','cheese-danish':'Cheese danish, classic or bakery rich','egg-bites':'Egg bites, bacon and Gruyère or spinach and feta','breakfast-cookies':'Breakfast cookies, banana peanut butter or oatmeal egg',
 'thumbprint-cookies':'Thumbprint cookies, classic butter or almond crunch','coconut-macaroons':'Coconut macaroons, classic chewy or light and dairy-free','snowball-cookies':'Snowball cookies, classic or extra tender','raspberry-crumb-bars':'Raspberry crumb bars, shortbread or oat crumble','spritz-cookies':'Spritz cookies, classic butter or chocolate','monster-cookies':'Monster cookies, classic flourless or thick and soft',
 'lava-cakes':'Molten lava cakes, molten or fudgy',madeleines:'Madeleines, classic butter or brown butter honey','strawberry-shortcake':'Strawberry shortcake, flaky buttermilk or cream biscuits',
 challah:'Challah, classic honey or extra rich',ciabatta:'Ciabatta, same-day or overnight',pita:'Pita bread, classic white or whole wheat',baguettes:'Baguettes, same-day or overnight','burger-buns':'Burger buns, soft classic or brioche-style',
 'cinnamon-swirl-bread':'Cinnamon swirl bread, classic or honey wheat','garlic-knots':'Garlic knots, soft or pizzeria chewy',babka:'Chocolate babka, classic chocolate or cinnamon','sticky-buns':'Sticky buns, same-day or overnight',
 'zucchini-bread':'Zucchini bread, classic or lighter wheat','beer-bread':'Beer bread, buttery crust or honey wheat','irish-soda-bread':'Irish soda bread, traditional or American-style',
 'magic-bars':'Magic cookie bars, gooey or crisp','red-velvet-cake':'Red velvet cake, moist or velvety','olive-oil-cake':'Olive oil cake, light or rich yogurt',
 'key-lime-pie':'Key lime pie, classic or extra creamy','cherry-pie':'Cherry pie, sour or sweet, with a lattice','baked-oatmeal':'Baked oatmeal, creamy or sliceable',
 'no-knead-bread':'No-knead bread, overnight, same-day or wheat',
 'blueberry-pie':'Blueberry pie, double-crust or crumb-topped','sweet-potato-pie':'Sweet potato pie, classic Southern or silky','chocolate-cream-pie':'Chocolate cream pie, classic or dark and silky',
 'lemon-meringue-pie':'Lemon meringue pie, classic or Swiss meringue',galette:'Fruit galette, all-butter or cornmeal crust','chicken-pot-pie':'Chicken pot pie, double-crust or top crust only',
 'angel-food-cake':'Angel food cake, classic or chocolate','pineapple-upside-down-cake':'Pineapple upside-down cake, classic or moist','tres-leches-cake':'Tres leches cake, butter cake or airy sponge','flourless-chocolate-cake':'Flourless chocolate cake, fudgy or fallen soufflé'});

/* Drop-biscuit dough weighs about 0.95 g per ml, so 75 g fills a ⅓ cup measure (checked against a ¼ cup ≈ 55 g scoop). */
const dropCup=g=>frac(g/(236*.95),[0,.25,.333,.5,.667,.75,1]);
export function buildCtx(id,c,units){
 const r=R[id],s=c.s,st=c.st,bake=c.b0+'–'+c.b1+' min';
 const fsw=swapFor('butter',c),osw=swapFor('oil',c),esw=swapFor('egg',c);
 const fat=!fsw?'butter':{short:'shortening',half:'butter and shortening',salted:'butter',brown:'browned butter',coco:'coconut oil',oil:'oil',vegan:'plant butter'}[fsw.id];
 const mixDef=r.mix[s.mix]||{},mixWord=(mixDef.l||'').toLowerCase();
 let piece='';
 // No kitchen scale: sizes are given by volume or by eye, never in grams.
 const noScale=c.gear?.pick?.scale==='no',vu=noScale?'us':units;
 if(noScale&&(id==='chocolate-chip-cookies'||r.pieceKind==='scoop'))piece=frac(c.piece/21,[0,.5,1])+'-tbsp';
 else if(noScale&&id==='biscuits'&&s.style==='drop')piece=dropCup(c.piece)+'-cup';
 else if(noScale&&r.pieceKind==='ball')piece=c.pieces+' equal';
 else if(id==='chocolate-chip-cookies')piece=units==='us'?frac(c.piece/21,[0,.5,1])+'-tbsp (about '+c.piece+' g)':c.piece+' g';
 else if(id==='biscuits')piece=s.style==='drop'?(units==='us'?dropCup(c.piece)+'-cup ('+c.piece+' g)':c.piece+' g'):(c.size?.v?inTxt(c.size.v,units==='metric'):r.sizes[s.size].l+' ('+r.sizes[s.size].s+')');
 else if(id==='pancakes')piece=vu==='us'?(c.size?.v?tbspTxt(c.size.v,1):c.piece<40?'2 tablespoons':c.piece<80?'¼ cup':'½ cup'):Math.round(c.piece)+' g';
 else if(id==='scones'){const v=c.size?.v??{small:2,regular:3,large:4}[s.size],n=c.pieces,discs=Math.max(1,Math.ceil(n/8)),per=Math.round(n/discs);
  // Rounds are cut to the width on the size dial; wedges come 8 (or fewer) to a disc.
  piece=s.style==='british'?inTxt(v,units==='metric'):(discs>1?discs+' discs':'a disc')+' 1 in (2.5 cm) thick and cut '+(discs>1?'each ':'')+'into '+per+' wedges'}
 else if(r.pieceKind==='scoop')piece=units==='us'?frac(c.piece/21,[0,.5,1])+'-tbsp (about '+c.piece+' g)':c.piece+' g';
 else if(r.pieceKind==='batter')piece=vu==='us'?(c.piece/236<.21?frac(Math.max(1,c.piece/14.8),[0,.5,1])+' tablespoons':frac(c.piece/236,[0,.25,.333,.5,.667,.75,1])+' cup'):c.piece+' g';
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
 const ctx={b0:c.b0,b1:c.b1,t0:tempTxt(TA[0]),t1:tempTxt(TA[1]),t0F:TA[0]+'°F',tz:noScale?Math.max(2,Math.round(tzG/8))+' tablespoons':gTxt(tzG),doughButter:noScale?Math.max(1,Math.round(dbG/14.2))+' tbsp':gTxt(dbG),temp:tempTxt(c.temp??st.temp),bake,chill:fmtMin(st.chill),per:c.per,fat,
  oil:!osw?'oil':{mbutter:'melted butter',mcoco:'melted coconut oil',apple:'oil and applesauce'}[osw.id],
  egg:!esw?'eggs':{flax:'flax eggs',aqua:'aquafaba',yog:'yogurt'}[esw.id],
  piece,mix:(mixDef.names?.choc||'chocolate').toLowerCase().replace(/ \(70%\)|, chopped/g,'')+(s.ex.nuts?' and walnuts':''),
  mixIn,mixDry:id==='scones'||id==='biscuits'?mixDry:'',
  topIn:s.ex.coarse?', then sprinkle each with coarse sugar':'',
  bakeRest:Math.max(1,c.b0-5)+'–'+Math.max(2,c.b1-5)+' min',
  size:c.size?.dial?.u==='in'?inTxt(c.size.v,units==='metric'):(r.sizes?.[s.size]?.l)||'',
  pan:(r.sizes&&sizeSet(id,s.style)[s.size]?.p)||'',
  mixKey:s.mix,n:c.pieces,panKey:s.pan,units:c.units,
  top:Object.entries(r.extras||{}).filter(([k])=>s.ex[k]).map(([k,v])=>v.step||'').join('')};
 if(id==='chocolate-chip-cookies'&&!mixDef.names)ctx.mix='chocolate';
 if(!esw&&c.ing.egg){const n=c.ing.egg*c.sc;ctx.egg=n<=1.25?'egg':'eggs'}
 return ctx}

export function activeSwaps(c){return Object.keys(SW).map(g=>[g,swapFor(g,c)]).filter(x=>x[1]&&groupPresent(x[0],c))}

/* Allergens come from the final ingredient list, after swaps and diet versions, using each ingredient's tags
   (ING[k].al). A mix can add a tag of its own (milk chocolate chips). tests/recipe-audit.test.js checks that every
   ingredient declares its allergens, so a new ingredient can't slip through untagged. */
export const AL_ORDER=['wheat','milk','eggs','peanuts','tree nuts','sesame','soy','fish'];
export function allergenList(c){const set=new Set();for(const l of lines(c))for(const a of alOf(l.k))set.add(a);
 for(const a of [].concat(c.r.mix[c.s.mix]?.al||[]))set.add(a);
 return AL_ORDER.filter(a=>set.has(a)).concat([...set].filter(a=>!AL_ORDER.includes(a)))}
export function allergens(c){const al=allergenList(c);
 return 'Contains: '+(al.join(', ')||'check your ingredients')+'. Chocolate and other packaged ingredients can contain milk, soy or nuts, and swaps change this list. Always check labels.'}

export function pantryFor(c){return Object.keys(PANTRY).filter(g=>groupPresent(g,c))}
