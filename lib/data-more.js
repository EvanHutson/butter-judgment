// Library expansion to 50 recipes (Dec 2026). Called once from the end of data.js with its tables,
// so nothing here imports data.js (no circular import). Same recipe shape as data.js.
/* eslint-disable */
export function addMore({R,ING,AX,FIX,GROUP}){

/* Allergen tags for ingredients outside the swap groups. Diet versions refuse to run while one of these is
   in the recipe, and the allergen line names it. */
const TAG={milk:['butter','milk','buttermilk','yogurt','rbutter','cheddar','cream','sourcream','creamcheese','ccheese','evap','fcream','fbutter','fbutter2','pcream','crustbutter','cbutter','pbutter','hbutter','lbutter','kisses','wchips','bscotch','gcream','wcream','fmilk'],
 wheat:['flour','bread','cake','ww','tipo00','graham','semolina'],eggs:['egg','yolk','wash'],'tree nuts':['nuts','pecans','phalves','mac','almond'],peanuts:['pb'],sesame:['sesame','everything']};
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
 bsoda:{n:'Baking soda, for the bath (in 10 cups / 2.4 L water)',fixed:'⅔ cup',fixedM:'⅔ cup · 160 g',top:1},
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
const crust1=c=>["Make the crust","Whisk the flour and salt, then work in the cold "+c.fat+" with your fingertips or a pastry blender until the pieces are pea-sized. Stir in the ice water a little at a time until the dough just holds together. Press into a disc, wrap and chill for "+c.chill+".","Cold butter makes flaky layers. If the dough gets warm and greasy, chill it again."];
const roll1=["Roll and crimp","Roll to a 12 in (30 cm) circle, ease it into the pie plate, trim to ½ in (1 cm) over the edge, fold the overhang under and crimp: pinch the edge into a wavy pattern with your fingers, or press it flat with a fork. Chill 15 minutes."];

/* ===================== Lemon bars ===================== */
const LB_CRUST={flour:125,psugar:30,salt:.25,butter:113};
const lbSteps=(fill,bakeNote)=>c=>[["Prep","Heat the oven to "+c.temp+". Line your pan with a parchment sling, with the paper hanging over two sides."],
 ["Press the crust","Stir the flour, powdered sugar and salt into the melted "+c.fat+" until it forms a soft dough. Press it into an even layer over the bottom of the pan.","An even crust bakes evenly. Use the bottom of a measuring cup to flatten it."],
 ["Bake the crust","Bake until golden at the edges, about 20 minutes. Leave the oven on.","A fully baked crust stays crisp under a wet filling."],
 ["Make the filling","While the crust bakes, whisk the sugar, cornstarch and zest, then whisk in the "+fill+" and the juice until smooth. Whisk gently."+c.mixIn,"Whipping in air makes a foamy layer on top."],
 ["Bake","Pour the filling over the hot crust and bake "+c.bake+", "+bakeNote],
 ["Cool and chill","Cool to room temperature on a wire rack, about 1 hour, then chill at least 2 hours. Lift out with the parchment and cut with a knife dipped in hot water and wiped dry between cuts."+c.top,"The filling finishes setting as it cools. Cut it warm and it runs."]];
R["lemon-bars"]={crust:['flour','psugar','salt','butter'],n:"Lemon bars",full:"lemon bars",hero:"#D9A21B",cat:"cookies",isNew:1,
 lede:"Lemon bars are a crisp shortbread base under a baked lemon curd. Eggs set the curd, sugar tames the acid, and the ratio of juice to egg decides whether it's thin and sharp or thick and custardy. Pull them while the center still barely wobbles.",
 batch:"pan",unit:"bars",cap:"One bar, cut to show the layers",panDef:"p8",pans:SQ,lock:["egg"],
 mixL:"Citrus",mix:{lemon:{l:"Lemon"},lime:{l:"Lime",names:{ljuice:"Fresh lime juice",lemonzest:"Lime zest"}},meyer:{l:"Meyer lemon",names:{ljuice:"Fresh Meyer lemon juice",lemonzest:"Meyer lemon zest"},fold:"Meyer lemons are sweeter, so taste the juice: if it's very mild, add a tablespoon of regular lemon juice."}},
 extras:{dust:{l:"Powdered sugar on top",add:{icing:1},step:" Dust with powdered sugar just before serving."}},
 cmpRows:["Juice","Sugar","Eggs","Oven","Bake","Filling"],
 cast:[["Lemon juice","The sour","Fresh juice only. Bottled tastes flat and cooked. Its acid also helps the eggs set smoothly."],["Zest","The perfume","The oils in the peel carry most of the lemon flavor. Rub it into the sugar first."],["Eggs","The setter","Egg proteins set the curd around 160 to 180°F (70 to 82°C). More egg, firmer bars."],["Sugar","The balancer","Softens the acid and keeps the curd tender. Less sugar means sharper bars."],["Cornstarch","The insurance","A little helps the curd set cleanly and stops it weeping."],["Shortbread base","The crunch","Butter, flour and powdered sugar, baked before the filling goes on so it stays crisp."]],
 oven:{melt:"The crust's butter melts and the dough settles into the pan.",set:"The eggs in the filling set from the edges inwards. The center should still barely wobble when you pull it.",starch:"Cornstarch thickens the curd and the crust's flour sets crisp.",steam:"The curd's surface dries to a thin, smooth skin.",maillard:"The crust edges turn golden. The filling should stay pale.",caramel:"Not reached. A browned top means overbaked."},
 hw:[["A metal pan with straight sides","Sharp corners make clean bars. Line it with a parchment sling to lift them out."],["A microplane","Zests the lemon finely without the bitter white pith."],["A hot knife","Dip it in hot water and wipe it between cuts for clean edges."]],
 myth:["Lemon bars are done when the middle is firm","Myth","A firm middle in the oven means rubbery bars later. Pull them when the edges are set and the center barely wobbles; they finish setting as they cool."],
 begin:"Zest the lemons before you juice them. It's almost impossible the other way round.",
 styles:{
 classic:{t:"Classic",d:"Bright, sweet-tart, sets clean",sub:"Bright, sweet-tart curd on a crisp shortbread base",temp:350,bake:[20,25],chill:120,bstate:"melted",bn:"melted",easy:1,prep:35,
  ing:{...LB_CRUST,white:200,corn:4,egg:3,ljuice:120,lemonzest:3},
  look:{crust:"#e0ae62",fill:"#f6d64a",top:"#fbe58a",fh:44,ch:30},
  why:[["Pressed melted-butter crust","No rolling, no chilling. It bakes crisp before the filling goes on."],["Three eggs","Just enough to set a sliceable curd."],["Sugar to juice, about 5 to 3","Sweet-tart, the classic balance."],["Pour onto a hot crust","The bottom of the curd starts setting at once, so it doesn't soak in."]],
  cmp:["½ cup","1 cup","3","350°F","20–25 min","Sweet-tart, clean"],
  steps:lbSteps("eggs","until the edges are set and the center barely wobbles when you nudge the pan, about 175°F (80°C) in the middle.")},
 tart:{t:"Thin & extra tart",d:"Thin, sharp, puckery",sub:"A thin, sharp layer of curd for lemon lovers",temp:350,bake:[15,18],chill:120,bstate:"melted",bn:"melted",prep:35,
  ing:{...LB_CRUST,white:120,corn:2.5,egg:2,yolk:1,ljuice:100,lemonzest:3},
  look:{crust:"#e0ae62",fill:"#f3cf3a",top:"#f8df74",fh:26,ch:30},
  why:[["Less sugar","More of the lemon's acid comes through."],["A yolk","Richness so the sharp curd still tastes smooth."],["A thinner layer","More crust in every bite, and it bakes in about 15 minutes."],["Extra zest","Lemon flavor without more sourness."]],
  cmp:["Less juice","Much less","2 + a yolk","350°F","15–18 min","Thin, sharp"],
  steps:lbSteps("eggs, yolk","until the edges are set and the center barely wobbles, about 175°F (80°C) in the middle.")},
 thick:{t:"Thick & custardy",d:"Tall, creamy, bakery-style",sub:"A tall, creamy layer of curd, like a bakery bar",temp:325,bake:[30,35],chill:120,bstate:"melted",bn:"melted",prep:35,
  ing:{...LB_CRUST,white:260,corn:5,egg:4,yolk:2,ljuice:160,lemonzest:4},
  look:{crust:"#e0ae62",fill:"#f7d955",top:"#fbe896",fh:64,ch:30},
  why:[["More eggs and yolks","A deep layer that sets creamy, not rubbery."],["A lower oven","325°F sets the thick curd gently so the edges don't overcook before the middle."],["Longer bake","A deeper layer needs more time to set."],["A little more cornstarch","Keeps the tall layer from weeping."]],
  cmp:["More","More","4 + 2 yolks","325°F","30–35 min","Thick, creamy"],
  steps:lbSteps("eggs, yolks","until the edges are set and the center wobbles only slightly, like set jelly, about 175°F (80°C) in the middle.")}}};

/* ===================== Carrot cake ===================== */
const CC_PANS={r8:{l:"Two 8 in rounds",s:"20 cm",a:100,sq:12},r9:{l:"Two 9 in rounds",s:"23 cm",a:127,sq:14},p913:{l:"9×13 in sheet",s:"23×33 cm",a:117,sq:15,dt:6}};
const ccSteps=extra=>c=>[["Prep","Heat the oven to "+c.temp+". Grease the pans and line the bottoms with parchment."],
 ["Mix dry","Whisk the flour, baking powder, baking soda, salt and spices."],
 ["Mix wet","In a large bowl, whisk the "+c.egg+", sugars, "+c.oil+(extra?", "+extra:"")+" and vanilla until smooth and glossy, about 1 minute."],
 ["Bring it together","Fold the dry ingredients into the wet until a few streaks remain, then fold in the carrots"+(c.mixIn?"."+c.mixIn:".")],
 ["Bake","Divide between the pans and bake "+c.bake+", until the tops spring back and a toothpick from the center comes out with a few moist crumbs."],
 ["Cool","Cool 15 minutes in the pans, then turn out onto a wire rack and cool completely, about 1 hour, before frosting."+c.top,"Warm cake melts cream cheese frosting into a slide."]];
R["carrot-cake"]={n:"Carrot cake",baseA:100,full:"carrot cake",hero:"#C8622A",cat:"cakes",isNew:1,
 lede:"Carrot cake is an oil cake: oil stays liquid, so it's moist even straight from the fridge. Finely grated carrots melt into the crumb and add sweetness, brown sugar adds depth, and pineapple and coconut turn it rich and dense. Cream cheese frosting is non-negotiable (but it's your call).",
 batch:"pan",unit:"slices",cap:"One slice, cut to show the layers",panDef:"r8",pans:CC_PANS,
 mixL:"Add-ins",mix:{plain:{l:"Classic"},nuts:{l:"Walnuts",add:{nuts:110},fold:"Fold in the walnuts with the carrots."},raisins:{l:"Raisins",add:{raisins:120},fold:"Fold in the raisins with the carrots."}},
 extras:{frost:{l:"Cream cheese frosting",add:{creamcheese:226,fbutter:113,powdered:360,fvan:1},step:" For the frosting, beat the cream cheese and butter until smooth, then beat in the powdered sugar and vanilla until fluffy. Frost the cooled layers and keep the cake in the fridge."}},
 cmpRows:["Fat","Sugar","Liquid","Add-ins","Oven","Crumb"],
 cast:[["Carrots","The moisture","Grate them finely so they melt into the crumb. Coarse shreds stay crunchy and leak water."],["Oil","The softness","Oil stays liquid when cold, so the cake stays moist in the fridge, where a cream-cheese-frosted cake has to live."],["Brown sugar","The depth","Molasses adds caramel flavor and holds on to moisture."],["Spices","The warmth","Cinnamon leads; a little nutmeg and ginger round it out."],["Baking soda","The browning","Gives lift and a deeper, more golden crumb."],["Eggs","The structure","Four eggs hold up a heavy, moist batter."]],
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
 classic:c=>[["Make the crust","Whisk the flour and salt, then work in the cold "+c.fat+" with your fingertips or a pastry blender until the pieces are pea-sized. Stir in the ice water a little at a time until the dough just holds together. Divide in two, press into discs, wrap and chill for "+c.chill+".","Cold butter makes flaky layers. If the dough gets warm and greasy, chill it again."],
  ["Filling","Toss the apples with the sugars, cornstarch, lemon juice, cinnamon and nutmeg. Let it sit about 15 minutes while you roll the crust."+c.mixIn,"Resting draws out juice so the cornstarch can dissolve evenly."],
  ["Bottom crust","Roll one disc to a 12 in (30 cm) circle and ease it into the pie plate. Heap in the apples, leaving most of the liquid in the bowl, then pour in 2 tablespoons of it."],
  ["Top crust","Roll the second disc, lay it over, trim, fold the overhang under and crimp: pinch the edge into a wavy pattern with your fingers, or press it flat with a fork. Cut 4 or 5 vents, brush with the egg wash"+(c.topIn?", then sprinkle with coarse sugar":"")+", and chill 20 minutes. Heat the oven to "+c.temp+" with a baking sheet on the lowest rack."],
  ["Bake","Bake on the hot sheet for 20 minutes, then turn the oven down by 50°F (about 30°C) and bake until the crust is deep golden and thick juices bubble through the vents, "+c.bake+" in all. Cover the edges with strips of foil if they brown too fast.","The juices must bubble: cornstarch only thickens once it boils."],
  ["Cool","Cool on a wire rack at least 3 hours before slicing, so the juices set."+c.top]],
 tall:c=>[["Make the crust","Whisk the flour and salt, then work in the cold "+c.fat+" with your fingertips or a pastry blender until the pieces are pea-sized. Stir in the ice water a little at a time until the dough just holds together. Divide in two, press into discs, wrap and chill for "+c.chill+"."],
  ["Pre-cook the apples","Put the apples, sugars, cinnamon and nutmeg in a large covered pot over medium heat and cook, stirring now and then, until just tender when poked but still holding their shape, 10 to 15 minutes."+c.mixIn,"Pre-cooking shrinks the apples before they go in, so there's no gap under the top crust."],
  ["Cool the filling","Spread on a sheet pan and cool completely, about 30 minutes. Drain the juices into a small pan. Whisk the cornstarch into the lemon juice, stir it into the juices and simmer until thick and glossy, about 1 minute, then stir it back into the apples."],
  ["Assemble","Roll one disc and line the pie plate. Fill with the cooled apples, cover with the second disc, trim, fold the overhang under and crimp: pinch the edge into a wavy pattern with your fingers, or press it flat with a fork. Cut vents, brush with the egg wash"+(c.topIn?", then sprinkle with coarse sugar":"")+" and chill 20 minutes. Heat the oven to "+c.temp+" with a baking sheet on the lowest rack."],
  ["Bake","Bake on the hot sheet "+c.bake+", until deep golden and bubbling through the vents. Cover the edges with strips of foil if they brown too fast."],
  ["Cool","Cool on a wire rack at least 2 hours. Pre-cooked filling slices cleanly even slightly warm."+c.top]],
 dutch:c=>[crust1(c),roll1,
  ["Topping","Rub the topping flour, brown sugar and cold topping butter together with your fingers until it forms clumps. Chill it at least 15 minutes."],
  ["Filling","Heat the oven to "+c.temp+" with a baking sheet on the lowest rack. Toss the apples with the sugar, cornstarch, lemon juice and cinnamon."+c.mixIn],
  ["Assemble","Heap the apples into the crust, leaving most of the liquid behind, and scatter the crumb topping over in an even, thick layer."],
  ["Bake","Bake on the hot sheet "+c.bake+", until the topping is deep golden and the juices bubble thickly at the edges. Lay a sheet of foil loosely over the top after 30 minutes if the top darkens too fast."],
  ["Cool","Cool on a wire rack at least 3 hours before slicing."+c.top]]};
R["apple-pie"]={crust:['flour','butter','salt','icewater'],n:"Apple pie",full:"apple pie",hero:"#A8501E",cat:"cakes",isNew:1,
 lede:"Apple pie is a fight between juicy apples and a crisp crust. Cornstarch thickens the juice, but only once it boils, so the pie isn't done until it bubbles through the vents. Bake the classic hot then gentler, pre-cook the apples for a tall pie with no gap, or swap the lid for a buttery crumb.",
 batch:"pan",unit:"slices",cap:"One slice, side view",panDef:"p9",pans:PIE_PANS,
 mixL:"Flavor",mix:{classic:{l:"Classic cinnamon"},maple:{l:"Maple",add:{maple:40},fold:"Toss the maple syrup in with the apples."},cran:{l:"Apple cranberry",add:{fcran:100},fold:"Toss the cranberries in with the apples."}},
 extras:{coarse:{l:"Sparkling sugar top",add:{coarse:2},step:""}},
 cmpRows:["Crust","Apples","Thickener","Oven","Bake","Slice"],
 cast:[["Apples","The star","Mix tart (Granny Smith) with sweet-firm (Honeycrisp, Braeburn, Golden Delicious). Avoid soft apples like McIntosh, which turn to sauce."],["Cornstarch","The thickener","Turns the juices into a glossy, sliceable filling, but only after it reaches a boil."],["Cold butter crust","The flake","Flat pieces of butter steam apart into layers."],["Lemon juice","The brightener","Balances the sugar and keeps the apple flavor sharp."],["Sugar","The juice-maker","Draws juice out of the apples and sweetens it."],["Cinnamon","The classic","A little nutmeg rounds it out."]],
 oven:{melt:"The crust's butter steams, puffing the layers.",set:"The crust sets its shape around the apples.",starch:"The crust's flour sets; in the filling, cornstarch swells as the juices heat.",steam:"Apples release juice and steam escapes through the vents. Without vents, the top crust lifts and cracks.",maillard:"The crust turns deep golden, and the egg wash makes it shine.",caramel:"The juices bubbling at the vents start to caramelize. That's your sign it's thick."},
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
  why:[["Crumb topping","Brown sugar and butter bake into crunchy, caramelized clumps."],["One crust","Easier than a lattice or lid."],["Moderate oven","375°F browns the topping without burning it."],["Thick topping","Keeps the apples moist underneath."]],
  cmp:["Single + crumb","Raw","Cornstarch","375°F","55–65 min","Juicy, crunchy top"],
  steps:apSteps.dutch}}};

/* ===================== Apple crisp ===================== */
const DISH={d8:{l:"8×8 in dish",s:"20 cm square",a:64,sq:6},sk10:{l:"10 in skillet or pie dish",s:"25 cm round",a:78,sq:8,dt:3},d913:{l:"9×13 in dish",s:"23×33 cm",a:117,sq:12,dt:8}};
const crispSteps=topHow=>c=>[["Prep","Heat the oven to "+c.temp+" with a rack in the middle. Butter the baking dish."],
 ["Topping",topHow+c.mixIn],
 ["Fruit","Toss the apples with the sugar, cornstarch, lemon juice, cinnamon and salt, and spread them in the baking dish."],
 ["Top","Scatter the topping evenly over the fruit, right to the edges, squeezing some into clumps."],
 ["Bake","Bake "+c.bake+", until the topping is deep golden and the juices bubble thickly around the edges. A knife should slide easily into the apples.","The juices need to bubble for the cornstarch to thicken them."],
 ["Rest","Cool on a wire rack at least 15 minutes before serving, so the juices thicken."+c.top]];
