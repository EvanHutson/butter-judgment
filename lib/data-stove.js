/* eslint-disable */
// Stovetop bakes (phase 1, 14 Dec 2026): cooked in a pan on the stove, so r.heat is 'pan' and style.temp is the pan's
// surface temperature (°F), given in steps with a burner setting. They skip the oven question and get the pan and
// cooktop questions instead (COOK list in lib/gear.js). Cook steps are titled "Cook" so the kitchen picks can reach them.
export function addStove(T){stoveA(T);stoveB(T);}

const hot=(c,lvl)=>"Heat a heavy skillet or griddle over "+lvl+" to about "+c.temp+" for 5 minutes.";

function stoveA({R,ING,AX,FIX}){
Object.assign(ING,{
 buckwheat:{n:'Buckwheat flour',cup:120},
 masa:{n:'Masa harina (corn flour for tortillas)',cup:120},
 lard:{n:'Lard or vegetable shortening',cup:205},
 scallions:{n:'Scallions, thinly sliced, for the filling',cup:50,top:1},
 sesoil:{n:'Toasted sesame oil, for the filling',cup:218,top:1,al:'sesame'},
 fryoil:{n:'Neutral oil, for the pan',cup:218,top:1},
 currants:{n:'Currants or raisins',cup:145},
 dust:{n:'Sugar, for dusting',cup:200,top:1},
 cmeal:{n:'Cornmeal, for dusting',cup:140,top:1},
 lemsug:{n:'Lemon wedges and sugar, to serve',fixed:'To serve',top:1}});

/* ===================== Crepes ===================== */
const cpSteps=(mix,why,first)=>c=>[["Blend",mix+" Rest at least "+c.chill+", or overnight in the fridge.",why],
 ["Heat",hot(c,"medium")+" Brush with a little melted butter."],
 ["Cook","Pour "+c.piece+" of batter into the pan and tilt it at once so the batter coats the bottom thinly. Cook "+c.bake+" in all: until the edges lift and the underside is golden, "+first+", then flip and cook 20 to 30 seconds more."+c.mixIn,"If the batter sets before it spreads, the pan is too hot. If it won't brown, it's too cool."],
 ["Stack","Stack the crepes on a plate. Brush the pan lightly with butter every few crepes."+c.top]];
R.crepes={n:"Crepes",chillL:"rest",full:"crepes",hero:"#E9B86A",isNew:1,heat:"pan",lock:["egg"],pieceKind:"batter",
 lede:"Crepes are thin, tender French pancakes cooked in a hot pan and swirled paper-thin. Sweet ones get sugar and lemon, Nutella or jam; savory buckwheat galettes get ham, cheese and an egg. The batter keeps for two days in the fridge.",
 batch:"count",unit:"crepes",def:12,min:4,max:36,quick:[6,12,18,24],cap:"A folded crepe, top view",slots:1,
 sizes:{small:{l:"6 in (15 cm) pan",s:"about 2 tbsp each",m:.6,dt:-1,rs:.8},regular:{l:"8 in (20 cm) pan",s:"¼ cup each",m:1,dt:0,rs:1},large:{l:"10 in (25 cm) pan",s:"⅓ cup each",m:1.4,dt:1,rs:1.15}},perBase:"pan batch",
 mixL:"Flavor",mix:{plain:{l:"Classic"},orange:{l:"Orange",add:{orangezest:1.5},fold:"Stir the orange zest into the batter first."}},
 extras:{lemon:{l:"Lemon and sugar",add:{lemsug:1},step:" Serve with lemon wedges and sugar."}},
 cmpRows:["Flour","Liquid","Eggs","Rest","Pan","Texture"],
 cast:[["Eggs","The structure","They set the thin sheet so it can be flipped and folded."],["Milk and water","The thinness","Water makes them lighter and lacier; milk makes them richer."],["Resting","The tenderness","The flour hydrates and bubbles settle, so crepes cook evenly and don't tear."],["Melted butter","The flavor","In the batter and a little in the pan."]],
 oven:{melt:"The butter in the pan sizzles.",set:"The egg sets the thin sheet in seconds.",starch:"The flour sets the crepe into a flexible sheet.",steam:"Water steams off, leaving little lacy holes.",maillard:"The underside turns golden and spotted.",caramel:"Sugar on the edges crisps a little."},
 hw:[["A crepe pan or nonstick skillet","Low sides make the flip easy."],["A ¼-cup measure or ladle","Same size every time."],["A thin, wide spatula","Slides under without tearing."]],
 myth:["The first crepe always fails","Mostly true","The pan isn't evenly hot and the fat isn't spread yet. Treat it as the test crepe and adjust the heat."],
 begin:"Rest the batter. It's the difference between tearing and tender.",
 styles:{
 sweet:{t:"Classic sweet",d:"Thin, tender, buttery",sub:"Milk, eggs and a little sugar",piece:56,temp:375,bake:[1,2],chill:30,sheet:1,bstate:"melted",bn:"melted",easy:1,prep:10,
  ing:{flour:125,white:12,salt:.25,egg:3,milk:300,water:60,butter:28,vanilla:1},
  look:{n:3,h:4,w:270,c1:"#e2a95e",c2:"#f6e2bd",lace:1},
  why:[["Three eggs","Strong enough to flip."],["Milk plus water","Rich but light."],["A rest","Tender, no tears."],["Butter","Flavor and golden spots."]],
  cmp:["All-purpose","Milk + water","3","30 min","375°F","Thin, tender"],
  steps:cpSteps("Blend or whisk the flour, sugar, salt, "+"eggs, milk, water, melted butter and vanilla until completely smooth.","Smooth is right here: there's no leavening, so you can't overmix.","about 1 minute")},
 buckwheat:{t:"Buckwheat galettes",d:"Nutty, lacy, savory",sub:"Breton-style buckwheat for savory fillings",piece:47,temp:400,bake:[2,3],chill:120,sheet:1,bstate:"melted",bn:"melted",prep:10,
  ing:{buckwheat:100,flour:25,salt:.5,egg:1,water:300,milk:60,butter:28},
  look:{n:3,h:4,w:270,c1:"#8a5a34",c2:"#c99a6a",lace:1},
  why:[["Buckwheat","Earthy and nutty."],["Mostly water","Crisp, lacy edges."],["One egg","Holds it together."],["A longer rest","Buckwheat needs time to hydrate."]],
  cmp:["Buckwheat","Water","1","2 hours","400°F","Lacy, crisp edges"],
  steps:cpSteps("Whisk both flours and the salt, then whisk in the egg, water, milk and melted butter until smooth.","Buckwheat has no gluten, so the batter needs time to thicken.","1½ to 2 minutes, until the edges are crisp and lacy")}}};
AX.crepes={a:["Flour","Wheat","Mixed","Buckwheat"],b:["Use","Sweet","Either","Savory"],pos:{sweet:[0,0],buckwheat:[1,1]},
 presets:[["Classic sweet","sweet"],["Our pick","",[0,0],"Classic sweet"],["Buckwheat galettes","buckwheat"]]};
FIX.crepes=[
 {q:"Crepes tear when flipped",cause:"Batter not rested, or flipped too soon.",fix:"Rest 30 minutes and wait until the edges lift on their own."},
 {q:"Too thick",cause:"Too much batter or a thick batter.",fix:"Use less, swirl fast, and thin the batter with a spoon of water."},
 {q:"Pale and rubbery",cause:"Pan too cool.",fix:"Heat the pan 5 minutes; a drop of water should sizzle away."},
 {q:"Holes everywhere",cause:"Pan too hot.",fix:"Turn it down a notch."}];
R.crepes.timeline=[[0,null,"Batter in","Swirled thin across a hot pan."],[.4,null,"Set","The top turns matte."],[.6,null,"Edges lift","The underside is golden. Flip."],[1,null,"Done","20 to 30 seconds on the second side."]];

/* ===================== English muffins ===================== */
const emSteps=(dough,rise)=>c=>[["Dough",dough+" Knead 6 to 8 minutes, until smooth, soft and slightly tacky."+c.mixIn],
 ["Rise",rise],
 ["Shape","Divide into "+c.n+" equal pieces and roll into balls. Dust a sheet with cornmeal, set the balls on it, flatten each to about ¾ in (2 cm) thick and dust the tops. Cover and let rise until puffy, 30 to 45 minutes."],
 ["Heat",hot(c,"medium-low")+" No fat needed."],
 ["Cook","Cook "+c.bake+" in all, a few at a time: about 7 minutes per side, until deep golden on both sides, the sides feel springy and they read about 200°F (93°C) in the center.","Low heat cooks the middle before the outside burns. If they brown too fast, finish them in a 350°F (175°C) oven for 5 to 10 minutes."],
 ["Cool","Cool on a rack at least 15 minutes. Split with a fork, not a knife, for the nooks and crannies."+c.top]];
R["english-muffins"]={n:"English muffins",chillL:"rise",full:"English muffins",hero:"#D9A45E",isNew:1,heat:"pan",
 lede:"English muffins are soft, chewy yeast rolls cooked on a griddle, not baked, so they get flat golden tops and bottoms and those famous nooks and crannies. Split them with a fork and toast them.",
 batch:"count",unit:"muffins",def:10,min:6,max:24,quick:[6,10,12,20],cap:"One muffin, split",slots:1,
 sizes:{small:{l:"Small",s:"about 3 in (7.5 cm)",m:.7,dt:-2,rs:.85},regular:{l:"Classic",s:"about 3½ in (9 cm)",m:1,dt:0,rs:1},large:{l:"Large",s:"about 4 in (10 cm)",m:1.3,dt:2,rs:1.1}},perBase:"griddle batch",
 mixL:"Flavor",mix:{plain:{l:"Classic"},cinraisin:{l:"Cinnamon raisin",add:{raisins:100,cinnamon:1.5},fold:"Knead in the raisins and cinnamon at the end."}},
 extras:{},
 cmpRows:["Flour","Liquid","Fat","Rise","Griddle","Crumb"],
 cast:[["A soft dough","The nooks","A wetter dough makes the open, craggy crumb."],["Milk","The tenderness","A softer, richer crumb."],["Cornmeal","The crunch","Keeps them from sticking and gives the classic gritty crust."],["Low heat","The cook","Slow on the griddle so the middle cooks through."]],
 oven:{melt:"The dough warms and puffs on the griddle.",set:"The bottom crust sets flat against the pan.",starch:"The crumb sets from the outside in.",steam:"Steam opens the nooks and crannies.",maillard:"Tops and bottoms turn deep golden.",caramel:"Not reached at this low heat."},
 hw:[["A cast-iron skillet","Steady, even, low heat."],["An instant-read thermometer","About 200°F (93°C) in the center."],["A bench scraper","Divides the soft dough."]],
 myth:["English muffins are baked","Not these","They're griddle-cooked. That's what gives them flat tops and the crunchy cornmeal crust."],
 begin:"Keep the heat low. Patience is what cooks the middle.",
 styles:{
 classic:{t:"Classic",d:"Soft, chewy, craggy",sub:"Same-day, milk and butter",piece:80,temp:325,bake:[14,16],chill:105,sheet:4,bstate:"soft",bn:"softened",easy:1,prep:30,
  ing:{flour:480,milk:300,butter:28,white:12,yeast:2.25,salt:1.75,cmeal:30},
  look:{n:2,h:34,w:200,c1:"#d9a45e",c2:"#f3e2bd"},
  why:[["A soft dough","Nooks and crannies."],["Milk","Tender."],["Medium-low griddle","Cooked through, not burnt."],["Fork-split","Craggy surface for toasting."]],
  cmp:["All-purpose","Milk","A little butter","1 hour","325°F","Chewy, craggy"],
  steps:emSteps("Mix the flour, sugar, yeast and salt. Add the warm milk and softened butter and mix into a soft dough.","Cover and let rise until doubled, about 1 hour.")},
 overnight:{t:"Overnight",d:"Tangier, more open crumb",sub:"Less yeast and a night in the fridge",piece:80,temp:325,bake:[14,16],chill:825,sheet:4,bstate:"soft",bn:"softened",prep:30,
  ing:{flour:480,milk:310,butter:28,white:12,yeast:.75,salt:1.75,cmeal:30},
  look:{n:2,h:34,w:200,c1:"#cf9a52",c2:"#f3e2bd"},
  why:[["Less yeast","Slow, flavorful rise."],["A night in the fridge","Tangier and more open."],["A bit more milk","Even more nooks."],["Same griddle","Same golden crust."]],
  cmp:["All-purpose","Milk","A little butter","Overnight","325°F","Open, tangy"],
  steps:emSteps("Mix the flour, sugar, yeast and salt. Add the warm milk and softened butter and mix into a soft dough.","Cover and refrigerate 12 to 24 hours. Let it sit 1 hour at room temperature before shaping.")}}};
AX["english-muffins"]={a:["Rise","Same day","Medium","Overnight"],b:["Crumb","Soft","Medium","Open"],pos:{classic:[0,0],overnight:[1,1]},
 presets:[["Classic","classic"],["Our pick","",[.6,.6],"Mostly overnight flavor"],["Overnight","overnight"]]};
FIX["english-muffins"]=[
 {q:"Burnt outside, raw inside",cause:"Griddle too hot.",fix:"Cook at medium-low and finish in a 350°F (175°C) oven if needed."},
 {q:"Dense, no nooks",cause:"Dough too dry, or split with a knife.",fix:"Keep the dough soft and split with a fork."},
 {q:"Domed, not flat",cause:"Not flattened, or overproofed.",fix:"Flatten to ¾ in (2 cm) and cook when puffy, not huge."},
 {q:"Gummy middle",cause:"Underdone.",fix:"Check for about 200°F (93°C) in the center."}];
R["english-muffins"].timeline=[[0,null,"On the griddle","Puffy rounds on a medium-low pan."],[.3,null,"Spring","They puff as the bottom sets."],[.5,null,"Flip","Deep golden underneath."],[1,200,"Done","About 200°F (93°C) in the center."]];

/* ===================== Crumpets ===================== */
const crSteps=(batter)=>c=>[["Batter",batter+" Cover and let rise until bubbly and doubled, about 1 hour."],
 ["Soda","Stir the baking soda into the 2 tablespoons of warm water and beat it into the batter. Rest 10 minutes.","The soda adds a last burst of bubbles for the holes."],
 ["Heat",hot(c,"medium-low")+" Grease the pan and the inside of your crumpet rings well and set the rings in the pan."],
 ["Cook","Fill each ring about ½ in (1 cm) deep. Cook "+c.bake+" in all: 8 to 10 minutes, until the top is covered in holes and looks dry and set, then lift off the rings, flip and cook about 1 minute to color the top."+c.mixIn,"If the bottoms burn before the tops set, turn the heat down."],
 ["Serve","Toast and serve hot with lots of butter."+c.top]];
R.crumpets={n:"Crumpets",chillL:"rise",full:"crumpets",hero:"#D99A48",isNew:1,heat:"pan",
 lede:"Crumpets are a yeasted batter cooked in rings on a griddle until the top is riddled with holes. Toast them and the holes fill with melted butter. They're British, spongy and very easy once you have rings.",
 batch:"count",unit:"crumpets",def:10,min:4,max:20,quick:[4,8,10,16],cap:"One crumpet, top view",slots:1,
 sizes:{small:{l:"Small",s:"3 in (7.5 cm) rings",m:.7,dt:-2,rs:.85},regular:{l:"Classic",s:"3½ in (9 cm) rings",m:1,dt:0,rs:1},large:{l:"Large",s:"4 in (10 cm) rings",m:1.3,dt:2,rs:1.1}},perBase:"griddle batch",
 mixL:"Flavor",mix:{plain:{l:"Classic"}},
 extras:{},
 cmpRows:["Flour","Liquid","Lift","Rest","Griddle","Texture"],
 cast:[["Yeast","The flavor and bubbles","A slow rise fills the batter with gas."],["Baking soda","The holes","A last burst of bubbles that rise to the top and set open."],["Rings","The shape","Hold the batter tall while it sets."],["Low heat","The patience","Slow cooking lets the bubbles rise and pop."]],
 oven:{melt:"The batter loosens in the warm ring.",set:"The bottom sets first.",starch:"The crumb sets spongy from the bottom up.",steam:"Bubbles rise, pop and leave holes.",maillard:"The bottom browns deeply.",caramel:"Not reached."},
 hw:[["Crumpet rings","Or egg rings, or clean tuna cans with both ends removed."],["A cast-iron skillet","Even, low heat."],["A ladle","Fills the rings neatly."]],
 myth:["Crumpets need special flour","Myth","A mix of all-purpose and bread flour works well. The holes come from a thin batter, soda and low heat."],
 begin:"Grease the rings well, or the crumpets stick.",
 styles:{
 classic:{t:"Classic",d:"Spongy, holey, buttery",sub:"Milk, water, yeast and a pinch of soda",piece:80,temp:300,bake:[9,11],chill:60,sheet:4,bstate:"oil",easy:1,prep:15,
  ing:{flour:150,bread:150,white:4,yeast:2,salt:1,milk:200,water:280,soda:.5},
  look:{n:2,h:24,w:200,c1:"#d99a48",c2:"#f3dfb4"},
  why:[["Thin batter","Lots of holes."],["Soda at the end","A last burst of bubbles."],["Low heat","Bubbles pop before the top sets."],["Flip briefly","Just colors the top."]],
  cmp:["Mixed","Milk + water","Yeast + soda","1 hour","300°F","Spongy"],
  steps:crSteps("Whisk both flours, the sugar, yeast and salt. Whisk in the warm milk and most of the warm water (save 2 tablespoons) until smooth, about 2 minutes.")}}};
AX.crumpets={a:["Texture","Spongy","Medium","Holey"],b:["Color","Pale","Golden","Deep"],pos:{classic:[.5,.5]},
 presets:[["Classic","classic"],["Our pick","",[.5,.5],"Classic"],["Classic","classic"]]};
FIX.crumpets=[
 {q:"No holes",cause:"Batter too thick, or heat too high.",fix:"Thin with a spoon of water and cook lower."},
 {q:"Raw on top",cause:"Rings filled too deep.",fix:"Fill only ½ in (1 cm) deep and cook until the top is dry."},
 {q:"Stuck in the rings",cause:"Not greased.",fix:"Grease the insides well each time."},
 {q:"Burnt bottoms",cause:"Pan too hot.",fix:"Medium-low, and give it time."}];
R.crumpets.timeline=[[0,null,"Into the rings","Thin batter on a low griddle."],[.3,null,"Bubbles","Bubbles rise through the batter."],[.8,null,"Holes set","The top is covered in open holes and looks dry."],[1,null,"Done","Flip briefly to color the top."]];

/* ===================== Flour tortillas ===================== */
const ftSteps=(fat)=>c=>[["Dough","Whisk the flour, baking powder and salt. "+fat+" Add the hot water and stir, then knead 2 to 3 minutes, until smooth and soft."],
 ["Rest","Divide into "+c.n+" equal balls, cover and rest 30 minutes.","Resting relaxes the gluten so they roll thin without shrinking."],
 ["Roll","Roll each ball into a thin round, about "+c.size+", turning as you go."],
 ["Heat",hot(c,"medium-high")+" No fat needed."],
 ["Cook","Cook each tortilla "+c.bake+" in all: about 30 seconds, until bubbles form, then flip and cook 30 seconds more, until puffed with golden-brown spots.","Too long and they turn stiff. Pull them while they're still soft."],
 ["Keep warm","Stack in a clean towel as they come off, so they steam soft."+c.top]];
R["flour-tortillas"]={n:"Flour tortillas",chillL:"rest",full:"flour tortillas",hero:"#EAC98A",isNew:1,heat:"pan",
 lede:"Homemade flour tortillas are soft, a little flaky and nothing like the store kind. Hot water and lard or shortening make a tender dough that rolls thin, and a hot, dry pan puffs them with golden spots in about a minute.",
 batch:"count",unit:"tortillas",def:10,min:4,max:24,quick:[6,10,12,16],cap:"One tortilla",slots:1,
 sizes:{small:{l:"6 in (15 cm)",s:"taco size",m:.6,dt:0,rs:.8},regular:{l:"8 in (20 cm)",s:"fajita size",m:1,dt:0,rs:1},large:{l:"10 in (25 cm)",s:"burrito size",m:1.6,dt:0,rs:1.2}},perBase:"pan batch",
 mixL:"Flour",mix:{white:{l:"All-purpose"},wheat:{l:"Part whole wheat",names:{flour:"All-purpose flour, with a quarter swapped for whole wheat"}}},
 extras:{},
 cmpRows:["Flour","Fat","Water","Rest","Pan","Texture"],
 cast:[["Lard or shortening","The tenderness","Rubbed into the flour, it makes soft, flaky layers."],["Hot water","The softness","Softens the fat and makes a supple dough."],["Rest","The roll","Relaxed gluten rolls thin and doesn't spring back."],["A hot, dry pan","The puff","Steam puffs them and browns golden spots."]],
 oven:{melt:"The fat in the dough softens.",set:"The tortilla sets in seconds.",starch:"The flour sets soft.",steam:"Water flashes to steam and puffs the tortilla.",maillard:"Golden-brown spots where it touches the pan.",caramel:"Not reached."},
 hw:[["A cast-iron skillet or comal","Hot, even heat."],["A rolling pin","Thin, even rounds."],["A clean tea towel","Keeps them soft."]],
 myth:["Store tortillas are just as good","Try one warm","Fresh ones are soft, flaky and taste of butter-rich dough. They take 30 minutes start to finish."],
 begin:"Roll them thin and even. Thick spots stay doughy.",
 styles:{
 classic:{t:"Classic lard",d:"Soft, flaky, tender",sub:"Lard or shortening and hot water",piece:55,temp:450,bake:[1,2],chill:30,sheet:1,bstate:"soft",easy:1,prep:20,
  ing:{flour:300,powder:1,salt:1,lard:60,water:180},
  look:{c1:"#f3dfb4",c2:"#b98245"},
  why:[["Lard","Soft and flaky."],["Hot water","Supple dough."],["A little baking powder","A softer, puffier tortilla."],["Hot dry pan","Fast puff."]],
  cmp:["All-purpose","Lard","Hot","30 min","450°F","Soft, flaky"],
  steps:ftSteps("Rub in the lard with your fingers until it looks like coarse crumbs.")},
 butter:{t:"Butter",d:"Rich, buttery, soft",sub:"Butter instead of lard",piece:55,temp:450,bake:[1,2],chill:30,sheet:1,bstate:"soft",bn:"softened",prep:20,
  ing:{flour:300,powder:1,salt:1,butter:70,water:170},
  look:{c1:"#f3d9a6",c2:"#b98245"},
  why:[["Butter","Rich flavor."],["A bit more fat","Butter is part water."],["A bit less water","Balances the butter."],["Same hot pan","Same puff."]],
  cmp:["All-purpose","Butter","Hot","30 min","450°F","Rich, soft"],
  steps:ftSteps("Rub in the softened butter with your fingers until it looks like coarse crumbs.")}}};
AX["flour-tortillas"]={a:["Fat","Lard","Both","Butter"],b:["Texture","Flaky","Medium","Soft"],pos:{classic:[0,0],butter:[1,1]},
 presets:[["Classic lard","classic"],["Our pick","",[0,0],"Classic lard"],["Butter","butter"]]};
FIX["flour-tortillas"]=[
 {q:"Stiff and cracker-like",cause:"Cooked too long or pan too cool.",fix:"Use a hot pan and pull them at golden spots."},
 {q:"Shrink when rolled",cause:"Dough not rested.",fix:"Rest 30 minutes, covered."},
 {q:"Didn't puff",cause:"Pan not hot, or rolled unevenly.",fix:"Heat the pan fully and roll evenly."},
 {q:"Dry",cause:"Not kept covered.",fix:"Stack in a towel as they cook."}];
R["flour-tortillas"].timeline=[[0,null,"Into the pan","A thin round on a hot, dry pan."],[.4,null,"Bubbles","Bubbles form. Flip."],[.8,null,"Puff","Steam puffs the tortilla."],[1,null,"Done","Golden spots, still soft."]];

/* ===================== Corn tortillas ===================== */
const ctSteps=mix=>c=>[["Dough",mix+" Knead a minute, then cover and rest 15 minutes. It should feel like soft play dough: add water a spoon at a time if it cracks."],
 ["Press","Divide into "+c.n+" balls. Press each between two pieces of plastic in a tortilla press, or under a heavy flat pan, to about "+c.size+"."],
 ["Heat",hot(c,"medium-high")+" No fat needed."],
 ["Cook","Cook each tortilla "+c.bake+" in all: about 30 seconds until it releases, flip and cook 1 minute, until spotted underneath, then flip again and press gently with a spatula so it puffs, 15 to 30 seconds.","The puff means the layers separated. That's the sign of a soft, well-cooked tortilla."],
 ["Keep warm","Stack in a towel and keep covered. They soften as they steam."+c.top]];
R["corn-tortillas"]={n:"Corn tortillas",chillL:"rest",full:"corn tortillas",hero:"#E5BE5E",isNew:1,heat:"pan",
 lede:"Fresh corn tortillas are made from masa harina, water and salt, pressed thin and cooked on a hot, dry pan until they puff. They're naturally gluten-free, and nothing tastes more like corn.",
 batch:"count",unit:"tortillas",def:12,min:6,max:36,quick:[6,12,18,24],cap:"One tortilla",slots:1,
 sizes:{small:{l:"4½ in (11 cm)",s:"street taco",m:.65,dt:0,rs:.8},regular:{l:"6 in (15 cm)",s:"classic",m:1,dt:0,rs:1},large:{l:"7 in (18 cm)",s:"large",m:1.3,dt:0,rs:1.1}},perBase:"pan batch",
 mixL:"Flavor",mix:{plain:{l:"Classic"}},
 extras:{},
 cmpRows:["Masa","Water","Salt","Rest","Pan","Texture"],
 cast:[["Masa harina","The corn","Dried corn treated with lime and ground. Regular cornmeal won't work."],["Hot water","The dough","Hydrates the masa into a soft dough."],["A press","The thinness","Even, thin rounds."],["The puff","The test","A tortilla that puffs is cooked and soft."]],
 oven:{melt:"No fat: the masa just warms.",set:"The tortilla sets and releases from the pan.",starch:"The corn starch sets soft.",steam:"Steam puffs the layers apart.",maillard:"Toasty brown spots.",caramel:"Not reached."},
 hw:[["A tortilla press","Fast, even rounds."],["A cast-iron skillet or comal","Hot, even heat."],["A clean tea towel","Keeps them soft."]],
 myth:["Corn tortillas always crack","Not fresh ones","Cracking means the dough is too dry or they weren't kept warm and covered."],
 begin:"Use masa harina, not cornmeal, and keep the dough covered.",
 styles:{
 classic:{t:"Classic",d:"Soft, toasty, all corn",sub:"Masa harina, water and salt",piece:47,temp:450,bake:[2,3],chill:15,sheet:2,bstate:"oil",easy:1,prep:15,
  ing:{masa:230,water:330,salt:.5},
  look:{c1:"#efd27a",c2:"#a8742f"},
  why:[["Masa harina","True corn flavor."],["Hot water","Soft dough."],["Pressed thin","Even cooking."],["Hot pan","The puff."]],
  cmp:["Masa","Hot","A pinch","15 min","450°F","Soft"],
  steps:ctSteps("Mix the masa harina and salt, then add the hot water and mix into a soft dough.")},
 soft:{t:"Extra pliable",d:"Softer, easier to roll",sub:"A little flour and oil for beginners",piece:46,temp:450,bake:[2,3],chill:15,sheet:2,bstate:"oil",prep:15,
  ing:{masa:200,flour:30,water:310,oil:10,salt:.5},
  look:{c1:"#f0d585",c2:"#a8742f"},
  why:[["A little flour","More stretch, fewer cracks."],["A little oil","Softer."],["Same hot pan","Same puff."],["Contains wheat","Not gluten-free."]],
  cmp:["Masa + flour","Hot","A pinch","15 min","450°F","Pliable"],
  steps:ctSteps("Mix the masa harina, flour and salt, then add the hot water and oil and mix into a soft dough.")}}};
AX["corn-tortillas"]={a:["Flour","All masa","Mixed","Some wheat"],b:["Texture","Toasty","Medium","Soft"],pos:{classic:[0,0],soft:[1,1]},
 presets:[["Classic","classic"],["Our pick","",[0,0],"Classic, gluten-free"],["Extra pliable","soft"]]};
FIX["corn-tortillas"]=[
 {q:"Edges crack when pressed",cause:"Dough too dry.",fix:"Knead in water a spoon at a time."},
 {q:"Stick to the press",cause:"Dough too wet, or no plastic.",fix:"Use a cut zip-top bag and add a little masa."},
 {q:"Stiff",cause:"Cooked too long or not kept covered.",fix:"Cook just until spotted and stack in a towel."},
 {q:"Didn't puff",cause:"Pan not hot.",fix:"Heat the pan fully and press gently after the second flip."}];
R["corn-tortillas"].timeline=[[0,null,"Onto the pan","A pressed round on a hot, dry pan."],[.25,null,"Releases","It lifts easily. Flip."],[.75,null,"Spotted","Brown spots underneath. Flip again."],[1,null,"Puff","A gentle press and it puffs."]];

/* ===================== Scallion pancakes ===================== */
const spSteps=dough=>c=>[["Dough",dough+" Knead 5 to 7 minutes, until smooth. Cover and rest "+c.chill+"."],
 ["Fill","Divide into "+c.n+" pieces. Roll each into a thin rectangle, brush with sesame oil, sprinkle with scallions and a pinch of salt, and roll up from a long side into a rope. Coil the rope into a spiral, tuck the end under, and roll it out again into a round about ¼ in (6 mm) thick.","The coil makes the flaky layers."],
 ["Heat","Heat a thin layer of oil, about 1 tablespoon per pancake, in a skillet over medium to about "+c.temp+"."],
 ["Cook","Cook each pancake "+c.bake+" in all: 2 to 3 minutes per side, until golden brown and crisp, adding oil as needed."],
 ["Serve","Drain on a rack, cut into wedges and serve hot with soy sauce."+c.top]];
R["scallion-pancakes"]={n:"Scallion pancakes",chillL:"rest",full:"scallion pancakes",hero:"#C99A3A",isNew:1,heat:"pan",
 lede:"Scallion pancakes are flaky, chewy flatbreads layered with sesame oil and scallions, then pan-fried until crisp. A hot-water dough makes them tender, and rolling them up and coiling them makes the layers.",
 batch:"count",unit:"pancakes",def:4,min:2,max:12,quick:[2,4,6,8],cap:"One pancake, top view",slots:1,
 sizes:{small:{l:"Small",s:"about 6 in (15 cm)",m:.6,dt:-1,rs:.8},regular:{l:"Classic",s:"about 8 in (20 cm)",m:1,dt:0,rs:1},large:{l:"Large",s:"about 10 in (25 cm)",m:1.5,dt:1,rs:1.15}},perBase:"pan batch",
 mixL:"Extras",mix:{plain:{l:"Classic"}},
 extras:{},
 cmpRows:["Flour","Water","Filling","Rest","Pan","Texture"],
 cast:[["Hot water","The tenderness","Partly cooks the starch for a soft, easy-to-roll dough."],["Sesame oil","The layers","Keeps the layers apart as they cook."],["The coil","The flakes","Rolling and coiling makes dozens of layers."],["Pan-frying","The crunch","A thin film of hot oil crisps the outside."]],
 oven:{melt:"The oil in the layers heats and separates them.",set:"The outside sets crisp.",starch:"The starch sets chewy inside.",steam:"Steam puffs the layers apart.",maillard:"The outside turns golden brown.",caramel:"The scallions caramelize at the edges."},
 hw:[["A cast-iron or nonstick skillet","Even, golden frying."],["A rolling pin","Thin, even rounds."],["A wire rack","Keeps the bottoms crisp."]],
 myth:["They're deep-fried","No","They're pan-fried in a thin layer of oil."],
 begin:"Roll thin before you coil: more layers.",
 styles:{
 classic:{t:"Classic flaky",d:"Flaky, chewy, crisp",sub:"Hot-water dough, rolled and coiled",piece:120,temp:350,bake:[5,6],chill:30,sheet:1,bstate:"oil",easy:1,prep:30,
  ing:{flour:300,water:180,salt:.75,scallions:60,sesoil:30,fryoil:60},
  look:{c1:"#d9a24e",c2:"#7a9a3a"},
  why:[["Hot water","Tender dough."],["Coiled","Flaky layers."],["Pan-fried","Crisp outside."],["Scallions","Fresh, oniony flavor."]],
  cmp:["All-purpose","Hot water","Scallions + sesame oil","30 min","350°F","Flaky"],
  steps:spSteps("Mix the flour and salt. Stir in the boiling water, then knead in a little cold water if it's dry.")},
 chewy:{t:"Chewy",d:"Chewier, sturdier",sub:"Cold-water dough for more chew",piece:120,temp:350,bake:[5,6],chill:60,sheet:1,bstate:"oil",prep:30,
  ing:{flour:300,water:175,salt:.75,scallions:60,sesoil:30,fryoil:60},
  look:{c1:"#cf9a45",c2:"#7a9a3a"},
  why:[["Cold water","More gluten, more chew."],["Longer rest","Easier to roll."],["Same coil","Same layers."],["Same frying","Same crunch."]],
  cmp:["All-purpose","Cold water","Scallions + sesame oil","1 hour","350°F","Chewy"],
  steps:spSteps("Mix the flour and salt, then stir in the cold water.")}}};
AX["scallion-pancakes"]={a:["Dough","Hot water","Mixed","Cold water"],b:["Texture","Tender","Medium","Chewy"],pos:{classic:[0,0],chewy:[1,1]},
 presets:[["Classic flaky","classic"],["Our pick","",[0,0],"Classic flaky"],["Chewy","chewy"]]};
FIX["scallion-pancakes"]=[
 {q:"Not flaky",cause:"Not enough oil in the layers, or rolled too hard.",fix:"Brush the oil all over and roll gently after coiling."},
 {q:"Greasy",cause:"Oil not hot enough.",fix:"Heat the oil until it shimmers before the pancake goes in."},
 {q:"Doughy middle",cause:"Too thick.",fix:"Roll to ¼ in (6 mm)."},
 {q:"Scallions burst out",cause:"Rolled too thin over the scallions.",fix:"Slice them thinly and roll gently."}];
R["scallion-pancakes"].timeline=[[0,null,"Into the pan","A coiled round in hot oil."],[.5,null,"Flip","Golden and crisp underneath."],[1,null,"Done","Golden brown on both sides."]];

/* ===================== Welsh cakes ===================== */
R["welsh-cakes"]={n:"Welsh cakes",full:"Welsh cakes",hero:"#D9A45E",isNew:1,heat:"pan",
 lede:"Welsh cakes are buttery little cakes with currants, somewhere between a scone and a cookie, cooked on a griddle instead of baked. Dust them with sugar while they're warm.",
 batch:"count",unit:"cakes",def:18,min:9,max:54,quick:[9,18,27,36],cap:"One cake, side view",slots:1,
 sizes:{small:{l:"Small",s:"2 in (5 cm) cutter",m:.65,dt:-1,rs:.85},regular:{l:"Classic",s:"2½ in (6 cm) cutter",m:1,dt:0,rs:1},large:{l:"Large",s:"3 in (7.5 cm) cutter",m:1.4,dt:1,rs:1.1}},perBase:"griddle batch",
 mixL:"Fruit",mix:{currant:{l:"Currant"},none:{l:"Plain",names:{currants:"Currants or raisins (optional)"}}},
 extras:{},
 cmpRows:["Fat","Sugar","Egg","Fruit","Griddle","Texture"],
 cast:[["Cold butter","The short crumb","Rubbed in like a scone."],["Currants","The classic","Small and sweet."],["Spice","The warmth","A little nutmeg and cinnamon."],["Low griddle","The cook","Golden outside, cooked through."]],
 oven:{melt:"The butter melts into the crumb.",set:"The egg sets the cakes.",starch:"The crumb sets soft and short.",steam:"Baking powder lifts them a little.",maillard:"The faces turn golden brown.",caramel:"The sugar dusting melts on the warm cakes."},
 hw:[["A cast-iron skillet or griddle","Steady, low heat."],["A sharp metal cutter","Clean edges."],["A pastry blender or grater","For the cold butter."]],
 myth:["They're just scones","Cousins","They're richer and sweeter, rolled thinner and griddled, not baked."],
 begin:"Keep the heat at medium-low so the middles cook.",
 styles:{
 classic:{t:"Classic",d:"Buttery, tender, spiced",sub:"Butter, currants and a little spice",piece:30,temp:325,bake:[6,8],chill:0,sheet:6,bstate:"cold",bn:"cold, cubed",easy:1,prep:20,
  ing:{flour:225,white:75,powder:1,salt:.25,nutmeg:.25,cinnamon:.25,butter:100,currants:75,egg:1,milk:15,dust:25},
  look:{r:100,h:30,dome:3,wob:.03,c1:"#d9a45e",c2:"#b97a3a",chips:8},
  why:[["Rubbed-in butter","Tender crumb."],["Currants","Classic sweetness."],["Medium-low griddle","Cooked through."],["Sugar dusting","A sweet finish."]],
  cmp:["Butter","Granulated","1","Currants","325°F","Tender"],
  steps:c=>[["Dough","Whisk the flour, sugar, baking powder, salt and spices. Rub in the cold butter until it looks like breadcrumbs. Stir in the currants, then the beaten "+c.egg+" and milk, to make a firm dough."+c.mixIn],
   ["Cut","Roll out ¼ in (6 mm) thick and cut "+c.n+" rounds, then press the scraps together and roll them out once more to cut the rest."],
   ["Heat",hot(c,"medium-low")+" Brush it with a little butter."],
   ["Cook","Cook "+c.per+" at a time, "+c.bake+" in all: about 3 minutes per side, until golden brown and the sides no longer look wet."],
   ["Sugar","Toss the warm cakes in sugar and cool on a wire rack at least 5 minutes."+c.top]]}}};
AX["welsh-cakes"]={a:["Sweetness","Light","Medium","Sweet"],b:["Spice","Mild","Medium","Warm"],pos:{classic:[.5,.5]},
 presets:[["Classic","classic"],["Our pick","",[.5,.5],"Classic"],["Classic","classic"]]};
FIX["welsh-cakes"]=[
 {q:"Burnt outside, raw inside",cause:"Griddle too hot.",fix:"Medium-low heat, about 325°F (165°C)."},
 {q:"Crumbly dough",cause:"Too little liquid.",fix:"Add milk a teaspoon at a time."},
 {q:"Tough",cause:"Overworked.",fix:"Mix just until it comes together."},
 {q:"Pale",cause:"Pan too cool.",fix:"Heat the pan fully first."}];
R["welsh-cakes"].timeline=[[0,null,"On the griddle","Cut rounds on a medium-low pan."],[.5,null,"Flip","Golden underneath."],[1,null,"Done","Golden on both sides, sides no longer wet."]];

/* ===================== Skillet flatbread ===================== */
R["skillet-flatbread"]={n:"Skillet flatbread",chillL:"rest",full:"skillet flatbread",hero:"#E2B46A",isNew:1,heat:"pan",
 lede:"Two-ingredient-style flatbread: flour, yogurt and baking powder rolled out and cooked in a hot skillet until puffed and charred in spots. No yeast and no oven, on the table in 30 minutes. Brush with garlic butter.",
 batch:"count",unit:"flatbreads",def:6,min:2,max:16,quick:[2,4,6,8],cap:"One flatbread",slots:1,
 sizes:{small:{l:"Small",s:"about 6 in (15 cm)",m:.6,dt:-1,rs:.8},regular:{l:"Classic",s:"about 8 in (20 cm)",m:1,dt:0,rs:1},large:{l:"Large",s:"about 10 in (25 cm)",m:1.5,dt:1,rs:1.15}},perBase:"pan batch",
 mixL:"Topping",mix:{garlic:{l:"Garlic butter",add:{gbrush:56,tgarlic:1,parsley:1}},plain:{l:"Plain"}},
 extras:{},
 cmpRows:["Flour","Dairy","Lift","Rest","Pan","Texture"],
 cast:[["Yogurt","The tang and softness","Liquid, fat and acid in one."],["Baking powder","The puff","Lift without yeast."],["Hot skillet","The char","Puffs and spots in minutes."],["Garlic butter","The finish","Brushed on hot."]],
 oven:{melt:"The dough relaxes in the hot pan.",set:"The bottom sets and bubbles rise.",starch:"Starches set soft and chewy.",steam:"Steam and baking powder puff it.",maillard:"Charred brown spots.",caramel:"Not reached."},
 hw:[["A cast-iron skillet","Hot, even heat for char."],["A rolling pin","Thin, even rounds."],["A pastry brush","For the garlic butter."]],
 myth:["Flatbread needs yeast","Not this one","Baking powder and yogurt do the lifting."],
 begin:"Get the pan properly hot before the first one.",
 styles:{
 classic:{t:"Classic yogurt",d:"Soft, puffy, charred",sub:"Flour, yogurt and baking powder",piece:80,temp:400,bake:[4,5],chill:15,sheet:1,bstate:"oil",easy:1,prep:15,
  ing:{flour:250,powder:1.5,salt:.75,yogurt:220},
  look:{c1:"#ecc483",c2:"#a8682a"},
  why:[["Yogurt","Soft and tangy."],["Baking powder","Puff without yeast."],["Hot pan","Charred spots."],["Thin rounds","Cook through fast."]],
  cmp:["All-purpose","Yogurt","Powder","15 min","400°F","Soft"],
  steps:c=>[["Dough","Whisk the flour, baking powder and salt. Stir in the yogurt, then knead 1 to 2 minutes into a soft dough. Cover and rest "+c.chill+"."],
   ["Roll","Divide into "+c.n+" pieces and roll each into a round about ¼ in (6 mm) thick."],
   ["Heat",hot(c,"medium-high")],
   ["Cook","Cook each flatbread "+c.bake+" in all: about 2 minutes per side, until puffed, with charred golden spots, and cooked through."],
   ["Finish",(c.mixKey==="garlic"?"Stir the garlic powder and parsley into the melted garlic butter and brush over the hot flatbreads. ":"")+"Stack in a towel to keep soft."+c.top]]},
 wheat:{t:"Half whole wheat",d:"Nutty, hearty",sub:"Half whole wheat, a little more yogurt",piece:80,temp:400,bake:[4,5],chill:15,sheet:1,bstate:"oil",prep:15,
  ing:{flour:125,ww:125,powder:1.5,salt:.75,yogurt:230},
  look:{c1:"#d9a865",c2:"#8a5a2a"},
  why:[["Whole wheat","Nutty."],["More yogurt","Bran soaks it up."],["Same pan","Same char."],["Same rest","Easier rolling."]],
  cmp:["Half whole wheat","Yogurt","Powder","15 min","400°F","Hearty"],
  steps:c=>[["Dough","Whisk both flours, the baking powder and salt. Stir in the yogurt, then knead 1 to 2 minutes into a soft dough. Cover and rest "+c.chill+"."],
   ["Roll","Divide into "+c.n+" pieces and roll each into a round about ¼ in (6 mm) thick."],
   ["Heat",hot(c,"medium-high")],
   ["Cook","Cook each flatbread "+c.bake+" in all: about 2 minutes per side, until puffed, with charred golden spots, and cooked through."],
   ["Finish",(c.mixKey==="garlic"?"Stir the garlic powder and parsley into the melted garlic butter and brush over the hot flatbreads. ":"")+"Stack in a towel to keep soft."+c.top]]}}};
AX["skillet-flatbread"]={a:["Flour","White","Mixed","Wheat"],b:["Texture","Soft","Medium","Hearty"],pos:{classic:[0,0],wheat:[1,1]},
 presets:[["Classic yogurt","classic"],["Our pick","",[.3,.3],"Mostly white, a little wheat"],["Half whole wheat","wheat"]]};
FIX["skillet-flatbread"]=[
 {q:"Doughy inside",cause:"Too thick or pan too hot.",fix:"Roll to ¼ in (6 mm) and use medium-high, not high."},
 {q:"Tough",cause:"Too much flour while rolling.",fix:"Use the lightest dusting."},
 {q:"No char",cause:"Pan not hot enough.",fix:"Heat 5 minutes first."},
 {q:"Sticky dough",cause:"Thin yogurt.",fix:"Use thick yogurt, or add flour a spoon at a time."}];
R["skillet-flatbread"].timeline=[[0,null,"Into the pan","A thin round in a hot skillet."],[.4,null,"Bubbles","The dough puffs."],[.5,null,"Flip","Charred spots underneath."],[1,null,"Done","Puffed and spotted on both sides."]];
}

