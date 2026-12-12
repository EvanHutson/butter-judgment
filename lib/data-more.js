// Library expansion to 50 recipes (Dec 2026). Called once from the end of data.js with its tables,
// so nothing here imports data.js (no circular import). Same recipe shape as data.js.
/* eslint-disable */
export function addMore({R,ING,AX,FIX,GROUP}){

/* Allergen tags for ingredients outside the swap groups. Diet versions refuse to run while one of these is
   in the recipe, and the allergen line names it. */
const TAG={milk:['cheddar','cream','sourcream','creamcheese','ccheese','evap','fcream','fbutter','fbutter2','pcream','crustbutter','cbutter','pbutter','hbutter','lbutter','kisses','wchips','gcream','wcream','fmilk'],
 wheat:['bread','cake','ww','tipo00','graham'],eggs:['wash'],'tree nuts':['nuts','pecans','phalves','mac'],peanuts:['pb'],sesame:['sesame','everything']};
for(const t in TAG)for(const k of TAG[t])if(ING[k]&&!ING[k].al)ING[k].al=t;

Object.assign(ING,{
 ljuice:{n:'Fresh lemon juice',cup:240},
 carrots:{n:'Carrots, peeled and finely grated',cup:110},
 pineapple:{n:'Crushed pineapple, well drained',cup:245},
 shcoconut:{n:'Sweetened shredded coconut',cup:85},
 apples:{n:'Apples, peeled, cored and sliced ¼ in (6 mm) thick (a mix of tart and sweet)',cup:125,cnt:[140,'medium apple','medium apples']},
 sflour:{n:'All-purpose flour, for the topping',cup:125,sub:', for the topping',al:'wheat'},
 sbutter:{n:'Unsalted butter, for the topping',cup:227,stick:1,sub:', for the topping',al:'milk'},
 sbrown:{n:'Light brown sugar, for the topping',cup:200},
 bsoda:{n:'Baking soda, for the bath (in 10 cups / 2.4 L water)',fixed:'⅔ cup',top:1},
 psalt:{n:'Coarse pretzel salt or flaky salt',fixed:'For sprinkling',top:1},
 halfhalf:{n:'Half-and-half (or half cream, half whole milk)',cup:242,al:'milk'},
 bacon:{n:'Thick-cut bacon, chopped',cup:150,oz:1},
 gruyere:{n:'Gruyère or Swiss cheese, grated',cup:100,oz:1,al:'milk'},
 spinach:{n:'Frozen chopped spinach, thawed and squeezed very dry',cup:180,oz:1},
 feta:{n:'Feta, crumbled',cup:150,oz:1,al:'milk'},
 broccoli:{n:'Small broccoli florets, steamed until just tender',cup:90},
 onion:{n:'Onion, finely chopped',cup:160}});
Object.assign(GROUP,{sflour:'flour',sbutter:'butter'});

const SQ={p8:{l:'8×8 in',s:'20 cm square',a:64,sq:16},p9:{l:'9×9 in',s:'23 cm square',a:81,sq:16,dt:3},p913:{l:'9×13 in',s:'23×33 cm',a:117,sq:24,dt:5}};
const PIE_PANS={p9:{l:'9 in pie plate',s:'23 cm, standard',a:64,sq:8},p9d:{l:'9 in deep-dish',s:'23 cm, deep',a:80,sq:8,dt:8},p10:{l:'10 in pie plate',s:'25 cm',a:80,sq:10,dt:5}};
const PIE_HW=[["A glass pie plate","You can see the bottom crust brown, so you know it's done."],["A rolling pin","A straight French pin rolls an even crust."],["Pie weights or dried beans","Hold the crust in shape while it blind-bakes."]];
const CRUST1={flour:160,butter:113,salt:.5,icewater:45};
const crust1=c=>["Make the crust","Whisk the flour and salt, then work in the cold "+c.fat+" until the pieces are pea-sized. Stir in the ice water a little at a time until the dough just holds together. Press into a disc, wrap and chill for "+c.chill+".","Cold butter makes flaky layers. If the dough gets warm and greasy, chill it again."];
const roll1=["Roll and crimp","Roll to a 12 in (30 cm) circle, ease it into the pie plate, trim to ½ in (1 cm) over the edge, fold under and crimp. Chill 15 minutes."];

/* ===================== Lemon bars ===================== */
const LB_CRUST={flour:125,psugar:30,salt:.25,butter:113};
const lbSteps=(fill,bakeNote)=>c=>[["Prep","Heat the oven to "+c.temp+". Line your pan with a parchment sling, with the paper hanging over two sides."],
 ["Press the crust","Stir the flour, powdered sugar and salt into the melted "+c.fat+" until it forms a soft dough. Press it into an even layer over the bottom of the pan.","An even crust bakes evenly. Use the bottom of a measuring cup to flatten it."],
 ["Bake the crust","Bake until golden at the edges, about 20 minutes. Leave the oven on.","A fully baked crust stays crisp under a wet filling."],
 ["Make the filling","While the crust bakes, whisk the sugar, cornstarch and zest, then whisk in the "+fill+" and the juice until smooth. Whisk gently."+c.mixIn,"Whipping in air makes a foamy layer on top."],
 ["Bake","Pour the filling over the hot crust and bake "+c.bake+", "+bakeNote],
 ["Cool and chill","Cool to room temperature, then chill at least 2 hours. Lift out with the parchment and cut with a hot, wiped knife."+c.top,"The filling finishes setting as it cools. Cut it warm and it runs."]];
R["lemon-bars"]={n:"Lemon bars",full:"lemon bars",hero:"#D9A21B",cat:"cookies",isNew:1,
 lede:"Lemon bars are a crisp shortbread base under a baked lemon curd. Eggs set the curd, sugar tames the acid, and the ratio of juice to egg decides whether it's thin and sharp or thick and custardy. Pull them while the centre still barely wobbles.",
 batch:"pan",unit:"bars",cap:"One bar, cut to show the layers",panDef:"p8",pans:SQ,lock:["egg"],
 mixL:"Citrus",mix:{lemon:{l:"Lemon"},lime:{l:"Lime",names:{ljuice:"Fresh lime juice",lemonzest:"Lime zest"}},meyer:{l:"Meyer lemon",names:{ljuice:"Fresh Meyer lemon juice",lemonzest:"Meyer lemon zest"},fold:"Meyer lemons are sweeter, so taste the juice: if it's very mild, add a tablespoon of regular lemon juice."}},
 extras:{dust:{l:"Powdered sugar on top",add:{icing:1},step:" Dust with powdered sugar just before serving."}},
 cmpRows:["Juice","Sugar","Eggs","Oven","Bake","Filling"],
 cast:[["Lemon juice","The sour","Fresh juice only. Bottled tastes flat and cooked. Its acid also helps the eggs set smoothly."],["Zest","The perfume","The oils in the peel carry most of the lemon flavour. Rub it into the sugar first."],["Eggs","The setter","Egg proteins set the curd around 160 to 180°F (70 to 82°C). More egg, firmer bars."],["Sugar","The balancer","Softens the acid and keeps the curd tender. Less sugar means sharper bars."],["Cornstarch","The insurance","A little helps the curd set cleanly and stops it weeping."],["Shortbread base","The crunch","Butter, flour and powdered sugar, baked before the filling goes on so it stays crisp."]],
 oven:{melt:"The crust's butter melts and the dough settles into the pan.",set:"The eggs in the filling set from the edges inwards. The centre should still barely wobble when you pull it.",starch:"Cornstarch thickens the curd and the crust's flour sets crisp.",steam:"The curd's surface dries to a thin, smooth skin.",maillard:"The crust edges turn golden. The filling should stay pale.",caramel:"Not reached. A browned top means overbaked."},
 hw:[["A metal pan with straight sides","Sharp corners make clean bars. Line it with a parchment sling to lift them out."],["A microplane","Zests the lemon finely without the bitter white pith."],["A hot knife","Dip it in hot water and wipe it between cuts for clean edges."]],
 myth:["Lemon bars are done when the middle is firm","Myth","A firm middle in the oven means rubbery bars later. Pull them when the edges are set and the centre barely wobbles; they finish setting as they cool."],
 begin:"Zest the lemons before you juice them. It's almost impossible the other way round.",
 styles:{
 classic:{t:"Classic",d:"Bright, sweet-tart, sets clean",sub:"Bright, sweet-tart curd on a crisp shortbread base",temp:350,bake:[20,25],chill:120,bstate:"melted",bn:"melted",easy:1,prep:35,
  ing:{...LB_CRUST,white:200,corn:4,egg:3,ljuice:120,lemonzest:3},
  look:{crust:"#e0ae62",fill:"#f6d64a",top:"#fbe58a",fh:44,ch:30},
  why:[["Pressed melted-butter crust","No rolling, no chilling. It bakes crisp before the filling goes on."],["Three eggs","Just enough to set a sliceable curd."],["Sugar to juice, about 5 to 3","Sweet-tart, the classic balance."],["Pour onto a hot crust","The bottom of the curd starts setting at once, so it doesn't soak in."]],
  cmp:["½ cup","1 cup","3","350°F","20–25 min","Sweet-tart, clean"],
  steps:lbSteps("eggs","until the edges are set and the centre barely wobbles when you nudge the pan.")},
 tart:{t:"Thin & extra tart",d:"Thin, sharp, puckery",sub:"A thin, sharp layer of curd for lemon lovers",temp:350,bake:[15,18],chill:120,bstate:"melted",bn:"melted",prep:35,
  ing:{...LB_CRUST,white:120,corn:2.5,egg:2,yolk:1,ljuice:100,lemonzest:3},
  look:{crust:"#e0ae62",fill:"#f3cf3a",top:"#f8df74",fh:26,ch:30},
  why:[["Less sugar","More of the lemon's acid comes through."],["A yolk","Richness so the sharp curd still tastes smooth."],["A thinner layer","More crust in every bite, and it bakes in about 15 minutes."],["Extra zest","Lemon flavour without more sourness."]],
  cmp:["Less juice","Much less","2 + a yolk","350°F","15–18 min","Thin, sharp"],
  steps:lbSteps("eggs, yolk","until the edges are set and the centre barely wobbles.")},
 thick:{t:"Thick & custardy",d:"Tall, creamy, bakery-style",sub:"A tall, creamy layer of curd, like a bakery bar",temp:325,bake:[30,35],chill:120,bstate:"melted",bn:"melted",prep:35,
  ing:{...LB_CRUST,white:260,corn:5,egg:4,yolk:2,ljuice:160,lemonzest:4},
  look:{crust:"#e0ae62",fill:"#f7d955",top:"#fbe896",fh:64,ch:30},
  why:[["More eggs and yolks","A deep layer that sets creamy, not rubbery."],["A lower oven","325°F sets the thick curd gently so the edges don't overcook before the middle."],["Longer bake","A deeper layer needs more time to set."],["A little more cornstarch","Keeps the tall layer from weeping."]],
  cmp:["More","More","4 + 2 yolks","325°F","30–35 min","Thick, creamy"],
  steps:lbSteps("eggs, yolks","until the edges are set and the centre wobbles only slightly, like set jelly.")}}};

/* ===================== Carrot cake ===================== */
const CC_PANS={r8:{l:"Two 8 in rounds",s:"20 cm",a:100,sq:12},r9:{l:"Two 9 in rounds",s:"23 cm",a:127,sq:14,dt:-3},p913:{l:"9×13 in sheet",s:"23×33 cm",a:117,sq:15,dt:6}};
const ccSteps=extra=>c=>[["Prep","Heat the oven to "+c.temp+". Grease the pans and line the bottoms with parchment."],
 ["Mix dry","Whisk the flour, baking powder, baking soda, salt and spices."],
 ["Mix wet","In a large bowl, whisk the "+c.egg+", sugars, "+c.oil+(extra?", "+extra:"")+" and vanilla until smooth and glossy, about 1 minute."],
 ["Bring it together","Fold the dry ingredients into the wet until a few streaks remain, then fold in the carrots"+(c.mixIn?"."+c.mixIn:".")],
 ["Bake","Divide between the pans and bake "+c.bake+", until the tops spring back and a toothpick from the centre comes out with a few moist crumbs."],
 ["Cool","Cool 15 minutes in the pans, then turn out and cool completely before frosting."+c.top,"Warm cake melts cream cheese frosting into a slide."]];
R["carrot-cake"]={n:"Carrot cake",baseA:100,full:"carrot cake",hero:"#C8622A",cat:"cakes",isNew:1,
 lede:"Carrot cake is an oil cake: oil stays liquid, so it's moist even straight from the fridge. Finely grated carrots melt into the crumb and add sweetness, brown sugar adds depth, and pineapple and coconut turn it rich and dense. Cream cheese frosting is non-negotiable (but it's your call).",
 batch:"pan",unit:"slices",cap:"One slice, cut to show the layers",panDef:"r8",pans:CC_PANS,
 mixL:"Add-ins",mix:{plain:{l:"Classic"},nuts:{l:"Walnuts",add:{nuts:110},fold:"Fold in the walnuts with the carrots."},raisins:{l:"Raisins",add:{raisins:120},fold:"Fold in the raisins with the carrots."}},
 extras:{frost:{l:"Cream cheese frosting",add:{creamcheese:226,fbutter:113,powdered:360,fvan:1},step:" For the frosting, beat the cream cheese and butter until smooth, then beat in the powdered sugar and vanilla until fluffy. Frost the cooled layers and keep the cake in the fridge."}},
 cmpRows:["Fat","Sugar","Liquid","Add-ins","Oven","Crumb"],
 cast:[["Carrots","The moisture","Grate them finely so they melt into the crumb. Coarse shreds stay crunchy and leak water."],["Oil","The softness","Oil stays liquid when cold, so the cake stays moist in the fridge, where a cream-cheese-frosted cake has to live."],["Brown sugar","The depth","Molasses adds caramel flavour and holds on to moisture."],["Spices","The warmth","Cinnamon leads; a little nutmeg and ginger round it out."],["Baking soda","The browning","Gives lift and a deeper, more golden crumb."],["Eggs","The structure","Four eggs hold up a heavy, moist batter."]],
 oven:{melt:"The batter loosens as it warms; the oil keeps it flowing into the corners.",set:"Egg proteins set the crumb from the edges inwards.",starch:"Starch sets around the carrot shreds.",steam:"Water from the carrots turns to steam and keeps the crumb soft.",maillard:"The crust browns and the spices toast.",caramel:"The edges darken slightly against the pan."},
 hw:[["A box grater","The small holes make fine carrot shreds that melt into the cake."],["Two identical cake pans","Even layers that stack neatly."],["An offset spatula","Makes smooth frosting easy."]],
 myth:["Carrot cake is the healthy cake","Myth","It has a vegetable in it, and about as much oil and sugar as any layer cake. Bake it because it's delicious."],
 begin:"Grate the carrots on the small holes of a box grater, and don't pack them into the cup when measuring.",
 styles:{
 classic:{t:"Classic",d:"Tender, spiced, carrot-flecked",sub:"Tender, warmly spiced and full of carrot",temp:350,bake:[33,38],chill:0,bstate:"oil",easy:1,
  ing:{flour:250,powder:2,soda:1,salt:1,cinnamon:2,nutmeg:.5,ginger:.5,egg:4,white:200,brown:100,oil:200,vanilla:2,carrots:300},
  look:{crumb:"#c9853f",frost:"#fff6e6",layers:2,h:150,fleck:"#e07a2a"},
  why:[["Oil, not butter","Moist even straight from the fridge."],["White and brown sugar","Tender crumb with caramel depth."],["Finely grated carrots","They soften into the crumb instead of staying crunchy."],["Four eggs","Structure for a heavy, moist batter."]],
  cmp:["Oil","White + brown","Oil + carrots","Carrots","350°F","Tender, moist"],
  steps:ccSteps("")},
 loaded:{t:"Moist & loaded",d:"Dense, fruity, extra moist",sub:"Pineapple and coconut for a dense, extra-moist cake",temp:350,bake:[38,44],chill:0,bstate:"oil",
  ing:{flour:250,powder:1,soda:1.5,salt:1,cinnamon:2,nutmeg:.5,ginger:.5,egg:4,white:200,brown:100,oil:170,buttermilk:120,vanilla:2,carrots:300,pineapple:200,shcoconut:60},
  look:{crumb:"#c07a36",frost:"#fff6e6",layers:2,h:160,fleck:"#e07a2a"},
  why:[["Crushed pineapple","Moisture and a little tang. Drain it well, or the cake turns gummy."],["Buttermilk","Acid for the extra baking soda, and a tender crumb."],["Coconut","Chew and sweetness."],["Longer bake","A wetter batter takes longer to set in the middle."]],
  cmp:["Oil + buttermilk","White + brown","Pineapple","Pineapple + coconut","350°F","Dense, extra moist"],
  steps:ccSteps("buttermilk")}}};

/* ===================== Apple pie ===================== */
const apSteps={
 classic:c=>[["Make the crust","Whisk the flour and salt, then work in the cold "+c.fat+" until the pieces are pea-sized. Stir in the ice water a little at a time until the dough just holds together. Divide in two, press into discs, wrap and chill for "+c.chill+".","Cold butter makes flaky layers. If the dough gets warm and greasy, chill it again."],
  ["Filling","Toss the apples with the sugars, cornstarch, lemon juice, cinnamon and nutmeg. Let it sit while you roll the crust."+c.mixIn,"Resting draws out juice so the cornstarch can dissolve evenly."],
  ["Bottom crust","Roll one disc to a 12 in (30 cm) circle and ease it into the pie plate. Heap in the apples, leaving most of the liquid in the bowl, then pour in 2 tablespoons of it."],
  ["Top crust","Roll the second disc, lay it over, trim, fold under and crimp. Cut 4 or 5 vents, brush with the egg wash"+(c.topIn?", then sprinkle with coarse sugar":"")+", and chill 20 minutes. Heat the oven to "+c.temp+" with a baking sheet on the lowest rack."],
  ["Bake","Bake on the hot sheet for 20 minutes, then turn the oven down by 50°F and bake until the crust is deep golden and thick juices bubble through the vents, "+c.bake+" in all. Tent the edges with foil if they brown too fast.","The juices must bubble: cornstarch only thickens once it boils."],
  ["Cool","Cool at least 3 hours before slicing, so the juices set."+c.top]],
 tall:c=>[["Make the crust","Whisk the flour and salt, then work in the cold "+c.fat+" until the pieces are pea-sized. Stir in the ice water a little at a time until the dough just holds together. Divide in two, press into discs, wrap and chill for "+c.chill+"."],
  ["Pre-cook the apples","Put the apples, sugars, cinnamon and salt in a large covered pot over medium heat and cook, stirring now and then, until just tender when poked but still holding their shape, 10 to 15 minutes."+c.mixIn,"Pre-cooking shrinks the apples before they go in, so there's no gap under the top crust."],
  ["Cool the filling","Spread on a sheet pan and cool completely. Drain the juices into a small pan. Whisk the cornstarch into the lemon juice, stir it into the juices and simmer until thick and glossy, about 1 minute, then stir it back into the apples."],
  ["Assemble","Roll one disc and line the pie plate. Fill with the cooled apples, cover with the second disc, trim and crimp. Cut vents, brush with the egg wash"+(c.topIn?", then sprinkle with coarse sugar":"")+" and chill 20 minutes. Heat the oven to "+c.temp+" with a baking sheet on the lowest rack."],
  ["Bake","Bake on the hot sheet "+c.bake+", until deep golden and bubbling through the vents. Tent the edges with foil if they brown too fast."],
  ["Cool","Cool at least 2 hours. Pre-cooked filling slices cleanly even slightly warm."+c.top]],
 dutch:c=>[crust1(c),roll1,
  ["Topping","Rub the topping flour, brown sugar and cold topping butter together with your fingers until it forms clumps. Chill it."],
  ["Filling","Heat the oven to "+c.temp+" with a baking sheet on the lowest rack. Toss the apples with the sugar, cornstarch, lemon juice and cinnamon."+c.mixIn],
  ["Assemble","Heap the apples into the crust, leaving most of the liquid behind, and scatter the crumb topping over in an even, thick layer."],
  ["Bake","Bake on the hot sheet "+c.bake+", until the topping is deep golden and the juices bubble thickly at the edges. Tent loosely with foil after 30 minutes if the top darkens too fast."],
  ["Cool","Cool at least 3 hours before slicing."+c.top]]};
R["apple-pie"]={n:"Apple pie",full:"apple pie",hero:"#A8501E",cat:"cakes",isNew:1,
 lede:"Apple pie is a fight between juicy apples and a crisp crust. Cornstarch thickens the juice, but only once it boils, so the pie isn't done until it bubbles through the vents. Bake the classic hot then gentler, pre-cook the apples for a tall pie with no gap, or swap the lid for a buttery crumb.",
 batch:"pan",unit:"slices",cap:"One slice, side view",panDef:"p9",pans:PIE_PANS,
 mixL:"Flavour",mix:{classic:{l:"Classic cinnamon"},maple:{l:"Maple",add:{maple:40},fold:"Toss the maple syrup in with the apples."},cran:{l:"Apple cranberry",add:{fcran:100},fold:"Toss the cranberries in with the apples."}},
 extras:{coarse:{l:"Sparkling sugar top",add:{coarse:2},step:""}},
 cmpRows:["Crust","Apples","Thickener","Oven","Bake","Slice"],
 cast:[["Apples","The star","Mix tart (Granny Smith) with sweet-firm (Honeycrisp, Braeburn, Golden Delicious). Avoid soft apples like McIntosh, which turn to sauce."],["Cornstarch","The thickener","Turns the juices into a glossy, sliceable filling, but only after it reaches a boil."],["Cold butter crust","The flake","Flat pieces of butter steam apart into layers."],["Lemon juice","The brightener","Balances the sugar and keeps the apple flavour sharp."],["Sugar","The juice-maker","Draws juice out of the apples and sweetens it."],["Cinnamon","The classic","A little nutmeg rounds it out."]],
 oven:{melt:"The crust's butter steams, puffing the layers.",set:"The crust sets its shape around the apples.",starch:"The crust's flour sets; in the filling, cornstarch swells as the juices heat.",steam:"Apples release juice and steam escapes through the vents. Without vents, the top crust lifts and cracks.",maillard:"The crust turns deep golden, and the egg wash makes it shine.",caramel:"The juices bubbling at the vents start to caramelise. That's your sign it's thick."},
 hw:PIE_HW,
 myth:["Cut it while it's warm","Myth","Hot pie juice hasn't set yet and floods the plate. Give it 3 hours. Want it warm? Rewarm slices in a low oven for 10 minutes."],
 begin:"Use a mix of apples: a tart one like Granny Smith and a sweet, firm one like Honeycrisp.",
 styles:{
 classic:{t:"Classic double-crust",d:"Flaky lid, juicy apples",sub:"Flaky top and bottom crust around juicy, spiced apples",temp:425,bake:[55,70],chill:60,bstate:"cold",bn:"cold, cut into cubes",easy:1,
  ing:{flour:320,butter:226,salt:1,icewater:120,apples:1000,white:100,brown:50,corn:7,ljuice:15,cinnamon:1,nutmeg:.25,wash:1},
  look:{fill:"#e9c272",top:"#d9a05a",crust:"#d9a05a",h:96,apple:1},
  why:[["Hot start","20 minutes at 425°F sets the crust before the apples soften it."],["Then gentler heat","Lowering the oven lets the filling cook through and bubble without burning the crust."],["Cornstarch","Thickens the juices into a clear, glossy filling."],["Vents","Let steam out so the top crust stays put."]],
  cmp:["Double","Raw","Cornstarch","425°F, then lower","55–70 min","Juicy"],
  steps:apSteps.classic},
 tall:{t:"Tall, no gap",d:"Pre-cooked, sliceable, piled high",sub:"Pre-cooked apples piled high, with no gap under the crust",temp:400,bake:[50,60],chill:60,bstate:"cold",bn:"cold, cut into cubes",
  ing:{flour:320,butter:226,salt:1,icewater:120,apples:1400,white:100,brown:60,corn:5,ljuice:15,cinnamon:1.25,nutmeg:.25,wash:1},
  look:{fill:"#e2b562",top:"#d39a52",crust:"#d9a05a",h:120,apple:1},
  why:[["More apples","Pre-cooking shrinks them, so you can pile in about 40% more."],["No gap","The apples have already shrunk, so the top crust bakes onto them."],["Thickened juices","Simmered on the stove, so the filling slices cleanly."],["One steady oven","The filling is already cooked; the bake is all about the crust."]],
  cmp:["Double","Pre-cooked","Cornstarch, simmered","400°F","50–60 min","Tall, clean"],
  steps:apSteps.tall},
 dutch:{t:"Dutch crumb top",d:"Buttery streusel, one crust",sub:"One flaky crust and a thick, buttery crumb on top",temp:375,bake:[55,65],chill:60,bstate:"cold",bn:"cold, cut into cubes",
  ing:{...CRUST1,salt:.75,apples:1000,white:80,corn:7,ljuice:15,cinnamon:1,sflour:95,sbrown:100,sbutter:85},
  look:{fill:"#e9c272",top:"#c98a45",crust:"#d9a05a",h:100,apple:1,crumb:1},
  why:[["Crumb topping","Brown sugar and butter bake into crunchy, caramelised clumps."],["One crust","Easier than a lattice or lid."],["Moderate oven","375°F browns the topping without burning it."],["Thick topping","Keeps the apples moist underneath."]],
  cmp:["Single + crumb","Raw","Cornstarch","375°F","55–65 min","Juicy, crunchy top"],
  steps:apSteps.dutch}}};

/* ===================== Apple crisp ===================== */
const DISH={d8:{l:"8×8 in dish",s:"20 cm square",a:64,sq:6},sk10:{l:"10 in skillet or pie dish",s:"25 cm round",a:78,sq:8,dt:3},d913:{l:"9×13 in dish",s:"23×33 cm",a:117,sq:12,dt:8}};
const crispSteps=topHow=>c=>[["Prep","Heat the oven to "+c.temp+" with a rack in the middle. Butter the baking dish."],
 ["Topping",topHow+c.mixIn],
 ["Fruit","Toss the apples with the sugar, cornstarch, lemon juice, cinnamon and salt, and spread them in the baking dish."],
 ["Top","Scatter the topping evenly over the fruit, right to the edges, squeezing some into clumps."],
 ["Bake","Bake "+c.bake+", until the topping is deep golden and the juices bubble thickly around the edges. A knife should slide easily into the apples.","The juices need to bubble for the cornstarch to thicken them."],
 ["Rest","Cool at least 15 minutes before serving, so the juices thicken."+c.top]];
R["apple-crisp"]={n:"Apple crisp",full:"apple crisp",hero:"#B5652A",cat:"cakes",isNew:1,
 lede:"A crisp is pie without the stress: spiced apples under a crunchy, buttery topping. Oats make it crisp and chewy, extra butter and sugar turn it into big crunchy clusters, and a flour-only crumble is the British classic. The fruit is done when the juices bubble thickly at the edges.",
 batch:"pan",unit:"servings",cap:"A scoop, side view",panDef:"d8",pans:DISH,
 mixL:"Fruit",mix:{apple:{l:"All apple"},berry:{l:"Apple blueberry",add:{berries:150},fold:"Scatter the blueberries over the apples before you add the topping."},pecan:{l:"Pecan topping",add:{pecans:60},fold:"Stir the pecans into the topping."}},
 extras:{cream:{l:"Whipped cream",add:{wcream:240,powdered:15},step:" Whip the cream with the powdered sugar to soft peaks and serve with each scoop."}},
 cmpRows:["Topping","Oats","Butter","Oven","Bake","Texture"],
 cast:[["Apples","The base","Firm apples hold their shape: Granny Smith, Honeycrisp, Braeburn or Golden Delicious."],["Oats","The chew","Old-fashioned oats toast into a crisp, chewy topping. Quick oats turn pasty."],["Butter","The crunch","Cold butter makes a sandy crumble; melted butter makes big clusters."],["Brown sugar","The caramel","Melts and caramelises around the oats."],["Cornstarch","The thickener","Turns the apple juices glossy instead of watery."],["Lemon juice","The brightness","Keeps the fruit from tasting flat and sugary."]],
 oven:{melt:"The topping's butter melts and starts to fry the flour and oats.",set:"The apples soften and release juice.",starch:"Cornstarch swells in the juices as they heat.",steam:"Steam rises through the topping; a thick layer stays crisp on top.",maillard:"Oats, flour and butter toast to golden brown.",caramel:"Brown sugar caramelises into crunchy clusters, and the juices bubble at the edges."},
 hw:[["A glass or ceramic baking dish","You can see the juices bubbling at the sides."],["A paring knife","For peeling and slicing apples evenly."],["A baking sheet underneath","Catches any bubbling juices."]],
 myth:["Quick oats work just as well","Myth","Quick oats are cut thin and soak up the juices, turning pasty. Old-fashioned rolled oats stay crisp and chewy."],
 begin:"Slice the apples evenly, about ¼ in (6 mm) thick, so they all soften at the same time.",
 styles:{
 classic:{t:"Classic oat crisp",d:"Crisp, chewy, golden",sub:"A crisp, chewy oat topping over soft spiced apples",temp:375,bake:[40,50],chill:0,bstate:"cold",bn:"cold, cut into cubes",easy:1,
  ing:{apples:800,white:50,corn:3,ljuice:15,cinnamon:1,salt:.25,sflour:95,oats:70,sbrown:110,sbutter:113},
  look:{fill:"#e2b562",top:"#c98a45",th:40,oats:1},
  why:[["Cold butter rubbed in","Makes a sandy, crumbly topping that crisps evenly."],["Oats","Toast into a chewy crunch."],["A little cornstarch","Thickens the juices without making them gummy."],["375°F","Hot enough to brown the topping while the apples soften."]],
  cmp:["Oat crumble","Yes","Cold, rubbed in","375°F","40–50 min","Crisp and chewy"],
  steps:crispSteps("Whisk the topping flour, oats and brown sugar. Rub in the cold topping butter with your fingers until it looks like coarse crumbs with some pea-sized clumps. Chill while you prep the fruit.")},
 crunchy:{t:"Extra crunchy clusters",d:"Big, buttery, caramelised clumps",sub:"Twice the topping, in big caramelised clusters",temp:375,bake:[40,50],chill:0,bstate:"melted",bn:"melted",
  ing:{apples:800,white:40,corn:3,ljuice:15,cinnamon:1,salt:.25,sflour:125,oats:105,sbrown:160,sbutter:150},
  look:{fill:"#e2b562",top:"#b8783a",th:60,oats:1,clumps:1},
  why:[["Melted butter","Binds the topping into big, crunchy clusters."],["More topping","A thick layer that stays crisp over the juicy fruit."],["More brown sugar","More caramel and crunch."],["Less sugar in the fruit","The topping brings plenty."]],
  cmp:["Clusters","More","Melted","375°F","40–50 min","Very crunchy"],
  steps:crispSteps("Whisk the topping flour, oats and brown sugar, then stir in the melted topping butter until it forms damp clumps. Squeeze some into larger clusters.")},
 crumble:{t:"British crumble",d:"Sandy, buttery, no oats",sub:"A fine, sandy, buttery crumble with no oats",temp:375,bake:[35,45],chill:0,bstate:"cold",bn:"cold, cut into cubes",
  ing:{apples:800,white:50,corn:3,ljuice:15,cinnamon:1,salt:.25,sflour:150,sbrown:100,sbutter:100},
  look:{fill:"#e9c272",top:"#d9a35b",th:36},
  why:[["No oats","A fine, shortbread-like crumble."],["Cold butter rubbed in","Sandy texture with little buttery nuggets."],["Less butter than flour","Stays crumbly instead of melting into a crust."],["Serve with custard","The British way. Cream or ice cream also work."]],
  cmp:["Flour crumble","No","Cold, rubbed in","375°F","35–45 min","Sandy, tender"],
  steps:crispSteps("Whisk the topping flour and brown sugar. Rub in the cold topping butter with your fingertips until it looks like coarse sand with a few small lumps. Chill while you prep the fruit.")}}};

/* ===================== Soft pretzels ===================== */
const PZ_SIZES={small:{l:"Small",m:.6,dt:-2,rs:.82},regular:{l:"Regular",m:1,dt:0,rs:1},large:{l:"Large",m:1.5,dt:2,rs:1.12}};
const pzShape=["Shape","Roll each piece into a rope about 24 in (60 cm) long, thinner at the ends. Make a U, cross the ends twice, and press them onto the bottom of the U. Set on parchment-lined sheets, "+"{per}"+" per sheet.","A thick belly and thin arms give the classic soft middle and crisp arms."];
const pzSteps=(knead,rise,finish,liq)=>c=>[["Dough","Mix the flour, sugar, yeast and salt. Add the warm "+(liq||"water")+" and melted "+c.fat+" and mix into a shaggy dough, then knead "+knead+" minutes until smooth and springy.","Pretzel dough is stiffer than bread dough, so it holds its shape in the bath."],
 ["Rise",rise],
 ["Divide","Divide into "+c.piece+" pieces and let them rest 5 minutes under a towel.","Resting relaxes the gluten so the ropes stretch without springing back."],
 [pzShape[0],pzShape[1].replace("{per}",c.per),pzShape[2]],
 ["Heat the oven","Heat the oven to "+c.temp+". Bring 10 cups (2.4 L) of water to a boil in a wide stainless steel or enamel pot, then slowly add the baking soda (it foams up).","Aluminium pots discolour in the soda bath."],
 ["Bath","Lower the pretzels into the simmering bath 1 or 2 at a time for 30 seconds, turning once, then lift out with a slotted spatula, let them drain and return them to the sheet.","The alkaline bath is what makes the deep brown, shiny, pretzel-flavoured crust."],
 ["Bake",(finish(c)?finish(c)+" ":"")+"Bake "+c.bake+", until deep mahogany brown."],
 ["Cool","Cool 5 minutes. They're best within a few hours."+c.top]];
const pzTop=c=>({salt:"Brush with the egg wash and sprinkle with coarse salt.",everything:"Brush with the egg wash and sprinkle with everything seasoning.",cinnamon:"Brush with the egg wash. (The cinnamon sugar goes on after baking.)"}[c.mixKey]||"Brush with the egg wash and sprinkle with coarse salt.");
R["soft-pretzels"]={n:"Soft pretzels",full:"soft pretzels",hero:"#7A3E16",cat:"bread",isNew:1,pieceKind:"ball",chillL:"rise",nosw:["gf"],
 lede:"Soft pretzels are a stiff yeast dough with one trick: a quick dip in a hot baking-soda bath before baking. The alkaline water browns the crust deep mahogany and gives it that pretzel bite. Classic is soft and chewy, bread flour and a cold rise make them chewier and darker, and a sweeter dough brushed with butter is mall-style.",
 notes:{water:"warm, about 100°F (38°C)",milk:"warm"},batch:"count",unit:"pretzels",def:8,min:4,max:32,quick:[4,8,12,16],sizes:PZ_SIZES,perBase:"sheet",
 mixL:"Topping",mix:{salt:{l:"Coarse salt",add:{psalt:1}},everything:{l:"Everything",add:{everything:2}},cinnamon:{l:"Cinnamon sugar",add:{csugar:50,hbutter:30},fold:""}},
 extras:{},
 cmpRows:["Flour","Sugar","Butter","Rise","Bath","Bite"],
 cast:[["Baking-soda bath","The magic","Alkaline water speeds up browning and makes the dark, shiny, pretzel-flavoured crust."],["Flour","The chew","All-purpose for soft, bread flour for chewier."],["Yeast","The lift","A short rise keeps them dense and chewy rather than fluffy."],["Butter","The softness","A little in the dough keeps the crumb tender."],["Coarse salt","The crunch","Big flakes that don't melt into the crust."],["Egg wash","The shine","Helps the topping stick and adds gloss."]],
 oven:{melt:"The butter in the dough softens the crumb as it warms.",set:"The outside sets almost at once thanks to the alkaline bath.",starch:"Starch sets into a chewy crumb.",steam:"A short burst of oven spring, then the crust locks in.",maillard:"The alkaline surface browns fast and deep: this is the pretzel flavour.",caramel:"The salt-crusted tops turn mahogany. Pull them before they go black."},
 hw:[["A wide pot","Room to bath 2 pretzels at a time. Stainless steel or enamel, not aluminium."],["A bench scraper","Divides the dough into even pieces."],["A pastry brush","For the egg wash."]],
 myth:["You need lye for real pretzels","Mostly myth","Lye gives the darkest crust, but it's caustic and needs gloves and goggles. A strong baking-soda bath gets you most of the way there safely."],
 begin:"Use a stainless steel or enamel pot for the baking-soda bath. Aluminium reacts and discolours.",
 styles:{
 classic:{t:"Classic soft",d:"Soft, chewy, salty",sub:"Soft and chewy with a shiny, salty crust",piece:110,temp:425,bake:[12,15],chill:60,sheet:6,bstate:"melted",bn:"melted",prep:30,easy:1,
  ing:{flour:500,white:12,yeast:2.25,salt:1.5,water:300,butter:28,bsoda:1,wash:1},
  look:{c1:"#8a4a1e",c2:"#5e2e10",salt:1},
  why:[["Stiff dough","About 60% water, so the pretzels hold their shape in the bath."],["One short rise","Keeps them chewy, not fluffy."],["Soda bath","The alkaline water makes the brown, shiny crust."],["Hot oven","425°F browns them fast while the inside stays soft."]],
  cmp:["All-purpose","A little","A little","1 hour","30 seconds","Soft, chewy"],
  steps:pzSteps("6 to 8","Cover and let rise in a warm spot until puffy and about 1½ times its size, about 1 hour.",pzTop)},
 chewy:{t:"Chewy & dark",d:"Bread flour, cold rise, deep brown",sub:"Bread flour and an overnight rise for a chewy, deeply browned pretzel",piece:110,temp:450,bake:[11,14],chill:720,sheet:6,bstate:"melted",bn:"melted",prep:30,
  ing:{bread:500,brown:15,yeast:1.5,salt:1.75,water:300,butter:20,bsoda:1,wash:1},
  look:{c1:"#6e3612",c2:"#4a2208",salt:1},
  why:[["Bread flour","More protein, more chew."],["Overnight cold rise","Slow fermentation builds flavour, and cold dough shapes neatly."],["Brown sugar","A hint of malty depth."],["Hotter oven","450°F for a deeper, darker crust."]],
  cmp:["Bread flour","Brown sugar","Less","Overnight, cold","30 seconds","Chewy, dark"],
  steps:pzSteps("8 to 10","Cover and refrigerate overnight, 8 to 24 hours. Shape straight from the fridge.",pzTop)},
 buttery:{t:"Buttery mall-style",d:"Soft, sweet, brushed with butter",sub:"A softer, sweeter dough brushed with melted butter",piece:110,temp:425,bake:[10,13],chill:45,sheet:6,bstate:"melted",bn:"melted",prep:30,
  ing:{flour:500,brown:40,yeast:2.25,salt:1.25,water:280,milk:40,butter:55,bsoda:1,hbutter:45},
  look:{c1:"#a8642a",c2:"#7a4216",salt:1,shine:1},
  why:[["More sugar and butter","A soft, tender, slightly sweet dough."],["A splash of milk","Softer crust and crumb."],["Melted butter after baking","Brushed on while hot, it soaks in."],["Shorter bake","Pull them golden-brown for the softest bite."]],
  cmp:["All-purpose","More","More","45 min","30 seconds","Soft, sweet"],
  steps:c=>pzSteps("5 to 7","Cover and let rise until puffy, about 45 minutes.",cc=>({everything:"Sprinkle with everything seasoning.",cinnamon:""}[cc.mixKey]??"Sprinkle with coarse salt."),"water, milk")(c).map(x=>x[0]==="Cool"?["Butter","Brush the hot pretzels generously with melted butter"+(c.mixKey==="cinnamon"?", then toss in cinnamon sugar.":".")+c.top]:x)}}};
R["soft-pretzels"].styles.classic.steps=(f=>c=>f(c).map(x=>x[0]==="Cool"&&c.mixKey==="cinnamon"?["Cool","Brush the warm pretzels with melted butter and toss in the cinnamon sugar. They're best within a few hours."+c.top]:x))(R["soft-pretzels"].styles.classic.steps);
R["soft-pretzels"].styles.chewy.steps=(f=>c=>f(c).map(x=>x[0]==="Cool"&&c.mixKey==="cinnamon"?["Cool","Brush the warm pretzels with melted butter and toss in the cinnamon sugar. They're best within a few hours."+c.top]:x))(R["soft-pretzels"].styles.chewy.steps);

/* ===================== Quiche ===================== */
const qSteps=(custard,bakeNote)=>c=>[crust1(c),roll1,
 ["Blind bake","Heat the oven to "+c.temp+". Line the crust with parchment, fill with pie weights or dried beans and bake 20 minutes. Lift out the weights and bake until dry and lightly golden, 8 to 10 minutes more.","A pre-baked crust stays crisp under the wet custard."],
 ["Filling",({lorraine:"Cook the bacon in a skillet until crisp, then drain on paper towels. Soften the onion in a spoonful of the fat, 5 minutes.",spinach:"Soften the onion in a little oil or butter (about 1 tablespoon), 5 minutes. Squeeze the thawed spinach again, as dry as you can.",broccoli:"Soften the onion in a little oil or butter (about 1 tablespoon), 5 minutes. Pat the steamed broccoli dry."}[c.mixKey]||"Prepare the filling.")+" Scatter the filling and cheese over the warm crust.","Raw vegetables and bacon release water and fat into the custard. Cook them first."],
 ["Custard","Whisk the "+c.egg+custard+", salt, pepper and nutmeg until smooth, then pour gently over the filling."],
 ["Bake","Bake on a baking sheet "+c.bake+", "+bakeNote],
 ["Rest","Rest 15 minutes before slicing. It's good warm or at room temperature; refrigerate leftovers within 2 hours."+c.top]];
R.quiche={n:"Quiche",full:"quiche",hero:"#B8862A",cat:"breakfast",isNew:1,lock:["egg"],
 lede:"Quiche is a savoury custard in a crisp crust. The ratio of eggs to dairy decides everything: more cream sets it silky and soft, more milk sets it lighter and firmer. Blind-bake the crust, cook the fillings first so they don't weep, and pull it when the centre is just set.",
 batch:"pan",unit:"slices",cap:"One slice, side view",panDef:"p9",pans:{p9:{l:"9 in pie plate",s:"23 cm",a:64,sq:8},t9:{l:"9 in tart pan",s:"23 cm, fluted",a:56,sq:8,dt:-5},p9d:{l:"9 in deep-dish",s:"23 cm, deep",a:84,sq:8,dt:10}},
 mixL:"Filling",mix:{lorraine:{l:"Bacon & Gruyère",add:{bacon:170,gruyere:100,onion:80}},spinach:{l:"Spinach & feta",add:{spinach:140,feta:110,onion:80}},broccoli:{l:"Broccoli & cheddar",add:{broccoli:150,cheddar:100,onion:80}}},
 extras:{chives:{l:"Chives on top",add:{chives:3},step:" Scatter with chives to serve."}},
 cmpRows:["Dairy","Eggs","Ratio","Oven","Bake","Set"],
 cast:[["Eggs","The setter","Egg proteins set the custard. Too much heat and they tighten, curdle and weep."],["Dairy","The silk","Cream sets soft and silky; milk sets lighter and firmer. Half-and-half sits in the middle."],["Blind-baked crust","The base","Baked empty first so it stays crisp under the custard."],["Cheese","The flavour","Gruyère is classic; feta and cheddar are bolder. It also helps the custard set."],["Cooked fillings","The no-weep rule","Bacon, onions and vegetables are cooked and dried first, so they don't leak water."],["Nutmeg","The secret","A tiny pinch makes egg and dairy taste richer."]],
 oven:{melt:"The cheese softens into the custard.",set:"The custard sets from the edges inwards, between about 160 and 180°F. The centre should still wobble slightly when you pull it.",starch:"The crust is already baked; it just stays crisp.",steam:"If the oven is too hot, water boils inside the custard and it puffs, then sinks and weeps.",maillard:"The top turns golden in patches.",caramel:"Not reached. A dark, puffed top means overbaked."},
 hw:[["A glass pie plate","You can check the bottom crust is golden."],["Pie weights or dried beans","Stop the crust slumping while it blind-bakes."],["An instant-read thermometer","The centre is done at 160 to 165°F (71 to 74°C)."]],
 myth:["A quiche is done when a knife comes out clean from the centre","Mostly myth","By then it's often overcooked and starting to weep. Pull it when the edges are set and the centre wobbles slightly, at 160 to 165°F (71 to 74°C). It finishes setting as it rests."],
 begin:"Cook the bacon and vegetables first, and squeeze spinach very dry. Wet fillings make a watery quiche.",
 styles:{
 classic:{t:"Classic",d:"Creamy, sliceable, savoury",sub:"Creamy and sliceable, the classic bistro quiche",temp:375,bake:[35,45],chill:60,bstate:"cold",bn:"cold, cut into cubes",easy:1,
  ing:{...CRUST1,egg:3,halfhalf:300,salt:.75,pepper:.25,nutmeg:.125},
  look:{fill:"#f2d27a",top:"#e2ac4a",crust:"#d9a05a",h:74,smooth:1},
  why:[["Half-and-half","Rich but not heavy, and it slices cleanly."],["About 1 egg to a scant ½ cup of dairy","Sets tender and creamy."],["375°F","Sets the custard steadily without puffing."],["Blind-baked crust","Stays crisp underneath."]],
  cmp:["Half-and-half","3","1 egg : scant ½ cup","375°F","35–45 min","Creamy"],
  steps:qSteps(" and half-and-half","until the edges are set and the centre wobbles slightly, about 160°F (71°C) in the middle.")},
 silky:{t:"Silky & rich",d:"Very creamy, French-style",sub:"A rich, silky, French-style custard made with cream",temp:325,bake:[45,55],chill:60,bstate:"cold",bn:"cold, cut into cubes",
  ing:{...CRUST1,egg:2,yolk:2,cream:240,milk:120,salt:.75,pepper:.25,nutmeg:.125},
  look:{fill:"#f6dc8a",top:"#e6b65a",crust:"#d9a05a",h:90,smooth:1},
  why:[["Cream and extra yolks","The silkiest, most tender set."],["A low oven","325°F sets the custard evenly, with no puffing."],["Longer bake","Gentle heat takes longer to set the middle."],["Rest before slicing","The soft custard firms up as it cools."]],
  cmp:["Cream + milk","2 + 2 yolks","Rich","325°F","45–55 min","Silky"],
  steps:qSteps(", yolks, cream and milk","until the edges are set and the centre wobbles like jelly, about 160°F (71°C) in the middle.")},
 light:{t:"Lighter & firm",d:"Milk-based, eggier, packs well",sub:"A lighter, firmer custard made with milk, great for lunchboxes",temp:375,bake:[30,40],chill:60,bstate:"cold",bn:"cold, cut into cubes",
  ing:{...CRUST1,egg:4,milk:300,salt:.75,pepper:.25,nutmeg:.125},
  look:{fill:"#f0cf6a",top:"#d9a340",crust:"#d9a05a",h:70,smooth:1},
  why:[["Milk instead of cream","Lighter, with a firmer, eggier set."],["An extra egg","Milk has less fat, so more egg helps it set."],["Slices cleanly cold","Good for picnics and lunchboxes."],["375°F","Sets in about 35 minutes."]],
  cmp:["Milk","4","Eggier","375°F","30–40 min","Firm"],
  steps:qSteps(" and milk","until the centre is just set and puffed slightly, about 160°F (71°C) in the middle.")}}};

/* ---------- axes and presets ---------- */
Object.assign(AX,{
 "lemon-bars":{a:["Filling","Thin","Classic","Thick"],b:["Tang","Mild","Bright","Sharp"],pos:{tart:[.05,.95],classic:[.45,.45],thick:[1,.2]},
  presets:[["Classic","classic"],["Our pick","",[.6,.5],"Classic with a little more curd"],["Thin & extra tart","tart"],["Thick & custardy","thick"]]},
 "carrot-cake":{a:["Crumb","Tender","Moist","Dense"],b:["Add-ins","Simple","Some","Loaded"],pos:{classic:[.3,.2],loaded:[1,1]},
  presets:[["Classic","classic"],["Our pick","",[.55,.5],"Classic with some pineapple moisture"],["Moist & loaded","loaded"]]},
 "apple-pie":{a:["Height","Classic","Tall","Piled high"],b:["Top","Crust","Lid","Crumb"],pos:{classic:[.3,.45],tall:[1,.4],dutch:[.35,1]},
  presets:[["Classic double-crust","classic"],["Tall, no gap","tall"],["Dutch crumb top","dutch"]]},
 "apple-crisp":{a:["Topping","Light","Classic","Heavy"],b:["Texture","Sandy","Crisp","Clustered"],pos:{crumble:[.2,0],classic:[.45,.5],crunchy:[1,1]},
  presets:[["Classic oat crisp","classic"],["Our pick","",[.7,.75],"More topping, with some big clusters"],["Extra crunchy clusters","crunchy"],["British crumble","crumble"]]},
 "soft-pretzels":{a:["Chew","Soft","Chewy","Very chewy"],b:["Crust","Golden","Brown","Mahogany"],pos:{buttery:[0,.15],classic:[.45,.55],chewy:[1,1]},
  presets:[["Classic soft","classic"],["Chewy & dark","chewy"],["Buttery mall-style","buttery"]]},
 quiche:{a:["Richness","Light","Classic","Rich"],b:["Set","Firm","Creamy","Silky"],pos:{light:[0,.1],classic:[.45,.5],silky:[1,1]},
  presets:[["Classic","classic"],["Our pick","",[.7,.75],"Creamier, with a deeper custard"],["Silky & rich","silky"],["Lighter & firm","light"]]}});

/* ---------- Bake Fixer ---------- */
Object.assign(FIX,{
 "lemon-bars":[
  {q:"Runny filling",cause:"Underbaked, or cut before it chilled.",fix:"Bake until the centre barely wobbles, then chill at least 2 hours before cutting."},
  {q:"Rubbery or cracked top",cause:"Overbaked.",fix:"Pull it while the centre still has a slight wobble.",apply:{l:"Switch to Thick & custardy",style:"thick"}},
  {q:"Soggy crust",cause:"The crust was underbaked or had cooled.",fix:"Bake the crust until golden at the edges and pour the filling on while it's hot."},
  {q:"Foamy white layer on top",cause:"Air whisked into the filling.",fix:"Whisk gently, let the filling stand 5 minutes, and skim off any foam before pouring."},
  {q:"Too sour",cause:"A very tart style or very sour lemons.",fix:"Use the classic ratio, or add 2 tablespoons more sugar.",apply:{l:"Switch to Classic",style:"classic"}}],
 "carrot-cake":[
  {q:"Sank in the middle",cause:"Underbaked, or the oven door opened early.",fix:"Bake until a toothpick has only moist crumbs, and keep the door shut for the first 25 minutes."},
  {q:"Gummy streak",cause:"Wet pineapple or carrots, or underbaked.",fix:"Drain the pineapple well, don't pack the carrots, and bake a few minutes longer."},
  {q:"Dry",cause:"Overbaked, or too much flour scooped.",fix:"Weigh the flour and pull at moist crumbs.",apply:{l:"Switch to Moist & loaded",style:"loaded"}},
  {q:"Runny frosting",cause:"Warm cream cheese or butter, or tub-style cream cheese.",fix:"Use cold block cream cheese and softened (not melty) butter, and chill the frosting 20 minutes."},
  {q:"Crunchy carrot bits",cause:"Coarsely grated carrots.",fix:"Use the small holes of a box grater."}],
 "apple-pie":[
  {q:"Runny filling",cause:"It didn't bubble long enough for the cornstarch to thicken, or it was cut warm.",fix:"Bake until thick juices bubble through the vents, then cool at least 3 hours."},
  {q:"Gap under the top crust",cause:"Raw apples shrink as they bake.",fix:"Pre-cook the apples first.",apply:{l:"Switch to Tall, no gap",style:"tall"}},
  {q:"Soggy bottom crust",cause:"Not enough heat from below.",fix:"Bake on a preheated baking sheet on the lowest rack, and use a glass or metal plate."},
  {q:"Burnt edges, pale middle",cause:"Edges brown faster than the rest.",fix:"Cover the edges with foil or a pie shield once they're golden."},
  {q:"Mushy apples",cause:"Soft apple varieties.",fix:"Use firm apples like Granny Smith, Honeycrisp or Braeburn."}],
 "apple-crisp":[
  {q:"Soggy topping",cause:"Too little topping, or the butter was too warm.",fix:"Use the extra crunchy style, or chill the topping before baking.",apply:{l:"Switch to Extra crunchy clusters",style:"crunchy"}},
  {q:"Watery filling",cause:"Juices didn't bubble long enough.",fix:"Bake until the juices bubble thickly at the edges, then rest 15 minutes."},
  {q:"Topping burnt before apples softened",cause:"Thick apple slices or a hot spot.",fix:"Slice apples ¼ in thick and tent loosely with foil once the top is golden."},
  {q:"Apples still crunchy",cause:"Underbaked, or very firm apples cut thick.",fix:"Bake until a knife slides in easily."}],
 "soft-pretzels":[
  {q:"Pale crust",cause:"Skipped or too-short soda bath, or a weak bath.",fix:"Bath each pretzel for a full 30 seconds in rapidly simmering water with all the soda.",apply:{l:"Switch to Chewy & dark",style:"chewy"}},
  {q:"Lost their shape in the bath",cause:"Over-risen or too-soft dough.",fix:"Use the stiff dough as written and don't let them over-proof after shaping."},
  {q:"Wrinkled after baking",cause:"Left in the bath too long or over-proofed.",fix:"Stick to 30 seconds per pretzel and shape just before the bath."},
  {q:"Salt melted away",cause:"Fine salt, or stored covered while warm.",fix:"Use coarse pretzel salt or flaky salt, and store them uncovered."},
  {q:"Too dense",cause:"Under-risen dough.",fix:"Let the dough rise until clearly puffy before dividing.",apply:{l:"Switch to Buttery mall-style",style:"buttery"}}],
 quiche:[
  {q:"Watery or weeping",cause:"Wet fillings or overbaked custard.",fix:"Cook and dry the fillings, and pull it when the centre still wobbles slightly, at about 160°F."},
  {q:"Soggy bottom",cause:"The crust wasn't blind-baked enough.",fix:"Blind-bake until the crust looks dry and lightly golden before filling."},
  {q:"Puffed then sank",cause:"Too hot an oven.",fix:"Bake lower and slower.",apply:{l:"Switch to Silky & rich",style:"silky"}},
  {q:"Rubbery",cause:"Too many eggs for the dairy, or overbaked.",fix:"Use more cream and bake just until set.",apply:{l:"Switch to Classic",style:"classic"}},
  {q:"Shrunken crust",cause:"Dough was stretched into the pan, or not chilled.",fix:"Ease the dough in without stretching and chill 15 minutes before blind-baking."}]});

/* ---------- Inside the oven ---------- */
R["lemon-bars"].timeline=[[0,null,"Onto a hot crust","The filling hits a crust straight from the oven, so the bottom starts setting at once."],[.3,140,"Edges warm","The curd against the pan heats first."],[.6,160,"Eggs set","Egg proteins start bonding; the edges firm up."],[.85,175,"Centre thickens","The middle thickens but still wobbles."],[1,180,"Pull it","Set edges, barely wobbly centre."],[1.4,null,"Chill","It finishes setting in the fridge, 2 hours or more."]];
R["carrot-cake"].timeline=[[0,null,"Into the oven","Thick, carrot-flecked batter in two pans."],[.25,140,"Rise","Baking soda and powder release gas; the layers rise."],[.5,180,"Edges set","The cake firms from the edges inwards."],[.8,200,"Centre springs back","The middle springs back when pressed."],[1,205,"Done","A toothpick comes out with a few moist crumbs."],[1.3,null,"Cool completely","Warm cake melts cream cheese frosting."]];
R["apple-pie"].timeline=[[0,null,"Into a hot oven","Chilled pastry on a hot sheet: the crust starts setting straight away."],[.2,212,"Butter steams","Water in the butter flashes to steam and separates the layers."],[.45,160,"Apples soften","The apples release juice and start to soften."],[.75,200,"Juices heat","The juices come up to a boil and the cornstarch starts to thicken them."],[1,212,"Bubbling through the vents","Thick, slow bubbles mean it's done."],[1.5,null,"Cool 3 hours","The juices set as the pie cools."]];
R["apple-crisp"].timeline=[[0,null,"Into the oven","Raw apples under a cold or buttery topping."],[.25,92,"Butter melts","The topping's butter melts into the flour and oats."],[.5,160,"Apples soften","Juice starts pooling around the fruit."],[.75,212,"Juices bubble","The juices boil and the cornstarch thickens them."],[1,null,"Golden and bubbling","Deep golden topping, thick bubbling juices at the edges."],[1.25,null,"Rest","15 minutes for the juices to thicken."]];
R["soft-pretzels"].timeline=[[0,null,"Into a hot oven","Straight from the soda bath, the surface is alkaline and slick."],[.2,140,"Oven spring","The dough puffs a little, then the yeast dies."],[.45,200,"Crust sets","The outside firms up fast."],[.7,null,"Browning","The alkaline surface browns quickly and deeply: the pretzel flavour."],[1,205,"Done","Deep mahogany and about 200°F inside."],[1.2,null,"Cool briefly","Best within a few hours."]];
R.quiche.timeline=[[0,null,"Into the oven","Warm fillings in a blind-baked crust, with the custard poured over."],[.3,120,"Edges warm","The custard at the edge heats first."],[.6,150,"Edges set","The outer ring sets."],[.85,158,"Centre thickens","The middle still wobbles slightly."],[1,160,"Pull it","160 to 165°F in the centre. Hotter, and it starts to weep."],[1.3,null,"Rest","15 minutes to finish setting before slicing."]];
}