R["apple-crisp"]={n:"Apple crisp",full:"apple crisp",hero:"#B5652A",cat:"cakes",isNew:1,
 lede:"A crisp is pie without the stress: spiced apples under a crunchy, buttery topping. Oats make it crisp and chewy, extra butter and sugar turn it into big crunchy clusters, and a flour-only crumble is the British classic. The fruit is done when the juices bubble thickly at the edges.",
 batch:"pan",unit:"servings",cap:"A scoop, side view",panDef:"d8",pans:DISH,
 mixL:"Fruit",mix:{apple:{l:"All apple"},berry:{l:"Apple blueberry",add:{berries:150},fold:"Scatter the blueberries over the apples before you add the topping."},pecan:{l:"Pecan topping",add:{pecans:60},fold:"Stir the pecans into the topping."}},
 extras:{cream:{l:"Whipped cream",add:{wcream:240,powdered:15},step:" Whip the cream with the powdered sugar to soft peaks (lift the whisk: the tips curl over) and serve with each scoop."}},
 cmpRows:["Topping","Oats","Butter","Oven","Bake","Texture"],
 cast:[["Apples","The base","Firm apples hold their shape: Granny Smith, Honeycrisp, Braeburn or Golden Delicious."],["Oats","The chew","Old-fashioned oats toast into a crisp, chewy topping. Quick oats turn pasty."],["Butter","The crunch","Cold butter makes a sandy crumble; melted butter makes big clusters."],["Brown sugar","The caramel","Melts and caramelizes around the oats."],["Cornstarch","The thickener","Turns the apple juices glossy instead of watery."],["Lemon juice","The brightness","Keeps the fruit from tasting flat and sugary."]],
 oven:{melt:"The topping's butter melts and starts to fry the flour and oats.",set:"The apples soften and release juice.",starch:"Cornstarch swells in the juices as they heat.",steam:"Steam rises through the topping; a thick layer stays crisp on top.",maillard:"Oats, flour and butter toast to golden brown.",caramel:"Brown sugar caramelizes into crunchy clusters, and the juices bubble at the edges."},
 hw:[["A glass or ceramic baking dish","You can see the juices bubbling at the sides."],["A paring knife","For peeling and slicing apples evenly."],["A baking sheet underneath","Catches any bubbling juices."]],
 myth:["Quick oats work just as well","Myth","Quick oats are cut thin and soak up the juices, turning pasty. Old-fashioned rolled oats stay crisp and chewy."],
 begin:"Slice the apples evenly, about ¼ in (6 mm) thick, so they all soften at the same time.",
 styles:{
 classic:{t:"Classic oat crisp",d:"Crisp, chewy, golden",sub:"A crisp, chewy oat topping over soft spiced apples",temp:375,bake:[40,50],chill:0,bstate:"cold",bn:"cold, cut into cubes",easy:1,
  ing:{apples:800,white:50,corn:3,ljuice:15,cinnamon:1,salt:.25,sflour:95,oats:70,sbrown:110,sbutter:113},
  look:{fill:"#e2b562",top:"#c98a45",th:40,oats:1},
  why:[["Cold butter rubbed in","Makes a sandy, crumbly topping that crisps evenly."],["Oats","Toast into a chewy crunch."],["A little cornstarch","Thickens the juices without making them gummy."],["375°F","Hot enough to brown the topping while the apples soften."]],
  cmp:["Oat crumble","Yes","Cold, rubbed in","375°F","40–50 min","Crisp and chewy"],
  steps:crispSteps("Whisk the topping flour, oats and brown sugar. Rub in the cold topping butter with your fingers until it looks like coarse crumbs with some pea-sized clumps. Chill while you prep the fruit, about 15 minutes.")},
 crunchy:{t:"Extra crunchy clusters",d:"Big, buttery, caramelized clumps",sub:"Twice the topping, in big caramelized clusters",temp:375,bake:[40,50],chill:0,bstate:"melted",bn:"melted",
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
  steps:crispSteps("Whisk the topping flour and brown sugar. Rub in the cold topping butter with your fingertips until it looks like coarse sand with a few small lumps. Chill while you prep the fruit, about 15 minutes.")}}};

/* ===================== Soft pretzels ===================== */
const PZ_SIZES={small:{l:"Small",m:.6,dt:-2,rs:.82},regular:{l:"Regular",m:1,dt:0,rs:1},large:{l:"Large",m:1.5,dt:2,rs:1.12}};
const pzShape=["Shape","Roll each piece into a rope about 24 in (60 cm) long, thinner at the ends. Make a U, cross the ends twice, and press them onto the bottom of the U. Set on parchment-lined sheets, "+"{per}"+" per sheet.","A thick belly and thin arms give the classic soft middle and crisp arms."];
const pzSteps=(knead,rise,finish,liq)=>c=>[["Dough","Mix the flour, sugar, yeast and salt. Add the warm "+(liq||"water")+" and melted "+c.fat+" and mix into a shaggy dough, then knead "+knead+" minutes until smooth and springy.","Pretzel dough is stiffer than bread dough, so it holds its shape in the bath."],
 ["Rise",rise],
 ["Divide","Divide into "+c.piece+" pieces and let them rest 5 minutes under a towel.","Resting relaxes the gluten so the ropes stretch without springing back."],
 [pzShape[0],pzShape[1].replace("{per}",c.per),pzShape[2]],
 ["Heat the oven","Heat the oven to "+c.temp+". Bring 10 cups (2.4 L) of water to a boil in a wide stainless steel or enamel pot, then slowly add the baking soda (it foams up).","Aluminum pots discolor in the soda bath."],
 ["Bath","Lower the pretzels into the simmering bath 1 or 2 at a time for 30 seconds, turning once, then lift out with a slotted spatula, let them drain and return them to the sheet.","The alkaline bath is what makes the deep brown, shiny, pretzel-flavored crust."],
 ["Bake",(finish(c)?finish(c)+" ":"")+"Bake "+c.bake+", until deep mahogany brown."],
 ["Cool","Cool 5 minutes on a wire rack. They're best within a few hours."+c.top]];
const pzTop=c=>({salt:"Brush with the egg wash and sprinkle with coarse salt.",everything:"Brush with the egg wash and sprinkle with everything seasoning.",cinnamon:"Brush with the egg wash. (The cinnamon sugar goes on after baking.)"}[c.mixKey]||"Brush with the egg wash and sprinkle with coarse salt.");
R["soft-pretzels"]={n:"Soft pretzels",full:"soft pretzels",hero:"#7A3E16",cat:"bread",isNew:1,pieceKind:"ball",chillL:"rise",nosw:["gf"],
 lede:"Soft pretzels are a stiff yeast dough with one trick: a quick dip in a hot baking-soda bath before baking. The alkaline water browns the crust deep mahogany and gives it that pretzel bite. Classic is soft and chewy, bread flour and a cold rise make them chewier and darker, and a sweeter dough brushed with butter is mall-style.",
 notes:{water:"warm, about 105°F (40°C)",milk:"warm"},batch:"count",unit:"pretzels",def:8,min:4,max:32,quick:[4,8,12,16],sizes:PZ_SIZES,perBase:"sheet",
 mixL:"Topping",mix:{salt:{l:"Coarse salt",add:{psalt:1}},everything:{l:"Everything",add:{everything:2}},cinnamon:{l:"Cinnamon sugar",add:{csugar:50,hbutter:30},fold:""}},
 extras:{},
 cmpRows:["Flour","Sugar","Butter","Rise","Bath","Bite"],
 cast:[["Baking-soda bath","The magic","Alkaline water speeds up browning and makes the dark, shiny, pretzel-flavored crust."],["Flour","The chew","All-purpose for soft, bread flour for chewier."],["Yeast","The lift","A short rise keeps them dense and chewy rather than fluffy."],["Butter","The softness","A little in the dough keeps the crumb tender."],["Coarse salt","The crunch","Big flakes that don't melt into the crust."],["Egg wash","The shine","Helps the topping stick and adds gloss."]],
 oven:{melt:"The butter in the dough softens the crumb as it warms.",set:"The outside sets almost at once thanks to the alkaline bath.",starch:"Starch sets into a chewy crumb.",steam:"A short burst of oven spring, then the crust locks in.",maillard:"The alkaline surface browns fast and deep: this is the pretzel flavor.",caramel:"The salt-crusted tops turn mahogany. Pull them before they go black."},
 hw:[["A wide pot","Room to bath 2 pretzels at a time. Stainless steel or enamel, not aluminum."],["A bench scraper","Divides the dough into even pieces."],["A pastry brush","For the egg wash."]],
 myth:["You need lye for real pretzels","Mostly myth","Lye gives the darkest crust, but it's caustic and needs gloves and goggles. A strong baking-soda bath gets you most of the way there safely."],
 begin:"Use a stainless steel or enamel pot for the baking-soda bath. Aluminum reacts and discolors.",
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
  why:[["Bread flour","More protein, more chew."],["Overnight cold rise","Slow fermentation builds flavor, and cold dough shapes neatly."],["Brown sugar","A hint of malty depth."],["Hotter oven","450°F for a deeper, darker crust."]],
  cmp:["Bread flour","Brown sugar","Less","Overnight, cold","30 seconds","Chewy, dark"],
  steps:pzSteps("8 to 10","Cover and refrigerate overnight, 8 to 24 hours. Shape straight from the fridge.",pzTop)},
 buttery:{t:"Buttery mall-style",d:"Soft, sweet, brushed with butter",sub:"A softer, sweeter dough brushed with melted butter",piece:110,temp:425,bake:[10,13],chill:45,sheet:6,bstate:"melted",bn:"melted",prep:30,
  ing:{flour:500,brown:40,yeast:2.25,salt:1.25,water:280,milk:40,butter:55,bsoda:1,hbutter:45},
  look:{c1:"#a8642a",c2:"#7a4216",salt:1,shine:1},
  why:[["More sugar and butter","A soft, tender, slightly sweet dough."],["A splash of milk","Softer crust and crumb."],["Melted butter after baking","Brushed on while hot, it soaks in."],["Shorter bake","Pull them golden-brown for the softest bite."]],
  cmp:["All-purpose","More","More","45 min","30 seconds","Soft, sweet"],
  steps:c=>pzSteps("5 to 7","Cover and let rise until puffy, about 45 minutes.",cc=>({everything:"Sprinkle with everything seasoning.",cinnamon:""}[cc.mixKey]??"Sprinkle with coarse salt."),"water, milk")(c).map(x=>x[0]==="Cool"?["Butter","Brush the hot pretzels generously with melted butter"+(c.mixKey==="cinnamon"?", then toss in cinnamon sugar.":".")+" Serve warm."+c.top]:x)}}};
R["soft-pretzels"].styles.classic.steps=(f=>c=>f(c).map(x=>x[0]==="Cool"&&c.mixKey==="cinnamon"?["Cool","Brush the warm pretzels with melted butter and toss in the cinnamon sugar. They're best within a few hours."+c.top]:x))(R["soft-pretzels"].styles.classic.steps);
R["soft-pretzels"].styles.chewy.steps=(f=>c=>f(c).map(x=>x[0]==="Cool"&&c.mixKey==="cinnamon"?["Cool","Brush the warm pretzels with melted butter and toss in the cinnamon sugar. They're best within a few hours."+c.top]:x))(R["soft-pretzels"].styles.chewy.steps);

/* ===================== Quiche ===================== */
const qSteps=(custard,bakeNote)=>c=>[crust1(c),roll1,
 ["Blind bake","Heat the oven to "+c.temp+". Line the crust with parchment, fill with pie weights or dried beans and bake 20 minutes. Lift out the weights and bake until dry and lightly golden, 8 to 10 minutes more.","A pre-baked crust stays crisp under the wet custard."],
 ["Filling",({lorraine:"Cook the bacon in a skillet until crisp, then drain on paper towels. Soften the onion in a spoonful of the fat, 5 minutes.",spinach:"Soften the onion in a little oil or butter (about 1 tablespoon), 5 minutes. Squeeze the thawed spinach again, as dry as you can.",broccoli:"Soften the onion in a little oil or butter (about 1 tablespoon), 5 minutes. Pat the steamed broccoli dry."}[c.mixKey]||"Prepare the filling.")+" Scatter the filling and cheese over the warm crust.","Raw vegetables and bacon release water and fat into the custard. Cook them first."],
 ["Custard","Whisk the "+c.egg+custard+", salt, pepper and nutmeg until smooth, then pour gently over the filling."],
 ["Bake","Bake on a baking sheet "+c.bake+", "+bakeNote],
 ["Rest","Rest on a wire rack for 15 minutes before slicing. It's good warm or at room temperature; refrigerate leftovers within 2 hours."+c.top]];
R.quiche={crust:['flour','butter','salt','icewater'],n:"Quiche",full:"quiche",hero:"#B8862A",cat:"breakfast",isNew:1,lock:["egg"],
 lede:"Quiche is a savory custard in a crisp crust. The ratio of eggs to dairy decides everything: more cream sets it silky and soft, more milk sets it lighter and firmer. Blind-bake the crust, cook the fillings first so they don't weep, and pull it when the center is just set.",
 batch:"pan",unit:"slices",cap:"One slice, side view",panDef:"p9",pans:{p9:{l:"9 in pie plate",s:"23 cm",a:64,sq:8},t9:{l:"9 in tart pan",s:"23 cm, fluted",a:56,sq:8,dt:-5},p9d:{l:"9 in deep-dish",s:"23 cm, deep",a:84,sq:8,dt:10}},
 mixL:"Filling",mix:{lorraine:{l:"Bacon & Gruyère",add:{bacon:170,gruyere:100,onion:80}},spinach:{l:"Spinach & feta",add:{spinach:140,feta:110,onion:80}},broccoli:{l:"Broccoli & cheddar",add:{broccoli:150,cheddar:100,onion:80}}},
 extras:{chives:{l:"Chives on top",add:{chives:3},step:" Scatter with chives to serve."}},
 cmpRows:["Dairy","Eggs","Ratio","Oven","Bake","Set"],
 cast:[["Eggs","The setter","Egg proteins set the custard. Too much heat and they tighten, curdle and weep."],["Dairy","The silk","Cream sets soft and silky; milk sets lighter and firmer. Half-and-half sits in the middle."],["Blind-baked crust","The base","Baked empty first so it stays crisp under the custard."],["Cheese","The flavor","Gruyère is classic; feta and cheddar are bolder. It also helps the custard set."],["Cooked fillings","The no-weep rule","Bacon, onions and vegetables are cooked and dried first, so they don't leak water."],["Nutmeg","The secret","A tiny pinch makes egg and dairy taste richer."]],
 oven:{melt:"The cheese softens into the custard.",set:"The custard sets from the edges inwards, between about 160 and 180°F. The center should still wobble slightly when you pull it.",starch:"The crust is already baked; it just stays crisp.",steam:"If the oven is too hot, water boils inside the custard and it puffs, then sinks and weeps.",maillard:"The top turns golden in patches.",caramel:"Not reached. A dark, puffed top means overbaked."},
 hw:[["A glass pie plate","You can check the bottom crust is golden."],["Pie weights or dried beans","Stop the crust slumping while it blind-bakes."],["An instant-read thermometer","The center is done at 160 to 165°F (71 to 74°C)."]],
 myth:["A quiche is done when a knife comes out clean from the center","Mostly myth","By then it's often overcooked and starting to weep. Pull it when the edges are set and the center wobbles slightly, at 160 to 165°F (71 to 74°C). It finishes setting as it rests."],
 begin:"Cook the bacon and vegetables first, and squeeze spinach very dry. Wet fillings make a watery quiche.",
 styles:{
 classic:{t:"Classic",d:"Creamy, sliceable, savory",sub:"Creamy and sliceable, the classic bistro quiche",temp:375,bake:[35,45],chill:60,bstate:"cold",bn:"cold, cut into cubes",easy:1,
  ing:{...CRUST1,egg:3,halfhalf:300,salt:.75,pepper:.25,nutmeg:.125},
  look:{fill:"#f2d27a",top:"#e2ac4a",crust:"#d9a05a",h:74,smooth:1},
  why:[["Half-and-half","Rich but not heavy, and it slices cleanly."],["About 1 egg to a scant ½ cup of dairy","Sets tender and creamy."],["375°F","Sets the custard steadily without puffing."],["Blind-baked crust","Stays crisp underneath."]],
  cmp:["Half-and-half","3","1 egg : scant ½ cup","375°F","35–45 min","Creamy"],
  steps:qSteps(" and half-and-half","until the edges are set and the center wobbles slightly, about 160°F (71°C) in the middle.")},
 silky:{t:"Silky & rich",d:"Very creamy, French-style",sub:"A rich, silky, French-style custard made with cream",temp:325,bake:[45,55],chill:60,bstate:"cold",bn:"cold, cut into cubes",
  ing:{...CRUST1,egg:2,yolk:2,cream:240,milk:120,salt:.75,pepper:.25,nutmeg:.125},
  look:{fill:"#f6dc8a",top:"#e6b65a",crust:"#d9a05a",h:90,smooth:1},
  why:[["Cream and extra yolks","The silkiest, most tender set."],["A low oven","325°F sets the custard evenly, with no puffing."],["Longer bake","Gentle heat takes longer to set the middle."],["Rest before slicing","The soft custard firms up as it cools."]],
  cmp:["Cream + milk","2 + 2 yolks","Rich","325°F","45–55 min","Silky"],
  steps:qSteps(", yolks, cream and milk","until the edges are set and the center wobbles like jelly, about 160°F (71°C) in the middle.")},
 light:{t:"Lighter & firm",d:"Milk-based, eggier, packs well",sub:"A lighter, firmer custard made with milk, great for lunchboxes",temp:375,bake:[30,40],chill:60,bstate:"cold",bn:"cold, cut into cubes",
  ing:{...CRUST1,egg:4,milk:300,salt:.75,pepper:.25,nutmeg:.125},
  look:{fill:"#f0cf6a",top:"#d9a340",crust:"#d9a05a",h:70,smooth:1},
  why:[["Milk instead of cream","Lighter, with a firmer, eggier set."],["An extra egg","Milk has less fat, so more egg helps it set."],["Slices cleanly cold","Good for picnics and lunchboxes."],["375°F","Sets in about 35 minutes."]],
  cmp:["Milk","4","Eggier","375°F","30–40 min","Firm"],
  steps:qSteps(" and milk","until the center is just set and puffed slightly, about 160°F (71°C) in the middle.")}}};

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
  {q:"Runny filling",cause:"Underbaked, or cut before it chilled.",fix:"Bake until the center barely wobbles, then chill at least 2 hours before cutting."},
  {q:"Rubbery or cracked top",cause:"Overbaked.",fix:"Pull it while the center still has a slight wobble.",apply:{l:"Switch to Thick & custardy",style:"thick"}},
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
  {q:"Topping burnt before apples softened",cause:"Thick apple slices or a hot spot.",fix:"Slice apples ¼ in thick and cover loosely with foil once the top is golden."},
  {q:"Apples still crunchy",cause:"Underbaked, or very firm apples cut thick.",fix:"Bake until a knife slides in easily."}],
 "soft-pretzels":[
  {q:"Pale crust",cause:"Skipped or too-short soda bath, or a weak bath.",fix:"Bath each pretzel for a full 30 seconds in rapidly simmering water with all the soda.",apply:{l:"Switch to Chewy & dark",style:"chewy"}},
  {q:"Lost their shape in the bath",cause:"Over-risen or too-soft dough.",fix:"Use the stiff dough as written and don't let them over-proof after shaping."},
  {q:"Wrinkled after baking",cause:"Left in the bath too long or over-proofed.",fix:"Stick to 30 seconds per pretzel and shape just before the bath."},
  {q:"Salt melted away",cause:"Fine salt, or stored covered while warm.",fix:"Use coarse pretzel salt or flaky salt, and store them uncovered."},
  {q:"Too dense",cause:"Under-risen dough.",fix:"Let the dough rise until clearly puffy before dividing.",apply:{l:"Switch to Buttery mall-style",style:"buttery"}}],
 quiche:[
  {q:"Watery or weeping",cause:"Wet fillings or overbaked custard.",fix:"Cook and dry the fillings, and pull it when the center still wobbles slightly, at about 160°F."},
  {q:"Soggy bottom",cause:"The crust wasn't blind-baked enough.",fix:"Blind-bake until the crust looks dry and lightly golden before filling."},
  {q:"Puffed then sank",cause:"Too hot an oven.",fix:"Bake lower and slower.",apply:{l:"Switch to Silky & rich",style:"silky"}},
  {q:"Rubbery",cause:"Too many eggs for the dairy, or overbaked.",fix:"Use more cream and bake just until set.",apply:{l:"Switch to Classic",style:"classic"}},
  {q:"Shrunken crust",cause:"Dough was stretched into the pan, or not chilled.",fix:"Ease the dough in without stretching and chill 15 minutes before blind-baking."}]});