/* ===================== Fried (r.heat 'oil'): churros, beignets, doughnuts =====================
   style.temp is the oil temperature. Every fry recipe says: heavy pot no more than half full, a deep-fry thermometer,
   a lid nearby, never water on hot oil, back to temperature between batches, cool the oil before moving it. */
const oilUp=(c,deep)=>"Pour oil into a heavy pot to about "+deep+" deep, no more than half full. Clip on a deep-fry thermometer and heat over medium to "+c.temp+". Keep a lid and a sheet pan nearby, and never put water on hot oil.";
const oilDone="Turn off the heat and let the oil cool completely before you move or strain it.";
function stoveB({R,ING,AX,FIX}){
Object.assign(ING,{
 deepoil:{n:'Neutral oil with a high smoke point (canola, peanut or vegetable), for frying',fixed:'About 2 qt (2 L)',fixedM:'About 2 L',top:1},
 gpsugar:{n:'Powdered sugar, for the glaze',cup:120,top:1},
 gmilk:{n:'Milk, for the glaze',cup:240,top:1,al:'milk'},
 gvan:{n:'Vanilla extract, for the glaze',tsp:4.2,top:1}});

/* ===================== Churros ===================== */
const chFry=c=>[["Heat the oil",oilUp(c,"2 in (5 cm)")],
 ["Fry","Spoon the dough into a piping bag with a large open star tip, about ½ in (1 cm). Pipe "+c.size+" lengths straight into the oil, snipping them off with scissors, "+c.per+" at a time. Fry "+c.bake+", turning once, until deep golden brown and crisp all over. Break the first one open: it should be cooked through, with no wet dough in the middle. Let the oil come back to "+c.temp+" between batches.","The star ridges help the churros cook through and keep them from bursting in the oil."],
 ["Coat","Drain a minute on a rack, then roll the warm churros in cinnamon sugar."+c.top+" "+oilDone]];
R.churros={n:"Churros",full:"churros",hero:"#C9822F",isNew:1,heat:"oil",lock:["egg"],
 lede:"Churros are piped dough fried until crisp and rolled in cinnamon sugar. The bakery kind is a choux-style dough with butter and eggs, soft and custardy inside. The Spanish kind is just flour, water and salt, crunchier and made for dunking in hot chocolate.",
 batch:"count",unit:"churros",def:24,min:12,max:48,quick:[12,24,36,48],cap:"Two churros",slots:1,
 sizes:{small:{l:"3 in (7.5 cm)",s:"bite-size",m:.75,dt:0,rs:.85},regular:{l:"4 in (10 cm)",s:"classic",m:1,dt:0,rs:1},large:{l:"6 in (15 cm)",s:"fair size",m:1.5,dt:1,rs:1.15}},perBase:"fry batch",
 mixL:"Coating",mix:{cin:{l:"Cinnamon sugar"}},
 extras:{},
 cmpRows:["Dough","Liquid","Eggs","Fat","Oil","Texture"],
 cast:[["Cooked dough","The base","Flour cooked into boiling water makes a thick paste that holds a piped shape."],["Eggs","The custardy middle","Beaten in, they puff the dough and keep the inside soft."],["A star tip","The ridges","More crunch, and the dough cooks through without bursting."],["Hot oil","The crust","At the right temperature, the outside crisps before oil soaks in."]],
 oven:{melt:"The butter in the dough loosens as it hits the oil.",set:"The outside sets into crisp ridges in seconds.",starch:"The cooked starch sets the inside soft.",steam:"Water in the dough steams and puffs it.",maillard:"The ridges turn deep golden brown.",caramel:"The cinnamon sugar clings to the warm, oily crust."},
 hw:[["A heavy pot or Dutch oven","Holds the oil temperature steady."],["A deep-fry thermometer","The only way to know the oil is right."],["A piping bag with a large open star tip","The ridges are the point."],["A spider or slotted spoon","Lifts them out safely."]],
 myth:["Churros are too dangerous to make at home","Not with care","A heavy pot no more than half full, a thermometer and a lid nearby make home frying safe."],
 begin:"Check the oil with a thermometer, not by eye.",
 styles:{
 bakery:{t:"Bakery-style",d:"Crisp outside, custardy inside",sub:"Choux-style dough with butter and eggs",piece:27,temp:375,bake:[2,3],chill:0,sheet:5,bstate:"melted",bn:"cut in pieces",easy:1,prep:20,
  ing:{water:240,butter:113,white:25,salt:.5,flour:125,egg:3,vanilla:1,deepoil:1,csugar:75},
  look:{c1:"#c9822f",c2:"#f3d7a6"},
  why:[["Butter and eggs","Soft, custardy middle."],["A cooked dough","Holds the piped ridges."],["375°F oil","Crisp before it soaks up oil."],["Cinnamon sugar","Sticks to the warm crust."]],
  cmp:["Choux","Water","3","Butter","375°F","Crisp, soft inside"],
  steps:c=>[["Cook the dough","Bring the water, butter, sugar and salt to a boil in a saucepan. Add the flour all at once and stir over medium-low heat until it pulls into a smooth ball, 1 to 2 minutes."],
   ["Eggs","Cool the dough 5 minutes, then beat in the "+c.egg+" one at a time with the vanilla, until thick, smooth and glossy.","Too-hot dough cooks the eggs. Wait until it's warm, not steaming."],
   ...chFry(c)]},
 spanish:{t:"Spanish-style",d:"Crunchy, lean, for dunking",sub:"Just flour, water, salt and a little oil",piece:16,temp:375,bake:[2,3],chill:0,sheet:5,bstate:"oil",prep:15,
  ing:{water:250,salt:.5,white:12,oil:15,flour:125,deepoil:1,csugar:60},
  look:{c1:"#b9772a",c2:"#f0d6a0"},
  why:[["No eggs","Crunchier and lighter."],["Boiling water","Cooks the flour into a stiff, pipeable dough."],["Thin ropes","Cook through fast."],["Dunk them","Traditional with thick hot chocolate."]],
  cmp:["Flour and water","Water","None","A little oil","375°F","Crunchy"],
  steps:c=>[["Cook the dough","Bring the water, salt, sugar and oil to a boil. Take it off the heat, add the flour all at once and stir hard until it forms a smooth, stiff dough with no dry bits. Cool 10 minutes."],
   ...chFry(c)]}}};
AX.churros={a:["Dough","Bakery","Medium","Spanish"],b:["Texture","Soft middle","Medium","Crunchy"],pos:{bakery:[0,0],spanish:[1,1]},
 presets:[["Bakery-style","bakery"],["Our pick","",[0,0],"Bakery-style"],["Spanish-style","spanish"]]};
FIX.churros=[
 {q:"Raw or doughy inside",cause:"Oil too hot, or churros too thick.",fix:"Keep the oil at 375°F (190°C) and use a ½ in (1 cm) tip."},
 {q:"Greasy",cause:"Oil too cool.",fix:"Wait for the thermometer between batches."},
 {q:"Burst in the oil",cause:"Smooth tip or air pockets.",fix:"Use an open star tip and pack the bag without air."},
 {q:"Cinnamon sugar won't stick",cause:"Churros cooled too long.",fix:"Roll them within a minute of frying."}];
R.churros.timeline=[[0,null,"Into the oil","Piped ridges hit 375°F (190°C) oil and bubble hard."],[.4,null,"Turn","The underside is golden. Turn them."],[1,null,"Done","Deep golden all over, bubbles slowing."]];

/* ===================== Beignets ===================== */
const bgSteps=(rise)=>c=>[["Dough","Mix the flour, sugar, yeast and salt. Add the warm water, evaporated milk, "+c.egg+" and soft shortening and mix into a soft, slightly sticky dough. Knead 5 to 7 minutes, until smooth."],
 ["Rise",rise],
 ["Cut","Roll the dough ¼ in (6 mm) thick on a floured counter and cut into "+c.n+" squares, about "+c.size+". Rest them 15 minutes under a towel while the oil heats."],
 ["Heat the oil",oilUp(c,"2 in (5 cm)")],
 ["Fry","Fry "+c.per+" at a time, "+c.bake+" in all: about 1 minute per side, until puffed and golden. Tear the first one open: it should be fluffy and cooked through. Let the oil come back to "+c.temp+" between batches."],
 ["Sugar","Drain on a rack and bury them in powdered sugar while warm."+c.top+" "+oilDone]];
R.beignets={n:"Beignets",chillL:"rise",full:"beignets",hero:"#E8C27A",isNew:1,heat:"oil",
 lede:"New Orleans beignets are squares of soft yeast dough fried until they puff up hollow and golden, then buried in powdered sugar. Evaporated milk makes them rich and tender. Eat them hot.",
 batch:"count",unit:"beignets",def:30,min:12,max:60,quick:[12,24,30,48],cap:"A beignet, dusted",slots:1,
 sizes:{small:{l:"2 in (5 cm)",s:"bite-size",m:.5,dt:0,rs:.8},regular:{l:"3 in (7.5 cm)",s:"café size",m:1,dt:0,rs:1},large:{l:"4 in (10 cm)",s:"large",m:1.6,dt:1,rs:1.15}},perBase:"fry batch",
 mixL:"Topping",mix:{sugar:{l:"Powdered sugar"}},
 extras:{},
 cmpRows:["Flour","Milk","Egg","Rise","Oil","Texture"],
 cast:[["Evaporated milk","The richness","Concentrated milk for a tender, slightly sweet dough."],["Yeast","The puff","The gas expands in hot oil and puffs them hollow."],["Thin squares","The shape","Rolled thin, they puff and cook through in two minutes."],["Powdered sugar","The finish","Lots of it."]],
 oven:{melt:"The fat in the dough softens in the oil.",set:"The crust sets as the beignet puffs.",starch:"The crumb sets light and airy.",steam:"Steam and yeast gas puff the middle hollow.",maillard:"Golden brown outside.",caramel:"Not reached at frying speed."},
 hw:[["A heavy pot or Dutch oven","Holds the oil temperature steady."],["A deep-fry thermometer","The only way to know the oil is right."],["A spider or slotted spoon","Lifts them out safely."],["A rolling pin","Even thickness, even puff."]],
 myth:["Beignets are just square doughnuts","Close cousins","They're rolled thinner, so they puff hollow and cook in two minutes."],
 begin:"Roll them thin and even, so they puff and cook through.",
 styles:{
 classic:{t:"Classic",d:"Puffy, tender, rich",sub:"Evaporated milk, same day",piece:33,temp:350,bake:[2,3],chill:105,sheet:4,bstate:"soft",bn:"softened",easy:1,prep:30,
  ing:{flour:500,white:50,yeast:2.25,salt:1.5,water:180,evap:180,egg:1,shortening:28,deepoil:1,rollpow:120},
  look:{h:60,layers:1,c1:"#e8c27a",c2:"#f6e8c8",frost:1},
  why:[["Evaporated milk","Rich, tender."],["Rolled ¼ in","Puffs hollow."],["350°F oil","Cooks through before it browns too far."],["Powdered sugar","The classic."]],
  cmp:["All-purpose","Evaporated","1","1½ hours","350°F","Puffy, tender"],
  steps:bgSteps("Cover and let rise in a warm place until doubled, about 1½ hours.")},
 overnight:{t:"Overnight",d:"More flavor, easy morning",sub:"Less yeast, a night in the fridge",piece:33,temp:350,bake:[2,3],chill:720,sheet:4,bstate:"soft",bn:"softened",prep:30,
  ing:{flour:500,white:50,yeast:1,salt:1.5,water:180,evap:180,egg:1,shortening:28,deepoil:1,rollpow:120},
  look:{h:60,layers:1,c1:"#e2b86a",c2:"#f6e8c8",frost:1},
  why:[["Less yeast","Slow, flavorful rise."],["Cold dough","Easier to roll and cut."],["Same oil","Same puff."],["Fresh for breakfast","Dough is ready when you wake up."]],
  cmp:["All-purpose","Evaporated","1","Overnight","350°F","Puffy, flavorful"],
  steps:bgSteps("Cover and refrigerate 8 to 24 hours. Roll it straight from the fridge.")}}};
AX.beignets={a:["Rise","Same day","Medium","Overnight"],b:["Flavor","Mild","Medium","Deeper"],pos:{classic:[0,0],overnight:[1,1]},
 presets:[["Classic","classic"],["Our pick","",[0,0],"Classic"],["Overnight","overnight"]]};
FIX.beignets=[
 {q:"Didn't puff",cause:"Rolled too thick, or oil too cool.",fix:"Roll ¼ in (6 mm) and wait for 350°F (175°C)."},
 {q:"Raw in the middle",cause:"Oil too hot, browning before cooking through.",fix:"Keep it at 350°F (175°C) and fry 2 to 3 minutes."},
 {q:"Greasy",cause:"Oil too cool or pot crowded.",fix:"Fry a few at a time and let the oil recover."},
 {q:"Dense",cause:"Underproofed.",fix:"Let the dough fully double."}];
R.beignets.timeline=[[0,null,"Into the oil","A thin square sinks, then floats."],[.4,null,"Puff","It balloons. Flip it."],[1,null,"Done","Golden on both sides, hollow and light."]];

/* ===================== Yeast doughnuts ===================== */
const dnSteps=(rise)=>c=>[["Dough","Mix the flour, sugar, yeast and salt. Add the warm milk, "+c.egg+", vanilla and soft butter and mix into a soft dough. Knead 6 to 8 minutes, until smooth and elastic."],
 ["Rise",rise],
 ["Cut","Roll ½ in (1.3 cm) thick and cut "+c.n+" doughnuts with a "+c.size+" doughnut cutter, keeping the holes. Set them on floured parchment squares, cover and let rise until puffy, 30 to 45 minutes (up to an hour if the dough came from the fridge)."],
 ["Heat the oil",oilUp(c,"2 to 3 in (5 to 7.5 cm)")],
 ["Fry","Slide them in on their parchment squares (pull the paper out with tongs), "+c.per+" at a time. Fry "+c.bake+" in all: about 1 minute per side, until deep golden, with a pale ring around the middle. Holes take 30 to 45 seconds a side. Break the first one open: it should be cooked through and fluffy. Let the oil come back to "+c.temp+" between batches."],
 ["Finish",c=>"" ]];
const dnFinish=c=>c.mixKey==="cin"?"Drain a minute on a rack, then toss the warm doughnuts in cinnamon sugar. "+oilDone:"Drain on a rack for 5 minutes. Whisk the powdered sugar, milk and vanilla into a glaze, dip the warm doughnuts and set them back on the rack. "+oilDone;
R["yeast-doughnuts"]={n:"Yeast doughnuts",chillL:"rise",full:"yeast doughnuts",hero:"#D9A04E",isNew:1,heat:"oil",
 lede:"Raised doughnuts are soft, rich yeast dough, cut into rings, proofed until puffy and fried until golden with that pale ring around the middle. Glaze them warm or roll them in cinnamon sugar.",
 batch:"count",unit:"doughnuts",def:16,min:8,max:32,quick:[8,12,16,24],cap:"A glazed doughnut",slots:1,
 sizes:{small:{l:"2½ in (6 cm)",s:"small",m:.7,dt:0,rs:.85},regular:{l:"3 in (7.5 cm)",s:"classic",m:1,dt:0,rs:1},large:{l:"3½ in (9 cm)",s:"large",m:1.35,dt:1,rs:1.1}},perBase:"fry batch",
 mixL:"Finish",mix:{glaze:{l:"Vanilla glaze",add:{gpsugar:240,gmilk:60,gvan:1}},cin:{l:"Cinnamon sugar",add:{csugar:100}}},
 extras:{},
 cmpRows:["Flour","Milk","Eggs","Rise","Oil","Texture"],
 cast:[["Milk, eggs and butter","The richness","An enriched dough is soft and tender."],["Two rises","The airiness","The second proof makes them light."],["350°F oil","The ring","Puffy dough floats high, leaving a pale stripe around the middle."],["Warm glaze","The shine","Dip while warm so it sets thin and glossy."]],
 oven:{melt:"The butter in the dough softens.",set:"The crust sets as the doughnut floats.",starch:"The crumb sets soft and fluffy.",steam:"Steam and yeast gas puff them.",maillard:"Deep golden faces.",caramel:"Not reached at frying speed."},
 hw:[["A heavy pot or Dutch oven","Holds the oil temperature steady."],["A deep-fry thermometer","The only way to know the oil is right."],["A doughnut cutter","Or two round cutters."],["A wire rack","Drains them and catches the glaze."]],
 myth:["Doughnuts soak up tons of oil","Only if it's too cool","At 350°F (175°C), steam pushes out and keeps oil from soaking in."],
 begin:"Proof them until puffy. Underproofed doughnuts are dense and greasy.",
 styles:{
 classic:{t:"Classic raised",d:"Light, soft, glazed",sub:"Same-day enriched dough",piece:59,temp:350,bake:[2,3],chill:100,sheet:3,bstate:"soft",bn:"softened",easy:1,prep:40,
  ing:{flour:480,white:50,yeast:2.25,salt:1.5,milk:240,egg:2,vanilla:1,butter:56,deepoil:1},
  look:{c1:"#d9a04e",c2:"#f6e8c8"},
  why:[["Enriched dough","Soft and tender."],["Two rises","Light and airy."],["350°F oil","Cooked through, golden."],["Warm glaze","Thin and shiny."]],
  cmp:["All-purpose","Milk","2","1½ hours","350°F","Light, fluffy"],
  steps:c=>{const st=dnSteps("Cover and let rise until doubled, about 1 hour.")(c);st[5]=["Finish",dnFinish(c)];return st}},
 overnight:{t:"Overnight",d:"Deeper flavor, easy morning",sub:"Less yeast, a night in the fridge",piece:59,temp:350,bake:[2,3],chill:825,sheet:3,bstate:"soft",bn:"softened",prep:40,
  ing:{flour:480,white:50,yeast:1,salt:1.5,milk:240,egg:2,vanilla:1,butter:56,deepoil:1},
  look:{c1:"#cf9645",c2:"#f6e8c8"},
  why:[["Less yeast","Slow, flavorful rise."],["Cold dough","Cuts cleanly."],["Second rise","Still needed in the morning."],["Same oil","Same golden ring."]],
  cmp:["All-purpose","Milk","2","Overnight","350°F","Fluffy, flavorful"],
  steps:c=>{const st=dnSteps("Cover and refrigerate 8 to 24 hours. Roll it cold.")(c);st[5]=["Finish",dnFinish(c)];return st}}}};
AX["yeast-doughnuts"]={a:["Rise","Same day","Medium","Overnight"],b:["Flavor","Mild","Medium","Deeper"],pos:{classic:[0,0],overnight:[1,1]},
 presets:[["Classic raised","classic"],["Our pick","",[0,0],"Classic raised"],["Overnight","overnight"]]};
FIX["yeast-doughnuts"]=[
 {q:"Greasy",cause:"Oil too cool or underproofed.",fix:"Keep the oil at 350°F (175°C) and proof until puffy."},
 {q:"Raw inside, dark outside",cause:"Oil too hot.",fix:"Turn it down and check with the thermometer."},
 {q:"No white ring",cause:"Underproofed, so they sink low.",fix:"Proof until they spring back slowly when poked."},
 {q:"Collapsed when moved",cause:"Overproofed or handled.",fix:"Proof on parchment squares and slide them in on the paper."}];
R["yeast-doughnuts"].timeline=[[0,null,"Into the oil","Puffy rings float high."],[.45,null,"Flip","Deep golden underneath, pale ring showing."],[1,null,"Done","Golden on both sides, cooked through."]];
}