/* ---------- Inside the oven ---------- */
R["lemon-bars"].timeline=[[0,null,"Onto a hot crust","The filling hits a crust straight from the oven, so the bottom starts setting at once."],[.3,140,"Edges warm","The curd against the pan heats first."],[.6,160,"Eggs set","Egg proteins start bonding; the edges firm up."],[.85,170,"Center thickens","The middle thickens but still wobbles."],[1,175,"Pull it","Set edges, barely wobbly center."],[1.4,null,"Chill","It finishes setting in the fridge, 2 hours or more."]];
R["carrot-cake"].timeline=[[0,null,"Into the oven","Thick, carrot-flecked batter in two pans."],[.25,140,"Rise","Baking soda and powder release gas; the layers rise."],[.5,180,"Edges set","The cake firms from the edges inwards."],[.8,200,"Center springs back","The middle springs back when pressed."],[1,205,"Done","A toothpick comes out with a few moist crumbs."],[1.3,null,"Cool completely","Warm cake melts cream cheese frosting."]];
R["apple-pie"].timeline=[[0,null,"Into a hot oven","Chilled pastry on a hot sheet: the crust starts setting straight away."],[.2,212,"Butter steams","Water in the butter flashes to steam and separates the layers."],[.45,160,"Apples soften","The apples release juice and start to soften."],[.75,200,"Juices heat","The juices come up to a boil and the cornstarch starts to thicken them."],[1,212,"Bubbling through the vents","Thick, slow bubbles mean it's done."],[1.5,null,"Cool 3 hours","The juices set as the pie cools."]];
R["apple-crisp"].timeline=[[0,null,"Into the oven","Raw apples under a cold or buttery topping."],[.25,92,"Butter melts","The topping's butter melts into the flour and oats."],[.5,160,"Apples soften","Juice starts pooling around the fruit."],[.75,212,"Juices bubble","The juices boil and the cornstarch thickens them."],[1,null,"Golden and bubbling","Deep golden topping, thick bubbling juices at the edges."],[1.25,null,"Rest","15 minutes for the juices to thicken."]];
R["soft-pretzels"].timeline=[[0,null,"Into a hot oven","Straight from the soda bath, the surface is alkaline and slick."],[.2,140,"Oven spring","The dough puffs a little, then the yeast dies."],[.45,200,"Crust sets","The outside firms up fast."],[.7,null,"Browning","The alkaline surface browns quickly and deeply: the pretzel flavor."],[1,205,"Done","Deep mahogany and about 200°F inside."],[1.2,null,"Cool briefly","Best within a few hours."]];
R.quiche.timeline=[[0,null,"Into the oven","Warm fillings in a blind-baked crust, with the custard poured over."],[.3,120,"Edges warm","The custard at the edge heats first."],[.6,150,"Edges set","The outer ring sets."],[.85,158,"Center thickens","The middle still wobbles slightly."],[1,160,"Pull it","160 to 165°F in the center. Hotter, and it starts to weep."],[1.3,null,"Rest","15 minutes to finish setting before slicing."]];
batch2({R,ING,AX,FIX});
batch3({R,ING,AX,FIX});
batch4({R,ING,AX,FIX});
}

/* ===================== Batch 2: crinkles, biscotti, vanilla cake, pound cake, cobbler, coffee cake ===================== */
function batch2({R,ING,AX,FIX}){
Object.assign(ING,{
 rollpow:{n:'Powdered sugar, for rolling',cup:120,top:1},
 almonds:{n:'Whole almonds, toasted and roughly chopped',cup:140,oz:1,al:'tree nuts'},
 pistachios:{n:'Shelled pistachios',cup:125,oz:1,al:'tree nuts'},
 anise:{n:'Anise seed (or ½ tsp anise extract)',tsp:2.1},
 gljuice:{n:'Lemon juice, for the glaze',cup:240,top:1},
 mberries:{n:'Mixed berries, fresh or frozen (don\'t thaw)',cup:145},
 csugar2:{n:'Coarse or granulated sugar, for the top',tsp:4.2,top:1}});
const CK_SIZES={small:{l:"Small",m:.6,dt:-2,rs:.82},regular:{l:"Regular",m:1,dt:0,rs:1},large:{l:"Large",m:1.6,dt:3,rs:1.13}};
const SQ={p8:{l:'8×8 in',s:'20 cm square',a:64,sq:16},p9:{l:'9×9 in',s:'23 cm square',a:81,sq:16,dt:3},p913:{l:'9×13 in',s:'23×33 cm',a:117,sq:24,dt:5}};
const CAKE_PANS={r8:{l:"Two 8 in rounds",s:"20 cm",a:100,sq:12},r9:{l:"Two 9 in rounds",s:"23 cm",a:127,sq:14},p913:{l:"9×13 in sheet",s:"23×33 cm",a:117,sq:15,dt:6}};
const DISH={d8:{l:"8×8 in dish",s:"20 cm square",a:64,sq:6},sk10:{l:"10 in skillet or pie dish",s:"25 cm round",a:78,sq:8,dt:3},d913:{l:"9×13 in dish",s:"23×33 cm",a:117,sq:12,dt:8}};

/* ---------- Chocolate crinkle cookies ---------- */
const crRoll=["Roll","Roll the dough into "+"{piece}"+" balls. Roll each in granulated sugar, then coat thickly in powdered sugar. Set "+"{per}"+" per sheet, 2 in (5 cm) apart.","The granulated sugar layer dries the surface so the powdered sugar stays bright white instead of melting in."];
const crBake=c=>["Bake","Bake "+c.bake+", until puffed and cracked, with the edges just set and the centers still soft. Cool 5 minutes on the sheet, then move them to a wire rack."+c.top,"They firm up as they cool. Wait for the middles to look dry and you've overbaked them."];
R["crinkle-cookies"]={n:"Chocolate crinkle cookies",full:"chocolate crinkle cookies",hero:"#3A1E16",cat:"cookies",isNew:1,pieceKind:"scoop",lock:["egg"],
 lede:"Crinkle cookies are a fudgy chocolate dough rolled in powdered sugar. As they bake, the surface dries and cracks while the inside puffs, so the dark dough splits through the white coat. Oil keeps them fudgy, melted chocolate makes them brownie-like, and creamed butter makes them soft and cakey.",
 batch:"count",unit:"cookies",def:24,min:6,max:96,quick:[12,24,36,48],cap:"Top view and side profile, drawn to relative scale",sizes:CK_SIZES,perBase:"sheet",
 mixL:"Flavor",mix:{classic:{l:"Classic"},mint:{l:"Peppermint",add:{pepext:.5},fold:"Stir the peppermint extract in with the vanilla."},orange:{l:"Orange",add:{orangezest:2},fold:"Rub the orange zest into the sugar first."},espresso:{l:"Mocha",add:{espresso:1.5},fold:"Whisk the espresso powder in with the cocoa."}},
 extras:{},
 cmpRows:["Fat","Chocolate","Eggs","Chill","Oven","Texture"],
 cast:[["Cocoa","The chocolate","Natural or Dutch-process both work. Dutch makes darker cookies and starker crinkles."],["Fat","The texture","Oil keeps them fudgy, melted chocolate and butter make them brownie-like, creamed butter makes them cakey."],["Eggs","The puff","They give the lift that splits the sugar coat into crinkles."],["Two sugar coats","The look","Granulated first, then a thick layer of powdered sugar, so it stays white."],["The chill","The handle","The dough is soft and sticky until it's cold. Chilling makes it rollable."],["Baking powder","The crack","A little lift pushes the inside up through the dried crust."]],
 oven:{melt:"The fat softens and the balls slump slightly.",set:"The egg sets the outside while the center is still soft.",starch:"The crumb sets. Pull them while the centers still look soft.",steam:"Steam and baking powder puff the inside, splitting the sugar coat into crinkles.",maillard:"Hidden under the cocoa, but it deepens the flavor.",caramel:"Not reached. Overbaked crinkles turn dry and crumbly."},
 hw:[["A cookie scoop","Same-size balls bake in the same time."],["A light, heavy baking sheet","Dark sheets scorch chocolate cookies before you can tell."],["A kitchen scale","Cocoa and flour vary a lot by the cup. Weigh them for consistent cookies."]],
 myth:["More powdered sugar means better crinkles","Partly","A thick coat helps, but the real trick is rolling in granulated sugar first. It dries the surface so the powdered sugar doesn't melt into a gray film."],
 begin:"Chill the dough for at least 4 hours. It's too soft to roll before that.",
 styles:{
 classic:{t:"Classic fudgy",d:"Fudgy middle, crisp crackled top",sub:"Fudgy middles under a crackled, snowy coat",piece:24,temp:350,bake:[10,12],chill:240,sheet:16,bstate:"oil",easy:1,
  ing:{cocoa:60,white:200,oil:60,egg:2,vanilla:2,flour:125,powder:1,salt:.25,rollwhite:50,rollpow:60},
  look:{r:104,h:26,dome:8,wob:.06,c1:"#3b2016",c2:"#24120a",chips:0,crinkle:1},
  why:[["Oil","Stays soft at room temperature, so the cookies stay fudgy for days."],["Lots of cocoa","Deep chocolate with no melting needed."],["Long chill","Firms the soft dough so it can be rolled."],["Pull them soft","Carryover heat finishes the middles."]],
  cmp:["Oil","Cocoa","2","4 hours","350°F","Fudgy"],
  steps:c=>[["Mix","Whisk the cocoa, sugar and "+c.oil+" until smooth. Whisk in the "+c.egg+" one at a time, then the vanilla."+c.mixIn],
   ["Dry","Whisk the flour, baking powder and salt, then stir into the chocolate mixture until no streaks remain. The dough will be very soft."],
   ["Chill","Cover and chill for "+c.chill+", or overnight."],
   ["Heat the oven","Heat the oven to "+c.temp+" and line your sheets with parchment."],
   [crRoll[0],crRoll[1].replace("{piece}",c.piece).replace("{per}",c.per),crRoll[2]],crBake(c)]},
 fudgy:{t:"Brownie crinkles",d:"Dense, glossy, melted chocolate",sub:"Melted chocolate makes them dense and brownie-like",piece:24,temp:350,bake:[10,12],chill:120,sheet:16,bstate:"melted",bn:"melted",
  ing:{bchoc:115,butter:56,cocoa:25,white:150,egg:2,vanilla:2,flour:110,powder:.75,salt:.25,rollwhite:50,rollpow:60},
  look:{r:100,h:24,dome:6,wob:.07,c1:"#2e170e",c2:"#1c0d07",chips:0,crinkle:1},
  why:[["Melted chocolate","Cocoa butter sets firm as it cools: dense and fudgy."],["Butter","Rich flavor."],["Less flour","Closer to a brownie than a cookie."],["Shorter chill","Chocolate firms the dough faster than oil does."]],
  cmp:["Butter + chocolate","Melted + cocoa","2","2 hours","350°F","Dense, brownie-like"],
  steps:c=>[["Melt","Melt the chocolate and "+c.fat+" together, stir until smooth and cool for 10 minutes."],
   ["Mix","Whisk in the cocoa and sugar, then the "+c.egg+" one at a time and the vanilla."+c.mixIn],
   ["Dry","Stir in the flour, baking powder and salt until no streaks remain."],
   ["Chill","Cover and chill for "+c.chill+", until firm enough to roll."],
   ["Heat the oven","Heat the oven to "+c.temp+" and line your sheets with parchment."],
   [crRoll[0],crRoll[1].replace("{piece}",c.piece).replace("{per}",c.per),crRoll[2]],crBake(c)]},
 cakey:{t:"Soft & cakey",d:"Puffy, tender, cake-like",sub:"Puffy and tender, like a little chocolate cake",piece:24,temp:350,bake:[10,12],chill:60,sheet:16,bstate:"soft",bn:"softened",
  ing:{butter:113,white:200,egg:2,vanilla:2,cocoa:50,flour:190,powder:1.5,salt:.25,rollwhite:50,rollpow:60},
  look:{r:96,h:34,dome:12,wob:.04,c1:"#4a2a1c",c2:"#2e170e",chips:0,crinkle:1},
  why:[["Creamed butter","Air beaten in gives a lighter, cakey crumb."],["More flour","A sturdier dough that puffs up rather than out."],["More baking powder","Extra lift for a soft, cake-like middle."],["Short chill","Butter dough firms up quickly."]],
  cmp:["Creamed butter","Cocoa","2","1 hour","350°F","Soft, cakey"],
  steps:c=>[["Cream","Beat the softened "+c.fat+" and sugar on medium for 2 to 3 minutes, until pale and fluffy. Beat in the "+c.egg+" one at a time, then the vanilla."+c.mixIn],
   ["Dry","Whisk the cocoa, flour, baking powder and salt, then mix in on low until just combined."],
   ["Chill","Cover and chill for "+c.chill+"."],
   ["Heat the oven","Heat the oven to "+c.temp+" and line your sheets with parchment."],
   [crRoll[0],crRoll[1].replace("{piece}",c.piece).replace("{per}",c.per),crRoll[2]],crBake(c)]}}};

/* ---------- Biscotti ---------- */
const BIS_SIZES={small:{l:"2 in (5 cm) wide logs",m:.65,dt:-3,rs:.85},regular:{l:"3 in (7.5 cm) wide logs",m:1,dt:0,rs:1},large:{l:"4 in (10 cm) wide logs",m:1.4,dt:3,rs:1.12}};
const bisSteps=(mix)=>c=>[["Heat the oven","Heat the oven to "+c.temp+" and line a sheet with parchment."],
 ...mix(c),
 ["Shape","Divide the dough in half, or into more pieces for a big batch (each sheet of logs gives about "+c.per+" biscotti). With floured hands, shape each piece into a log "+c.size.replace(" wide logs"," wide")+" and about ¾ in (2 cm) tall. Space them 3 in (8 cm) apart.","The logs spread. Give them room."],
 ["First bake","Bake "+c.bake+", until firm to the touch and just starting to crack on top. Cool 10 minutes."],
 ["Slice","With a serrated knife, slice the logs on a slight diagonal, ½ in (1 cm) thick. Use a gentle sawing motion.","Ten minutes of cooling is the sweet spot: hot logs crumble, cold logs shatter."],
 ["Second bake","Turn the oven down by 25°F (15°C). Lay the slices cut side down and bake 10 to 15 minutes per side, until dry and lightly golden."],
 ["Cool","Cool completely on a rack, about 30 minutes: they crisp as they cool. They keep 2 weeks in an airtight tin."+c.top]];
R.biscotti={n:"Biscotti",full:"biscotti",hero:"#B07A3A",cat:"cookies",isNew:1,pieceKind:"count",lock:["egg"],
 lede:"Biscotti means twice-cooked: bake the dough as a log, slice it, and bake again until dry and crunchy. No butter makes the hard, dunkable Italian classic; creamed butter makes them tender-crisp; cocoa turns them chocolate. The second bake is all about drying, not browning.",
 batch:"count",unit:"biscotti",def:32,min:12,max:96,quick:[16,32,48,64],cap:"A few slices, side view",sizes:BIS_SIZES,perBase:"sheet",slots:1,
 mixL:"Mix-in",mix:{almond:{l:"Almond",add:{almonds:140}},pistachio:{l:"Pistachio cranberry",add:{pistachios:100,cranberries:80}},chips:{l:"Chocolate chip",add:{chips:130}}},
 extras:{dip:{l:"Dipped in chocolate",add:{bchoc:110},step:" Melt the dipping chocolate, dip one end of each biscotto and let it set on parchment."}},
 cmpRows:["Fat","Eggs","Lift","First bake","Second bake","Bite"],
 cast:[["Eggs","The binder","In the classic, eggs are the only liquid and fat, which is why it bakes so hard."],["Butter","The softener","Creamed butter makes a tender, crumbly-crisp biscotto that's easier on the teeth."],["Baking powder","The lift","Just a little, so the logs rise without turning cakey."],["Nuts","The crunch","Toast them first for flavor. Whole or roughly chopped."],["The second bake","The dryer","Low heat drives out moisture so they keep for weeks."],["Anise","The tradition","Optional. The classic Italian flavor."]],
 oven:{melt:"In the buttery style, the butter softens and the logs spread a little.",set:"The egg sets the logs firm enough to slice.",starch:"The crumb sets during the first bake.",steam:"The second bake drives out the remaining water. That's where the crunch comes from.",maillard:"The logs turn golden in the first bake; the slices only lightly in the second.",caramel:"Not wanted. Dark biscotti taste bitter."},
 hw:[["A serrated knife","Saws through the logs without crushing them."],["A light, heavy baking sheet","Even heat for both bakes."],["A wire rack","They crisp fully as they cool."]],
 myth:["Biscotti have to be rock hard","Myth","The classic Italian ones are made for dunking, but the buttery style is crisp yet easy to bite. Pick the texture you like."],
 begin:"Slice the logs after 10 minutes of cooling. Too hot and they crumble, too cold and they shatter.",
 styles:{
 classic:{t:"Classic Italian",d:"Hard, crunchy, made for dunking",sub:"Hard, crunchy and made for dunking in coffee or vin santo",piece:22,temp:350,bake:[25,30],chill:0,sheet:32,easy:1,
  ing:{flour:250,white:150,powder:1,salt:.25,egg:3,vanilla:1,anise:1},
  look:{c1:"#e2b46a",c2:"#c38a45",h:30},
  why:[["No butter","Eggs alone make the hardest, crunchiest biscotti."],["A little baking powder","Enough lift to keep them light."],["Two bakes","Logs first, then slices, until bone dry."],["Toasted almonds","The classic Tuscan cantucci."]],
  cmp:["None","3","A little","25–30 min","10–15 min per side","Hard, crunchy"],
  steps:bisSteps(c=>[["Mix","Whisk the "+c.egg+", sugar, vanilla and anise. Stir in the flour, baking powder and salt to make a sticky dough, then fold in the nuts or mix-ins."]])},
 buttery:{t:"Tender-crisp",d:"Buttery, crumbly-crisp, easy to bite",sub:"Creamed butter makes them crisp but easy to bite",piece:22,temp:350,bake:[25,30],chill:0,sheet:32,bstate:"soft",bn:"softened",
  ing:{butter:85,white:150,egg:2,vanilla:2,flour:250,powder:1.5,salt:.25},
  look:{c1:"#e8bf78",c2:"#c99350",h:32},
  why:[["Creamed butter","A tender, crumbly crunch."],["Two eggs","Less egg, less hardness."],["More baking powder","A lighter crumb."],["Same two bakes","Still dry enough to keep for weeks."]],
  cmp:["Creamed butter","2","More","25–30 min","10–15 min per side","Tender-crisp"],
  steps:bisSteps(c=>[["Cream","Beat the softened "+c.fat+" and sugar on medium for 2 minutes, until creamy. Beat in the "+c.egg+" and vanilla."],["Mix","Mix in the flour, baking powder and salt on low, then the nuts or mix-ins."]])},
 chocolate:{t:"Double chocolate",d:"Cocoa dough, crunchy, deep",sub:"A cocoa dough with a deep, dark crunch",piece:22,temp:350,bake:[25,30],chill:0,sheet:32,
  ing:{flour:200,cocoa:45,white:170,powder:1,soda:.25,salt:.25,egg:3,vanilla:2,espresso:1},
  look:{c1:"#5a3220",c2:"#3a1f12",h:30},
  why:[["Cocoa","Deep chocolate in a crunchy biscotto."],["Espresso","Makes the chocolate taste stronger."],["A pinch of soda","Darker color, rounder flavor."],["No butter","Stays crunchy for weeks."]],
  cmp:["None","3","A little","25–30 min","10–15 min per side","Crunchy, dark"],
  steps:bisSteps(c=>[["Mix","Whisk the "+c.egg+", sugar, vanilla and espresso. Stir in the flour, cocoa, baking powder, baking soda and salt to make a sticky dough, then fold in the nuts or mix-ins."]])}}};

/* ---------- Vanilla birthday cake ---------- */
R["vanilla-cake"]={n:"Vanilla birthday cake",baseA:100,full:"vanilla layer cake",hero:"#E07FA0",cat:"cakes",isNew:1,
 lede:"A vanilla layer cake has nothing to hide behind, so the method matters. Creamed butter gives the classic birthday crumb, reverse creaming (butter worked into the flour first) gives a fine, velvety one, and oil with buttermilk makes it moist for days.",
 batch:"pan",unit:"slices",cap:"One slice, cut to show the layers",panDef:"r8",pans:CAKE_PANS,
 mixL:"Flavor",mix:{vanilla:{l:"Vanilla"},funfetti:{l:"Sprinkles",add:{sprinkles:60},fold:"Fold the sprinkles in at the very end."},lemon:{l:"Lemon",add:{lemonzest:3},fold:"Rub the lemon zest into the sugar first."}},
 extras:{frost:{l:"Vanilla buttercream",add:{fbutter:225,powdered:360,fcream:45,fvan:2},step:" For the frosting, beat the butter until pale, then beat in the powdered sugar, cream and vanilla until fluffy. Frost the cooled layers."}},
 cmpRows:["Fat","Method","Liquid","Eggs","Oven","Crumb"],
 cast:[["Butter","The flavor","Real butter is the main flavor in a vanilla cake."],["Vanilla","The star","Use pure extract, and plenty of it."],["Sugar","The tenderizer","Creamed with butter, it beats in the air that lifts the cake."],["Eggs","The structure","Set the crumb. Extra yolks make it richer and more tender."],["Baking powder","The lift","Doubles up the air you beat in."],["Milk or buttermilk","The moisture","Buttermilk adds tang and tenderness."]],
 oven:{melt:"The butter melts and the air bubbles in the batter start expanding.",set:"Egg proteins set the outside of each layer first.",starch:"Starch sets the crumb.",steam:"Steam and baking powder lift the layers.",maillard:"The outside turns golden.",caramel:"The edges caramelize lightly against the pan."},
 hw:[["Two identical cake pans","Layers bake evenly and stack neatly."],["Parchment rounds","Line the bottoms so the layers release cleanly."],["An offset spatula","Makes smooth frosting easy."]],
 myth:["Room-temperature ingredients don't matter","Myth","For creamed cakes they really do. Cold eggs or milk firm up the creamed butter and knock out the air, and the cake bakes denser."],
 begin:"Leave the butter, eggs and milk out for an hour so they're all at room temperature.",
 styles:{
 classic:{t:"Classic butter",d:"Tender, buttery, birthday-cake",sub:"The tender, buttery birthday classic",temp:350,bake:[28,33],chill:0,bstate:"soft",bn:"softened",easy:1,
  ing:{flour:300,powder:2.5,salt:.75,butter:170,white:300,egg:3,vanilla:2.5,milk:240},
  look:{crumb:"#f2d38c",frost:"#fff4e6",layers:2,h:150},
  why:[["Creamed butter","Beating butter with sugar traps air for a light crumb."],["Three whole eggs","Structure for clean, stackable layers."],["Milk","A tender, classic crumb."],["Alternate dry and wet","Keeps the batter smooth without overmixing."]],
  cmp:["Butter","Creamed","Milk","3","350°F","Tender"],
  steps:c=>[["Prep","Heat the oven to "+c.temp+". Grease the pans and line the bottoms with parchment."],
   ["Mix dry","Whisk the flour, baking powder and salt."],
   ["Cream","Beat the softened "+c.fat+" and sugar on medium for 3 to 4 minutes, until pale and fluffy. Beat in the "+c.egg+" one at a time, then the vanilla."+c.mixIn],
   ["Alternate","Add the dry ingredients on low in three parts, alternating with the milk, mixing until just combined."],
   ["Bake","Divide between the pans and bake "+c.bake+", until golden and a toothpick comes out clean."],
   ["Cool","Cool 10 minutes in the pans, then turn out onto a wire rack and cool completely, about 1 hour, before frosting."+c.top]]},
 velvet:{t:"Velvety fine crumb",d:"Fine, soft, bakery-smooth",sub:"Reverse-creamed for a fine, velvety, bakery crumb",temp:350,bake:[28,33],chill:0,bstate:"soft",bn:"softened",
  ing:{cake:300,white:300,powder:2.5,salt:.75,butter:170,egg:2,yolk:2,vanilla:2.5,buttermilk:240},
  look:{crumb:"#f5dc9c",frost:"#fff4e6",layers:2,h:145},
  why:[["Reverse creaming","Coating the flour in butter first limits gluten, for a fine, tender crumb."],["Cake flour","Low protein, extra soft."],["Extra yolks","Richer and more tender."],["Buttermilk","Tang and tenderness."]],
  cmp:["Butter","Reverse-creamed","Buttermilk","2 + 2 yolks","350°F","Velvety"],
  steps:c=>[["Prep","Heat the oven to "+c.temp+". Grease the pans and line the bottoms with parchment."],
   ["Coat the flour","Beat the flour, sugar, baking powder and salt with the softened "+c.fat+" on low for 1 to 2 minutes, until it looks like damp sand."+c.mixIn,"Fat-coated flour can't form much gluten, which is what makes the crumb so fine."],
   ["Add the wet","Whisk the "+c.egg+", yolks, vanilla and buttermilk. Pour half into the bowl and beat on medium for 1 minute, then add the rest and beat until just smooth."],
   ["Bake","Divide between the pans and bake "+c.bake+", until a toothpick comes out clean."],
   ["Cool","Cool 10 minutes in the pans, then turn out onto a wire rack and cool completely, about 1 hour, before frosting."+c.top]]},
 moist:{t:"Moist oil & buttermilk",d:"Soft, moist, keeps for days",sub:"Oil and buttermilk for a soft cake that stays moist for days",temp:350,bake:[27,32],chill:0,bstate:"oil",
  ing:{flour:300,white:300,powder:2,soda:.5,salt:.75,egg:3,oil:120,buttermilk:240,butter:56,vanilla:2.5},
  look:{crumb:"#f0d084",frost:"#fff4e6",layers:2,h:150},
  why:[["Oil plus a little butter","Oil keeps it moist when cold; the butter brings flavor."],["Buttermilk and soda","A tender crumb with a gentle tang."],["One bowl, no mixer","Whisk it all together."],["Stays moist for days","Great for making a day ahead."]],
  cmp:["Oil + butter","Whisked","Buttermilk","3","350°F","Moist"],
  steps:c=>[["Prep","Heat the oven to "+c.temp+". Grease the pans and line the bottoms with parchment."],
   ["Mix dry","Whisk the flour, sugar, baking powder, baking soda and salt."],
   ["Mix wet","Whisk the "+c.egg+", "+c.oil+", melted butter, buttermilk and vanilla."+c.mixIn],
   ["Combine","Whisk the wet into the dry until just smooth."],
   ["Bake","Divide between the pans and bake "+c.bake+", until a toothpick comes out clean."],
   ["Cool","Cool 10 minutes in the pans, then turn out onto a wire rack and cool completely, about 1 hour, before frosting."+c.top]]}}};

/* ---------- Pound cake ---------- */
const pcBake=c=>["Bake","Bake "+c.bake+", until a skewer from the center comes out clean and the crack on top looks dry. Lay a sheet of foil loosely over the top after 45 minutes if it browns too fast."];
R["pound-cake"]={n:"Pound cake",full:"pound cake",hero:"#C99A3E",cat:"cakes",isNew:1,lock:["egg"],
 lede:"Pound cake started as a pound each of butter, sugar, eggs and flour, with no baking powder: all its lift comes from air beaten into the butter. Beat it long, bake it low and slow, and you get a fine, dense, buttery crumb. Sour cream makes it moister, cream cheese makes it richer.",
 batch:"pan",unit:"slices",cap:"One loaf, side view",pans:{l95:{l:"9×5 in loaf",s:"23×13 cm",a:64,sq:10},l85:{l:"8½×4½ in loaf",s:"22×11 cm",a:56,sq:9},b10:{l:"10 cup Bundt",s:"25 cm",a:100,sq:14,dt:-5}},
 mixL:"Flavor",mix:{vanilla:{l:"Vanilla"},lemon:{l:"Lemon",add:{lemonzest:3},fold:"Rub the lemon zest into the sugar before creaming."},almond:{l:"Almond",add:{almond:1},fold:"Beat the almond extract in with the vanilla."}},
 extras:{glaze:{l:"Lemon glaze",add:{powdered:90,gljuice:20},step:" Whisk the powdered sugar with the glaze lemon juice until thick, and spoon over the cooled cake."}},
 cmpRows:["Fat","Dairy","Eggs","Lift","Oven","Crumb"],
 cast:[["Butter","The base","Soft but cool, about 65°F (18°C), so it can hold air."],["Sugar","The air pump","Sugar crystals cut tiny pockets into the butter as you beat. Those pockets are the cake's lift."],["Eggs","The structure","Add them one at a time so the batter stays smooth and holds its air."],["Flour","The body","Fold it in gently so you don't knock out the air."],["Low oven","The patience","325°F lets the tall cake bake through before the outside dries."],["Sour cream","The moistener","Fat and acid for a tender, moist crumb."]],
 oven:{melt:"The butter melts and the trapped air bubbles expand.",set:"The outside sets first; the center stays liquid much longer.",starch:"The crumb sets from the outside in.",steam:"Steam bursts up through the center, splitting the top into the classic crack.",maillard:"The crust turns deep golden.",caramel:"The crack along the top darkens slightly."},
 hw:[["A metal loaf pan","Bakes evenly, with a crust that releases."],["A stand mixer (or strong arms)","Pound cake needs a long beating to trap air."],["A toothpick or skewer","It's done when one comes out clean from the center."]],
 myth:["The crack on top means it went wrong","Myth","The crack is the sign of a good pound cake. The top sets while the center is still rising, so it splits."],
 begin:"Take the butter, eggs and dairy out an hour ahead. Cold eggs make the batter curdle.",
 styles:{
 classic:{t:"Classic",d:"Dense, fine, buttery",sub:"Dense, fine-crumbed and buttery, with no baking powder",temp:325,bake:[60,75],chill:0,bstate:"soft",bn:"softened",easy:1,
  ing:{butter:225,white:250,salt:.5,egg:4,vanilla:2,flour:250},
  look:{c1:"#e7b864",c2:"#c99346",dome:1},
  why:[["No baking powder","All the lift comes from air beaten into the butter."],["A long creaming","5 minutes until very pale and fluffy."],["Eggs one at a time","Keeps the batter emulsified, so it holds its air."],["325°F","Low and slow for an even, moist crumb."]],
  cmp:["Butter","None","4","Creamed air","325°F","Dense, fine"],
  steps:c=>[["Prep","Heat the oven to "+c.temp+". Grease the pan, add a spoonful of flour, tilt and tap to coat it, then tip out the extra."],
   ["Cream","Beat the softened "+c.fat+", sugar and salt on medium for 5 minutes, until very pale and fluffy."+c.mixIn,"This is where all the lift comes from. Don't rush it."],
   ["Eggs","Beat in the "+c.egg+" one at a time, beating 30 seconds after each, then the vanilla."],
   ["Flour","Mix in the flour on low in two parts until just combined. Finish by hand with a spatula."],
   pcBake(c),["Cool","Cool 15 minutes in the pan, then turn out onto a wire rack and cool completely, about 2 hours."+c.top]]},
 sourcream:{t:"Sour cream",d:"Moist, tender, tangy",sub:"Moist and tender with a gentle tang",temp:325,bake:[65,80],chill:0,bstate:"soft",bn:"softened",
  ing:{butter:170,white:300,salt:.5,egg:3,vanilla:2,flour:250,soda:.25,sourcream:120},
  look:{c1:"#e9bd6c",c2:"#cc984c",dome:1},
  why:[["Sour cream","Fat and acid for a moist, tender crumb."],["A pinch of soda","Neutralises some acid and helps browning."],["More sugar","Extra moisture and a crisp, sugary crust."],["A longer bake","The wetter batter takes longer to set."]],
  cmp:["Butter","Sour cream","3","Creamed + soda","325°F","Moist"],
  steps:c=>[["Prep","Heat the oven to "+c.temp+". Grease the pan, add a spoonful of flour, tilt and tap to coat it, then tip out the extra."],
   ["Cream","Beat the softened "+c.fat+", sugar and salt on medium for 4 to 5 minutes, until pale and fluffy."+c.mixIn],
   ["Eggs","Beat in the "+c.egg+" one at a time, then the vanilla."],
   ["Flour","Whisk the flour and baking soda. Add it on low in three parts, alternating with the sour cream, until just combined."],
   pcBake(c),["Cool","Cool 15 minutes in the pan, then turn out onto a wire rack and cool completely, about 2 hours."+c.top]]},
 creamcheese:{t:"Cream cheese",d:"Rich, velvety, extra moist",sub:"Rich and velvety, with cream cheese beaten into the butter",temp:325,bake:[70,85],chill:0,bstate:"soft",bn:"softened",
  ing:{butter:170,ccheese:113,white:300,salt:.5,egg:4,vanilla:2,flour:250},
  look:{c1:"#ecc277",c2:"#cf9c52",dome:1},
  why:[["Cream cheese","Richness and a velvety, tight crumb."],["Four eggs","Structure for the heavier batter."],["Lower and longer","The dense batter needs time to bake through."],["Still no baking powder","Creaming does the lifting."]],
  cmp:["Butter + cream cheese","Cream cheese","4","Creamed air","325°F","Velvety"],
  steps:c=>[["Prep","Heat the oven to "+c.temp+". Grease the pan, add a spoonful of flour, tilt and tap to coat it, then tip out the extra."],
   ["Cream","Beat the softened "+c.fat+" and cream cheese until smooth, then beat in the sugar and salt on medium for 4 to 5 minutes, until pale and fluffy."+c.mixIn],
   ["Eggs","Beat in the "+c.egg+" one at a time, then the vanilla."],
   ["Flour","Mix in the flour on low in two parts until just combined."],
   pcBake(c),["Cool","Cool 15 minutes in the pan, then turn out onto a wire rack and cool completely, about 2 hours. Store it in the fridge after the first day."+c.top]]}}};

/* ---------- Berry cobbler ---------- */
R.cobbler={n:"Berry cobbler",full:"berry cobbler",hero:"#7A2E5A",cat:"cakes",isNew:1,
 lede:"A cobbler is bubbling fruit under a soft, golden topping. Drop biscuits on top give tender, craggy cobbles; the Southern batter style pours a thin batter over melted butter and lets the fruit sink in, so it bakes into a buttery, cakey crust all around.",
 batch:"pan",unit:"servings",cap:"A scoop, side view",panDef:"d8",pans:DISH,
 mixL:"Fruit",mix:{berry:{l:"Mixed berry"},blue:{l:"Blueberry",names:{mberries:"Blueberries, fresh or frozen (don't thaw)"}},peach:{l:"Peach",names:{mberries:"Peaches, peeled and sliced (frozen is fine)"},add:{cinnamon:.5}}},
 extras:{sugar:{l:"Crunchy sugar top",add:{csugar2:2},step:""}},
 cmpRows:["Topping","Fat","Liquid","Oven","Bake","Texture"],
 cast:[["Fruit","The base","Frozen works well. Don't thaw it, or it turns watery."],["Cornstarch","The thickener","Turns the fruit juices glossy once they bubble."],["Biscuit topping","The cobbles","Cold butter and buttermilk make tender, flaky drop biscuits."],["Batter topping","The Southern way","A thin batter over melted butter bakes up around the fruit into a cakey crust."],["Sugar","The balance","Adjust it to your fruit: tart berries need more."],["Lemon","The brightness","A little juice and zest wake up the fruit."]],
 oven:{melt:"The butter melts and steams in the topping.",set:"The topping sets on the outside while the underside steams in the fruit juice.",starch:"Cornstarch swells as the juices heat.",steam:"Steam from the fruit cooks the underside of the topping. Leave gaps so it can escape.",maillard:"The topping turns deep golden.",caramel:"The juices bubble and caramelize at the edges."},
 hw:[["A glass or ceramic baking dish","You can see the juices bubble at the sides."],["A cookie scoop","Even scoops of topping bake evenly."],["A baking sheet underneath","Catches any bubbling juice."]],
 myth:["A cobbler, a crisp and a crumble are the same","Myth","A crisp and a crumble have a crumbly streusel topping. A cobbler has a soft biscuit or batter topping."],
 begin:"Use frozen fruit straight from the freezer. It holds its shape better than thawed.",
 styles:{
 biscuit:{t:"Biscuit-topped",d:"Tender drop biscuits, juicy fruit",sub:"Tender, craggy drop biscuits over bubbling fruit",temp:375,bake:[40,50],chill:0,bstate:"cold",bn:"cold, cut into cubes",easy:1,
  ing:{mberries:700,white:150,corn:6,ljuice:15,lemonzest:1,salt:.25,flour:190,powder:2,soda:.25,butter:85,buttermilk:180},
  look:{fill:"#7a2e5a",top:"#e2ac5c",th:44,biscuit:1},
  why:[["Drop biscuits","No rolling: scoop and drop."],["Cold butter","Steam pockets make the biscuits tender and flaky."],["Gaps between biscuits","Let steam escape so the undersides cook."],["Bubbling fruit","The juices must boil for the cornstarch to thicken them."]],
  cmp:["Drop biscuits","Cold butter","Buttermilk","375°F","40–50 min","Tender, craggy"],
  steps:c=>[["Prep","Heat the oven to "+c.temp+". Butter the baking dish."],
   ["Fruit","Toss the fruit with ⅔ of the sugar, the cornstarch, lemon juice, zest and salt, and spread it in the baking dish."],
   ["Topping","Whisk the flour, the rest of the sugar, the baking powder and baking soda. Work in the cold "+c.fat+" with your fingertips or a pastry blender until pea-sized, then stir in the buttermilk until just combined."],
   ["Top","Drop the dough in heaped spoonfuls over the fruit, leaving gaps between them"+(c.topIn?", then sprinkle with the coarse sugar":"")+"."],
   ["Bake","Bake "+c.bake+", until the biscuits are deep golden and cooked through underneath, and the juices bubble thickly at the edges."],
   ["Rest","Cool in the dish on a wire rack for 20 minutes so the juices thicken."+c.top]]},
 batter:{t:"Southern batter",d:"Buttery, cakey crust around the fruit",sub:"A thin batter poured over melted butter bakes up around the fruit",temp:350,bake:[45,55],chill:0,bstate:"melted",bn:"melted",
  ing:{mberries:600,white:200,corn:3,ljuice:15,lemonzest:1,salt:.25,flour:125,powder:2,butter:113,milk:240,vanilla:1},
  look:{fill:"#7a2e5a",top:"#dca050",th:36},
  why:[["Melted butter in the dish","The batter fries in it, giving crisp, buttery edges."],["Pour, don't stir","The batter rises up around the fruit as it bakes."],["More sugar","The batter itself is sweet and cakey."],["350°F","Bakes the batter through before the edges burn."]],
  cmp:["Pour-over batter","Melted butter","Milk","350°F","45–55 min","Cakey, buttery"],
  steps:c=>[["Prep","Heat the oven to "+c.temp+". Put the "+c.fat+" in the baking dish and set it in the oven to melt, about 5 minutes."],
   ["Fruit","Toss the fruit with ¼ of the sugar, the cornstarch, lemon juice and zest."],
   ["Batter","Whisk the flour, the rest of the sugar, the baking powder and salt, then whisk in the milk and vanilla until smooth."],
   ["Pour","Pour the batter over the melted butter. Don't stir. Spoon the fruit evenly over the top"+(c.topIn?" and sprinkle with the coarse sugar":"")+"."],
   ["Bake","Bake "+c.bake+", until the crust is golden, puffed around the fruit and set in the middle."],
   ["Rest","Cool in the dish on a wire rack for 20 minutes before serving."+c.top]]}}};

/* ---------- Coffee cake ---------- */
const ccTop="Rub the topping flour, brown sugar, cinnamon and topping butter together until it forms clumps.";
R["coffee-cake"]={n:"Coffee cake",full:"coffee cake",hero:"#8A5426",cat:"breakfast",isNew:1,
 lede:"Coffee cake is a tender, buttery cake under a thick layer of cinnamon streusel (no coffee inside, it's made to go with one). Sour cream makes the classic moist, New York crumb cake piles on a crumb as thick as the cake, and an oil and yogurt version mixes up in one bowl.",
 batch:"pan",unit:"squares",cap:"One square, cut to show the crumb",panDef:"p8",pans:SQ,
 mixL:"Mix-in",mix:{plain:{l:"Classic cinnamon"},blue:{l:"Blueberry",add:{berries:120},fold:"Scatter the blueberries over the batter before the topping."},pecan:{l:"Pecan",add:{pecans:60},fold:"Rub the pecans into the topping."}},
 extras:{glaze:{l:"Vanilla drizzle",add:{powdered:60,fmilk:10},step:" Whisk the powdered sugar and milk until thick and drizzle over the cooled cake."}},
 cmpRows:["Fat","Dairy","Crumb","Method","Oven","Texture"],
 cast:[["Streusel","The star","Flour, brown sugar, cinnamon and butter, rubbed into clumps that bake crunchy."],["Sour cream","The moistener","Fat and acid for a tender, moist cake."],["Butter","The richness","Creamed for a light, tender crumb."],["Cinnamon","The warmth","In the crumb and sometimes in a swirl through the middle."],["Baking soda","The tender lift","Reacts with the sour cream for lift and browning."],["Brown sugar","The caramel","Makes the streusel crunchy and deep."]],
 oven:{melt:"The streusel's butter melts into the flour and sugar.",set:"The cake sets from the edges inwards under the topping.",starch:"The crumb sets.",steam:"Steam rises through the topping; big clumps stay crunchy.",maillard:"The streusel and cake edges turn golden.",caramel:"Brown sugar in the streusel caramelizes into crunchy clusters."},
 hw:[["A metal pan with straight sides","Even baking and clean squares."],["A toothpick or skewer","Test the cake, not the streusel."],["A wire rack","Cool it in the pan on a rack."]],
 myth:["Coffee cake has coffee in it","Myth","It's named for what it's eaten with. There's no coffee in the cake."],
 begin:"Make the streusel first and chill it while you mix the cake. Cold streusel stays in crunchy clumps.",
 styles:{
 classic:{t:"Sour cream classic",d:"Moist cake, cinnamon swirl, crumb top",sub:"Moist sour cream cake with a cinnamon swirl and crumb top",temp:350,bake:[40,50],chill:0,bstate:"soft",bn:"softened",easy:1,
  ing:{butter:113,white:150,egg:2,vanilla:2,sourcream:180,flour:190,powder:1,soda:.5,salt:.25,sflour:65,sbrown:100,cinnamon:2,sbutter:57},
  look:{crumb:"#ecc68a",top:"#b9773a",h:80,holes:10,cracks:0,shine:.1,streusel:1},
  why:[["Sour cream","A moist, tender crumb."],["Creamed butter","A lighter cake under a heavy topping."],["A cinnamon swirl","Half the streusel in the middle, half on top."],["350°F","Bakes the cake through while the top crisps."]],
  cmp:["Butter","Sour cream","Medium","Creamed","350°F","Moist, tender"],
  steps:c=>[["Prep","Heat the oven to "+c.temp+". Grease the pan and line the bottom with parchment."],
   ["Topping",ccTop+" Chill it at least 15 minutes."+c.mixIn],
   ["Cream","Beat the softened "+c.fat+" and sugar on medium for 3 minutes, until pale. Beat in the "+c.egg+" one at a time, then the vanilla and sour cream."],
   ["Dry","Whisk the flour, baking powder, baking soda and salt, and mix in on low until just combined."],
   ["Layer","Spread half the batter in the pan and scatter over a third of the topping. Spread the rest of the batter on top and finish with the rest of the topping."],
   ["Bake","Bake "+c.bake+", until a toothpick in the cake (not the topping) comes out clean."],
   ["Cool","Cool on a wire rack at least 20 minutes in the pan on a wire rack."+c.top]]},
 crumb:{t:"New York crumb cake",d:"Crumb as thick as the cake",sub:"Big, buttery crumbs piled as thick as the cake",temp:325,bake:[40,50],chill:0,bstate:"soft",bn:"softened",
  ing:{butter:85,white:100,egg:1,vanilla:2,buttermilk:120,flour:160,powder:1,soda:.25,salt:.25,sflour:190,sbrown:100,cinnamon:2,sbutter:150},
  look:{crumb:"#efcd94",top:"#c08040",h:60,holes:6,cracks:0,shine:.1,streusel:2},
  why:[["Huge crumb","As much topping as cake: the whole point."],["Melted butter in the crumb","Makes big, sturdy clumps."],["A lighter cake","Buttermilk keeps it soft under the weight."],["325°F","A gentler oven so the crumb browns slowly."]],
  cmp:["Butter","Buttermilk","Heavy","Creamed","325°F","Soft cake, big crumbs"],
  steps:c=>[["Prep","Heat the oven to "+c.temp+". Grease the pan and line the bottom with parchment."],
   ["Topping","Stir the melted topping butter into the topping flour, brown sugar and cinnamon until it forms a thick, clumpy dough. Break it into big crumbs and chill at least 15 minutes."+c.mixIn],
   ["Cream","Beat the softened "+c.fat+" and sugar on medium for 2 to 3 minutes. Beat in the "+c.egg+" and vanilla."],
   ["Dry","Whisk the flour, baking powder, baking soda and salt. Mix in on low, alternating with the buttermilk, until just combined."],
   ["Top","Spread the batter in the pan and cover it completely with the crumbs, pressing gently."],
   ["Bake","Bake "+c.bake+", until a toothpick in the cake comes out clean and the crumbs are golden."],
   ["Cool","Cool completely in the pan on a wire rack, about 1 hour, then dust with powdered sugar if you like."+c.top]]},
 oil:{t:"One-bowl yogurt",d:"Quick, moist, no mixer",sub:"Oil and yogurt in one bowl, no mixer needed",temp:350,bake:[35,45],chill:0,bstate:"oil",
  ing:{oil:100,white:150,egg:2,vanilla:2,yogurt:180,flour:190,powder:1.5,soda:.5,salt:.25,sflour:65,sbrown:100,cinnamon:2,sbutter:57},
  look:{crumb:"#e6be80",top:"#b9773a",h:76,holes:12,cracks:0,shine:.1,streusel:1},
  why:[["Oil","Stays moist for days and needs no creaming."],["Yogurt","Tang and tenderness."],["One bowl","Whisk and go."],["Same crumb top","Still crunchy and cinnamony."]],
  cmp:["Oil","Yogurt","Medium","Whisked","350°F","Moist"],
  steps:c=>[["Prep","Heat the oven to "+c.temp+". Grease the pan and line the bottom with parchment."],
   ["Topping",ccTop+" Chill it at least 15 minutes."+c.mixIn],
   ["Wet","Whisk the "+c.oil+", sugar, "+c.egg+", vanilla and yogurt until smooth."],
   ["Dry","Add the flour, baking powder, baking soda and salt and stir until just combined."],
   ["Layer","Spread half the batter in the pan and scatter over a third of the topping. Add the rest of the batter and the rest of the topping."],
   ["Bake","Bake "+c.bake+", until a toothpick in the cake comes out clean."],
   ["Cool","Cool on a wire rack at least 20 minutes in the pan on a wire rack."+c.top]]}}};

Object.assign(AX,{
 "crinkle-cookies":{a:["Texture","Fudgy","Classic","Cakey"],b:["Chocolate","Cocoa","Rich","Melted"],pos:{classic:[.3,.4],fudgy:[0,1],cakey:[1,.2]},
  presets:[["Classic fudgy","classic"],["Brownie crinkles","fudgy"],["Soft & cakey","cakey"]]},
 biscotti:{a:["Crunch","Tender","Crisp","Hard"],b:["Flavor","Vanilla","Nutty","Chocolate"],pos:{buttery:[0,.3],classic:[1,.45],chocolate:[.85,1]},
  presets:[["Classic Italian","classic"],["Our pick","",[.55,.4],"Crunchy, with a little butter so it's easier to bite"],["Tender-crisp","buttery"],["Double chocolate","chocolate"]]},
 "vanilla-cake":{a:["Crumb","Fine","Classic","Moist"],b:["Richness","Light","Buttery","Rich"],pos:{velvet:[0,1],classic:[.45,.5],moist:[1,.2]},
  presets:[["Classic butter","classic"],["Velvety fine crumb","velvet"],["Moist oil & buttermilk","moist"]]},
 "pound-cake":{a:["Moisture","Classic","Moist","Very moist"],b:["Richness","Buttery","Tangy","Rich"],pos:{classic:[0,.2],sourcream:[.7,.45],creamcheese:[1,1]},
  presets:[["Classic","classic"],["Our pick","",[.4,.3],"Classic with a little sour cream for moisture"],["Sour cream","sourcream"],["Cream cheese","creamcheese"]]},
 cobbler:{a:["Topping","Biscuit","Mixed","Batter"],b:["Texture","Craggy","Soft","Cakey"],pos:{biscuit:[0,.2],batter:[1,1]},
  presets:[["Biscuit-topped","biscuit"],["Southern batter","batter"]]},
 "coffee-cake":{a:["Crumb","Light","Classic","Heavy"],b:["Cake","Quick","Tender","Rich"],pos:{oil:[.3,0],classic:[.4,.6],crumb:[1,.9]},
  presets:[["Sour cream classic","classic"],["New York crumb cake","crumb"],["One-bowl yogurt","oil"]]}});

Object.assign(FIX,{
 "crinkle-cookies":[
  {q:"No crinkles, gray coat",cause:"The powdered sugar melted into the dough.",fix:"Roll in granulated sugar first, then coat thickly in powdered sugar, and bake straight from the fridge."},
  {q:"Spread flat",cause:"The dough wasn't chilled long enough.",fix:"Chill at least 4 hours, or overnight."},
  {q:"Dry and crumbly",cause:"Overbaked.",fix:"Pull them while the centers still look soft."},
  {q:"Too cakey",cause:"Creamed butter and extra flour.",fix:"Use the oil-based classic.",apply:{l:"Switch to Classic fudgy",style:"classic"}}],
 biscotti:[
  {q:"Crumbled when sliced",cause:"Sliced too hot or too cold, or with a straight blade.",fix:"Cool the logs 10 minutes, then saw gently with a serrated knife."},
  {q:"Too hard to bite",cause:"The classic Italian style is made for dunking.",fix:"Try the buttery style.",apply:{l:"Switch to Tender-crisp",style:"buttery"}},
  {q:"Soft in the middle",cause:"The second bake was too short.",fix:"Bake the slices until dry on both sides; they crisp more as they cool."},
  {q:"Logs spread flat",cause:"Dough too soft or logs too close.",fix:"Use floured hands, shape firmly and space them 3 in apart."}],
 "vanilla-cake":[
  {q:"Domed and cracked",cause:"Oven too hot or too much leavening.",fix:"Check your oven with a thermometer, and use cake strips or bake at 325°F a little longer."},
  {q:"Dense or greasy",cause:"Butter too warm, or cold eggs knocked out the air.",fix:"Use butter at about 65°F and room-temperature eggs and milk."},
  {q:"Dry",cause:"Overbaked or too much flour.",fix:"Weigh the flour and pull at a clean toothpick.",apply:{l:"Switch to Moist oil & buttermilk",style:"moist"}},
  {q:"Coarse crumb",cause:"Overmixed after the flour went in.",fix:"Try reverse creaming for a finer crumb.",apply:{l:"Switch to Velvety fine crumb",style:"velvet"}}],
 "pound-cake":[
  {q:"Dense and heavy",cause:"Not creamed long enough.",fix:"Cream the butter and sugar a full 5 minutes until very pale."},
  {q:"Gummy streak at the bottom",cause:"Batter curdled or underbaked.",fix:"Use room-temperature eggs added one at a time, and bake until a skewer is clean."},
  {q:"Raw in the middle, dark outside",cause:"Oven too hot.",fix:"Bake at 325°F and cover loosely with foil after 45 minutes."},
  {q:"Dry",cause:"Overbaked.",fix:"Pull it at a clean skewer.",apply:{l:"Switch to Sour cream",style:"sourcream"}}],
 cobbler:[
  {q:"Doughy under the biscuits",cause:"Biscuits too close together, or underbaked.",fix:"Leave gaps for steam and bake until the biscuits are golden all the way through."},
  {q:"Runny filling",cause:"The juices didn't bubble long enough.",fix:"Bake until the juices bubble thickly at the edges, and rest 20 minutes."},
  {q:"Too tart",cause:"Very tart fruit.",fix:"Taste the fruit and add 2 to 4 tablespoons more sugar."},
  {q:"Pale top",cause:"Too low on the rack or underbaked.",fix:"Bake in the middle of the oven until deep golden.",apply:{l:"Switch to Southern batter",style:"batter"}}],
 "coffee-cake":[
  {q:"Streusel sank",cause:"Thin batter or melted topping.",fix:"Chill the topping and use the thicker sour cream batter."},
  {q:"Sandy, dusty topping",cause:"Not enough butter in the streusel.",fix:"Rub it until it forms clumps.",apply:{l:"Switch to New York crumb cake",style:"crumb"}},
  {q:"Raw in the middle",cause:"Heavy topping slows baking.",fix:"Bake until a toothpick in the cake itself comes out clean."},
  {q:"Dry",cause:"Overbaked.",fix:"Pull it at a clean toothpick.",apply:{l:"Switch to One-bowl yogurt",style:"oil"}}]});

R["crinkle-cookies"].timeline=[[0,null,"Into the oven","Cold, sugar-coated balls go into a moderate oven."],[.25,92,"Fat softens","The balls start to slump."],[.45,150,"Crust dries","The sugar-coated surface dries and sets."],[.7,212,"Crinkles","Steam and baking powder puff the middle, splitting the crust."],[1,185,"Pull them","Edges set, middles still soft."],[1.2,null,"Cool on the sheet","They firm up in 5 minutes."]];
R.biscotti.timeline=[[0,null,"Logs into the oven","Sticky logs spread a little and puff."],[.4,150,"Logs set","Egg proteins firm the logs."],[.8,null,"Cracks form","The tops crack and feel firm."],[1,205,"First bake done","Cool 10 minutes, then slice."],[1.5,null,"Second bake","Slices dry out at a lower heat, 10 to 15 minutes a side."],[2,null,"Crisp as they cool","Moisture keeps escaping as they cool."]];
R["vanilla-cake"].timeline=[[0,null,"Into the oven","Two pans of airy batter."],[.25,140,"Rise","Baking powder's second burst and the beaten-in air lift the layers."],[.5,180,"Edges set","The edges firm and start pulling from the pan."],[.8,null,"Center springs back","The middle springs back when pressed."],[1,205,"Done","A toothpick comes out clean."],[1.3,null,"Cool before frosting","Warm layers melt buttercream."]];
R["pound-cake"].timeline=[[0,null,"Into a low oven","A deep pan of dense batter."],[.3,140,"Outside sets","The edges and top set while the center is still liquid."],[.55,null,"The crack","The center rises and splits the set top."],[.8,200,"Center firms","The middle slowly sets."],[1,208,"Done","A skewer comes out clean, about 205 to 210°F inside."],[1.2,null,"Cool in the pan","15 minutes, then turn out."]];
R.cobbler.timeline=[[0,null,"Into the oven","Cold fruit under the topping."],[.25,140,"Topping rises","Baking powder lifts the biscuits or batter."],[.5,160,"Fruit heats","Juices start to flow."],[.75,212,"Juices bubble","The cornstarch thickens the boiling juices."],[1,null,"Golden and bubbling","Deep golden top, thick bubbling at the edges."],[1.3,null,"Rest","20 minutes for the juices to thicken."]];
R["coffee-cake"].timeline=[[0,null,"Into the oven","Batter under a cold, clumpy streusel."],[.25,92,"Streusel softens","The topping's butter melts into the flour and sugar."],[.5,150,"Cake rises","The cake lifts around the streusel."],[.75,200,"Crumb sets","The cake sets under the topping."],[1,205,"Done","A toothpick in the cake comes out clean."],[1.2,null,"Cool","At least 20 minutes in the pan."]];
}

/* ===================== Batch 3: Dutch baby, granola, naan, cream puffs, brioche ===================== */
function batch3({R,ING,AX,FIX}){
Object.assign(ING,{
 ralmonds:{n:'Raw almonds, roughly chopped',cup:140,oz:1,al:'tree nuts'},
 rpecans:{n:'Raw pecans, roughly chopped',cup:110,oz:1,al:'tree nuts'},
 pepitas:{n:'Pumpkin seeds (pepitas)',cup:130},
 sunseeds:{n:'Sunflower seeds',cup:140},
 ucoconut:{n:'Unsweetened coconut flakes',cup:60},
 eggwhite:{n:'Egg white',egg:33,al:'eggs'},
 garlic:{n:'Garlic, finely grated',tsp:3,top:1},
 cilantro:{n:'Fresh cilantro, chopped',tsp:.3,top:1},
 nigella:{n:'Nigella seeds',tsp:3,top:1},
 cpow:{n:'Powdered sugar, for the filling',cup:120,top:1},
 cvan:{n:'Vanilla extract, for the filling',tsp:4.2,top:1},
 ccocoa:{n:'Cocoa powder, for the filling',cup:85,top:1},
 icecream:{n:'Vanilla ice cream, to fill',cup:140,top:1,al:'milk'},
 crbutter:{n:'Unsalted butter, softened, for the craquelin',cup:227,stick:1,top:1,al:'milk'},
 crbrown:{n:'Light brown sugar, for the craquelin',cup:200,top:1},
 crflour:{n:'All-purpose flour, for the craquelin',cup:125,top:1,al:'wheat'},
 berries2:{n:'Fresh berries, to serve',cup:145,top:1},
 lemserve:{n:'Lemon wedges and powdered sugar, to serve',fixed:'To serve',top:1},
 mserve:{n:'Pure maple syrup, to serve',fixed:'To serve',top:1}});

/* ---------- Dutch baby ---------- */
const DB_PANS={sk8:{l:"8 in skillet",s:"20 cm",a:50,sq:2,dt:-3},sk10:{l:"10 in skillet",s:"25 cm",a:78,sq:4},sk12:{l:"12 in skillet",s:"30 cm",a:113,sq:6,dt:3}};
const dbSteps=(batter,extra,cue)=>c=>[["Heat the oven","Heat the oven to "+c.temp+" with an oven-safe skillet (cast iron is best) on the middle rack. Give it at least 15 minutes so the pan is really hot.","A screaming-hot pan is what makes the sides climb."],
 ["Batter","Blend or whisk the "+c.egg+" until frothy, then "+batter+" until completely smooth, about 30 seconds in a blender. Let it rest while the pan heats, 15 to 20 minutes.","Room-temperature eggs and milk puff higher. Resting lets the flour hydrate so it's smooth, not floury."],
 ["Butter the pan","With oven mitts, pull out the skillet, add the "+c.fat+" and swirl until it melts and foams. The handle is as hot as the oven."],
 ["Bake","Pour the batter into the center of the foaming "+c.fat+extra+" and bake right away "+c.bake+", without opening the door, until "+cue+"."],
 ["Serve","It deflates within a minute or two: that's normal. Slide it onto a board, cut into wedges and serve hot."+c.mixIn+c.top]];
R["dutch-baby"]={n:"Dutch baby",full:"Dutch baby pancake",hero:"#D69A3A",cat:"breakfast",isNew:1,lock:["egg"],
 lede:"A Dutch baby is a big, puffy oven pancake. A thin, eggy batter hits a screaming-hot buttered skillet and the steam lifts the sides into tall, crisp, golden walls around a tender custardy middle. Same idea as a popover or Yorkshire pudding, baked in one pan.",
 batch:"pan",unit:"servings",cap:"The whole pancake, straight from the oven",panDef:"sk10",baseA:78,pans:DB_PANS,
 mixL:"To serve",mix:{lemon:{l:"Lemon & sugar",add:{lemserve:1},fold:"Squeeze over lemon and dust with powdered sugar."},berry:{l:"Berries",add:{berries2:150},fold:"Pile on the berries and dust with powdered sugar."},maple:{l:"Maple syrup",add:{mserve:1},fold:"Drizzle with maple syrup."}},
 extras:{},
 cmpRows:["Eggs","Milk","Sugar","Oven","Bake","Texture"],
 cast:[["Eggs","The lift","Lots of egg for little flour: the proteins set into the tall, crisp walls."],["Milk","The steam","Its water turns to steam in the hot pan and puffs the batter."],["Flour","The frame","Just enough to hold the shape. Too much and it won't rise."],["Butter","The crisp","Fries the bottom and edges in the hot pan."],["A hot skillet","The launch","The batter must hit a very hot pan to puff."],["Sugar and vanilla","The flavor","Just a little. The toppings bring the sweetness."]],
 oven:{melt:"The butter foams in the hot skillet.",set:"The bottom sets on contact with the hot pan, so the batter can only climb.",starch:"Flour gelatinizes and holds the walls up.",steam:"Water in the batter flashes to steam and lifts the sides tall.",maillard:"The edges and peaks turn deep golden brown.",caramel:"A little sugar browns at the rim."},
 hw:[["A cast-iron skillet","Holds the most heat, so the pancake puffs highest."],["An oven thermometer","It needs a properly hot oven to rise."],["A thin, wide spatula","Slides it out of the pan in one piece."]],
 myth:["Opening the oven makes it fall","Partly true","A peek near the end is fine, but opening the door early lets the steam out before the walls set. It always deflates after it comes out: that's normal."],
 begin:"Take the eggs and milk out 30 minutes ahead, or warm the milk for 20 seconds. Cold batter puffs less.",
 styles:{
 classic:{t:"Classic",d:"Tall crisp edges, custardy middle",sub:"Tall, crisp golden sides and a tender, custardy middle",temp:425,bake:[18,22],chill:0,bstate:"melted",bn:"melted",easy:1,prep:10,
  ing:{egg:3,milk:120,flour:65,white:12,salt:.25,vanilla:1,butter:28},
  look:{c1:"#e3a24a",c2:"#f6dc9a",h:1},
  why:[["3 eggs to ½ cup flour","Lots of egg for a tall, puffy rise."],["A blender","A perfectly smooth batter in 30 seconds."],["425°F and a hot pan","The steam lifts the sides fast."],["A little sugar","Sweet enough for lemon and powdered sugar."]],
  cmp:["3","½ cup","A little","425°F","18–22 min","Crisp, custardy"],
  steps:dbSteps("blend in the milk, flour, sugar, salt and vanilla","","puffed high and deep golden brown at the edges, with the middle set and no liquid batter left")},
 custardy:{t:"Extra custardy",d:"Softer sides, eggy center",sub:"More milk and a lower oven for a soft, custardy center",temp:400,bake:[22,26],chill:0,bstate:"melted",bn:"melted",prep:10,
  ing:{egg:4,milk:180,flour:65,white:15,salt:.25,vanilla:1,butter:42},
  look:{c1:"#e7b05a",c2:"#f8e2a8",h:.8},
  why:[["More egg and milk","A deeper, eggy, custardy middle."],["A lower oven","400°F sets the custard without over-browning."],["More butter","Richer, with buttery edges."],["A longer bake","So the thicker center sets fully."]],
  cmp:["4","¾ cup","A little more","400°F","22–26 min","Soft, eggy"],
  steps:dbSteps("blend in the milk, flour, sugar, salt and vanilla","","puffed and golden, with the middle set like custard and no liquid left when you tilt the pan")},
 apple:{t:"Apple cinnamon",d:"Caramelized apples baked in",sub:"Buttery cinnamon apples cooked in the skillet, then baked into the pancake",temp:425,bake:[20,24],chill:0,bstate:"melted",bn:"melted",prep:20,
  ing:{egg:3,milk:120,flour:65,white:12,salt:.25,vanilla:1,butter:42,apples:280,brown:25,cinnamon:.75},
  look:{c1:"#d99a42",c2:"#f3d98e",h:.85,apple:1},
  why:[["Apples cooked first","Softened in butter and brown sugar so they're tender, not crunchy."],["Batter poured over","It puffs up around the apples."],["More butter","Cooks the apples and still crisps the edges."],["A few more minutes","The apples cool the pan, so it needs a little longer."]],
  cmp:["3","½ cup","Brown sugar","425°F","20–24 min","Crisp, appley"],
  steps:c=>[["Heat the oven","Heat the oven to "+c.temp+"."],
   ["Batter","Blend or whisk the "+c.egg+" until frothy, then blend in the milk, flour, sugar, salt and vanilla until completely smooth. Let it rest while you cook the apples, about 10 minutes.","Room-temperature eggs and milk puff higher."],
   ["Apples","Melt the "+c.fat+" in an oven-safe skillet (cast iron is best) over medium heat. Add the apples, brown sugar and cinnamon and cook, stirring, until just tender and glossy, 5 to 6 minutes. Spread them out evenly."],
   ["Bake","Pour the batter over the hot apples, move the skillet straight into the oven and bake "+c.bake+", until puffed and deep golden at the edges, with the middle set and no liquid batter left. The handle is as hot as the oven."],
   ["Serve","It deflates as it cools: that's normal. Cut into wedges and serve hot."+c.mixIn+c.top]]}}};

/* ---------- Granola ---------- */
const GR_PANS={h1:{l:"1 half sheet pan",s:"33×46 cm",a:234,sq:12},h2:{l:"2 half sheet pans",s:"33×46 cm each",a:468,sq:24,dt:5}};
const grSteps=(wet,spread,bake,cool)=>c=>[["Heat the oven","Heat the oven to "+c.temp+" and line a rimmed sheet pan with parchment."],
 ["Mix","In a big bowl, stir the oats, nuts or seeds, salt and cinnamon. "+wet+" Pour it over the oats and stir until every flake is coated."],
 ["Spread",spread],
 ["Bake","Bake "+c.bake+", "+bake],
 ["Cool",cool+c.mixIn+c.top+" Store airtight for up to 2 weeks."]];
R.granola={n:"Granola",full:"granola",hero:"#B0763A",cat:"breakfast",isNew:1,
 lede:"Granola is oats and nuts tossed in sugar and oil, then baked low until golden and crisp. The sweetener glues it into clusters, the oil makes it crunchy, and leaving it alone in the oven is the secret to big chunks. Add dried fruit only after it cools.",
 batch:"pan",unit:"servings",cap:"A bowlful, about ½ cup a serving",panDef:"h1",baseA:234,pans:GR_PANS,
 mixL:"Nuts & seeds",mix:{pecan:{l:"Pecan",add:{rpecans:110,pepitas:65}},almond:{l:"Almond coconut",add:{ralmonds:140,ucoconut:30}},seeds:{l:"Nut-free seeds",add:{pepitas:130,sunseeds:70}}},
 extras:{fruit:{l:"Dried fruit",add:{cranberries:120},step:" Stir in the dried fruit once it's cool."},choc:{l:"Chocolate chips",add:{chips:85},step:" Stir in the chocolate once it's completely cool, or it melts."}},
 cmpRows:["Sweetener","Fat","Binder","Oven","Stir?","Texture"],
 cast:[["Oats","The base","Old-fashioned rolled oats stay crisp. Quick oats turn powdery."],["Sweetener","The glue","Maple or honey coats the oats and hardens into clusters as it cools."],["Oil","The crunch","Fries the oats from the outside, so they crisp instead of drying out."],["Egg white","The cluster maker","Optional. It sets into a crisp film that binds big chunks."],["Nuts and seeds","The crunch and protein","Raw, because they toast in the oven."],["Salt","The balance","A good pinch makes it taste less sweet and more toasty."]],
 oven:{melt:"The sugar syrup thins and runs over the oats.",set:"Egg white, if used, sets into a crisp binding film.",starch:"The oats dry and turn crisp.",steam:"Moisture bakes out. Granola is still soft when hot and crisps as it cools.",maillard:"Oats and nuts toast golden and nutty.",caramel:"The sugar caramelizes at the edges. Go by color: dark edges taste burnt."},
 hw:[["A heavy, light baking sheet","Bakes evenly without scorching the edges."],["A spatula, not a mixer","Fold everything gently so the oats stay whole."],["An oven thermometer","Low ovens are often off, and granola burns fast at the end."]],
 myth:["Granola is crunchy when it comes out of the oven","Myth","It's still soft when hot. It crisps as the sugar cools and hardens, so judge by color, not by feel."],
 begin:"Use old-fashioned rolled oats, not quick or steel-cut. For gluten-free granola, buy oats labelled gluten-free: regular oats are often cross-contaminated with wheat.",
 styles:{
 clusters:{t:"Big clusters",d:"Chunky, crisp, pressed flat",sub:"Pressed flat and baked undisturbed for big, crunchy clusters",temp:300,bake:[40,45],chill:0,bstate:"oil",easy:1,prep:10,
  ing:{oats:270,brown:50,maple:107,oil:73,eggwhite:1,salt:.75,cinnamon:1,vanilla:1},
  look:{c1:"#c8873e",c2:"#e8c48a",cl:1.6},
  why:[["Egg white","Whisked until foamy, it glues the oats into big chunks."],["Press it flat","A tight layer bakes into one big sheet you can break up."],["Don't stir","Every stir breaks the clusters."],["A low oven","300°F toasts it evenly without burning."]],
  cmp:["Maple + brown sugar","Oil","Egg white","300°F","No","Big crunchy clusters"],
  steps:grSteps("Whisk the egg white until foamy, then whisk in the maple syrup, brown sugar, oil and vanilla.","Tip it onto the sheet and press firmly into a tight, even layer about ½ in (1 cm) thick with a spatula.","without stirring, rotating the pan halfway, until deep golden all over.","Cool completely on the pan, at least 45 minutes, without touching it. Then break into chunks.")},
 classic:{t:"Classic honey",d:"Golden, loose, a few clusters",sub:"Golden and crunchy, stirred for a looser granola",temp:325,bake:[20,25],chill:0,bstate:"oil",prep:10,
  ing:{oats:270,honey:113,brown:50,oil:55,salt:.5,cinnamon:1,vanilla:1},
  look:{c1:"#c99048",c2:"#ebcf96",cl:.9},
  why:[["Honey","Sweet, floral and sticky."],["Stir halfway","Even color and a looser mix."],["A hotter oven","Done in about 20 minutes."],["Less oil","Lighter and crisp."]],
  cmp:["Honey + brown sugar","Less oil","None","325°F","Once","Loose, golden"],
  steps:grSteps("Warm the honey, brown sugar and oil together just until runny, then stir in the vanilla.","Tip it onto the sheet and spread it in an even layer.","stirring once halfway, until golden. Honey browns fast, so watch the edges at the end.","Cool completely on the pan, at least 45 minutes; it crisps as it cools.")},
 light:{t:"Lightly sweet olive oil",d:"Less sugar, savory edge",sub:"Less sugar and fruity olive oil for a savory-sweet crunch",temp:300,bake:[35,40],chill:0,bstate:"oil",prep:10,
  ing:{oats:270,maple:80,brown:25,olive:54,salt:.75,cinnamon:.5,vanilla:.5},
  look:{c1:"#bd8a4a",c2:"#e2c690",cl:.7},
  why:[["Less sweetener","About half the sugar of most granolas."],["Olive oil","Fruity and a little savory. Great with yogurt."],["More salt","Brings out the toasty flavor."],["Stir twice","With less sugar it won't cluster much, so aim for even color."]],
  cmp:["Mostly maple","Olive oil","None","300°F","Twice","Crisp, loose"],
  steps:grSteps("Whisk the maple syrup, brown sugar, olive oil and vanilla.","Tip it onto the sheet and spread it in an even layer.","stirring every 15 minutes, until golden and dry-looking.","Cool completely on the pan, at least 45 minutes.")}}};

/* ---------- Naan ---------- */
const NA_SIZES={small:{l:"Small",m:.6,dt:-1,rs:.82},regular:{l:"Regular",m:1,dt:0,rs:1},large:{l:"Large",m:1.4,dt:1,rs:1.12}};
const naCook=c=>[["Heat the oven","Put a baking steel, pizza stone or upside-down heavy sheet pan on the top rack and heat the oven to "+c.temp+" for 45 minutes.","The naan needs a blast of heat from below to puff, like the wall of a tandoor. No stone? Cook them in a very hot dry cast-iron skillet on the stove, 1 to 2 minutes a side."],
 ["Shape","Stretch or roll each ball into an oval or teardrop about ¼ in (6 mm) thick. Keep the others covered."],
 ["Bake","Brush the tops lightly with water and slide 2 or 3 onto the hot steel. Bake "+c.bake+", until puffed with golden-brown spots. Wrap in a clean towel while you bake the rest."],
 ["Butter","Brush the hot naan with the melted butter"+({garlic:" (stir the garlic into it first), then scatter with cilantro",nigella:", then sprinkle with the nigella seeds"}[c.mixKey]||"")+" and serve warm."+c.top]];
const naRest=(rise)=>c=>["Divide","Divide into "+c.piece+" balls, cover and rest "+rise+".","Resting relaxes the dough so it stretches thin without springing back."];
R.naan={n:"Naan",full:"naan",hero:"#C98A3E",cat:"bread",isNew:1,pieceKind:"ball",chillL:"rise",nosw:["gf"],
 lede:"Naan is a soft, chewy flatbread enriched with yogurt and baked fast on something very hot, so it balloons and blisters in minutes. At home a preheated steel or stone in a hot oven stands in for the tandoor. Yogurt makes it tender and tangy, milk and egg make it pillowy, and a no-yeast version is ready in under an hour.",
 notes:{water:"warm, about 105°F (40°C)",milk:"warm"},batch:"count",unit:"naan",def:8,min:4,max:24,quick:[4,8,12,16],sizes:NA_SIZES,perBase:"sheet",
 mixL:"Topping",mix:{butter:{l:"Butter",add:{hbutter:45}},garlic:{l:"Garlic & cilantro",add:{hbutter:45,garlic:2,cilantro:2}},nigella:{l:"Nigella seed",add:{hbutter:45,nigella:1}}},
 extras:{},
 cmpRows:["Dairy","Lift","Fat","Rise","Oven","Texture"],
 cast:[["Yogurt","The tenderizer","Acid and milk fat make a soft, tangy, stretchy dough."],["Flour","The chew","All-purpose for soft naan."],["Yeast","The flavor and bubbles","Makes the big blisters and a bready taste."],["A very hot surface","The tandoor stand-in","Heat from below makes steam pockets that puff the bread."],["Butter","The finish","Brushed on hot so it soaks in."],["Oil","The softness","A little in the dough keeps it pliable."]],
 oven:{melt:"The butter or oil in the dough softens the crumb.",set:"The bottom sets on the hot steel at once.",starch:"Starch sets in a couple of minutes: naan bakes fast.",steam:"Steam pockets balloon the bread.",maillard:"Brown spots form on the bubbles.",caramel:"The tallest blisters can char a little. That's the flavor."},
 hw:[["A pizza steel or stone","Stores heat so the naan puffs in minutes."],["A cast-iron skillet","The stovetop way, if you have no stone."],["A rolling pin","Rolls even ovals. Hands work too."]],
 myth:["You need a tandoor","Myth","A steel or stone heated for 45 minutes in a hot oven, or a very hot cast-iron pan, gives you puffed, blistered naan."],
 begin:"Warm the water to about 105°F (40°C), like a warm bath. Hotter can kill the yeast.",
 styles:{
 classic:{t:"Classic yogurt",d:"Soft, chewy, tangy",sub:"Soft and chewy with a gentle yogurt tang",piece:80,temp:500,bake:[3,5],chill:90,sheet:3,bstate:"oil",prep:25,easy:1,
  ing:{flour:375,white:8,yeast:1.75,salt:1.25,yogurt:120,water:140,oil:27},
  look:{c1:"#ecc483",c2:"#a8682a"},
  why:[["Yogurt","Tender, tangy and stretchy."],["A soft dough","About 70% liquid for big bubbles."],["One rise","About 1½ hours until doubled."],["500°F on a steel","Puffs in 3 to 5 minutes."]],
  cmp:["Yogurt","Yeast","Oil","1½ hours","500°F","Soft, chewy"],
  steps:c=>[["Dough","Mix the flour, sugar, yeast and salt. Add the yogurt, warm water and "+c.oil+" and mix into a soft dough, then knead 5 to 6 minutes until smooth and a little tacky."],
   ["Rise","Cover and let rise in a warm spot until doubled, 1 to 2 hours."],naRest("15 minutes")(c),...naCook(c)]},
 pillowy:{t:"Pillowy & rich",d:"Milk, egg and butter",sub:"Milk, egg and butter make a soft, restaurant-style naan",piece:85,temp:500,bake:[3,5],chill:90,sheet:3,bstate:"melted",bn:"melted",prep:25,
  ing:{flour:375,white:12,yeast:1.75,salt:1.25,yogurt:80,milk:120,egg:1,butter:28},
  look:{c1:"#f0cc8e",c2:"#b07434"},
  why:[["Milk and egg","A softer, richer, more tender bread."],["Melted butter in the dough","Pillowy and pull-apart soft."],["A little more sugar","Browns faster and tastes richer."],["Same hot steel","Still puffs and blisters."]],
  cmp:["Yogurt + milk","Yeast","Butter","1½ hours","500°F","Pillowy, rich"],
  steps:c=>[["Dough","Mix the flour, sugar, yeast and salt. Add the yogurt, warm milk, "+c.egg+" and melted "+c.fat+" and mix into a soft dough, then knead 5 to 6 minutes until smooth."],
   ["Rise","Cover and let rise in a warm spot until doubled, 1 to 2 hours."],naRest("15 minutes")(c),...naCook(c)]},
 quick:{t:"Quick no-yeast",d:"Ready in under an hour",sub:"Baking powder and yogurt, no rise needed",piece:75,temp:500,bake:[3,5],chill:30,sheet:3,bstate:"oil",prep:15,
  ing:{flour:300,powder:2,soda:.25,salt:1,white:6,yogurt:245,oil:14},
  look:{c1:"#ecc88c",c2:"#a06830"},
  why:[["Baking powder and soda","Lift without yeast. The soda reacts with the yogurt."],["Lots of yogurt","All the liquid, for tang and tenderness."],["30 minute rest","Just long enough to relax the dough."],["Same hot steel","Puffs fast."]],
  cmp:["Yogurt only","Baking powder","Oil","30 minutes","500°F","Soft, tangy"],
  steps:c=>[["Dough","Mix the flour, baking powder, baking soda, salt and sugar. Add the yogurt and "+c.oil+" and stir into a soft dough. Tip it onto a floured counter and knead it briefly, about a minute, until smooth. Add a little flour if it's very sticky."],
   naRest("30 minutes")(c),...naCook(c)]}}};

/* ---------- Cream puffs ---------- */
const CP_SIZES={small:{l:"Bite-size",m:.5,dt:-7,rs:.8},regular:{l:"Regular",m:1,dt:0,rs:1},large:{l:"Large",m:1.8,dt:6,rs:1.18}};
const cpSteps=(liquid,pre)=>c=>[["Heat the oven","Heat the oven to "+c.temp+" and line two sheets with parchment."],...pre,
 ["Cook the dough","In a saucepan, bring the "+liquid+", "+c.fat+", sugar and salt to a full boil. Take it off the heat, add the flour all at once and stir hard until it forms a ball. Return to medium heat and stir for 2 to 3 minutes, until a thin film coats the bottom of the pan.","Cooking dries the paste so it can hold more egg, and more egg means more puff."],
 ["Add the eggs","Tip the dough into a bowl and stir for 2 to 3 minutes to cool slightly. Stir in the "+c.egg+" one at a time, mixing until smooth before adding the next. Beat the last egg first and add it a little at a time: stop when the paste is glossy and falls from the spoon in a thick V.","Too little egg and they won't puff; too much and they spread flat."],
 ["Pipe","Pipe or spoon "+c.piece+" mounds onto the sheets, "+c.per+" per sheet, 2 in (5 cm) apart. Pat down any peaks with a wet finger."],
 ["Bake","Bake "+c.bake+", without opening the door for the first 20 minutes, until puffed, deep golden brown and firm. Pale puffs collapse as they cool."],
 ["Dry","Poke a small hole in the side of each puff to let the steam out, then return them to the turned-off oven with the door ajar for 10 minutes. Cool completely on a rack, about 30 minutes."]];
const cpFill=c=>["Fill",({whip:"Whip the cream with the powdered sugar and vanilla to firm peaks (lift the whisk: the tips stand up).",choc:"Sift the cocoa and powdered sugar into the cream and whip to firm peaks (lift the whisk: the tips stand up).",ice:"Let the ice cream soften for 5 minutes."}[c.mixKey]||"Whip the cream with the powdered sugar and vanilla to firm peaks (lift the whisk: the tips stand up).")+" Split the puffs or pipe through the hole to fill them, close to serving."+c.top+" Keep filled puffs refrigerated and eat them the same day.","Filled early, the shells go soft. Unfilled shells keep 2 days airtight or a month frozen; re-crisp at 350°F (175°C) for 5 minutes."];
const CP_MIX={whip:{l:"Vanilla whipped cream",add:{wcream:360,cpow:30,cvan:1}},choc:{l:"Chocolate whipped cream",add:{wcream:360,cpow:45,ccocoa:20}},ice:{l:"Ice cream (profiteroles)",add:{icecream:560}}};
R["cream-puffs"]={n:"Cream puffs",full:"cream puffs",hero:"#D49A44",cat:"cakes",isNew:1,pieceKind:"scoop",lock:["egg"],
 lede:"Cream puffs are choux pastry: a cooked flour paste loaded with eggs that puffs into hollow, crisp shells on steam alone. No yeast, no baking powder. Fill them with whipped cream, or ice cream for profiteroles. Half milk makes them tender and golden, all water makes them crisp, and a craquelin lid adds a crackly sugar crust.",
 batch:"count",unit:"puffs",def:24,min:12,max:60,quick:[12,24,36,48],cap:"One puff, split and filled",sizes:CP_SIZES,perBase:"sheet",
 mixL:"Filling",mix:CP_MIX,
 extras:{glaze:{l:"Chocolate glaze",add:{bchoc:115,gcream:120},step:" For the glaze, heat the cream until steaming, pour it over the chocolate, wait 2 minutes and stir until smooth. Dip the tops."}},
 cmpRows:["Liquid","Flour","Eggs","Oven","Topping","Shell"],
 cast:[["Eggs","The puff","Their water turns to steam and their proteins set the shell around the hollow."],["Flour","The frame","Cooked into a paste so it can hold lots of egg."],["Water and milk","The steam","Water makes crisp shells; milk makes tender, golden ones."],["Butter","The tenderness","Keeps the shell from being tough."],["A hot oven","The launch","Fast steam puffs the shells before the crust sets."],["Whipped cream","The filling","Fill close to serving so the shells stay crisp."]],
 oven:{melt:"The butter in the paste softens.",set:"The outside sets just as the steam inflates the puff.",starch:"The cooked flour sets into a firm shell.",steam:"The eggs' water flashes to steam and hollows out the middle.",maillard:"The shells turn deep golden brown. Pale shells collapse.",caramel:"The craquelin's brown sugar crackles into a crisp lid."},
 hw:[["A heavy, light baking sheet","Even heat for even puffing."],["An offset spatula","Lifts puffs and spreads glaze neatly."],["An oven thermometer","Choux needs the oven at the right heat to puff."]],
 myth:["Choux pastry is hard","Myth","It's a saucepan dough you stir with a spoon. The only trick is the egg: add it until the paste falls in a thick V."],
 begin:"Crack the eggs into a jug first and beat the last one separately. You may not need all of it.",
 styles:{
 classic:{t:"Classic",d:"Tender, golden, hollow",sub:"Half milk, half water for tender, golden shells",piece:28,temp:400,bake:[30,35],chill:0,sheet:12,bstate:"soft",bn:"cubed",easy:1,prep:30,
  ing:{water:120,milk:120,butter:113,white:4,salt:.5,flour:125,egg:4},
  look:{c1:"#d99a48",c2:"#f2dcae",crack:0},
  why:[["Half milk","Milk sugars and proteins brown the shells golden and keep them tender."],["Cooked paste","Drying it on the stove lets it take 4 eggs."],["400°F","Hot enough to puff, gentle enough to bake through."],["Dry them after","A hole and 10 minutes in the cooling oven stop them going soggy."]],
  cmp:["Water + milk","1 cup","4","400°F","None","Tender, golden"],
  steps:c=>[...cpSteps("water, milk",[])(c),cpFill(c)]},
 crisp:{t:"Extra crisp",d:"All water, crisp, holds longer",sub:"All water for crisp, sturdy shells that stay crisp longer",piece:28,temp:400,bake:[32,38],chill:0,sheet:12,bstate:"soft",bn:"cubed",prep:30,
  ing:{water:240,butter:100,white:2,salt:.5,flour:135,egg:4},
  look:{c1:"#cf9446",c2:"#f2e0b8",crack:0},
  why:[["All water","No milk sugar, so the shells are crisper and paler inside."],["A little more flour","A sturdier shell that holds a heavy filling."],["Longer bake","Dries the shells right through."],["Holds longer","Stays crisp a few hours after filling."]],
  cmp:["Water","More","4","400°F","None","Crisp, sturdy"],
  steps:c=>[...cpSteps("water",[])(c),cpFill(c)]},
 craquelin:{t:"Craquelin-topped",d:"Crackly sugar-cookie lid",sub:"A thin brown-sugar cookie on top bakes into a crackly crust",piece:28,temp:375,bake:[35,40],chill:30,sheet:12,bstate:"soft",bn:"cubed",prep:45,
  ing:{water:120,milk:120,butter:113,white:4,salt:.5,flour:125,egg:4,crbutter:57,crbrown:67,crflour:63},
  look:{c1:"#c8893e",c2:"#f2dcae",crack:1},
  why:[["Craquelin","A thin disc of butter, brown sugar and flour on each puff."],["Perfectly round","The lid weighs the puff down evenly, so it rises round."],["375°F","A little lower so the sugar crust doesn't burn."],["Longer bake","The lid slows browning."]],
  cmp:["Water + milk","1 cup","4","375°F","Craquelin","Crackly, round"],
  steps:c=>[...cpSteps("water, milk",[["Craquelin","Mix the craquelin butter, brown sugar and flour into a dough. Roll it very thin, about ⅛ in (2 mm), between two sheets of parchment and freeze for 30 minutes."]])(c).map(x=>x[0]==="Pipe"?["Pipe",x[1]+" Cut circles of frozen craquelin the same width as the puffs and lay one on each."]:x),cpFill(c)]}}};

/* ---------- Brioche ---------- */
const BR_PANS={l95:{l:"9×5 in loaf",s:"23×13 cm",a:64,sq:12},l85:{l:"8½×4½ in loaf",s:"22×11 cm",a:56,sq:10,dt:-3},l95x2:{l:"Two 9×5 in loaves",s:"23×13 cm each",a:128,sq:24}};
const brDough=(knead2)=>c=>["Dough","Mix the flour, sugar, yeast"+(c.mixKey==="orange"?", salt and orange zest":" and salt")+". Add the "+c.egg+" and lukewarm milk and knead 6 to 8 minutes into a smooth, elastic dough. Add the softened "+c.fat+" a tablespoon at a time, letting each piece disappear first, then knead "+knead2+" minutes more until the dough is glossy, smooth and stretchy, not greasy.","The gluten has to form before the butter goes in. Butter coats the proteins and slows gluten down."];
const brShape=c=>["Shape","Grease the pan. Divide the cold dough into 3 equal pieces (6 for two loaves), shape each into a tight ball and set them side by side in the pan"+(c.mixKey==="chips"?", pressing the chocolate chips into each piece as you shape it":"")+"."];
const brTail=(proof,cue)=>c=>[["Proof","Cover and let rise "+proof+", until domed about 1 in (2.5 cm) above the rim and jiggly."],
 ["Heat the oven","Heat the oven to "+c.temp+". Brush the loaf gently with egg wash"+(c.topIn?", then sprinkle with the coarse sugar":"")+"."],
 ["Bake","Bake "+c.bake+", until deep golden brown and "+cue+" Lay a sheet of foil loosely over the top after 20 minutes if it browns fast."],
 ["Cool","Cool 10 minutes in the pan, then turn out onto a rack. Let it cool at least 1 hour before slicing."+c.top]];
R.brioche={n:"Brioche",full:"brioche",hero:"#D08A2A",cat:"bread",isNew:1,chillL:"rise",lock:["egg"],nosw:["gf"],
 lede:"Brioche is a bread dough rich with eggs and butter: soft, golden, feathery and just sweet enough. Build the gluten first, then knead in soft butter a little at a time, and chill the dough overnight so it's firm enough to shape. More butter makes it richer and more cake-like; a same-day version uses less.",
 batch:"pan",unit:"slices",cap:"One loaf, side view",panDef:"l95",pans:BR_PANS,
 mixL:"Flavor",mix:{plain:{l:"Classic"},chips:{l:"Chocolate chip",add:{chips:120}},orange:{l:"Orange zest",add:{orangezest:2}}},
 extras:{coarse:{l:"Pearl or coarse sugar on top",add:{coarse:3},step:""}},
 cmpRows:["Butter","Eggs","Milk","Rise","Oven","Crumb"],
 cast:[["Butter","The richness","Up to half the flour's weight, kneaded in soft once the gluten is built."],["Eggs","The gold","Color, richness and structure. They're most of the liquid."],["Flour","The frame","Needs long kneading to hold all that fat."],["Yeast","The lift","Rich dough rises slowly. Be patient."],["Cold rest","The shaper","Chilled overnight, the butter firms and the dough shapes easily."],["Egg wash","The shine","A deep, glossy brown crust."]],
 oven:{melt:"The butter in the dough melts and the loaf softens and swells.",set:"Egg proteins set the feathery crumb.",starch:"The crumb sets around 190°F (88°C).",steam:"Oven spring lifts the domes.",maillard:"Eggs, milk and sugar brown the crust fast and deep.",caramel:"The egg-washed crust turns glossy mahogany. Tent it if it darkens early."},
 hw:[["A stand mixer (or strong arms)","Brioche needs long, hard kneading to take in the butter."],["A metal loaf pan","Even baking and a tall shape."],["An instant-read thermometer","Done at 190°F (88°C) in the center."]],
 myth:["Brioche can't be made by hand","Myth","It can, with slap-and-fold kneading and patience. A mixer is just much easier."],
 begin:"Take the butter out an hour ahead: it should be soft enough to dent easily but still cool, not greasy.",
 styles:{
 classic:{t:"Classic",d:"Rich, golden, overnight",sub:"About 45% butter, chilled overnight for flavor and easy shaping",temp:350,bake:[35,40],chill:720,bstate:"soft",bn:"softened",easy:1,prep:40,
  ing:{flour:375,white:38,yeast:2.25,salt:1.25,egg:4,milk:60,butter:170,wash:1},
  look:{c1:"#b8661e",c2:"#f6d98c",dome:3},
  why:[["4 eggs","Most of the liquid: rich and golden."],["Butter added late","The gluten forms first, then takes in the butter."],["Overnight in the fridge","Deeper flavor, and firm dough is easy to shape."],["350°F","A rich dough browns fast. A moderate oven bakes it through."]],
  cmp:["About 45%","4","A little","Overnight, cold","350°F","Rich, feathery"],
  steps:c=>[brDough("8 to 10")(c),["First rise","Cover and let rise at room temperature for 1 hour, until slightly puffy, then press it down, cover tightly and refrigerate overnight, 8 to 24 hours."],brShape(c),...brTail("in a warm spot for 1½ to 2½ hours","the center reads 190°F (88°C).")(c)]},
 rich:{t:"Extra rich",d:"Very buttery, cake-like",sub:"About two-thirds butter for a tender, cake-like loaf",temp:350,bake:[35,45],chill:720,bstate:"soft",bn:"softened",prep:45,
  ing:{flour:375,white:50,yeast:2.25,salt:1.25,egg:5,milk:30,butter:250,wash:1},
  look:{c1:"#ad5c18",c2:"#f8dc84",dome:3},
  why:[["Much more butter","Tender, melting and cake-like."],["An extra egg","More richness and structure."],["Long kneading","It needs every minute to hold the butter."],["Must chill","Too soft to shape until it's cold."]],
  cmp:["About 65%","5","Less","Overnight, cold","350°F","Tender, cake-like"],
  steps:c=>[brDough("10 to 12")(c),["First rise","Cover and let rise at room temperature for 1 hour, until slightly puffy, then press it down, cover tightly and refrigerate overnight, 8 to 24 hours. Keep it cold until you shape it."],brShape(c),...brTail("in a warm spot (not hot, or the butter melts out) for 2 to 3 hours","the center reads 190°F (88°C).")(c)]},
 sameday:{t:"Same-day sandwich",d:"Lighter, soft, no overnight",sub:"Less butter and more milk for a soft sandwich loaf the same day",temp:350,bake:[30,35],chill:90,bstate:"soft",bn:"softened",prep:30,
  ing:{flour:375,white:30,yeast:2.25,salt:1.25,egg:2,milk:150,butter:85,wash:1},
  look:{c1:"#c0702a",c2:"#f2d898",dome:3},
  why:[["Less butter","Easier to knead and shape warm."],["More milk","Softer, more like a sandwich loaf."],["No overnight","Two rises, done in an afternoon."],["Still eggy","Golden crumb and a shiny top."]],
  cmp:["About 25%","2","More","1½ hours","350°F","Soft, light"],
  steps:c=>[brDough("4 to 6")(c),["First rise","Cover and let rise in a warm spot until doubled, 1 to 1½ hours."],brShape(c),...brTail("for 45 minutes to 1 hour","the center reads 190°F (88°C).")(c)]}}};
R.brioche.styles.sameday.steps=(f=>c=>f(c).map(x=>x[0]==="Shape"?["Shape",x[1].replace("the cold dough","the dough")]:x))(R.brioche.styles.sameday.steps);

Object.assign(AX,{
 "dutch-baby":{a:["Texture","Crisp","Classic","Custardy"],b:["Fruit","None","Some","Apples"],pos:{classic:[.3,.3],custardy:[1,.3],apple:[.4,1]},
  presets:[["Classic","classic"],["Extra custardy","custardy"],["Apple cinnamon","apple"]]},
 granola:{a:["Clusters","Loose","Some","Big"],b:["Sweetness","Light","Medium","Sweet"],pos:{clusters:[1,.7],classic:[.4,1],light:[0,0]},
  presets:[["Big clusters","clusters"],["Classic honey","classic"],["Lightly sweet","light"]]},
 naan:{a:["Richness","Lean","Classic","Rich"],b:["Time","Quick","Afternoon","Slow"],pos:{quick:[.2,0],classic:[.4,.8],pillowy:[1,.8]},
  presets:[["Classic yogurt","classic"],["Pillowy & rich","pillowy"],["Quick no-yeast","quick"]]},
 "cream-puffs":{a:["Shell","Tender","Classic","Crisp"],b:["Top","Plain","Shiny","Crackly"],pos:{classic:[.3,0],crisp:[1,0],craquelin:[.3,1]},
  presets:[["Classic","classic"],["Extra crisp","crisp"],["Craquelin-topped","craquelin"]]},
 brioche:{a:["Butter","Light","Classic","Rich"],b:["Time","Same day","Overnight","Overnight"],pos:{sameday:[0,0],classic:[.5,1],rich:[1,1]},
  presets:[["Classic","classic"],["Extra rich","rich"],["Same-day sandwich","sameday"]]}});

Object.assign(FIX,{
 "dutch-baby":[
  {q:"Didn't puff",cause:"The pan or oven wasn't hot enough, or the batter was cold.",fix:"Heat the skillet in the oven at least 15 minutes and use room-temperature eggs and milk."},
  {q:"Soggy, wet middle",cause:"Underbaked, or too much batter for the pan.",fix:"Match the pan size and bake until no liquid is left in the middle."},
  {q:"Burnt butter",cause:"The butter sat too long in the hot pan.",fix:"Add the butter, swirl and pour the batter as soon as it foams."},
  {q:"Too eggy",cause:"Some people prefer a crisper pancake.",fix:"Try the classic ratio.",apply:{l:"Switch to Classic",style:"classic"}}],
 granola:[
  {q:"No clusters",cause:"Stirred, or not enough binder.",fix:"Press it flat, don't stir, and let it cool completely before breaking.",apply:{l:"Switch to Big clusters",style:"clusters"}},
  {q:"Soft, not crunchy",cause:"Underbaked or stored warm.",fix:"Bake until deep golden and cool completely before storing."},
  {q:"Burnt edges",cause:"The edges brown first.",fix:"Rotate the pan halfway and keep the oven at 300°F."},
  {q:"Too sweet",cause:"Lots of sugar.",fix:"Try the lightly sweet style.",apply:{l:"Switch to Lightly sweet",style:"light"}}],
 naan:[
  {q:"Didn't puff",cause:"The surface wasn't hot enough, or the dough was rolled too thick.",fix:"Heat the steel a full 45 minutes and roll to about ¼ in."},
  {q:"Tough and dry",cause:"Too much flour or baked too long.",fix:"Keep the dough soft and pull it as soon as it has brown spots."},
  {q:"Pale",cause:"Not enough heat from above.",fix:"Use the top rack, or finish under the broiler for 30 seconds."},
  {q:"No time to rise",cause:"Yeast needs 1 to 2 hours.",fix:"Make the quick version.",apply:{l:"Switch to Quick no-yeast",style:"quick"}}],
 "cream-puffs":[
  {q:"Flat, didn't puff",cause:"Too much egg, or the paste wasn't cooked dry enough.",fix:"Cook the paste until it films the pan, and stop adding egg when it falls in a thick V."},
  {q:"Collapsed after baking",cause:"Underbaked.",fix:"Bake until deep golden and firm, then dry them in the turned-off oven."},
  {q:"Soggy shells",cause:"Filled too early or not dried.",fix:"Poke a steam hole, dry them, and fill close to serving.",apply:{l:"Switch to Extra crisp",style:"crisp"}},
  {q:"Lopsided and cracked",cause:"Uneven piping.",fix:"A craquelin lid makes them rise round.",apply:{l:"Switch to Craquelin-topped",style:"craquelin"}}],
 brioche:[
  {q:"Butter leaking, greasy dough",cause:"The butter went in too early or too warm, or the dough got hot.",fix:"Knead the gluten first, add cool, soft butter slowly, and chill the dough if it feels greasy."},
  {q:"Dense loaf",cause:"Underproofed: rich dough rises slowly.",fix:"Wait until it domes 1 in above the rim and jiggles."},
  {q:"Dark crust, raw middle",cause:"Browns fast from eggs and sugar.",fix:"Lay a sheet of foil loosely over the top after 20 minutes and bake to 190°F (88°C) inside."},
  {q:"No time for overnight",cause:"The classic needs a cold rest.",fix:"Make the same-day loaf.",apply:{l:"Switch to Same-day sandwich",style:"sameday"}}]});

R["dutch-baby"].timeline=[[0,null,"Batter hits the pan","Cool batter meets foaming butter in a very hot skillet."],[.2,150,"Bottom sets","The bottom sets on the hot iron."],[.45,212,"The climb","Steam lifts the sides up the pan."],[.75,180,"Walls set","Egg proteins set the tall sides."],[1,null,"Deep golden","Puffed and browned, with no liquid in the middle."],[1.1,null,"The sigh","It deflates as it cools. Serve right away."]];
R.granola.timeline=[[0,null,"Into a low oven","Coated oats spread on the sheet."],[.3,212,"Moisture bakes out","Water in the syrup evaporates."],[.6,250,"Toasting","Oats and nuts turn golden."],[.9,300,"Sugar sets","The syrup thickens into glue."],[1,null,"Deep golden","Still soft while hot."],[1.5,null,"Crisps as it cools","Cool completely before breaking up."]];
R.naan.timeline=[[0,null,"Onto the hot steel","Soft dough meets stored heat."],[.3,212,"Balloons","Steam puffs big pockets."],[.6,190,"Sets","The crumb sets in a minute or two."],[.9,null,"Brown spots","The bubbles brown and blister."],[1,null,"Out and buttered","Brush with butter while hot."],[1.1,null,"Wrap","A towel keeps them soft."]];
R["cream-puffs"].timeline=[[0,null,"Into a hot oven","Mounds of glossy egg paste."],[.25,212,"The puff","Water flashes to steam and hollows the middle."],[.55,180,"Shell sets","Egg and cooked flour set the walls. Don't open the door."],[.8,null,"Browning","The shells turn golden and firm."],[1,null,"Deep golden","Firm and light; pale ones collapse."],[1.3,null,"Dry out","Poke a hole and dry them in the cooling oven."]];
R.brioche.timeline=[[0,null,"Into the oven","Egg-washed domes, well proofed."],[.2,140,"Oven spring","The yeast's last burst lifts the domes."],[.5,170,"Crumb sets","Egg proteins set the feathery crumb."],[.7,null,"Browning","The egg wash darkens fast. Tent if needed."],[1,190,"Done","190°F (88°C) in the center."],[1.3,null,"Cool","At least an hour before slicing."]];
}


/* ===================== Pumpkin bread, plus ingredients for the copycat favorites (lib/copycat.js) ===================== */
function batch4({R,ING,AX,FIX}){
Object.assign(ING,{
 tpep:{n:'Pumpkin seeds (pepitas), for the top',cup:130,top:1},
 garlicp:{n:'Garlic powder',tsp:3.1},
 gbrush:{n:'Butter, melted, for the garlic butter',cup:227,top:1,al:'milk'},
 tgarlic:{n:'Garlic powder, for the garlic butter',tsp:3.1,top:1},
 parsley:{n:'Dried parsley, for the garlic butter',tsp:.5,top:1},
 gsalt:{n:'Garlic salt, for sprinkling',tsp:5,top:1},
 hbsoft:{n:'Butter, softened, for the cinnamon honey butter',cup:227,stick:1,top:1,al:'milk'},
 hbpsugar:{n:'Powdered sugar, for the cinnamon honey butter',cup:120,top:1},
 hbhoney:{n:'Honey, for the cinnamon honey butter',cup:340,top:1},
 hbcin:{n:'Ground cinnamon, for the cinnamon honey butter',tsp:2.6,top:1},
 pjuice:{n:'Pineapple juice, at room temperature',cup:250},
 wsoda:{n:'Baking soda, for the dip (in 4 cups / 1 L warm water)',fixed:'¼ cup',fixedM:'¼ cup · 60 g',top:1},
 panoil:{n:'Neutral oil, for the pan',cup:218,top:1},
 stsour:{n:'Sour cream, for the topping',cup:230,top:1,al:'milk'},
 stsugar:{n:'Granulated sugar, for the topping',cup:200,top:1},
 tsprink:{n:'Rainbow sprinkles, for the tops',fixed:'For the tops',top:1},
 tnuts:{n:'Walnuts, chopped, for the top',cup:120,top:1,al:'tree nuts'},
 vpaste:{n:'Vanilla bean paste (or the seeds of 1 vanilla bean)',tsp:6},
 vgsugar:{n:'Powdered sugar, for the glaze',cup:120,top:1},
 vgmilk:{n:'Milk, for the glaze',cup:240,top:1,al:'milk'},
 vgpaste:{n:'Vanilla bean paste, for the glaze',tsp:6,top:1},
 ccfill:{n:'Cream cheese, softened, for the filling',cup:232,top:1,al:'milk'},
 ccwhite:{n:'Granulated sugar, for the filling',cup:200,top:1},
 ccstarch:{n:'Cornstarch, for the filling',tsp:2.7,top:1},
 tberries:{n:'Blueberries, fresh or frozen, for the tops',cup:150,top:1},
 cupbutter:{n:'Butter, softened, for the muffin cups',cup:227,top:1,al:'milk'},
 cupsugar:{n:'Granulated sugar, for the muffin cups',cup:200,top:1}});

const pbSteps=(wet,why,powder)=>c=>[["Prep","Heat the oven to "+c.temp+". Grease your pan and line it with a parchment sling, with the paper hanging over two sides so you can lift it out."],
  ["Mix wet",wet(c),why],
  ["Mix dry","Whisk the flour, baking soda"+(powder?", baking powder":"")+", salt and spices in another bowl."],
  ["Combine","Fold the dry ingredients into the wet until no streaks of flour remain"+(c.mixKey==="choc"?", then fold in the chocolate chips":c.mixKey==="pecan"?", then fold in the pecans":"")+"."],
  ["Bake","Scrape into the pan"+(c.mixKey==="pep"?", scatter the pepitas over the top,":"")+" and bake "+c.bake+", until a toothpick from the center comes out clean or with a few moist crumbs.","Lay a sheet of foil loosely over the top after 40 minutes if the top is getting dark."],
  ["Cool","Cool 15 minutes in the pan, then lift out onto a wire rack and cool completely, about 2 hours, before slicing."+c.top,"Pumpkin bread slices more cleanly, and tastes spicier, the next day."]];

R["pumpkin-bread"]={n:"Pumpkin bread",full:"pumpkin bread",hero:"#B45A1E",isNew:1,
 lede:"Pumpkin bread is a quick bread: no yeast, just baking soda, warm spices and a whole lot of pumpkin purée. Melted butter and brown sugar make a tender, caramel-edged loaf; oil makes it moist for days.",
 batch:"pan",unit:"slices",cap:"One loaf, side view",
 pans:{l95:{l:"9×5 in loaf",s:"23×13 cm",a:64,sq:10},l85:{l:"8½×4½ in loaf",s:"22×11 cm",a:56,sq:9,dt:5},mini:{l:"4 mini loaves",s:"14×8 cm each, for gifts",a:72,sq:16,dt:-25}},
 mixL:"Mix-in",mix:{plain:{l:"Classic"},choc:{l:"Chocolate chip",add:{chips:120},c:"#2a160d"},pecan:{l:"Pecan",add:{pecans:60}},pep:{l:"Pepita top",add:{tpep:30}}},
 extras:{glaze:{l:"Cinnamon glaze",add:{powdered:90,fmilk:20,cinnamon:.25},step:" Whisk the powdered sugar and cinnamon with the frosting milk until thick, and drizzle over the cooled loaf."}},
 notes:{pumpkin:"canned, not pumpkin pie filling"},
 cmpRows:["Fat","Sugar","Pumpkin","Lift","Oven","Crumb"],
 cast:[["Pumpkin purée","The body","Canned pumpkin is cooked, strained squash. It adds moisture, color and a gentle earthy sweetness. Pie filling is already sweetened and spiced, so don't swap it in."],["Spices","The warmth","Cinnamon leads; nutmeg, ginger and a pinch of cloves round it out. Fresh spices make a big difference."],["Baking soda","The lift","Reacts with the acid in the pumpkin and brown sugar so the loaf rises and browns."],["Fat","The tenderness","Butter for flavor, oil for a crumb that stays moist for days."],["Eggs","The structure","They set the crumb around all that wet pumpkin."]],
 oven:{melt:"The batter loosens as it warms in the deep pan.",set:"The egg sets the crumb from the edges inwards. The middle is last.",starch:"Starch sets the loaf and the top cracks down the center.",steam:"Pumpkin's water turns to steam and keeps the crumb moist.",maillard:"The crust browns deeply, helped by the sugars in the pumpkin.",caramel:"The edges caramelize slightly, especially with brown sugar."},
 hw:[["A metal loaf pan","Light metal bakes evenly. Glass or dark pans brown the outside before the middle is done."],["A parchment sling","Lets you lift a tender loaf straight out without breaking it."],["A toothpick or skewer","Comes out clean or with a few moist crumbs when it's done."]],
 myth:["Fresh pumpkin is better than canned","Usually not","Canned purée is made from dense, sweet varieties and has a steady water content. Fresh carving pumpkins are watery and bland, so the loaf can turn out gummy."],
 begin:"Check the can says pumpkin purée, not pumpkin pie filling. Filling is already sweetened and spiced, and throws off the whole recipe.",
 styles:{
 classic:{t:"Classic",d:"Tender, buttery, warmly spiced",sub:"Tender and buttery, with brown sugar and warm spice",temp:350,bake:[60,70],chill:0,bstate:"melted",bn:"melted and cooled",easy:1,
  ing:{flour:250,soda:1,powder:.5,salt:.75,cinnamon:1.5,nutmeg:.5,ginger:.5,cloves:.25,butter:113,brown:150,white:100,egg:2,pumpkin:270,water:60,vanilla:1},
  look:{c1:"#c8742e",c2:"#e29a52"},
  why:[["Melted butter","Buttery flavor and a tender, close crumb."],["Brown sugar","Molasses deepens the spice and helps the crust caramelize."],["A little baking powder","A gentle extra lift for a rounded top."],["Two eggs","Enough structure to hold a whole lot of pumpkin."]],
  cmp:["Melted butter","Brown + white","270 g","Soda + powder","350°F","Tender"],
  steps:pbSteps(c=>"Whisk the melted "+c.fat+" with both sugars, then whisk in the "+c.egg+", pumpkin, water and vanilla until smooth.",undefined,1)},
 moist:{t:"Extra moist",d:"Rich, dense, keeps for days",sub:"Rich and moist, the coffeehouse style",temp:350,bake:[55,65],chill:0,bstate:"oil",
  ing:{flour:250,soda:1,salt:.75,cinnamon:2,nutmeg:.5,ginger:.5,cloves:.25,oil:120,white:250,egg:2,pumpkin:340,water:60,vanilla:1},
  look:{c1:"#b9662a",c2:"#d98a44"},
  why:[["Oil","Stays liquid at room temperature, so the loaf stays moist for days."],["A splash of water","Loosens the thick batter so the deep loaf bakes evenly."],["All white sugar","A cleaner, sweeter pumpkin flavor, like the coffeehouse loaf."],["More pumpkin","Extra purée makes a deeper orange, denser crumb."]],
  cmp:["Oil","All white","340 g","Soda","350°F","Moist, dense"],
  steps:pbSteps(c=>"Whisk the "+c.oil+", sugar, "+c.egg+", pumpkin, water and vanilla until smooth.","Oil batters need no mixer, just a whisk.")}}};
Object.assign(AX,{"pumpkin-bread":{a:["Crumb","Tender","In between","Moist"],b:["Richness","Light","Classic","Rich"],pos:{classic:[.3,.35],moist:[1,1]},
 presets:[["Classic","classic"],["Our pick","",[.65,.65],"Moist, still tender"],["Extra moist","moist"]]}});
FIX["pumpkin-bread"]=[
 {q:"Raw, sunken middle",cause:"Underbaked: the center of a deep, wet loaf is the last to set.",fix:"Bake until a toothpick has only moist crumbs, about 200°F (93°C) in the middle, and cover loosely with foil if the top darkens first."},
 {q:"Gummy, dense streak",cause:"Too much pumpkin for the flour, or fresh pumpkin with extra water.",fix:"Weigh the pumpkin and flour, and use canned purée."},
 {q:"Dry and crumbly",cause:"Overbaked, or flour scooped instead of spooned.",fix:"Weigh the flour and pull it at moist crumbs.",apply:{l:"Switch to Extra moist",style:"moist"}},
 {q:"Bland, not spiced enough",cause:"Old spices lose their aroma.",fix:"Use spices opened in the last year, and add a pinch more cinnamon."}];
R["pumpkin-bread"].timeline=[[0,null,"Into the oven","Thick, orange batter in a deep pan."],[.3,92,"Lift begins","Baking soda reacts with the pumpkin and sugar; the batter rises."],[.55,150,"Crumb sets","The egg sets the crumb from the edges inwards."],[.75,null,"The crack","The top splits along the middle as the center rises."],[1,200,"Done","About 200°F (93°C) in the middle: a toothpick has a few moist crumbs."],[1.2,null,"Cool before slicing","The crumb finishes setting as it cools."]];
}
