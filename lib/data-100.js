// Library expansion to 100 recipes (Dec 2026). Called once from the end of data.js after addMore, with its
// tables, so nothing here imports data.js. Same recipe shape as data.js and data-more.js.
/* eslint-disable */
export function addHundred(T){batchA(T);batchB(T);batchC(T);batchD(T);batchE(T);}

const LOAF={l95:{l:"9×5 in loaf",s:"23×13 cm",a:64,sq:10},l85:{l:"8½×4½ in loaf",s:"22×11 cm",a:56,sq:9,dt:5},mini:{l:"4 mini loaves",s:"14×8 cm each, for gifts",a:72,sq:16,dt:-25}};
const SQ={p8:{l:'8×8 in',s:'20 cm square',a:64,sq:16},p9:{l:'9×9 in',s:'23 cm square',a:81,sq:16,dt:3},p913:{l:'9×13 in',s:'23×33 cm',a:117,sq:24,dt:5}};
const CAKE_PANS={r8:{l:"Two 8 in rounds",s:"20 cm",a:100,sq:12},r9:{l:"Two 9 in rounds",s:"23 cm",a:127,sq:14},p913:{l:"9×13 in sheet",s:"23×33 cm",a:117,sq:15,dt:6}};
const PIE_PANS={p9:{l:'9 in pie plate',s:'23 cm, standard',a:64,sq:8},p9d:{l:'9 in deep-dish',s:'23 cm, deep',a:80,sq:8,dt:8},p10:{l:'10 in pie plate',s:'25 cm',a:80,sq:10,dt:5}};
const DISH={d8:{l:"8×8 in dish",s:"20 cm square",a:64,sq:6},sk10:{l:"10 in skillet or pie dish",s:"25 cm round",a:78,sq:8,dt:3},d913:{l:"9×13 in dish",s:"23×33 cm",a:117,sq:12,dt:8}};
const PIE_HW=[["A glass pie plate","You can see the bottom crust brown, so you know it's done."],["A rolling pin","A straight French pin rolls an even crust."],["Pie weights or dried beans","Hold the crust in shape while it blind-bakes."]];
const CRUST2={flour:320,butter:226,salt:1,icewater:120};

function batchA({R,ING,AX,FIX}){
Object.assign(ING,{
 zucchini:{n:'Zucchini, coarsely grated and lightly squeezed (no need to peel)',cup:125,cnt:[200,'medium zucchini','medium zucchini']},
 beer:{n:'Beer, a lager or amber ale (contains gluten)',cup:237,al:'wheat'},
 caraway:{n:'Caraway seeds',tsp:2.1},
 redcolor:{n:'Red food coloring (liquid; or ½ to 1 tsp gel)',tsp:5},
 smilk:{n:'Sweetened condensed milk (a 14 oz / 396 g can is about 1¼ cups)',cup:306,al:'milk'},
 kljuice:{n:'Key lime juice, fresh or bottled (or regular lime juice)',cup:240},
 limezest:{n:'Lime zest',tsp:2},
 cherries:{n:'Pitted cherries, fresh or frozen (don\'t thaw)',cup:155},
 dapple:{n:'Apple, peeled and diced',cup:125},
 lattice:{n:'Coarse or granulated sugar, for the lattice',tsp:4.2,top:1}});

/* ===================== Zucchini bread ===================== */
const zbSteps=wet=>c=>[["Prep","Heat the oven to "+c.temp+". Grease your pan and line it with a parchment sling, with the paper hanging over two sides so you can lift it out."],
 ["Zucchini","Grate the zucchini on the large holes of a box grater, then squeeze it lightly in a clean towel, just enough that it stops dripping.","Squeeze too hard and the loaf turns dry; don't squeeze at all and the middle stays gummy."],
 ["Mix wet",wet(c)],
 ["Mix dry","Whisk the flour, baking soda, baking powder, salt and spices in another bowl."],
 ["Combine","Fold the dry ingredients into the wet until a few streaks of flour remain, then fold in the zucchini until no flour shows."+c.mixIn],
 ["Bake","Scrape into the pan and bake "+c.bake+", until the top is domed and golden and a toothpick from the center comes out with a few moist crumbs.","Lay a sheet of foil loosely over the top after 40 minutes if the top is getting dark."],
 ["Cool","Cool 15 minutes in the pan, then lift out onto a wire rack and cool completely, about 2 hours, before slicing."+c.top]];
R["zucchini-bread"]={n:"Zucchini bread",full:"zucchini bread",hero:"#5E8C31",isNew:1,
 lede:"Zucchini bread is a spiced quick bread that uses a garden glut. The zucchini melts into the crumb and keeps it moist without tasting of vegetable. Oil makes it tender for days; a lighter version swaps in whole wheat and yogurt.",
 batch:"pan",unit:"slices",cap:"One loaf, side view",pans:LOAF,
 mixL:"Mix-in",mix:{plain:{l:"Classic"},nuts:{l:"Walnut",add:{nuts:80},fold:"Fold in the walnuts with the zucchini."},choc:{l:"Chocolate chip",add:{chips:120},c:"#2a160d",fold:"Fold in the chocolate chips with the zucchini."},raisins:{l:"Raisin",add:{raisins:100},fold:"Fold in the raisins with the zucchini."}},
 extras:{coarse:{l:"Crunchy sugar top",add:{coarse:2},step:""}},
 cmpRows:["Fat","Sugar","Flour","Liquid","Oven","Crumb"],
 cast:[["Zucchini","The moisture","Mostly water, so it keeps the loaf moist. Grate it coarsely and squeeze just lightly."],["Oil","The tenderness","Stays liquid at room temperature, so the loaf stays soft for days."],["Cinnamon","The warmth","Zucchini is mild, so the spice carries the flavor. A little nutmeg rounds it out."],["Baking soda","The lift","Reacts with the brown sugar's acid to lift and brown the loaf."],["Brown sugar","The depth","Molasses adds caramel flavor and holds moisture."],["Eggs","The structure","They set the crumb around all that wet zucchini."]],
 oven:{melt:"The batter loosens as it warms in the deep pan.",set:"The egg sets the crumb from the edges inwards. The middle is last.",starch:"Starch sets the loaf and the top cracks along the middle.",steam:"The zucchini releases water as steam and keeps the crumb moist.",maillard:"The crust browns to a deep golden.",caramel:"The edges caramelize slightly where the brown sugar meets the pan."},
 hw:[["A metal loaf pan","Light metal bakes evenly. Glass or dark pans brown the outside before the middle is done."],["A box grater","The large holes give shreds that melt into the crumb."],["A toothpick or skewer","Comes out with a few moist crumbs when it's done."]],
 myth:["You have to squeeze zucchini bone-dry","Myth","Zucchini's water is part of the recipe. Wring it dry and the loaf is crumbly; squeeze just until it stops dripping."],
 begin:"Measure the zucchini after grating and a light squeeze. A medium zucchini gives about 1½ cups.",
 styles:{
 classic:{t:"Classic",d:"Moist, tender, cinnamon-spiced",sub:"Moist and tender, with oil, brown sugar and cinnamon",temp:350,bake:[55,65],chill:0,bstate:"oil",easy:1,
  ing:{flour:250,soda:1,powder:.5,salt:.75,cinnamon:1.5,nutmeg:.25,oil:120,white:130,brown:100,egg:2,vanilla:2,zucchini:250},
  look:{c1:"#a8692f",c2:"#d9a05a",dome:1},
  why:[["Oil","Moist and tender for days."],["White and brown sugar","Sweetness plus a little caramel depth."],["Lightly squeezed zucchini","Enough water to keep the loaf moist without making it gummy."],["Two eggs","Structure to hold all that zucchini."]],
  cmp:["Oil","White + brown","All-purpose","Zucchini","350°F","Moist, tender"],
  steps:zbSteps(c=>"Whisk the "+c.oil+", both sugars, "+c.egg+" and vanilla until smooth and glossy.")},
 light:{t:"Lighter wheat",d:"Hearty, less sweet, still moist",sub:"Half whole wheat, less oil and sugar, with yogurt for moisture",temp:350,bake:[55,65],chill:0,bstate:"oil",
  ing:{flour:125,ww:125,soda:1,powder:.5,salt:.75,cinnamon:1.5,nutmeg:.25,oil:60,yogurt:60,brown:150,egg:2,vanilla:2,zucchini:250},
  look:{c1:"#8f5a2a",c2:"#c98a45",dome:1},
  why:[["Half whole wheat","Nutty flavor and more fiber, with enough white flour to stay tender."],["Yogurt for half the oil","Moisture and a little tang with less fat."],["Less sugar","Lightly sweet, good for breakfast."],["Same bake","The batter is just as wet, so it bakes the same."]],
  cmp:["Oil + yogurt","Brown","Half whole wheat","Zucchini + yogurt","350°F","Hearty, moist"],
  steps:zbSteps(c=>"Whisk the "+c.oil+", yogurt, brown sugar, "+c.egg+" and vanilla until smooth.")}}};
AX["zucchini-bread"]={a:["Flour","White","Half and half","Whole wheat"],b:["Sweetness","Light","Medium","Sweet"],pos:{classic:[0,1],light:[1,.2]},
 presets:[["Classic","classic"],["Our pick","",[.35,.7],"Mostly classic, a little wheat"],["Lighter wheat","light"]]};
FIX["zucchini-bread"]=[
 {q:"Gummy, wet middle",cause:"Zucchini not squeezed at all, or underbaked.",fix:"Squeeze until it stops dripping and bake until a toothpick has only moist crumbs, about 200°F (93°C) in the middle."},
 {q:"Dry and crumbly",cause:"Zucchini squeezed bone-dry, or flour scooped instead of spooned.",fix:"Squeeze lightly and weigh the flour.",apply:{l:"Switch to Classic",style:"classic"}},
 {q:"Sank in the middle",cause:"Underbaked, or old baking soda.",fix:"Check the soda is fresh and bake until the center springs back."},
 {q:"Green streaks",cause:"That's just the zucchini skin.",fix:"Peel it if you'd rather not see it. The taste is the same."}];
R["zucchini-bread"].timeline=[[0,null,"Into the oven","Thick, speckled batter in a deep pan."],[.3,92,"Lift begins","Baking soda reacts and the batter rises."],[.55,150,"Crumb sets","The egg sets the crumb from the edges inwards."],[.75,null,"The crack","The top splits along the middle as the center rises."],[1,200,"Done","About 200°F (93°C) in the middle: a toothpick has a few moist crumbs."],[1.2,null,"Cool before slicing","The crumb finishes setting as it cools."]];

/* ===================== Beer bread ===================== */
R["beer-bread"]={n:"Beer bread",full:"beer bread",hero:"#B7842F",isNew:1,nosw:["gf"],
 lede:"Beer bread is the easiest bread there is: no yeast, no kneading, one bowl. Baking powder does the lifting, the beer adds a malty, yeasty flavor, and butter poured over the top bakes into a crisp, golden crust.",
 batch:"pan",unit:"slices",cap:"One loaf, side view",pans:LOAF,
 notes:{beer:"beer is made with barley and often wheat, so this bread is never gluten-free"},
 mixL:"Flavor",mix:{plain:{l:"Classic"},cheddar:{l:"Cheddar and chive",add:{cheddar:100,chives:6},fold:"Stir the cheddar and chives into the flour mixture before the beer."},herb:{l:"Garlic herb",add:{herbs:2},fold:"Stir the garlic powder and oregano into the flour mixture."}},
 extras:{},
 cmpRows:["Flour","Sugar","Butter","Beer","Oven","Crust"],
 cast:[["Beer","The flavor and liquid","Brings malt and a yeasty, bread-like taste with no yeast. A lager is mild; an amber ale tastes richer. Skip very hoppy IPAs: the bitterness gets stronger in the oven."],["Baking powder","The lift","Does all the rising. The beer's bubbles help a little too."],["Sugar or honey","The balance","Takes the edge off the beer's bitterness and helps the crust brown."],["Butter on top","The crust","Poured over the batter, it soaks into the top and fries it crisp and golden."],["All-purpose flour","The body","Spoon and level it. Scooped flour makes a dense, dry loaf."]],
 oven:{melt:"The butter on top melts down into the batter.",set:"The batter sets from the edges inwards.",starch:"Starch sets the crumb. The middle is last.",steam:"Steam and baking powder lift the loaf.",maillard:"The buttery top turns deep golden and crisp.",caramel:"The edges caramelize where the butter pools."},
 hw:[["A metal loaf pan","Light metal bakes evenly."],["A large bowl and spatula","One bowl, no mixer."],["A toothpick or skewer","Comes out clean from the center when it's done."]],
 myth:["The alcohol all bakes off","Mostly, not all","Most of it evaporates in an hour of baking, but traces can stay. Use a non-alcoholic beer if that matters to you; the bread works the same."],
 begin:"Use room-temperature beer, and don't overmix: stir just until no flour shows.",
 styles:{
 classic:{t:"Buttery crust",d:"Crisp, golden, butter-topped",sub:"The classic: butter poured on top for a crisp, golden crust",temp:375,bake:[50,60],chill:0,bstate:"melted",bn:"melted",easy:1,prep:10,
  ing:{flour:375,powder:3,salt:1,white:50,beer:355,butter:113},
  look:{c1:"#c08236",c2:"#ecc98e",dome:2},
  why:[["Baking powder","All the lift, no waiting."],["A little sugar","Balances the beer and browns the crust."],["Butter poured over","Soaks into the top and fries it crisp."],["375°F","Hot enough for a golden crust, gentle enough to bake through."]],
  cmp:["All-purpose","Sugar","Poured on top","12 oz","375°F","Crisp, buttery"],
  steps:c=>[["Prep","Heat the oven to "+c.temp+" and grease your loaf pan."],
   ["Mix dry","Whisk the flour, baking powder, salt and sugar in a large bowl."+c.mixIn],
   ["Add the beer","Pour in the beer and stir just until no dry flour remains. The batter is thick and lumpy."],
   ["Top","Scrape into the pan and pour the melted "+c.fat+" evenly over the top."],
   ["Bake","Bake "+c.bake+", until deep golden and a toothpick from the center comes out clean."],
   ["Cool","Cool 10 minutes in the pan, then turn out onto a rack. Slice warm or cool."+c.top]]},
 wheat:{t:"Honey wheat",d:"Nutty, hearty, lightly sweet",sub:"Part whole wheat with honey, and butter mixed into the batter",temp:375,bake:[45,55],chill:0,bstate:"melted",bn:"melted",prep:10,
  ing:{flour:250,ww:125,powder:3,salt:1,honey:60,beer:355,butter:56},
  look:{c1:"#9a6230",c2:"#d9ae74",dome:2},
  why:[["Whole wheat","Nutty, hearty flavor."],["Honey","Gentle sweetness that suits the malt."],["Butter in the batter","A softer crust and a richer crumb."],["Shorter bake","Less butter on top, so it browns sooner."]],
  cmp:["Part whole wheat","Honey","In the batter","12 oz","375°F","Soft, hearty"],
  steps:c=>[["Prep","Heat the oven to "+c.temp+" and grease your loaf pan."],
   ["Mix dry","Whisk both flours, the baking powder and salt in a large bowl."+c.mixIn],
   ["Add the beer","Stir the honey into the beer, then pour it in with half the melted "+c.fat+". Stir just until no dry flour remains."],
   ["Top","Scrape into the pan and brush the rest of the "+c.fat+" over the top."],
   ["Bake","Bake "+c.bake+", until golden brown and a toothpick from the center comes out clean."],
   ["Cool","Cool 10 minutes in the pan, then turn out onto a rack."+c.top]]}}};
AX["beer-bread"]={a:["Flour","White","Part wheat","Wheat"],b:["Crust","Soft","Golden","Crisp"],pos:{classic:[0,1],wheat:[1,.3]},
 presets:[["Buttery crust","classic"],["Our pick","",[.3,.8],"Crisp top, a little wheat"],["Honey wheat","wheat"]]};
FIX["beer-bread"]=[
 {q:"Dense and gummy",cause:"Overmixed, or flour scooped instead of spooned.",fix:"Spoon and level the flour, and stir only until no dry flour shows."},
 {q:"Bitter",cause:"A very hoppy beer, like an IPA.",fix:"Use a lager, wheat beer or amber ale."},
 {q:"Pale, soft top",cause:"Not enough butter on top, or the oven runs cool.",fix:"Pour all the butter evenly over the batter.",apply:{l:"Switch to Buttery crust",style:"classic"}},
 {q:"Raw in the middle",cause:"Underbaked, or a smaller, deeper pan.",fix:"Bake until a toothpick comes out clean, about 200°F (93°C) in the middle."}];
R["beer-bread"].timeline=[[0,null,"Into the oven","A thick batter with butter pooled on top."],[.25,null,"Butter soaks in","The butter melts into the top of the batter."],[.4,140,"Rise","Baking powder lifts the loaf."],[.7,180,"Crust forms","The buttery top fries crisp and golden."],[1,200,"Done","About 200°F (93°C) in the middle; a toothpick comes out clean."]];

/* ===================== Irish soda bread ===================== */
const isSteps=(mix,shape)=>c=>[["Heat the oven","Heat the oven to "+c.temp+" and line a baking sheet with parchment (or lightly flour a cast-iron skillet)."],
 ["Mix dry",mix(c)],
 ["Add the buttermilk","Make a well, pour in the buttermilk and stir with a fork or your hand just until a shaggy, sticky dough forms."+c.mixIn,"Soda starts working the moment it meets the buttermilk, so move quickly and don't knead."],
 ["Shape",shape],
 ["Bake","Bake "+c.bake+", until deep golden, the cross has opened, and the bottom sounds hollow when tapped, about 200°F (93°C) inside.","A hollow knock means the middle has dried out enough to slice."],
 ["Cool","Cool on a wire rack at least 30 minutes before slicing: wrap it in a clean towel for a soft crust, or leave it uncovered for a crisp one."+c.top]];
R["irish-soda-bread"]={n:"Irish soda bread",full:"Irish soda bread",hero:"#3F7A3A",isNew:1,
 lede:"Soda bread is rising without yeast: baking soda meets acidic buttermilk and lifts the dough in the oven, so a loaf takes under an hour. The traditional version is just four ingredients and a crisp crust; the American style adds butter, sugar, an egg and raisins.",
 batch:"pan",unit:"slices",cap:"One round loaf, side view",pans:{round:{l:"One round loaf",s:"on a sheet or in a skillet",a:64,sq:10},two:{l:"Two small rounds",s:"on one sheet",a:64,sq:12,dt:-8},big:{l:"One large round",s:"1½ times the dough",a:96,sq:14,dt:8}},
 mixL:"Add-ins",mix:{plain:{l:"Plain"},raisins:{l:"Raisins",add:{raisins:120},fold:"Scatter the raisins in as you stir."},caraway:{l:"Caraway",add:{caraway:2},fold:"Stir the caraway seeds into the flour first."},both:{l:"Raisins and caraway",add:{raisins:120,caraway:2},fold:"Stir the caraway into the flour first and scatter in the raisins as you stir."}},
 extras:{},
 cmpRows:["Flour","Fat","Sugar","Egg","Oven","Crumb"],
 cast:[["Buttermilk","The acid","Its acid sets off the baking soda. Plain milk won't work unless soured."],["Baking soda","The lift","Reacts with the buttermilk and makes the bubbles. Too much tastes soapy."],["Flour","The body","Irish flour is soft and low in protein. All-purpose works well."],["The cross","The vent","A deep cross lets the thick middle bake through. Folklore says it lets the fairies out."],["Butter and sugar","The American touch","Make it richer, softer and a little sweet, closer to a scone."]],
 oven:{melt:"In the American style the butter melts and tenderizes the crumb.",set:"The outside sets into a crust while the middle is still rising.",starch:"Starch sets the crumb. The center, under the cross, is last.",steam:"Soda gas and steam push the cross open.",maillard:"The crust browns deeply; flour on top stays pale and rustic.",caramel:"Only on the bottom, where it touches the hot pan."},
 hw:[["A cast-iron skillet or baking sheet","Cast iron gives the crispest bottom."],["A sharp serrated knife","Cuts a deep, clean cross."],["An instant-read thermometer","About 200°F (93°C) in the middle means it's done."]],
 myth:["Soda bread needs kneading","Myth","Kneading builds gluten and makes it tough, and the soda gas escapes while you work. Stir it just until it holds together and get it in the oven."],
 begin:"Have the oven hot before you add the buttermilk: the soda starts working right away.",
 styles:{
 trad:{t:"Traditional",d:"Crusty, plain, rustic",sub:"Four ingredients: flour, soda, salt and buttermilk",temp:425,bake:[35,45],chill:0,bstate:"cold",easy:1,prep:10,
  ing:{flour:500,soda:1,salt:1,buttermilk:420},
  look:{c1:"#c98a45",c2:"#f3e2bd",h:110,w:270,round:1},
  why:[["Just four ingredients","A plain, crusty loaf for butter and soup."],["No fat or sugar","A lean crumb and a hard crust."],["A hot oven","Sets the crust fast and opens the cross."],["A deep cross","Lets the heat into the thick center."]],
  cmp:["All-purpose","None","None","None","425°F","Plain, crusty"],
  steps:isSteps(c=>"Whisk the flour, baking soda and salt in a large bowl.","Turn onto a floured counter and shape into a round about 2 in (5 cm) tall with floured hands, without kneading. Set it on the sheet and cut a deep cross, about 1 in (2.5 cm) deep, right to the edges.")},
 american:{t:"American-style",d:"Tender, buttery, a little sweet",sub:"Richer and softer, with butter, sugar and an egg",temp:400,bake:[40,50],chill:0,bstate:"cold",bn:"cold, cut into cubes",prep:15,
  ing:{flour:500,white:50,soda:1,powder:1,salt:1,butter:56,egg:1,buttermilk:360},
  look:{c1:"#d39a52",c2:"#f6e2bd",h:120,w:260,round:1},
  why:[["Butter rubbed in","A tender, scone-like crumb."],["Sugar","A little sweetness and a browner crust."],["An egg","Richer and softer."],["A lower oven","The sugar and butter brown faster."]],
  cmp:["All-purpose","Butter","A little","1","400°F","Tender, cakey"],
  steps:isSteps(c=>"Whisk the flour, sugar, baking soda, baking powder and salt. Rub in the cold "+c.fat+" with your fingertips until it looks like coarse crumbs. Whisk the "+c.egg+" into the buttermilk.","Turn onto a floured counter and pat into a round about 2 in (5 cm) tall without kneading. Set it on the sheet, cut a deep cross and brush the top with a little buttermilk.")}}};
AX["irish-soda-bread"]={a:["Richness","Plain","In between","Rich"],b:["Crust","Crisp","Medium","Soft"],pos:{trad:[0,0],american:[1,1]},
 presets:[["Traditional","trad"],["Our pick","",[.3,.3],"Mostly traditional, a touch richer"],["American-style","american"]]};
FIX["irish-soda-bread"]=[
 {q:"Raw, gummy middle",cause:"Underbaked, or the cross too shallow.",fix:"Cut the cross 1 in (2.5 cm) deep and bake to about 200°F (93°C) inside."},
 {q:"Flat and dense",cause:"The dough sat too long before baking, or it was kneaded.",fix:"Mix with the oven already hot, stir briefly and bake right away."},
 {q:"Soapy, metallic taste",cause:"Too much baking soda, or not enough buttermilk acid.",fix:"Measure the soda exactly and use real buttermilk."},
 {q:"Hard, thick crust",cause:"That's the traditional loaf.",fix:"Wrap it in a towel as it cools for a softer crust.",apply:{l:"Switch to American-style",style:"american"}}];
R["irish-soda-bread"].timeline=[[0,null,"Into the oven","A shaggy round with a deep cross."],[.2,null,"The cross opens","Soda gas and steam push the four quarters apart."],[.5,170,"Crust sets","The outside hardens while the middle rises."],[.8,null,"Browning","The crust turns deep golden."],[1,200,"Done","About 200°F (93°C) inside; the bottom sounds hollow."]];

/* ===================== Magic cookie bars ===================== */
const mbSteps=lay=>c=>[["Prep","Heat the oven to "+c.temp+". Line your pan with a parchment sling, with the paper hanging over two sides so you can lift it out."],
 ["Crust","Stir the graham crumbs into the melted butter and press firmly into the pan."],
 ["Layer",lay(c)],
 ["Bake","Bake "+c.bake+", until the edges are golden brown and bubbling and the coconut on top is toasted.","The condensed milk caramelizes at the edges first. Pull them before the middle browns."],
 ["Cool","Cool completely in the pan on a wire rack, at least 2 hours, then lift out and cut with a sharp knife."+c.top,"Warm bars are gooey and fall apart. Chilled bars cut cleanest."]];
R["magic-bars"]={crust:['graham','crustbutter'],n:"Magic cookie bars",full:"magic cookie bars",hero:"#7A4A26",isNew:1,
 lede:"Magic bars (seven-layer bars) are a graham crust, chocolate chips, coconut and nuts, with sweetened condensed milk poured over the lot. In the oven the condensed milk turns to chewy caramel and glues the layers together. No mixer, no batter.",
 batch:"pan",unit:"bars",cap:"One bar, cut to show the layers",panDef:"p913",baseA:117,pans:{p913:{l:'9×13 in',s:'23×33 cm',a:117,sq:24},p9:{l:'9×9 in',s:'23 cm square',a:81,sq:16},p8:{l:'8×8 in',s:'20 cm square',a:64,sq:16}},
 mixL:"Nuts",mix:{walnut:{l:"Walnuts",add:{nuts:110}},pecan:{l:"Pecans",add:{pecans:110}},none:{l:"No nuts"}},
 extras:{},
 cmpRows:["Crust","Chips","Coconut","Condensed milk","Oven","Bite"],
 cast:[["Sweetened condensed milk","The glue","Milk cooked down with sugar. In the oven it caramelizes and binds everything."],["Graham crust","The base","Buttery and crisp. Press it firmly or it crumbles."],["Chocolate chips","The melt","Semisweet balances all that sugar."],["Coconut","The chew","Toasts golden on top."],["Nuts","The crunch","Walnuts or pecans cut the sweetness."]],
 oven:{melt:"The chips soften and the butter in the crust melts.",set:"The condensed milk thickens and sets the layers together.",starch:"The graham crust crisps.",steam:"Water cooks out of the condensed milk, so it turns chewy.",maillard:"The milk proteins and sugar in the condensed milk brown into caramel.",caramel:"The edges caramelize first. That's the best bit."},
 hw:[["A 9×13 metal pan","Bakes evenly and gives clean corners."],["Parchment","A sling lets you lift the bars out whole."],["A sharp knife","Wipe it between cuts."]],
 myth:["Evaporated milk works too","Myth","Evaporated milk has no added sugar and stays runny. Only sweetened condensed milk caramelizes and sets."],
 begin:"Press the crust down hard with the bottom of a measuring cup so it holds together.",
 styles:{
 classic:{t:"Classic",d:"Chewy, gooey, golden",sub:"Graham, chocolate, coconut and nuts, glued with condensed milk",temp:350,bake:[25,30],chill:0,bstate:"melted",bn:"melted",easy:1,prep:15,
  ing:{graham:150,crustbutter:113,smilk:396,chips:340,shcoconut:120},
  look:{crust:"#b8823f",fill:"#6b3a1c",top:"#f0d9a6",ch:24,fh:40},
  why:[["A full can of condensed milk","Enough to bind every layer."],["Lots of chips","The chocolate layer melts into fudge."],["Coconut on top","Toasts golden."],["350°F","Caramelizes the milk without burning the coconut."]],
  cmp:["Graham","Chocolate","On top","1 can","350°F","Chewy, gooey"],
  steps:mbSteps(c=>"Pour half the condensed milk over the crust. Scatter the chocolate chips"+(c.mixKey==="none"?"":" and nuts")+" evenly, then the coconut, and drizzle the rest of the condensed milk over the top. Press down lightly with a spatula.")},
 crisp:{t:"Crisp & toasty",d:"Thicker crust, less gooey",sub:"A thicker crust and less condensed milk, for a crisper, neater bar",temp:350,bake:[28,32],chill:0,bstate:"melted",bn:"melted",prep:15,
  ing:{graham:200,crustbutter:125,smilk:300,chips:260,shcoconut:120},
  look:{crust:"#b8823f",fill:"#6b3a1c",top:"#e8c98a",ch:32,fh:32},
  why:[["More crust","A sturdier, crunchier base."],["Less condensed milk","Chewier and less sticky."],["Pre-baked crust","Ten minutes on its own keeps it crisp."],["Longer bake","Toasts the coconut deeper."]],
  cmp:["Thick graham","Chocolate","On top","¾ can","350°F","Crisp, chewy"],
  steps:c=>[["Prep","Heat the oven to "+c.temp+". Line your pan with a parchment sling, with the paper hanging over two sides so you can lift it out."],
   ["Crust","Stir the graham crumbs into the melted "+c.fat+", press firmly into the pan and bake 10 minutes."],
   ["Layer","Scatter the chocolate chips"+(c.mixKey==="none"?"":" and nuts")+" over the hot crust, then the coconut, and drizzle the condensed milk evenly over the top."],
   ["Bake","Bake "+c.bake+", until the edges are golden brown and the coconut is toasted."],
   ["Cool","Cool completely in the pan on a wire rack, at least 2 hours, then lift out and cut."+c.top]]}}};
AX["magic-bars"]={a:["Crust","Thin","Medium","Thick"],b:["Texture","Crisp","Chewy","Gooey"],pos:{classic:[0,1],crisp:[1,0]},
 presets:[["Classic","classic"],["Our pick","",[.4,.65],"Gooey, with a little more crunch"],["Crisp & toasty","crisp"]]};
FIX["magic-bars"]=[
 {q:"Crust crumbles apart",cause:"Not pressed firmly, or not enough butter.",fix:"Press hard with a flat-bottomed cup.",apply:{l:"Switch to Crisp & toasty",style:"crisp"}},
 {q:"Too gooey to cut",cause:"Cut while warm.",fix:"Cool completely, then chill 30 minutes before cutting."},
 {q:"Burnt edges, pale middle",cause:"Dark pan or oven too hot.",fix:"Use a light metal pan and check early."},
 {q:"Dry, hard bars",cause:"Overbaked.",fix:"Pull them when the edges are golden; the middle sets as it cools."}];
R["magic-bars"].timeline=[[0,null,"Into the oven","Layers of crumbs, chips, nuts and coconut under condensed milk."],[.3,null,"Melting","The chips soften and the milk loosens."],[.6,null,"Bubbling","The condensed milk bubbles at the edges."],[.85,null,"Caramel","The milk browns and the coconut toasts."],[1,null,"Done","Golden, bubbling edges. They set as they cool."]];

/* ===================== Red velvet cake ===================== */
const rvSteps=mix=>c=>[["Prep","Heat the oven to "+c.temp+". Grease the pans and line the bottoms with parchment."],
 ["Mix dry","Whisk the flour, cocoa, baking soda and salt."],
 mix(c),
 ["Alternate","Add the dry ingredients on low in three parts, alternating with the buttermilk, mixing until just combined."],
 ["Bake","Divide between the pans and bake "+c.bake+", until the tops spring back and a toothpick from the center comes out clean."],
 ["Cool","Cool 10 minutes in the pans, then turn out onto a wire rack and cool completely, about 1 hour, before frosting."+c.top,"Warm cake melts cream cheese frosting."]];
R["red-velvet-cake"]={n:"Red velvet cake",baseA:100,full:"red velvet layer cake",hero:"#A3202A",isNew:1,
 lede:"Red velvet is a buttermilk cake with a whisper of cocoa, a little vinegar and a lot of red. The acid makes the crumb soft and fine, the cocoa adds a faint chocolate note, and cream cheese frosting is the classic partner. Oil keeps it moist; butter makes it richer and more velvety.",
 batch:"pan",unit:"slices",cap:"One slice, cut to show the layers",panDef:"r8",pans:CAKE_PANS,
 mixL:"Color",mix:{red:{l:"Classic red"}},
 extras:{frost:{l:"Cream cheese frosting",add:{creamcheese:226,fbutter:113,powdered:360,fvan:1},step:" For the frosting, beat the cream cheese and butter until smooth, then beat in the powdered sugar and vanilla until fluffy. Frost the cooled layers and keep the cake in the fridge."}},
 cmpRows:["Fat","Flour","Cocoa","Liquid","Oven","Crumb"],
 cast:[["Buttermilk and vinegar","The velvet","Acid keeps the crumb soft and fine, and fuels the baking soda."],["Cocoa","The hint","Just a spoonful or two. Red velvet tastes faintly of chocolate, not like chocolate cake."],["Red coloring","The look","Gel coloring gives a deep red with less liquid."],["Oil or butter","The moisture","Oil stays soft in the fridge; butter tastes richer."],["Cream cheese frosting","The partner","Tangy and rich against the mild cake."]],
 oven:{melt:"The fat melts and the batter loosens.",set:"The egg sets the outside of each layer first.",starch:"The crumb sets fine and tender.",steam:"Steam and baking soda lift the layers.",maillard:"The edges darken slightly. Too much browning dulls the red.",caramel:"Not reached. Overbaked red velvet turns dry and brick-colored."},
 hw:[["Two identical cake pans","Layers bake evenly and stack neatly."],["Gel food coloring","A deep red without thinning the batter."],["An offset spatula","Makes smooth frosting easy."]],
 myth:["Red velvet is just chocolate cake dyed red","Myth","It has only a tablespoon or two of cocoa. The flavor is buttermilk tang, vanilla and a faint cocoa note."],
 begin:"Use gel coloring if you can: you need far less, and it doesn't stain your hands as much.",
 styles:{
 classic:{t:"Moist oil",d:"Soft, moist, keeps for days",sub:"The Southern classic: oil and buttermilk, soft and moist",temp:350,bake:[25,30],chill:0,bstate:"oil",easy:1,
  ing:{flour:310,cocoa:6,soda:1,salt:1,white:300,oil:218,egg:2,buttermilk:240,redcolor:3,lemon:1,vanilla:2},
  look:{crumb:"#a3202a",frost:"#fff6e6",layers:2,h:150},
  why:[["Oil","Moist and soft, even cold from the fridge."],["Buttermilk","Tang and a fine, tender crumb."],["A spoonful of vinegar","Extra acid for the baking soda and a softer crumb."],["Just a little cocoa","A faint chocolate note, not a chocolate cake."]],
  cmp:["Oil","All-purpose","1 tbsp","Buttermilk","350°F","Soft, moist"],
  steps:rvSteps(c=>["Mix wet","Whisk the sugar, "+c.oil+", "+c.egg+", food coloring, vinegar and vanilla until smooth."+c.mixIn])},
 velvet:{t:"Buttery & velvety",d:"Rich, fine, bakery-style",sub:"Creamed butter and cake flour for a fine, rich, bakery crumb",temp:350,bake:[25,30],chill:0,bstate:"soft",bn:"softened",
  ing:{cake:300,cocoa:11,soda:1,salt:1,white:300,butter:113,oil:60,egg:2,buttermilk:240,redcolor:3,lemon:1,vanilla:2},
  look:{crumb:"#9a1e2a",frost:"#fff6e6",layers:2,h:145},
  why:[["Creamed butter","Richer flavor and a lighter, airy crumb."],["A little oil","Keeps it from drying out in the fridge."],["Cake flour","A finer, more velvety crumb."],["More cocoa","A slightly deeper chocolate note."]],
  cmp:["Butter + oil","Cake flour","2 tbsp","Buttermilk","350°F","Fine, velvety"],
  steps:rvSteps(c=>["Cream","Beat the softened "+c.fat+", oil and sugar on medium for 3 to 4 minutes, until pale and fluffy. Beat in the "+c.egg+" one at a time, then the food coloring, vinegar and vanilla."+c.mixIn])}}};
AX["red-velvet-cake"]={a:["Fat","Oil","Both","Butter"],b:["Crumb","Moist","Soft","Velvety"],pos:{classic:[0,0],velvet:[1,1]},
 presets:[["Moist oil","classic"],["Our pick","",[.6,.6],"Buttery flavor, still moist"],["Buttery & velvety","velvet"]]};
FIX["red-velvet-cake"]=[
 {q:"Brownish, not red",cause:"Liquid coloring is weak, or the cake overbaked.",fix:"Use gel coloring and pull the cake as soon as a toothpick comes out clean."},
 {q:"Dry crumb",cause:"Overbaked, or flour scooped.",fix:"Weigh the flour and check at the earliest time.",apply:{l:"Switch to Moist oil",style:"classic"}},
 {q:"Domed, cracked layers",cause:"Oven too hot or too much leavening.",fix:"Check the oven with a thermometer and level the soda."},
 {q:"Runny frosting",cause:"Warm cake or soft cream cheese.",fix:"Use cold block cream cheese, cool the layers completely and chill the frosted cake."}];
R["red-velvet-cake"].timeline=[[0,null,"Into the oven","Two pans of deep red batter."],[.25,140,"Rise","Baking soda reacts with the buttermilk and vinegar."],[.5,180,"Edges set","The edges firm and pull from the pan."],[.8,null,"Springs back","The middle springs back when pressed."],[1,205,"Done","A toothpick comes out clean."],[1.3,null,"Cool, then frost","Warm layers melt cream cheese frosting."]];

/* ===================== Olive oil cake ===================== */
const ooSteps=wet=>c=>[["Prep","Heat the oven to "+c.temp+". Oil your pan and line the bottom with parchment."],
 ["Mix dry","Whisk the flour, baking powder, baking soda and salt."],
 ["Mix wet",wet(c)],
 ["Combine","Whisk in the dry ingredients just until smooth."],
 ["Bake","Pour into the pan"+(c.topIn?", sprinkle with coarse sugar,":"")+" and bake "+c.bake+", until deep golden, the top springs back and a toothpick from the center comes out clean.","Olive oil cake browns more than a butter cake. Don't pull it early because of the color."],
 ["Cool","Cool 20 minutes in the pan, then turn out onto a wire rack and cool completely, about 1 hour."+c.top,"It tastes even better the next day, wrapped at room temperature."]];
R["olive-oil-cake"]={n:"Olive oil cake",full:"olive oil cake",hero:"#8A9A3B",isNew:1,
 lede:"Olive oil cake is a one-bowl Italian cake: a fruity olive oil, citrus and eggs, whisked by hand. Oil makes it moist and tender for days, with a crisp, sugary top. Milk makes it light; yogurt makes it a little denser and tangier.",
 batch:"pan",unit:"slices",cap:"One slice, side view",panDef:"r9",pans:{r9:{l:"9 in round",s:"23 cm, at least 2 in deep",a:64,sq:10},sp10:{l:"10 in springform",s:"25 cm",a:78,sq:12,dt:-3},l95:{l:"9×5 in loaf",s:"23×13 cm",a:64,sq:10,dt:12}},
 mixL:"Citrus",mix:{lemon:{l:"Lemon"},orange:{l:"Orange",names:{lemonzest:"Orange zest",ljuice:"Fresh orange juice"}},rosemary:{l:"Lemon rosemary",add:{rosemary:3},fold:"Whisk the chopped rosemary in with the zest."}},
 extras:{coarse:{l:"Crunchy sugar top",add:{coarse:3},step:""},dust:{l:"Powdered sugar to serve",add:{icing:1},step:" Dust with powdered sugar to serve."}},
 cmpRows:["Fat","Dairy","Sugar","Eggs","Oven","Crumb"],
 cast:[["Olive oil","The flavor","Use one you like the taste of: a fruity extra-virgin gives a grassy, peppery note. A mild one gives a gentle cake."],["Citrus","The brightness","Zest carries the flavor; the juice adds a little acid."],["Eggs","The lift","Whisked well with the sugar, they give the cake its rise and structure."],["Milk or yogurt","The moisture","Milk keeps it light; yogurt makes it tangier and richer."],["Sugar","The crust","A generous amount gives the crackly, golden top."]],
 oven:{melt:"The batter loosens and spreads to the edges.",set:"The eggs set the outside first.",starch:"Starch sets the crumb.",steam:"Steam and baking powder lift the cake.",maillard:"Olive oil cakes brown deeply, with a crackly top.",caramel:"The sugary top and edges caramelize."},
 hw:[["A 9 in round pan, 2 in deep","The batter rises high; a shallow pan can overflow."],["A microplane","Zests the citrus finely without the bitter pith."],["A whisk","No mixer needed."]],
 myth:["Cooking with extra-virgin olive oil is a waste","Myth","In a cake you taste it. A good extra-virgin oil is the whole point."],
 begin:"Taste your olive oil first: if it's harsh or bitter on its own, it'll taste that way in the cake.",
 styles:{
 classic:{t:"Light & citrusy",d:"Tender, light, crackly top",sub:"Light and tender, with milk, lemon and a crackly top",temp:350,bake:[40,45],chill:0,bstate:"oil",easy:1,prep:15,
  ing:{flour:200,powder:1.5,soda:.25,salt:.75,white:200,egg:3,olive:160,milk:120,ljuice:30,lemonzest:2,vanilla:1},
  look:{crumb:"#efcf78",top:"#c98a3a",frost:"#efcf78",layers:1,h:90},
  why:[["Whisked eggs and sugar","Air whisked in gives a light, tender crumb."],["Olive oil","Moist for days, with a fruity flavor."],["Milk","Keeps the crumb light."],["Lemon juice","A little acid for the soda and a brighter flavor."]],
  cmp:["Olive oil","Milk","Granulated","3","350°F","Light, tender"],
  steps:ooSteps(c=>"Whisk the sugar and zest together, then whisk in the "+c.egg+" for a full minute, until pale and a little thick. Slowly whisk in the olive oil, then the milk, juice and vanilla."+c.mixIn)},
 yogurt:{t:"Rich yogurt",d:"Moist, tangy, a little dense",sub:"Greek-style yogurt makes it moister, tangier and richer",temp:350,bake:[45,50],chill:0,bstate:"oil",prep:15,
  ing:{flour:200,powder:1.5,soda:.5,salt:.75,white:200,egg:3,olive:140,yogurt:160,ljuice:20,lemonzest:2,vanilla:1},
  look:{crumb:"#ecc76a",top:"#bd7d32",frost:"#ecc76a",layers:1,h:85},
  why:[["Yogurt","Tang and moisture, with a richer, closer crumb."],["A little more soda","Balances the yogurt's acid."],["Less oil","The yogurt brings its own richness."],["Slightly longer bake","A thicker batter takes longer to set."]],
  cmp:["Olive oil","Yogurt","Granulated","3","350°F","Moist, tangy"],
  steps:ooSteps(c=>"Whisk the sugar and zest together, then whisk in the "+c.egg+" for a full minute, until pale. Slowly whisk in the olive oil, then the yogurt, juice and vanilla."+c.mixIn)}}};
AX["olive-oil-cake"]={a:["Dairy","Milk","Both","Yogurt"],b:["Crumb","Light","Medium","Rich"],pos:{classic:[0,0],yogurt:[1,1]},
 presets:[["Light & citrusy","classic"],["Our pick","",[.4,.4],"Light, with a little tang"],["Rich yogurt","yogurt"]]};
FIX["olive-oil-cake"]=[
 {q:"Bitter or harsh taste",cause:"A very peppery or old olive oil.",fix:"Use a fresh, fruity oil you like on bread, or a milder one."},
 {q:"Greasy, dense bottom",cause:"The oil separated: it went in too fast, or the eggs weren't whisked enough.",fix:"Whisk the eggs and sugar a full minute and pour the oil in slowly."},
 {q:"Dark top, raw middle",cause:"Oven too hot, or a dark pan.",fix:"Lay a sheet of foil loosely over the top after 30 minutes and bake until a toothpick comes out clean."},
 {q:"Dry",cause:"Overbaked.",fix:"Check at the earliest time.",apply:{l:"Switch to Rich yogurt",style:"yogurt"}}];
R["olive-oil-cake"].timeline=[[0,null,"Into the oven","A loose, glossy batter."],[.3,140,"Rise","Baking powder and the whisked eggs lift the cake."],[.55,170,"Edges set","The edges set and the top crackles."],[.8,null,"Golden","The top turns deep golden."],[1,205,"Done","A toothpick comes out clean."]];

/* ===================== Key lime pie ===================== */
const klSteps=fill=>c=>[["Heat the oven","Heat the oven to "+c.temp+"."],
 ["Crust","Stir the graham crumbs and sugar into the melted butter until it looks like wet sand. Press firmly over the bottom and up the sides of the pie plate."],
 ["Bake the crust","Bake until fragrant and lightly browned, about 10 minutes. Leave the oven on.","A baked crust stays crisp under the filling."],
 ["Filling",fill(c)],
 ["Bake","Pour into the warm crust and bake "+c.bake+", until the edges are set and the center still wobbles slightly, about 160°F (71°C) in the center.","Cooking the yolks to 160°F (71°C) makes them safe to eat."],
 ["Chill","Cool to room temperature on a wire rack, about 1 hour, then chill at least 3 hours, until cold and firm."+c.top+" Keep it in the fridge."]];
R["key-lime-pie"]={crust:['graham','crustbutter','white'],n:"Key lime pie",full:"key lime pie",hero:"#B9C64A",isNew:1,lock:["egg"],
 lede:"Key lime pie is three ingredients in the filling: sweetened condensed milk, egg yolks and lime juice. The acid in the juice thickens the milk before it ever sees the oven; a short bake sets it and cooks the yolks safely. Pale yellow, not green, and sharp enough to make you pucker.",
 batch:"pan",unit:"slices",cap:"One slice, side view",panDef:"p9",pans:{p9:{l:'9 in pie plate',s:'23 cm, standard',a:64,sq:8},p9d:{l:'9 in deep-dish',s:'23 cm, deep',a:80,sq:8,dt:4}},
 mixL:"Lime",mix:{key:{l:"Key limes"},persian:{l:"Regular limes",names:{kljuice:"Fresh lime juice (regular Persian limes)"},fold:"Regular limes are a little less sharp and more floral. Both set the filling the same way."}},
 extras:{whip:{l:"Whipped cream top",add:{wcream:240,wpow:20},step:" Whip the cream with the powdered sugar to soft peaks (lift the whisk: the tips curl over) and spread over the chilled pie."}},
 cmpRows:["Crust","Yolks","Juice","Extra","Oven","Filling"],
 cast:[["Sweetened condensed milk","The body","Milk cooked down with sugar. Lime acid thickens it right away."],["Egg yolks","The setter","Give a silky, custardy set. The short bake cooks them safely."],["Key lime juice","The sour","Key limes are small, tart and aromatic. Bottled Key lime juice works well; regular limes are fine too."],["Zest","The perfume","Most of the lime aroma is in the peel."],["Graham crust","The crunch","Baked first so it stays crisp."]],
 oven:{melt:"The crust's butter melts and the crumbs toast.",set:"The yolks set the filling from the edges in.",starch:"Graham crumbs crisp; there's no starch in the filling.",steam:"Very little: the bake is short.",maillard:"Only the crust browns. The filling should stay pale.",caramel:"Not reached. A browned top means overbaked."},
 hw:[["A glass pie plate","You can see the crust brown."],["A citrus juicer","Key limes are tiny; a press makes juicing painless."],["An instant-read thermometer","Shows the center reached 160°F (71°C)."]],
 myth:["Key lime pie should be green","Myth","The filling is pale yellow. Green pies get it from food coloring."],
 begin:"Zest the limes before you juice them. Key limes are small, so you'll need about 20 for half a cup of juice; bottled Key lime juice is fine.",
 styles:{
 classic:{t:"Classic",d:"Tart, silky, pale yellow",sub:"Condensed milk, yolks and lime, on a crisp graham crust",temp:350,bake:[15,18],chill:180,bstate:"melted",bn:"melted",easy:1,prep:25,
  ing:{graham:150,white:25,crustbutter:70,smilk:396,yolk:4,kljuice:120,limezest:2},
  look:{fill:"#eee6a2",top:"#f4efc6",crust:"#c98a45",h:60,smooth:1},
  why:[["Four yolks","A silky set without eggy flavor."],["Half a cup of juice","Sharp and bright."],["A short bake","Sets the filling and cooks the yolks to 160°F (71°C)."],["Long chill","The filling firms as it gets cold."]],
  cmp:["Graham","4","½ cup","None","350°F","Silky, tart"],
  steps:klSteps(c=>"Whisk the zest and yolks for a minute, until pale. Whisk in the condensed milk, then the lime juice, and let it sit 5 minutes to thicken."+c.mixIn)},
 creamy:{t:"Extra creamy",d:"Thicker, richer, cheesecake-ish",sub:"A little cream cheese for a thicker, richer, creamier slice",temp:350,bake:[18,22],chill:240,bstate:"melted",bn:"melted",prep:30,
  ing:{graham:150,white:25,crustbutter:70,ccheese:115,smilk:396,yolk:3,kljuice:120,limezest:2},
  look:{fill:"#f1ebb6",top:"#f6f2d2",crust:"#c98a45",h:70,smooth:1},
  why:[["Cream cheese","Thicker and richer, with a hint of cheesecake tang."],["One fewer yolk","The cream cheese helps it set."],["Longer bake","A thicker filling takes longer to reach 160°F (71°C)."],["Longer chill","Firms the extra-creamy filling."]],
  cmp:["Graham","3","½ cup","Cream cheese","350°F","Thick, creamy"],
  steps:klSteps(c=>"Beat the softened cream cheese until completely smooth. Whisk in the zest and yolks, then the condensed milk, then the lime juice."+c.mixIn)}}};
AX["key-lime-pie"]={a:["Filling","Silky","Medium","Thick"],b:["Richness","Light","Medium","Rich"],pos:{classic:[0,0],creamy:[1,1]},
 presets:[["Classic","classic"],["Our pick","",[.3,.3],"Silky, a touch richer"],["Extra creamy","creamy"]]};
FIX["key-lime-pie"]=[
 {q:"Runny filling",cause:"Underbaked, or not chilled long enough.",fix:"Bake until the edges set and the center reads 160°F (71°C), then chill at least 3 hours."},
 {q:"Cracked or rubbery top",cause:"Overbaked.",fix:"Pull it while the center still wobbles slightly."},
 {q:"Soggy crust",cause:"Crust not pre-baked.",fix:"Bake the crust 10 minutes before filling."},
 {q:"Too sweet",cause:"Mild limes.",fix:"Use bottled Key lime juice or add a little more zest.",apply:{l:"Switch to Classic",style:"classic"}}];
R["key-lime-pie"].timeline=[[0,null,"Into the oven","Thickened lime filling in a warm crust."],[.4,130,"Edges set","The yolks set at the edges first."],[.8,150,"Almost there","The center still ripples when nudged."],[1,160,"Done","About 160°F (71°C) in the center; a slight wobble."],[1.5,null,"Chill","At least 3 hours in the fridge to firm."]];

/* ===================== Cherry pie ===================== */
const cpSteps=c=>[["Make the crust","Whisk the flour and salt, then work in the cold "+c.fat+" with your fingertips or a pastry blender until the pieces are pea-sized. Stir in the ice water a little at a time until the dough just holds together. Divide in two, press into discs, wrap and chill for "+c.chill+".","Cold butter makes flaky layers. If the dough gets warm and greasy, chill it again."],
 ["Filling","Stir the sugar and cornstarch together, then toss with the cherries and lemon juice."+c.mixIn,"Mixing the cornstarch into the sugar first keeps it from clumping."],
 ["Bottom crust","Roll one disc to a 12 in (30 cm) circle and ease it into the pie plate. Pour in the filling."],
 ["Lattice","Roll the second disc and cut 10 strips about 1 in (2.5 cm) wide. Weave them over the filling, trim, fold the edge under and crimp: pinch the edge into a wavy pattern with your fingers, or press it flat with a fork. Brush with the egg wash, sprinkle with sugar and chill 20 minutes. Heat the oven to "+c.temp+" with a baking sheet on the lowest rack.","A lattice lets the juices evaporate, so the filling thickens."],
 ["Bake","Bake on the hot sheet for 20 minutes, then turn the oven down by 50°F (about 30°C) and bake until the crust is deep golden and the juices bubble thickly in the center, "+c.bake+" in all. Cover the edges with strips of foil if they brown too fast.","Cornstarch only thickens once the juices boil, so look for bubbles in the middle, not just the edges."],
 ["Cool","Cool on a wire rack at least 4 hours before slicing, so the filling sets."+c.top]];
R["cherry-pie"]={crust:['flour','butter','salt','icewater'],n:"Cherry pie",full:"cherry pie",hero:"#8E1B2A",isNew:1,
 lede:"Cherry pie lives under a lattice. Sour cherries are the classic: bright, tart and juicy, with plenty of sugar. Sweet cherries make a jammier pie with less sugar and more lemon. Either way, cornstarch thickens the juice, but only once it bubbles in the middle.",
 batch:"pan",unit:"slices",cap:"One slice, side view",panDef:"p9",pans:PIE_PANS,
 mixL:"Flavor",mix:{classic:{l:"Classic"},almond:{l:"Almond",add:{almond:.5},fold:"Stir in the almond extract.",al:'tree nuts'},vanilla:{l:"Vanilla",add:{vanilla:1},fold:"Stir in the vanilla."}},
 extras:{},
 cmpRows:["Crust","Cherries","Sugar","Lemon","Oven","Filling"],
 cast:[["Cherries","The star","Sour (Montmorency) cherries are the classic pie cherry. Sweet cherries work with less sugar and more lemon. Frozen is fine; don't thaw."],["Cornstarch","The thickener","Turns the juice clear and sliceable, but only after it boils."],["Lattice","The window","Lets steam out so the filling thickens, and shows it off."],["Sugar","The balance","Sour cherries need a lot; sweet ones much less."],["Lemon juice","The brightness","Sharpens sweet cherries so they don't taste flat."],["Cold butter crust","The flake","Flat pieces of butter steam apart into layers."]],
 oven:{melt:"The crust's butter steams, puffing the layers.",set:"The crust sets its shape around the fruit.",starch:"Cornstarch swells as the juices heat; it only thickens at a boil.",steam:"Cherries release a lot of juice, and the lattice lets it steam away.",maillard:"The lattice turns deep golden under the egg wash.",caramel:"The juices bubbling through the lattice start to caramelize."},
 hw:PIE_HW,
 myth:["Frozen cherries need thawing first","Myth","Thawed cherries dump their juice in the bowl. Use them frozen and add 10 minutes to the bake."],
 begin:"Pit fresh cherries with a pitter or a chopstick, or use frozen pitted cherries straight from the freezer.",
 styles:{
 sour:{t:"Sour cherry",d:"Bright, tart, classic",sub:"Tart sour cherries under a golden lattice",temp:425,bake:[60,75],chill:60,bstate:"cold",bn:"cold, cut into cubes",easy:1,prep:45,
  ing:{...CRUST2,cherries:1000,white:200,corn:11,ljuice:10,wash:1,lattice:1},
  look:{fill:"#8e1b2a",top:"#d9a05a",crust:"#d9a05a",h:90},
  why:[["Sour cherries","The classic tart pie flavor."],["More sugar","Sour cherries need it."],["Generous cornstarch","Sour cherries are very juicy."],["Hot start","Sets the crust before the fruit softens it."]],
  cmp:["Double, lattice","Sour","1 cup","A splash","425°F, then lower","Bright, tart"],
  steps:cpSteps},
 sweet:{t:"Sweet cherry",d:"Jammy, deep, less sugar",sub:"Sweet dark cherries with less sugar and more lemon",temp:425,bake:[55,70],chill:60,bstate:"cold",bn:"cold, cut into cubes",prep:45,
  ing:{...CRUST2,cherries:1000,white:110,corn:10,ljuice:30,wash:1,lattice:1},
  look:{fill:"#5e1020",top:"#d9a05a",crust:"#d9a05a",h:90},
  why:[["Sweet cherries","Dark, jammy and rich."],["Less sugar","They're already sweet."],["More lemon","Keeps the flavor bright."],["A little less cornstarch","Sweet cherries are a bit less juicy."]],
  cmp:["Double, lattice","Sweet","½ cup","2 tbsp","425°F, then lower","Jammy, deep"],
  steps:cpSteps}}};
AX["cherry-pie"]={a:["Cherries","Sour","Mixed","Sweet"],b:["Sweetness","Tart","Balanced","Sweet"],pos:{sour:[0,.3],sweet:[1,.7]},
 presets:[["Sour cherry","sour"],["Our pick","",[.5,.5],"Half sour, half sweet"],["Sweet cherry","sweet"]]};
FIX["cherry-pie"]=[
 {q:"Runny filling",cause:"Not baked until the center bubbled, or cut warm.",fix:"Bake until thick bubbles show in the middle of the lattice and cool at least 4 hours."},
 {q:"Soggy bottom",cause:"The bottom crust didn't get enough heat.",fix:"Bake on a preheated sheet on the lowest rack, in a glass or metal plate."},
 {q:"Burnt edges",cause:"Long bake with thin edges.",fix:"Cover the edges with strips of foil once they're golden."},
 {q:"Too sour",cause:"Sour cherries with too little sugar.",fix:"Taste a cherry: very tart ones can take a little more sugar.",apply:{l:"Switch to Sweet cherry",style:"sweet"}}];
R["cherry-pie"].timeline=[[0,null,"Into the oven","Raw fruit under a chilled lattice."],[.25,null,"Turn it down","After 20 minutes the crust is set; the oven drops."],[.5,180,"Juices run","The cherries release juice and the edges bubble."],[.85,212,"Center bubbles","Thick bubbles in the middle: the cornstarch has thickened."],[1,null,"Done","Deep golden lattice, thick juices."],[1.4,null,"Cool","At least 4 hours for the filling to set."]];

/* ===================== Baked oatmeal ===================== */
R["baked-oatmeal"]={n:"Baked oatmeal",full:"baked oatmeal",hero:"#B9823F",isNew:1,
 lede:"Baked oatmeal is oats, milk and eggs baked like a soft, sliceable breakfast cake. Mix it the night before and bake in the morning, or bake ahead and reheat squares all week. A short soak makes it creamy; more egg makes it firm enough to eat by hand.",
 batch:"pan",unit:"servings",cap:"One square, side view",panDef:"d8",pans:DISH,
 mixL:"Fruit",mix:{blue:{l:"Blueberry",add:{berries:150},fold:"Scatter the blueberries over the oats."},apple:{l:"Apple cinnamon",add:{dapple:150,cinnamon:.5},fold:"Scatter the apple over the oats."},banana:{l:"Banana",add:{banana:115},fold:"Whisk the mashed banana into the milk mixture."},plain:{l:"Plain"}},
 extras:{nuts:{l:"Walnut top",add:{nuts:50},step:""}},
 cmpRows:["Oats","Milk","Eggs","Sweetener","Oven","Texture"],
 cast:[["Rolled oats","The base","Old-fashioned oats keep a little chew. Quick oats turn mushy; steel-cut won't soften in time."],["Milk","The cream","Soaks into the oats and turns custardy as the eggs set."],["Eggs","The setter","Hold it together so it slices."],["Maple syrup","The sweetness","Plus a little brown sugar for a golden top."],["Baking powder","The lift","Makes it lighter and less dense."],["Fruit","The juicy bits","Berries, apple or banana; frozen berries go in frozen."]],
 oven:{melt:"The butter melts into the milk.",set:"The eggs set the custard around the oats from the edges in.",starch:"The oats swell and soften as they absorb the milk.",steam:"Steam lifts it slightly with the baking powder.",maillard:"The top turns golden.",caramel:"The edges caramelize a little where the sugar meets the dish."},
 hw:[["A glass or ceramic baking dish","Bakes gently and goes straight to the table."],["A big bowl and whisk","No mixer needed."],["An airtight container","Squares keep 5 days in the fridge."]],
 myth:["Baked oatmeal has to be made the night before","Myth","An overnight soak makes it creamier, but 15 minutes of soaking while the oven heats works fine."],
 begin:"Use old-fashioned rolled oats. Quick oats go mushy and steel-cut oats stay hard. For a gluten-free breakfast, use oats labeled gluten-free.",
 styles:{
 creamy:{t:"Soft & creamy",d:"Spoonable, custardy",sub:"Soft and custardy, best warm from a bowl",temp:375,bake:[35,40],chill:15,bstate:"melted",bn:"melted",easy:1,prep:10,
  ing:{oats:200,powder:1,cinnamon:1,salt:.5,milk:480,egg:2,maple:80,brown:15,butter:28,vanilla:1},
  look:{h:60,crumb:"#e2c08a",top:"#c99350",holes:10,cracks:0,shine:.1},
  why:[["Two cups of milk","A soft, custardy texture."],["Two eggs","Just enough to set it loosely."],["Maple syrup","Gentle sweetness that suits oats."],["A short soak","Softens the oats before baking."]],
  cmp:["2¼ cups","2 cups","2","Maple","375°F","Soft, creamy"],
  steps:c=>[["Prep","Heat the oven to "+c.temp+". Butter the baking dish."],
   ["Mix","Whisk the milk, "+c.egg+", maple syrup, brown sugar, melted "+c.fat+" and vanilla. Stir in the oats, baking powder, cinnamon and salt."+c.mixIn],
   ["Soak","Pour into the dish and let it soak for "+c.chill+" while the oven heats. Or cover and refrigerate it overnight, then let it sit on the counter for 20 minutes while the oven heats and add 5 to 10 minutes to the bake.","Soaking softens the oats so the middle bakes creamy, not chewy."],
   ["Bake","Bake "+c.bake+", until golden on top and set in the middle: it shouldn't jiggle when you shake the dish.","Straight from the fridge? Add 5 to 10 minutes."],
   ["Rest","Rest 10 minutes, then spoon into bowls with a splash of milk."+c.top]]},
 firm:{t:"Sliceable bars",d:"Firm, cake-like, grab-and-go",sub:"Firmer and cake-like, for squares you can eat by hand",temp:350,bake:[40,45],chill:15,bstate:"melted",bn:"melted",prep:10,
  ing:{oats:270,powder:1.5,cinnamon:1,salt:.5,milk:360,egg:3,maple:80,brown:25,butter:56,vanilla:1},
  look:{h:50,crumb:"#d9b27a",top:"#b9823f",holes:6,cracks:0,shine:.1},
  why:[["Less milk, more oats","Firm enough to slice and hold."],["Three eggs","A sturdier, cake-like set."],["More butter","Golden edges and a richer bite."],["Lower, longer bake","Sets it all the way through without drying the edges."]],
  cmp:["3 cups","1½ cups","3","Maple + brown","350°F","Firm, cake-like"],
  steps:c=>[["Prep","Heat the oven to "+c.temp+". Butter the baking dish and line it with a parchment sling, with the paper hanging over two sides so you can lift it out."],
   ["Mix","Whisk the milk, "+c.egg+", maple syrup, brown sugar, melted "+c.fat+" and vanilla. Stir in the oats, baking powder, cinnamon and salt."+c.mixIn],
   ["Soak","Pour into the dish, smooth the top and let it soak for "+c.chill+"."],
   ["Bake","Bake "+c.bake+", until golden brown, firm in the center and pulling from the edges."],
   ["Cool","Cool in the dish on a wire rack for 30 minutes, then lift out and cut into squares. Keep in the fridge and reheat or eat cold."+c.top]]}}};
AX["baked-oatmeal"]={a:["Texture","Spoonable","Soft-set","Sliceable"],b:["Richness","Light","Medium","Rich"],pos:{creamy:[0,.3],firm:[1,.8]},
 presets:[["Soft & creamy","creamy"],["Our pick","",[.4,.5],"Creamy but holds a square"],["Sliceable bars","firm"]]};
FIX["baked-oatmeal"]=[
 {q:"Soupy middle",cause:"Underbaked, or baked straight from the fridge.",fix:"Bake until the center doesn't jiggle; add 5 to 10 minutes if it was chilled."},
 {q:"Dry and chewy",cause:"Overbaked, or not enough milk.",fix:"Pull it when the center is just set.",apply:{l:"Switch to Soft & creamy",style:"creamy"}},
 {q:"Mushy",cause:"Quick oats.",fix:"Use old-fashioned rolled oats."},
 {q:"Falls apart when cut",cause:"Too little egg for squares.",fix:"Cool fully before cutting.",apply:{l:"Switch to Sliceable bars",style:"firm"}}];
R["baked-oatmeal"].timeline=[[0,null,"Into the oven","Soaked oats in sweet milk and egg."],[.4,null,"Edges set","The custard sets at the edges first."],[.7,160,"Center sets","The eggs set the middle."],[.9,null,"Golden top","The top browns lightly."],[1,null,"Done","Set in the middle with no jiggle."]];

/* ===================== No-knead bread ===================== */
const nkSteps=(mix,rise)=>c=>[["Mix",mix(c)+c.mixIn,"No kneading: time does the work. Over a long rest, gluten lines itself up on its own."],
 ["Rise",rise(c)],
 ["Shape","Turn the dough onto a floured counter, fold the edges into the middle and flip it seam side down onto a sheet of parchment. Cover and let it rest 30 to 60 minutes."],
 ["Heat the oven","Meanwhile, put a lidded Dutch oven in the oven and heat the oven to "+c.temp+" for 45 minutes.","The hot, closed pot traps steam, like a bakery's steam oven, so the loaf springs up before the crust sets."],
 ["Bake","With a sharp knife, cut a slash about ½ in (1 cm) deep across the top. Lift the dough by the parchment into the hot pot, cover and bake 30 minutes, then uncover and bake "+Math.max(5,c.b0-30)+" to "+Math.max(10,c.b1-30)+" more minutes, until deep brown and about 205°F (96°C) in the center.","Take it darker than you think. A deep crust is where the flavor is."],
 ["Cool","Cool on a rack at least 1 hour before slicing. The crust crackles as it cools."+c.top]];
R["no-knead-bread"]={n:"No-knead bread",full:"no-knead bread",hero:"#9A5A22",isNew:1,
 lede:"No-knead bread trades work for time. A wet dough with a pinch of yeast rests for hours, and the gluten develops on its own. Baked in a hot, lidded pot, it comes out with an open crumb and a crackling crust that looks like it came from a bakery.",
 batch:"pan",unit:"slices",cap:"One round loaf, side view",panDef:"do5",pans:{do5:{l:"5 to 7 qt Dutch oven",s:"one large round loaf",a:64,sq:12},do3:{l:"3 to 4 qt Dutch oven",s:"a smaller, taller loaf",a:44,sq:8,dt:-8}},
 mixL:"Add-ins",mix:{plain:{l:"Plain"},rosemary:{l:"Rosemary",add:{rosemary:4},fold:"Mix in the rosemary with the water."},olive:{l:"Olive",add:{olives:100},fold:"Fold in the olives at the end of mixing."},cheese:{l:"Cheddar and pepper",add:{cheddar:100,pepper:1},fold:"Fold in the cheddar and pepper at the end of mixing."}},
 extras:{},
 cmpRows:["Flour","Water","Yeast","Rise","Oven","Crumb"],
 cast:[["Time","The kneader","Over a long rest, enzymes and gentle movement line the gluten up for you."],["A pinch of yeast","The slow rise","Less yeast means a slow rise and much more flavor."],["Wet dough","The open crumb","About 80% water makes big, irregular holes."],["A hot Dutch oven","The steam","Traps the loaf's own steam so it springs before the crust sets."],["Salt","The flavor","Also tightens the gluten."]],
 oven:{melt:"Not much fat to melt. The dough relaxes into the hot pot.",set:"The crust sets once the lid comes off.",starch:"Starches gelatinize and set the open crumb.",steam:"Trapped steam keeps the crust soft so the loaf can spring up.",maillard:"With the lid off, the crust browns deeply.",caramel:"The darkest spots on the crust caramelize, for a bittersweet flavor."},
 hw:[["A Dutch oven with a lid","Cast iron or enameled, 5 to 7 qt. The lid knob must be oven-safe at 450°F."],["Parchment paper","Lowers the dough into the hot pot safely."],["An instant-read thermometer","About 205°F (96°C) in the center means it's done."]],
 myth:["No-knead bread is a shortcut loaf","Myth","It's slow, not lazy. The long rest gives more flavor than a kneaded same-day loaf."],
 begin:"Start it the evening before: five minutes of mixing tonight, bake tomorrow.",
 styles:{
 overnight:{t:"Classic overnight",d:"Open, chewy, deep flavor",sub:"A pinch of yeast and an overnight rise",temp:450,bake:[45,50],chill:720,bstate:"melted",easy:1,prep:15,
  ing:{bread:430,water:345,salt:1.5,yeast:.5},
  look:{c1:"#9a5a22",c2:"#f3e2bd",dome:3},
  why:[["Half a teaspoon of yeast","A slow, 12 to 18 hour rise for deep flavor."],["80% water","A wet dough for an open, holey crumb."],["Bread flour","More protein for chew and height."],["450°F in a covered pot","Big oven spring and a crackling crust."]],
  cmp:["Bread","80%","½ tsp","12–18 h","450°F, covered then open","Open, chewy"],
  steps:nkSteps(c=>"Stir the flour, salt and yeast in a large bowl. Add the room-temperature water and stir until no dry flour remains. The dough is wet and shaggy.",c=>"Cover and leave at room temperature for 12 to 18 hours, until more than doubled, bubbly and jiggly.")},
 sameday:{t:"Same-day",d:"Ready in about 5 hours",sub:"More yeast and warm water for a same-day loaf",temp:450,bake:[45,50],chill:180,bstate:"melted",prep:15,
  ing:{bread:430,water:345,salt:1.5,yeast:2.25},
  look:{c1:"#a8682a",c2:"#f3e2bd",dome:3},
  why:[["More yeast","Rises in 3 hours instead of overnight."],["Warm water","Gets the yeast going faster."],["Same baking","The pot does the same job."],["Less flavor","A faster rise means less time for flavor. Still very good."]],
  cmp:["Bread","80%","2¼ tsp","3 h","450°F, covered then open","Open, milder"],
  steps:nkSteps(c=>"Stir the flour, salt and yeast in a large bowl. Add the warm water (about 105°F, 40°C) and stir until no dry flour remains.",c=>"Cover and leave somewhere warm for "+c.chill+", until more than doubled and bubbly.")},
 wheat:{t:"Rustic wheat",d:"Nutty, hearty, a little denser",sub:"A third whole wheat for a nutty, hearty loaf",temp:450,bake:[45,50],chill:720,bstate:"melted",prep:15,
  ing:{bread:290,ww:140,water:355,salt:1.5,yeast:.5},
  look:{c1:"#8a4f1e",c2:"#d9b88a",dome:2},
  why:[["A third whole wheat","Nutty flavor with enough bread flour to stay open."],["A bit more water","Whole wheat soaks up more."],["Same overnight rise","Time softens the bran."],["Slightly denser","Bran cuts some gluten strands."]],
  cmp:["Bread + whole wheat","83%","½ tsp","12–18 h","450°F, covered then open","Hearty"],
  steps:nkSteps(c=>"Stir both flours, the salt and yeast in a large bowl. Add the room-temperature water and stir until no dry flour remains.",c=>"Cover and leave at room temperature for 12 to 18 hours, until more than doubled and bubbly.")}}};
AX["no-knead-bread"]={a:["Rise","Same day","Medium","Overnight"],b:["Flour","White","Part wheat","Wheat"],pos:{overnight:[1,0],sameday:[0,0],wheat:[1,1]},
 presets:[["Classic overnight","overnight"],["Same-day","sameday"],["Our pick","",[1,.3],"Overnight, with a little wheat"],["Rustic wheat","wheat"]]};
FIX["no-knead-bread"]=[
 {q:"Flat, spread-out loaf",cause:"Overproofed, or shaped loosely.",fix:"Bake when it has doubled and is bubbly, and fold the edges in tightly when shaping."},
 {q:"Gummy crumb",cause:"Underbaked or sliced hot.",fix:"Bake to about 205°F (96°C) and cool an hour before slicing."},
 {q:"Pale crust",cause:"Lid on too long, or the pot not hot enough.",fix:"Preheat the pot a full 45 minutes and bake uncovered until deep brown."},
 {q:"Burnt bottom",cause:"Pot on a low rack.",fix:"Bake on the middle rack, or slide a sheet pan under the pot for the uncovered part."}];
R["no-knead-bread"].timeline=[[0,null,"Into the pot","Wet dough into a screaming-hot pot, lid on."],[.2,140,"Oven spring","Trapped steam and expanding gas push the loaf up."],[.6,null,"Lid off","The crust starts to set and brown."],[.85,null,"Deep brown","The crust darkens and crackles."],[1,205,"Done","About 205°F (96°C) in the center."],[1.3,null,"Cool","An hour on a rack so the crumb sets."]];
}

const CRUST1={flour:160,butter:113,salt:.5,icewater:45};
const crustDisc=c=>["Make the crust","Whisk the flour and salt, then work in the cold "+c.fat+" with your fingertips or a pastry blender until the pieces are pea-sized. Stir in the ice water a little at a time until the dough just holds together. Press into a disc, wrap and chill for "+c.chill+".","Cold butter makes flaky layers. If the dough gets warm and greasy, chill it again."];
const crustDisc2=c=>["Make the crust","Whisk the flour and salt, then work in the cold "+c.fat+" with your fingertips or a pastry blender until the pieces are pea-sized. Stir in the ice water a little at a time until the dough just holds together. Divide in two, press into discs, wrap and chill for "+c.chill+".","Cold butter makes flaky layers. If the dough gets warm and greasy, chill it again."];
const rollCrimp=["Roll and crimp","Roll to a 12 in (30 cm) circle, ease it into the pie plate, trim to ½ in (1 cm) over the edge, fold the overhang under and crimp: pinch the edge into a wavy pattern with your fingers, or press it flat with a fork. Chill 15 minutes."];
const blind=c=>["Blind-bake","Heat the oven to "+c.temp+". Line the chilled crust with foil, fill with pie weights or dried beans and bake 20 minutes. Lift out the foil and weights and bake 10 to 15 minutes more, until golden all over and dry on the bottom.","A fully baked crust stays crisp under a cooked filling."];

function batchB({R,ING,AX,FIX}){
Object.assign(ING,{
 peaches:{n:'Peaches or nectarines, pitted and sliced ½ in (1 cm) thick',cup:155},
 fsugar:{n:'Granulated sugar, for the filling',cup:200},
 sweetpot:{n:'Sweet potatoes, roasted or boiled, peeled and mashed smooth',cup:250,cnt:[200,'medium sweet potato','medium sweet potatoes']},
 msugar:{n:'Granulated sugar, for the meringue',cup:200,top:1},
 mwhite:{n:'Egg whites, for the meringue',egg:33,top:1,al:'eggs'},
 mtartar:{n:'Cream of tartar, for the meringue',tsp:3.1,top:1},
 chicken:{n:'Cooked chicken, shredded or diced (a rotisserie chicken is perfect)',cup:140},
 stock:{n:'Chicken stock or broth',cup:240},
 carrotd:{n:'Carrots, peeled and diced',cup:130},
 celery:{n:'Celery, diced',cup:120},
 peas:{n:'Frozen peas',cup:140},
 thyme:{n:'Dried thyme',tsp:1},
 potbutter:{n:'Butter, for the filling',cup:227,stick:1,al:'milk'},
 potflour:{n:'All-purpose flour, for the filling',cup:125,al:'wheat'},
 fsalt:{n:'Fine sea salt, for the filling',tsp:5.7},
 ubutter:{n:'Butter, melted, for the topping',cup:227,stick:1,top:1,al:'milk'},
 ubrown:{n:'Light brown sugar, for the topping',cup:200,top:1},
 pring:{n:'Pineapple rings, canned in juice, drained (save the juice)',fixed:'1 can (20 oz)',fixedM:'1 can (567 g)',top:1},
 mcherry:{n:'Maraschino cherries, for the topping (optional)',fixed:'7 to 10',top:1},
 tlevap:{n:'Evaporated milk, for the soak',cup:252,top:1,al:'milk'},
 tlsmilk:{n:'Sweetened condensed milk, for the soak',cup:306,top:1,al:'milk'},
 tlcream:{n:'Heavy cream or whole milk, for the soak',cup:238,top:1,al:'milk'},
 wpow:{n:'Powdered sugar, for the whipped cream',cup:120,top:1},
 wvan:{n:'Vanilla extract, for the whipped cream',tsp:4.2,top:1}});

/* ===================== Blueberry pie ===================== */
const bpFill=c=>["Filling","Stir the sugar, cornstarch, zest and cinnamon together, then toss with the blueberries and lemon juice."+c.mixIn,"Mixing the cornstarch into the sugar first keeps it from clumping."];
R["blueberry-pie"]={crust:['flour','butter','salt','icewater'],n:"Blueberry pie",full:"blueberry pie",hero:"#3E3A8C",isNew:1,
 lede:"Blueberry pie is all about the thickener. Blueberries release a flood of purple juice, and cornstarch turns it glossy and sliceable, but only once it bubbles in the middle of the pie. Go classic with a vented top crust, or swap the lid for a buttery crumb.",
 batch:"pan",unit:"slices",cap:"One slice, side view",panDef:"p9",pans:PIE_PANS,
 mixL:"Flavor",mix:{classic:{l:"Lemon zest"},cinnamon:{l:"Cinnamon",add:{cinnamon:.5},fold:"Add the extra cinnamon with the sugar."},lime:{l:"Lime",names:{ljuice:"Fresh lime juice",lemonzest:"Lime zest"}}},
 extras:{},
 cmpRows:["Crust","Berries","Sugar","Top","Oven","Filling"],
 cast:[["Blueberries","The star","Fresh or frozen. Frozen go in frozen: thawed berries dump their juice and color everything."],["Cornstarch","The thickener","Glossy and clear, but only thick after a boil."],["Lemon","The brightness","Juice and zest wake up mild berries."],["Sugar","The balance","Wild blueberries are tarter and can take a little more."],["Cold butter crust","The flake","Flat butter pieces steam apart into layers."]],
 oven:{melt:"The crust's butter steams, puffing the layers.",set:"The crust sets around the fruit.",starch:"Cornstarch swells as the juices heat and thickens at a boil.",steam:"Blueberries burst and steam escapes through the vents.",maillard:"The crust turns deep golden.",caramel:"Juices bubbling through the vents start to caramelize."},
 hw:PIE_HW,
 myth:["Thicker filling needs more cornstarch","Usually not","A runny blueberry pie is almost always underbaked or cut warm. Bake until it bubbles in the center and cool it 4 hours."],
 begin:"Pick through fresh berries for stems, and use frozen berries straight from the freezer.",
 styles:{
 classic:{t:"Classic double-crust",d:"Flaky lid, jammy berries",sub:"A flaky vented top crust over jammy berries",temp:425,bake:[60,75],chill:60,bstate:"cold",bn:"cold, cut into cubes",easy:1,prep:40,
  ing:{...CRUST2,berries:900,white:150,corn:10,ljuice:15,lemonzest:1,cinnamon:.25,wash:1},
  look:{fill:"#3e2f6e",top:"#d9a05a",crust:"#d9a05a",h:90},
  why:[["Generous cornstarch","Blueberries are juicy; it keeps slices clean."],["A vented lid","Steam escapes without blowing the crust apart."],["Hot start","Sets the crust before the berries soften it."],["Long cool","Four hours for the filling to set."]],
  cmp:["Double","6 cups","¾ cup","Vented lid","425°F, then lower","Jammy"],
  steps:c=>[crustDisc2(c),bpFill(c),
   ["Assemble","Roll one disc to a 12 in (30 cm) circle and ease it into the pie plate. Pour in the filling. Roll the second disc, lay it over, trim, fold the overhang under and crimp: pinch the edge into a wavy pattern with your fingers, or press it flat with a fork. Cut 5 or 6 vents, brush with the egg wash and chill 20 minutes. Heat the oven to "+c.temp+" with a baking sheet on the lowest rack."],
   ["Bake","Bake on the hot sheet for 20 minutes, then turn the oven down by 50°F (about 30°C) and bake until the crust is deep golden and thick juices bubble through the vents, "+c.bake+" in all. Cover the edges with strips of foil if they brown too fast.","The bubbles must be thick and slow, not thin and fast: that's the cornstarch working."],
   ["Cool","Cool on a wire rack at least 4 hours before slicing."+c.top]]},
 crumb:{t:"Crumb-topped",d:"One crust, buttery streusel",sub:"One flaky crust under a thick, buttery crumb",temp:400,bake:[55,65],chill:60,bstate:"cold",bn:"cold, cut into cubes",prep:35,
  ing:{...CRUST1,berries:900,white:120,corn:10,ljuice:15,lemonzest:1,cinnamon:.25,sflour:95,sbrown:100,sbutter:85},
  look:{fill:"#3e2f6e",top:"#c98a45",crust:"#d9a05a",h:95},
  why:[["Crumb topping","Brown sugar and butter bake into crunchy clusters."],["One crust","No lid to roll or crimp."],["Less sugar","The topping is sweet."],["400°F","Browns the topping without burning it."]],
  cmp:["Single","6 cups","½ cup + crumb","Streusel","400°F","Jammy, crunchy top"],
  steps:c=>[crustDisc(c),rollCrimp,
   ["Topping","Rub the topping flour, brown sugar and cold topping butter together with your fingers until it forms clumps. Chill it at least 15 minutes."],
   bpFill(c),
   ["Assemble","Heat the oven to "+c.temp+" with a baking sheet on the lowest rack. Pour the filling into the crust and scatter the crumb over in a thick, even layer."],
   ["Bake","Bake on the hot sheet "+c.bake+", until the topping is deep golden and the juices bubble thickly at the edges and through the crumb. Lay a sheet of foil loosely over the top after 30 minutes if the top darkens too fast."],
   ["Cool","Cool on a wire rack at least 4 hours before slicing."+c.top]]}}};
AX["blueberry-pie"]={a:["Top","Pastry lid","Half and half","Crumb"],b:["Sweetness","Tart","Balanced","Sweet"],pos:{classic:[0,.6],crumb:[1,.5]},
 presets:[["Classic double-crust","classic"],["Our pick","",[.25,.55],"Flaky lid, a little less sweet"],["Crumb-topped","crumb"]]};
FIX["blueberry-pie"]=[
 {q:"Runny, purple puddle",cause:"Not baked until the center bubbled, or cut warm.",fix:"Bake until thick juices bubble through the vents in the middle and cool 4 hours."},
 {q:"Soggy bottom",cause:"Not enough heat from below.",fix:"Bake on a preheated sheet on the lowest rack."},
 {q:"Gluey filling",cause:"Too much cornstarch for small, dry berries.",fix:"Use the amount given and weigh the berries."},
 {q:"Top crust domed with a gap",cause:"Steam lifted the lid.",fix:"Cut generous vents.",apply:{l:"Switch to Crumb-topped",style:"crumb"}}];
R["blueberry-pie"].timeline=[[0,null,"Into the oven","Raw berries under a chilled crust."],[.25,null,"Turn it down","The crust is set; the oven drops."],[.5,180,"Berries burst","Juice floods the filling and bubbles at the edges."],[.85,212,"Center bubbles","Thick, slow bubbles in the middle: the cornstarch has thickened."],[1,null,"Done","Deep golden crust, thick juices."],[1.4,null,"Cool","At least 4 hours to set."]];

/* ===================== Sweet potato pie ===================== */
const spFill=c=>["Filling","Whisk the mashed sweet potato with the melted butter, sugars, spices and vanilla until smooth, then whisk in the "+c.egg+" and evaporated milk."+c.mixIn,"For the smoothest pie, push the sweet potato through a sieve or blend it."];
R["sweet-potato-pie"]={crust:['flour','butter','salt','icewater'],n:"Sweet potato pie",full:"sweet potato pie",hero:"#B8551E",isNew:1,
 lede:"Sweet potato pie is a Southern custard pie, silkier and more buttery than pumpkin, with nutmeg and vanilla up front. Roast the sweet potatoes for the deepest flavor, mash them smooth, and pull the pie while the center still wobbles.",
 batch:"pan",unit:"slices",cap:"One slice, side view",panDef:"p9",pans:PIE_PANS,
 mixL:"Flavor",mix:{classic:{l:"Classic"},bourbon:{l:"Bourbon",add:{bourbon:15},fold:"Whisk the bourbon in with the vanilla."},orange:{l:"Orange",add:{orangezest:2},fold:"Whisk the orange zest in with the spices."}},
 extras:{cream:{l:"Whipped cream",add:{wcream:240,powdered:15},step:" Whip the cream with the powdered sugar to soft peaks (lift the whisk: the tips curl over) and serve with each slice."}},
 cmpRows:["Dairy","Sugar","Eggs","Crust","Oven","Filling"],
 cast:[["Sweet potatoes","The body","Orange-fleshed sweet potatoes, roasted until soft, give the deepest, sweetest flavor."],["Butter","The richness","Melted into the filling. It's what makes this pie silkier than pumpkin."],["Evaporated milk","The custard","Sets smooth and firm without watering it down."],["Eggs","The setter","Pull the pie at a wobble so they don't curdle."],["Nutmeg and vanilla","The signature","Sweet potato pie leans on nutmeg and vanilla more than cinnamon."]],
 oven:{melt:"The crust's butter steams and puffs the layers.",set:"The custard sets from the edge inwards.",starch:"The sweet potato's starch helps it set thick and smooth.",steam:"Water steams off and the top turns matte.",maillard:"The crust browns. The filling darkens only slightly.",caramel:"Not reached: overbaked custard cracks first."},
 hw:PIE_HW,
 myth:["Canned yams work just as well","Not quite","Canned yams in syrup are sweeter and wetter. If you use them, drain well and cut the sugar by a third. Plain mashed sweet potato is best."],
 begin:"Roast the sweet potatoes whole at 400°F (205°C) for about an hour, until very soft, then scoop out the flesh. You can do this a day ahead.",
 styles:{
 classic:{t:"Classic Southern",d:"Smooth, buttery, nutmeg and vanilla",sub:"Buttery, smooth and warmly spiced, the Southern classic",temp:350,bake:[55,65],chill:60,bstate:"cold",bn:"cold, cut into cubes",easy:1,prep:30,
  ing:{...CRUST1,sweetpot:450,pbutter:56,white:100,brown:50,evap:180,egg:2,vanilla:1.5,nutmeg:.5,cinnamon:.5,ginger:.25},
  look:{fill:"#c9682a",top:"#b8571e",crust:"#d9a05a",h:72,smooth:1},
  why:[["Melted butter","A silky, rich custard."],["Evaporated milk","Firm and smooth, never watery."],["Nutmeg and vanilla","The classic sweet potato pie flavor."],["One gentle oven","350°F sets it without cracks."]],
  cmp:["Evaporated milk","White + brown","2","Unbaked","350°F","Smooth, firm"],
  steps:c=>[crustDisc(c),rollCrimp,
   ["Heat the oven","Heat the oven to "+c.temp+" with a baking sheet on the lowest rack."],
   spFill(c),
   ["Bake","Pour into the crust and bake on the hot sheet "+c.bake+", until the edges are set and the center wobbles slightly, about 175°F (79°C) in the middle. Cover the edges with strips of foil if they brown too fast.","Cracks mean the eggs got too hot. Pull it at a wobble: it sets as it cools."],
   ["Cool","Cool on a rack for at least 2 hours, then serve or chill."+c.top]]},
 silky:{t:"Silky custard",d:"Creamier, softer, extra yolk",sub:"Cream and an extra yolk in a blind-baked crust",temp:325,bake:[50,60],chill:60,bstate:"cold",bn:"cold, cut into cubes",prep:40,
  ing:{...CRUST1,sweetpot:425,pbutter:42,brown:140,cream:180,egg:2,yolk:1,vanilla:1.5,nutmeg:.5,cinnamon:.5,ginger:.25},
  look:{fill:"#c46426",top:"#b3561c",crust:"#d9a05a",h:70,smooth:1},
  why:[["Cream and an extra yolk","A silkier, richer custard."],["Blind-baked crust","Stays crisp under the wet filling."],["Lower oven","325°F for the smoothest set."],["All brown sugar","Deeper caramel flavor."]],
  cmp:["Cream","Brown","2 + 1 yolk","Blind-baked","325°F","Silky"],
  steps:c=>[crustDisc(c),rollCrimp,blind(c),
   ["Filling","Whisk the mashed sweet potato with the melted butter, brown sugar, spices and vanilla until smooth, then whisk in the "+c.egg+", yolk and cream."+c.mixIn],
   ["Bake","Pour into the warm crust and bake "+c.bake+", until the edges are set and the center wobbles slightly, about 175°F (79°C) in the middle."],
   ["Cool","Cool on a rack for at least 2 hours, then serve or chill."+c.top]]}}};
AX["sweet-potato-pie"]={a:["Texture","Firm","Classic","Silky"],b:["Richness","Light","Classic","Rich"],pos:{classic:[.3,.4],silky:[1,1]},
 presets:[["Classic Southern","classic"],["Our pick","",[.6,.6],"Smooth and a little richer"],["Silky custard","silky"]]};
FIX["sweet-potato-pie"]=[
 {q:"Cracked top",cause:"Overbaked: the eggs got too hot.",fix:"Pull it when the center wobbles, about 175°F (79°C) in the middle."},
 {q:"Stringy filling",cause:"Sweet potato fibers.",fix:"Push the mash through a sieve or blend it smooth."},
 {q:"Soggy bottom",cause:"A wet filling on raw dough.",fix:"Bake on a preheated sheet on the lowest rack.",apply:{l:"Switch to Silky custard (blind-baked)",style:"silky"}},
 {q:"Bland",cause:"Boiled, watery sweet potatoes.",fix:"Roast them instead; it concentrates the sugars."}];
R["sweet-potato-pie"].timeline=[[0,null,"Into the oven","Orange custard in a chilled crust."],[.3,null,"Crust sets","The crust's butter steams and the edges firm."],[.6,150,"Edges set","The custard sets at the edge first."],[.9,170,"Center thickens","The middle still wobbles."],[1,175,"Pull it","About 175°F (79°C) in the middle."],[1.4,null,"Cool slowly","It finishes setting on the rack."]];

/* ===================== Chocolate cream pie ===================== */
const ccpSteps=fill=>c=>[crustDisc(c),rollCrimp,blind(c),
 ["Bake","The crust is done when it's golden all over and dry on the bottom, "+c.bake+" in all. Cool it on a wire rack while you make the filling, about 20 minutes."],
 ["Filling",fill(c),"A cornstarch pudding has to boil for a full minute, or an enzyme in the yolks thins it again overnight."],
 ["Chill","Press plastic wrap onto the surface and chill at least 4 hours, until firm."],
 ["Top","Whip the cream with the powdered sugar and vanilla to soft peaks (lift the whisk: the tips curl over) and spread over the cold pie. Keep it in the fridge."+c.top]];
R["chocolate-cream-pie"]={crust:['flour','butter','salt','icewater'],n:"Chocolate cream pie",full:"chocolate cream pie",hero:"#4A2516",isNew:1,lock:["egg"],
 lede:"Chocolate cream pie is a crisp, blind-baked crust filled with stovetop chocolate pudding and piled with whipped cream. The pudding is thickened with cornstarch and egg yolks and must boil for a full minute to set firm. Classic is milky and nostalgic; dark is deeper and silkier.",
 batch:"pan",unit:"slices",cap:"One slice, side view",panDef:"p9",pans:PIE_PANS,
 mixL:"Flavor",mix:{classic:{l:"Classic"},mocha:{l:"Mocha",add:{espresso:1.5},fold:"Whisk the espresso powder in with the cocoa and sugar."},orange:{l:"Chocolate orange",add:{orangezest:2},fold:"Stir the orange zest in with the chocolate."}},
 extras:{shave:{l:"Chocolate shavings",add:{chips:20},step:" Scatter chocolate shavings or mini chips over the cream."}},
 cmpRows:["Chocolate","Dairy","Yolks","Thickener","Crust","Filling"],
 cast:[["Bittersweet chocolate","The flavor","Melts into the hot pudding. Better chocolate, better pie."],["Cocoa","The depth","Adds a darker chocolate note without extra fat."],["Cornstarch","The thickener","Sets the pudding firm enough to slice, after a full boil."],["Egg yolks","The silk","Make it rich and custardy. The boil cooks them through."],["Whipped cream","The cloud","Lightly sweet, to balance the rich filling."],["Blind-baked crust","The crunch","Baked all the way first, so it stays crisp under the pudding."]],
 oven:{melt:"The crust's butter steams and puffs the layers.",set:"The pie weights hold the sides up while the crust sets.",starch:"The crust's flour sets crisp and golden.",steam:"Steam escapes; the weights stop the bottom puffing up.",maillard:"The crust browns all over. Pale crust turns soggy under pudding.",caramel:"Not needed. The filling cooks on the stove."},
 hw:[["A glass pie plate","You can see when the bottom is golden."],["Pie weights or dried beans","Keep the blind-baked crust in shape."],["A heavy saucepan and whisk","The pudding scorches in a thin pan."]],
 myth:["Pudding sets in the fridge, so a short simmer is fine","Myth","Cornstarch has to reach a full boil to thicken for good, and yolks carry an enzyme that thins undercooked pudding overnight. Boil it, whisking, for a full minute."],
 begin:"Bake the crust until it's properly golden, then make the pudding while the crust cools.",
 styles:{
 classic:{t:"Classic",d:"Milky, nostalgic, firm",sub:"Milk chocolate pudding, the diner classic",temp:400,bake:[30,35],chill:60,bstate:"cold",bn:"cold, cut into cubes",easy:1,prep:60,
  ing:{...CRUST1,white:130,cocoa:15,corn:12,milk:600,yolk:4,bchoc:115,fbutter2:28,vanilla:1.5,wcream:360,wpow:30,wvan:1},
  look:{fill:"#5a2e1a",top:"#fff6e6",crust:"#d9a05a",h:80,smooth:1,choc:1},
  why:[["Milk","A lighter, nostalgic chocolate pudding."],["Cocoa plus chocolate","Deep flavor without being too rich."],["Four yolks","Silky and custardy."],["A full boil","Sets firm enough to slice cleanly."]],
  cmp:["Bittersweet + cocoa","Milk","4","Cornstarch","Blind-baked","Firm, milky"],
  steps:ccpSteps(c=>"Whisk the sugar, cocoa and cornstarch in a heavy saucepan, then whisk in the milk and yolks until smooth. Cook over medium heat, whisking constantly, until it thickens and bubbles, then keep whisking for 1 full minute at a boil, until it reads about 200°F (93°C). Off the heat, whisk in the chocolate, butter and vanilla until smooth and pour into the crust."+c.mixIn)},
 dark:{t:"Dark & silky",d:"Deeper, richer, silkier",sub:"Half cream, more chocolate: dark and silky",temp:400,bake:[30,35],chill:60,bstate:"cold",bn:"cold, cut into cubes",prep:60,
  ing:{...CRUST1,white:110,cocoa:10,corn:10,milk:360,cream:240,yolk:5,bchoc:170,fbutter2:28,vanilla:1.5,wcream:360,wpow:30,wvan:1},
  look:{fill:"#3a1c10",top:"#fff6e6",crust:"#d9a05a",h:82,smooth:1,choc:1},
  why:[["Half cream","Richer and silkier."],["More chocolate","Deep, dark flavor."],["An extra yolk","Even more custardy."],["Less cornstarch","The extra chocolate helps it set."]],
  cmp:["More bittersweet","Milk + cream","5","Cornstarch","Blind-baked","Dark, silky"],
  steps:ccpSteps(c=>"Whisk the sugar, cocoa and cornstarch in a heavy saucepan, then whisk in the milk, cream and yolks until smooth. Cook over medium heat, whisking constantly, until it thickens and bubbles, then keep whisking for 1 full minute at a boil, until it reads about 200°F (93°C). Off the heat, whisk in the chocolate, butter and vanilla until smooth and pour into the crust."+c.mixIn)}}};
AX["chocolate-cream-pie"]={a:["Chocolate","Milky","Medium","Dark"],b:["Richness","Light","Medium","Rich"],pos:{classic:[0,0],dark:[1,1]},
 presets:[["Classic","classic"],["Our pick","",[.5,.5],"In between: rich but not heavy"],["Dark & silky","dark"]]};
FIX["chocolate-cream-pie"]=[
 {q:"Runny filling the next day",cause:"The pudding didn't boil long enough.",fix:"Whisk it at a full boil for 1 minute before taking it off the heat."},
 {q:"Lumpy pudding",cause:"Not whisked constantly, or the yolks scrambled.",fix:"Whisk the whole time and push it through a sieve if needed."},
 {q:"Soggy crust",cause:"Crust underbaked.",fix:"Blind-bake until golden all over and dry on the bottom."},
 {q:"Skin on top",cause:"Air dried the surface.",fix:"Press plastic wrap right onto the pudding while it chills."}];
R["chocolate-cream-pie"].timeline=[[0,null,"Crust in","Weighted, chilled crust goes into a hot oven."],[.6,null,"Weights out","The sides have set; the bottom dries and browns."],[1,null,"Crust done","Golden all over."],[1.3,200,"Pudding boils","The filling boils for a minute on the stove."],[2,null,"Chill","At least 4 hours to set firm."]];

/* ===================== Lemon meringue pie ===================== */
const lmFill=c=>["Filling","Whisk the sugar and cornstarch in a saucepan, then whisk in the water. Bring to a boil over medium heat, whisking, and boil 1 minute until thick and clear. Whisk a ladleful into the yolks, then whisk the yolks back into the pan and boil 1 minute more, whisking, until it reads about 200°F (93°C). Off the heat, whisk in the lemon juice, zest and butter."+c.mixIn,"Lemon juice goes in last: boiled with the cornstarch, its acid would thin the filling."];
R["lemon-meringue-pie"]={crust:['flour','butter','salt','icewater'],n:"Lemon meringue pie",full:"lemon meringue pie",hero:"#E8C12E",isNew:1,lock:["egg"],
 lede:"Lemon meringue pie is three parts: a crisp blind-baked crust, a tart lemon filling cooked on the stove, and a cloud of meringue browned in the oven. Spread the meringue onto hot filling and right to the crust, and it won't weep or shrink.",
 batch:"pan",unit:"slices",cap:"One slice, side view",panDef:"p9",pans:{p9:{l:'9 in pie plate',s:'23 cm, standard',a:64,sq:8},p9d:{l:'9 in deep-dish',s:'23 cm, deep',a:80,sq:8},p10:{l:'10 in pie plate',s:'25 cm',a:80,sq:10}},
 mixL:"Citrus",mix:{lemon:{l:"Lemon"},meyer:{l:"Meyer lemon",names:{ljuice:"Fresh Meyer lemon juice",lemonzest:"Meyer lemon zest"}},lime:{l:"Lime",names:{ljuice:"Fresh lime juice",lemonzest:"Lime zest"}}},
 extras:{},
 cmpRows:["Filling","Yolks","Meringue","Method","Oven","Top"],
 cast:[["Lemon juice and zest","The tart","Fresh only. The zest carries the perfume."],["Cornstarch","The set","Boiled with water and sugar, then again with the yolks, so it slices cleanly."],["Egg yolks","The richness","Cooked to a boil in the filling."],["Egg whites and sugar","The meringue","Whipped to glossy, stiff peaks; the sugar keeps them stable."],["Cream of tartar","The insurance","A little acid that keeps the meringue from collapsing."],["Hot filling","The anti-weep trick","Meringue on hot filling cooks from below too, so it doesn't weep."]],
 oven:{melt:"In the blind bake, the crust's butter steams the layers apart.",set:"The meringue sets from the outside in.",starch:"The crust crisps; the filling is already set.",steam:"Air bubbles in the meringue expand and it puffs slightly.",maillard:"The meringue peaks turn golden brown.",caramel:"The tips caramelize. That's the look you want."},
 hw:[["A glass pie plate","You can see when the bottom is golden."],["A stand or hand mixer","Whips the whites to stiff peaks."],["A heavy saucepan and whisk","For a smooth, lump-free filling."]],
 myth:["Weeping meringue means it's underbaked","Partly","Beads of syrup on top come from overbaking or undissolved sugar. A puddle underneath comes from a cold filling. Spread the meringue on hot filling and bake just until golden."],
 begin:"Separate the eggs while they're cold, and don't let a speck of yolk into the whites, or they won't whip.",
 styles:{
 classic:{t:"Classic",d:"Tall, golden peaks",sub:"French meringue piled on hot filling and browned",temp:375,bake:[12,15],chill:60,bstate:"cold",bn:"cold, cut into cubes",easy:1,prep:75,
  ing:{...CRUST1,white:300,corn:13,water:360,yolk:4,ljuice:120,lemonzest:3,fbutter2:28,mwhite:4,msugar:100,mtartar:.25},
  look:{fill:"#f2d23a",top:"#f6ead0",crust:"#d9a05a",h:110,smooth:1},
  why:[["Boiled twice","Sets firm and cooks the yolks through."],["Juice off the heat","Keeps the filling from thinning."],["Meringue on hot filling","Cooks from both sides, so it doesn't weep."],["375°F","Browns the peaks quickly and heats the meringue through."]],
  cmp:["Cornstarch + yolk","4","4 whites","French, on hot filling","375°F","Tall, golden"],
  steps:c=>[crustDisc(c),rollCrimp,blind(c),
   ["Meringue","Whip the meringue whites and cream of tartar on medium until foamy, then add the meringue sugar a spoonful at a time and whip on high until thick, glossy and holding stiff peaks that stand straight up when you lift the whisk."],
   lmFill(c),
   ["Assemble","Pour the hot filling into the crust. Spread the meringue over the hot filling right to the crust all the way round, so it seals, then swirl it into peaks."],
   ["Bake","Bake "+c.bake+", until the peaks are golden brown and the meringue is cooked through, about 160°F (71°C) in the middle of the meringue."],
   ["Cool","Cool on a rack for 2 hours, then chill 3 hours before slicing with a wet knife."+c.top]]},
 swiss:{t:"Swiss meringue",d:"Silky, marshmallowy, stable",sub:"Swiss meringue, warmed to 160°F before whipping, browned in minutes",temp:400,bake:[6,9],chill:60,bstate:"cold",bn:"cold, cut into cubes",prep:80,
  ing:{...CRUST1,white:300,corn:13,water:360,yolk:4,ljuice:120,lemonzest:3,fbutter2:28,mwhite:4,msugar:150},
  look:{fill:"#f2d23a",top:"#f3e1bf",crust:"#d9a05a",h:115,smooth:1},
  why:[["Heated whites","Warmed with the sugar to 160°F (71°C), so they're cooked before they're whipped."],["More sugar","A silky, marshmallow-like meringue that doesn't weep."],["Quick, hot browning","Only the outside needs color."],["No cream of tartar","Heating does the stabilizing."]],
  cmp:["Cornstarch + yolk","4","4 whites","Swiss, cooked","400°F","Silky, toasted"],
  steps:c=>[crustDisc(c),rollCrimp,blind(c),
   lmFill(c),
   ["Meringue","Pour the hot filling into the crust. Whisk the meringue whites and sugar in a heatproof bowl over simmering water until the sugar dissolves and the mixture reads 160°F (71°C), then whip on high until thick, glossy and cool, about 5 minutes."],
   ["Assemble","Spread the meringue over the filling right to the crust all the way round, then swirl into peaks. Check the oven is still at "+c.temp+"."],
   ["Bake","Bake "+c.bake+", until the peaks are toasted golden brown. Watch closely: it colors fast."],
   ["Cool","Cool on a rack for 2 hours, then chill 3 hours before slicing with a wet knife."+c.top]]}}};
AX["lemon-meringue-pie"]={a:["Meringue","Light","Medium","Silky"],b:["Top","Pale","Golden","Toasted"],pos:{classic:[0,.5],swiss:[1,1]},
 presets:[["Classic","classic"],["Our pick","",[.3,.6],"Classic, a touch silkier"],["Swiss meringue","swiss"]]};
FIX["lemon-meringue-pie"]=[
 {q:"Puddle under the meringue",cause:"Meringue spread on cool filling.",fix:"Spread it on the filling while it's still hot.",apply:{l:"Switch to Swiss meringue",style:"swiss"}},
 {q:"Beads of syrup on top",cause:"Overbaked, or sugar not dissolved.",fix:"Add the sugar slowly and bake only until golden."},
 {q:"Meringue shrank from the edge",cause:"Not sealed to the crust.",fix:"Spread it right onto the crust edge all the way round."},
 {q:"Runny filling",cause:"Not boiled long enough, or the juice was boiled in.",fix:"Boil 1 minute at each stage and add the juice off the heat."}];
R["lemon-meringue-pie"].timeline=[[0,null,"Crust in","The blind-baked crust is filled with hot lemon filling."],[.3,null,"Meringue warms","The meringue heats from the filling below and the oven above."],[.7,160,"Cooked through","The meringue reaches about 160°F (71°C)."],[1,null,"Golden peaks","The tips brown and caramelize."],[1.5,null,"Cool, then chill","2 hours on the rack, 3 in the fridge."]];

/* ===================== Fruit galette ===================== */
const gaSteps=dough=>c=>[["Make the crust",dough(c),"Big, flat pieces of butter make a flaky, crackly crust."],
 ["Filling","Toss the fruit with the filling sugar, cornstarch and lemon juice."+c.mixIn],
 ["Shape","Heat the oven to "+c.temp+". Roll the dough on parchment into a rough 13 in (33 cm) circle. Pile the fruit in the middle, leaving a 2 in (5 cm) border, and fold the border up over the fruit, pleating as you go. Brush the crust with the egg wash and sprinkle with coarse sugar."],
 ["Bake","Slide the parchment onto a sheet and bake "+c.bake+", until the crust is deep golden and the juices bubble thickly in the center."],
 ["Cool","Cool on a wire rack at least 30 minutes so the juices set."+c.top]];
R.galette={crust:['flour','butter','salt','icewater','cornmeal','white'],n:"Fruit galette",full:"fruit galette",hero:"#D9822E",isNew:1,
 lede:"A galette is pie without the fuss: roll the dough into a rough circle, pile fruit in the middle and fold the edges up. No pie plate, no crimping, and the open center lets juices cook down into jam. Peaches are the summer classic; swap in plums, berries or apples.",
 batch:"pan",unit:"slices",cap:"One slice, side view",panDef:"one",pans:{one:{l:"One 10 in galette",s:"25 cm, on a sheet",a:64,sq:8},two:{l:"Two 7 in galettes",s:"18 cm each",a:64,sq:8,dt:-8},big:{l:"One 12 in galette",s:"30 cm",a:92,sq:10,dt:5}},
 mixL:"Fruit",mix:{peach:{l:"Peach"},plum:{l:"Plum",names:{peaches:"Plums, pitted and sliced ½ in (1 cm) thick"}},berry:{l:"Mixed berry",names:{peaches:"Mixed berries, fresh or frozen (don't thaw)"}},apple:{l:"Apple",names:{peaches:"Apples, peeled, cored and thinly sliced"},add:{cinnamon:.5}}},
 extras:{cream:{l:"Whipped cream",add:{wcream:240,powdered:15},step:" Serve with softly whipped cream."}},
 cmpRows:["Crust","Fat","Fruit","Sugar","Oven","Texture"],
 cast:[["Free-form crust","The frame","Folded up around the fruit. Rustic is the point."],["Fruit","The star","Ripe but firm fruit, sliced evenly so it cooks evenly."],["Cornstarch","The thickener","Just enough to turn the juices jammy."],["Coarse sugar","The crunch","Sparkles and crunches on the crust."],["Cornmeal","The crackle","In the cornmeal crust, adds crunch and a golden color."]],
 oven:{melt:"The butter in the dough steams the layers apart.",set:"The crust sets around the fruit.",starch:"The cornstarch thickens the juices once they bubble.",steam:"The open center lets juices reduce and concentrate.",maillard:"The crust and egg wash turn deep golden.",caramel:"Fruit edges and juices caramelize in the open center."},
 hw:[["A rimmed baking sheet","Catches any juice that escapes."],["Parchment paper","Roll and bake on it, no transfer needed."],["A rolling pin","A rough circle is fine."]],
 myth:["A galette is easier, so it needs less care","Partly","No crimping, but the dough still needs to stay cold. Chill it again if it gets soft before you fold."],
 begin:"Leave a wide border and don't worry about neat folds: the pleats are the charm.",
 styles:{
 classic:{t:"All-butter",d:"Flaky, crisp, classic",sub:"An all-butter crust around juicy fruit",temp:400,bake:[40,50],chill:60,bstate:"cold",bn:"cold, cut into cubes",easy:1,prep:30,
  ing:{flour:190,white:12,salt:.5,butter:140,icewater:60,peaches:700,fsugar:70,corn:7,ljuice:10,wash:1,csugar2:2},
  look:{fill:"#e89a3c",top:"#d9a05a",crust:"#d9a05a",h:50},
  why:[["All butter","Flaky and rich."],["A little sugar in the dough","Helps it brown."],["Open center","Lets the juices cook down."],["400°F","Crisps the crust before the fruit floods it."]],
  cmp:["All-purpose","Butter","Peaches","A little","400°F","Flaky"],
  steps:gaSteps(c=>"Whisk the flour, sugar and salt. Work in the cold "+c.fat+" with your fingertips or a pastry blender until the pieces are the size of large peas, then drizzle in the ice water and toss until it just holds together. Press into a disc, wrap and chill for "+c.chill+".")},
 cornmeal:{t:"Cornmeal crust",d:"Crunchy, golden, rustic",sub:"Cornmeal in the dough for a crunchy, golden crust",temp:400,bake:[40,50],chill:60,bstate:"cold",bn:"cold, cut into cubes",prep:30,
  ing:{flour:150,cornmeal:40,white:12,salt:.5,butter:140,icewater:60,peaches:700,fsugar:70,corn:7,ljuice:10,wash:1,csugar2:2},
  look:{fill:"#e89a3c",top:"#e2ac4a",crust:"#e2ac4a",h:50},
  why:[["Cornmeal","Crunch and a golden color."],["Same butter","Still flaky."],["Same filling","Peaches, cornstarch and lemon."],["400°F","Crisps the cornmeal crust."]],
  cmp:["Flour + cornmeal","Butter","Peaches","A little","400°F","Crunchy"],
  steps:gaSteps(c=>"Whisk the flour, cornmeal, sugar and salt. Work in the cold "+c.fat+" with your fingertips or a pastry blender until the pieces are the size of large peas, then drizzle in the ice water and toss until it just holds together. Press into a disc, wrap and chill for "+c.chill+".")}}};
AX.galette={a:["Crust","Flaky","Medium","Crunchy"],b:["Fruit","Light","Medium","Piled"],pos:{classic:[0,.5],cornmeal:[1,.5]},
 presets:[["All-butter","classic"],["Our pick","",[.35,.5],"Flaky with a little crunch"],["Cornmeal crust","cornmeal"]]};
FIX.galette=[
 {q:"Juice leaked onto the pan",cause:"A thin spot or a tear in the border.",fix:"Patch tears with scraps and leave a wide border."},
 {q:"Soggy bottom",cause:"Fruit too wet, or underbaked.",fix:"Bake until the bottom is golden; slide a spatula under to check."},
 {q:"Dough cracked when folding",cause:"Too cold, or too dry.",fix:"Let it sit 5 minutes, or add a teaspoon more ice water next time."},
 {q:"Runny filling",cause:"Cut too soon.",fix:"Cool 30 minutes so the juices set."}];
R.galette.timeline=[[0,null,"Into the oven","Fruit piled in a folded crust."],[.3,null,"Crust puffs","The butter steams the layers apart."],[.6,180,"Juices run","The fruit releases juice."],[.9,212,"Bubbling","Thick bubbles in the open center."],[1,null,"Done","Deep golden crust, jammy fruit."]];

/* ===================== Chicken pot pie ===================== */
const ppFill=c=>["Filling","Melt the filling butter in a large pot over medium heat. Add the onion, carrots and celery and cook, stirring, until softened, 8 to 10 minutes. Stir in the filling flour and cook 1 minute, then slowly whisk in the stock and milk. Simmer, stirring, until thick, 3 to 4 minutes. Stir in the chicken, peas, thyme, filling salt and pepper. Taste for salt and let it cool for 20 minutes."+c.mixIn,"A slightly cooled filling won't melt the crust before it bakes."];
const ppBake=c=>["Bake","Bake "+c.bake+", until the crust is deep golden, the filling bubbles through the vents and it reads 165°F (74°C) in the center.","Rest 15 minutes before serving so the sauce thickens."];
R["chicken-pot-pie"]={crust:['flour','butter','salt','icewater'],n:"Chicken pot pie",full:"chicken pot pie",hero:"#C98A3A",isNew:1,
 lede:"Chicken pot pie is a creamy chicken and vegetable stew under a flaky crust. Make the filling on the stove, let it cool a little, then bake until the crust is deep golden and the sauce bubbles through the vents. A rotisserie chicken makes it weeknight-friendly.",
 batch:"pan",unit:"servings",cap:"One serving, side view",panDef:"p9d",pans:{p9d:{l:"9 in deep-dish pie plate",s:"23 cm, deep",a:64,sq:6},d8:{l:"8×8 in dish",s:"20 cm square",a:64,sq:6},d913:{l:"9×13 in dish",s:"23×33 cm",a:117,sq:10,dt:5}},
 mixL:"Extras",mix:{classic:{l:"Classic"},mushroom:{l:"Mushroom",names:{celery:"Mushrooms, sliced"}},herb:{l:"Fresh herbs",add:{parsley:1},fold:"Stir in the parsley with the thyme."}},
 extras:{},
 cmpRows:["Crust","Sauce","Chicken","Veg","Oven","Bake"],
 cast:[["Cooked chicken","The heart","Rotisserie or leftover chicken. It's already cooked, so the bake just heats it through."],["Roux","The sauce","Butter and flour cooked together, then whisked with stock and milk into a creamy gravy."],["Vegetables","The color","Onion, carrots, celery and peas. Cook the hard vegetables first."],["Flaky crust","The lid","Cold butter pastry, vented so the steam escapes."],["Thyme","The classic","Dried thyme and black pepper are the pot pie flavor."]],
 oven:{melt:"The crust's butter steams the layers apart.",set:"The crust sets over the hot filling.",starch:"The roux keeps the sauce thick as it heats.",steam:"Steam from the filling escapes through the vents.",maillard:"The crust and egg wash turn deep golden.",caramel:"Sauce bubbling at the edges browns a little."},
 hw:[["A deep pie plate or baking dish","Holds a generous filling."],["A large heavy pot","For the filling."],["An instant-read thermometer","165°F (74°C) in the center means it's hot all the way through."]],
 myth:["Pot pie needs a bottom crust","Not always","A bottom crust under a wet filling is hard to keep crisp. The top-crust version is easier and stays flaky."],
 begin:"Make the filling and the crust up to a day ahead; assemble and bake when you're ready.",
 styles:{
 double:{t:"Double-crust",d:"Classic, top and bottom",sub:"Flaky pastry above and below",temp:400,bake:[40,50],chill:60,bstate:"cold",bn:"cold, cut into cubes",prep:75,
  ing:{...CRUST2,potbutter:56,onion:120,carrotd:130,celery:60,potflour:30,stock:360,milk:120,chicken:420,peas:140,thyme:.5,fsalt:.75,pepper:.25,wash:1},
  look:{fill:"#f0d9a0",top:"#d9a05a",crust:"#d9a05a",h:90},
  why:[["Two crusts","The classic, sliceable pie."],["Slightly cooled filling","Doesn't melt the crust before it bakes."],["Bottom rack","Gets the bottom crust golden."],["400°F","Browns the crust while the filling heats through."]],
  cmp:["Double","Roux, stock + milk","Cooked","4 kinds","400°F","40–50 min"],
  steps:c=>[crustDisc2(c),ppFill(c),
   ["Assemble","Heat the oven to "+c.temp+" with a rack in the lowest position. Roll one disc to a 12 in (30 cm) circle and line the dish. Spoon in the filling. Roll the second disc, lay it over, trim, fold the overhang under and crimp: pinch the edge into a wavy pattern with your fingers, or press it flat with a fork. Cut 4 vents and brush with the egg wash."],
   ppBake(c),["Rest","Rest 15 minutes before serving."+c.top]]},
 top:{t:"Top crust only",d:"Easier, flakier, more filling",sub:"Just a flaky lid over a bubbling filling",temp:400,bake:[30,40],chill:60,bstate:"cold",bn:"cold, cut into cubes",easy:1,prep:60,
  ing:{...CRUST1,potbutter:56,onion:120,carrotd:130,celery:60,potflour:30,stock:360,milk:120,chicken:420,peas:140,thyme:.5,fsalt:.75,pepper:.25,wash:1},
  look:{fill:"#f0d9a0",top:"#d9a05a",crust:"#f0d9a0",h:80},
  why:[["Just a lid","No soggy bottom to worry about."],["Less crust","More filling in every spoonful."],["Shorter bake","Only the top needs to brown."],["Easy to scale","Works in any dish."]],
  cmp:["Top only","Roux, stock + milk","Cooked","4 kinds","400°F","30–40 min"],
  steps:c=>[crustDisc(c),ppFill(c),
   ["Assemble","Heat the oven to "+c.temp+". Spoon the filling into the dish. Roll the crust a little bigger than the dish, lay it over, tuck or crimp the edge and cut 4 vents. Brush with the egg wash and set the dish on a baking sheet."],
   ppBake(c),["Rest","Rest 15 minutes before serving."+c.top]]}}};
AX["chicken-pot-pie"]={a:["Crust","Top only","Medium","Top and bottom"],b:["Filling","Light","Medium","Hearty"],pos:{double:[1,.6],top:[0,.6]},
 presets:[["Top crust only","top"],["Our pick","",[.2,.6],"Mostly lid, a little more crust"],["Double-crust","double"]]};
FIX["chicken-pot-pie"]=[
 {q:"Soggy bottom crust",cause:"Hot, wet filling on raw dough.",fix:"Cool the filling 20 minutes and bake on the lowest rack.",apply:{l:"Switch to Top crust only",style:"top"}},
 {q:"Runny sauce",cause:"The roux didn't simmer long enough, or it was cut hot.",fix:"Simmer until thick and rest 15 minutes after baking."},
 {q:"Bland",cause:"Under-salted filling.",fix:"Taste the filling before it goes in: stock varies a lot in salt."},
 {q:"Pale crust",cause:"Oven too cool or no egg wash.",fix:"Brush with egg wash and bake until deep golden."}];
R["chicken-pot-pie"].timeline=[[0,null,"Into the oven","Warm filling under a chilled crust."],[.3,null,"Crust puffs","The butter steams the layers apart."],[.6,140,"Heating through","The filling warms from the edges in."],[.9,null,"Bubbling","Sauce bubbles through the vents."],[1,165,"Done","165°F (74°C) in the center; deep golden crust."]];

/* ===================== Angel food cake ===================== */
const afSteps=fold=>c=>[["Prep","Heat the oven to "+c.temp+" with a rack in the lower third. Don't grease the "+(c.panKey==="l95"?"loaf pans":"tube pan")+".","The batter climbs the bare sides of the pan. Grease and it slides back down."],
 ["Sift","Sift the flour with half the sugar twice."],
 ["Whip","Whip the egg whites, cream of tartar and salt on medium until foamy, then add the rest of the sugar a spoonful at a time and whip on medium-high to soft, glossy peaks that just droop at the tip. Whip in the vanilla."+c.mixIn,"Soft peaks, not stiff: overwhipped whites can't expand any further in the oven, and the cake collapses."],
 ["Fold",fold],
 ["Bake","Spoon into the pan, run a knife through to pop big bubbles and smooth the top. Bake "+c.bake+", until golden, the top springs back and the cracks look dry."],
 ["Cool upside down","Turn the pan upside down at once, onto its feet or over a bottle neck, and cool completely, about 2 hours. Run a thin knife round the sides and the tube to release."+c.top,"Hanging upside down stops the delicate crumb from collapsing under its own weight while it sets."]];
R["angel-food-cake"]={n:"Angel food cake",full:"angel food cake",hero:"#F2D9A6",isNew:1,lock:["egg"],
 lede:"Angel food cake is egg whites, sugar and a little flour, nothing else. Whipped whites hold the air, the sugar keeps them stable, and the cake climbs the ungreased sides of a tube pan. It's fat-free, cloud-light and perfect with berries.",
 batch:"pan",unit:"slices",cap:"One slice, side view",panDef:"t10",pans:{t10:{l:"10 in tube pan",s:"25 cm, ungreased",a:64,sq:12},t9:{l:"9 in tube pan",s:"23 cm, a smaller batch",a:50,sq:10,dt:-5},l95:{l:"Two 9×5 in loaf pans",s:"23×13 cm each, ungreased",a:64,sq:16,dt:-10}},
 mixL:"Flavor",mix:{vanilla:{l:"Vanilla"},almond:{l:"Almond",add:{almond:.5},fold:"Whip in the almond extract with the vanilla.",al:'tree nuts'},lemon:{l:"Lemon",add:{lemonzest:2},fold:"Fold the lemon zest in with the last of the flour."}},
 extras:{berries:{l:"Berries and cream",add:{berries2:150,wcream:240,wpow:20},step:" Serve with berries and softly whipped cream."}},
 cmpRows:["Flour","Whites","Sugar","Flavor","Oven","Crumb"],
 cast:[["Egg whites","The air","A dozen whites whipped to soft peaks. Room-temperature whites whip faster and higher."],["Sugar","The stabilizer","Added slowly, it makes the foam strong and glossy."],["Cake flour","The structure","Low protein for a tender crumb. Sift it, twice."],["Cream of tartar","The insurance","Acid that keeps the whites stable and the crumb white."],["An ungreased tube pan","The ladder","The batter clings to the sides as it rises."]],
 oven:{melt:"No fat to melt. The foam warms and starts to expand.",set:"The egg proteins set the foam from the outside in.",starch:"The flour sets the crumb walls.",steam:"Air and steam swell the bubbles and the cake climbs the pan.",maillard:"The top and sides turn golden.",caramel:"The top cracks and turns golden. Darker means drier."},
 hw:[["A tube pan with a removable bottom","Ungreased, with feet for cooling upside down."],["A stand mixer","Twelve whites take a while by hand."],["A fine sieve","Sift the flour and sugar twice for a lump-free fold."]],
 myth:["Stiff peaks make a taller cake","Myth","Stiff whites have no stretch left, so they tear in the oven and the cake shrinks. Soft, glossy peaks that droop at the tip rise highest."],
 begin:"Separate the eggs cold, let the whites warm up for 30 minutes, and keep every speck of yolk and fat out of the bowl.",
 styles:{
 classic:{t:"Classic",d:"White, tender, cloud-light",sub:"The classic: a dozen whites, cake flour, vanilla",temp:325,bake:[40,45],chill:0,bstate:"melted",easy:1,prep:30,
  ing:{cake:120,white:300,eggwhite:12,tartar:1.5,salt:.25,vanilla:2},
  look:{crumb:"#fbf1dc",top:"#d9a05a",frost:"#fbf1dc",layers:1,h:150},
  why:[["Twelve whites","All the lift and structure."],["Cake flour","A tender, white crumb."],["Soft peaks","Room to expand in the oven."],["325°F","Bakes through before the top gets too dark."]],
  cmp:["Cake flour","12","1½ cups","Vanilla","325°F","Light, white"],
  steps:afSteps("Sift a quarter of the flour mixture over the whites and fold in gently with a big spatula. Repeat three more times, just until no dry flour shows.")},
 choc:{t:"Chocolate",d:"Cocoa, light, a little richer",sub:"Cocoa folded in for a light chocolate cloud",temp:325,bake:[40,45],chill:0,bstate:"melted",prep:30,
  ing:{cake:95,cocoa:25,white:300,eggwhite:12,tartar:1.5,salt:.25,vanilla:2},
  look:{crumb:"#6b3a24",top:"#4a2516",frost:"#6b3a24",layers:1,h:145},
  why:[["Cocoa for some flour","Chocolate flavor without fat."],["Sifted with the sugar","Cocoa clumps; sifting keeps it smooth."],["Same whites","Same lift."],["Same gentle oven","Cocoa burns easily."]],
  cmp:["Cake flour + cocoa","12","1½ cups","Cocoa","325°F","Light, chocolatey"],
  steps:afSteps("Sift a quarter of the flour and cocoa mixture over the whites and fold in gently with a big spatula. Repeat three more times, just until no dry streaks show.")}}};
AX["angel-food-cake"]={a:["Flavor","Vanilla","Light cocoa","Chocolate"],b:["Crumb","Airy","Medium","Tender"],pos:{classic:[0,.5],choc:[1,.5]},
 presets:[["Classic","classic"],["Our pick","",[.3,.5],"Vanilla with a hint of cocoa"],["Chocolate","choc"]]};
FIX["angel-food-cake"]=[
 {q:"Collapsed or shrank",cause:"Whites overwhipped, pan greased, or not cooled upside down.",fix:"Whip to soft peaks, use a bare pan and cool it upside down."},
 {q:"Dense, rubbery layer at the bottom",cause:"Flour folded in roughly, deflating the whites.",fix:"Sift and fold in four gentle additions."},
 {q:"Won't whip",cause:"A trace of yolk or grease.",fix:"Use a clean metal or glass bowl and separate the eggs carefully."},
 {q:"Sticky top",cause:"Underbaked or humid day.",fix:"Bake until the cracks look dry."}];
R["angel-food-cake"].timeline=[[0,null,"Into the oven","A tall, white foam in a bare tube pan."],[.3,null,"Climbing","Air and steam lift the batter up the sides."],[.6,160,"Setting","The egg proteins set the foam."],[.85,null,"Cracks","The top cracks and turns golden."],[1,206,"Done","The cracks look dry and the top springs back."],[1.2,null,"Upside down","Cool hanging upside down for 2 hours."]];

/* ===================== Pineapple upside-down cake ===================== */
const puTop=c=>["Topping","Pour the melted topping butter into the pan, tilt to coat, and sprinkle the topping brown sugar evenly over it. Arrange the pineapple rings in one layer and tuck a cherry into each ring, if using."];
const puEnd=c=>[["Bake","Spread the batter gently over the fruit and bake "+c.bake+", until golden and a toothpick from the center of the cake comes out clean."],
 ["Flip","Cool 10 minutes, then run a knife round the edge, set a plate on top and flip it over in one quick move. Lift off the pan and put back any fruit that stuck."+c.top,"Flip too soon and the topping runs; too late and it sets and sticks."]];
R["pineapple-upside-down-cake"]={n:"Pineapple upside-down cake",baseA:78,full:"pineapple upside-down cake",hero:"#E2A72E",isNew:1,
 lede:"Pineapple upside-down cake bakes with its topping on the bottom: butter, brown sugar and pineapple rings, then a tender cake on top. Flip it out warm and the brown sugar has turned to a glossy caramel over the fruit. Pineapple juice in the batter makes the cake taste of pineapple too.",
 batch:"pan",unit:"slices",cap:"One slice, side view",panDef:"sk10",pans:{sk10:{l:"10 in cast-iron skillet",s:"25 cm",a:78,sq:10},r9:{l:"9 in round, 2 in deep",s:"23 cm",a:64,sq:8,dt:-3},p913:{l:"9×13 in pan",s:"23×33 cm",a:117,sq:15,dt:5}},
 mixL:"Flavor",mix:{classic:{l:"Classic"},rum:{l:"Rum caramel",add:{bourbon:15},names:{bourbon:"Dark rum (or 1 tsp more vanilla)"},fold:"Stir the rum into the batter with the vanilla."},coconut:{l:"Coconut",add:{shcoconut:40},fold:"Fold in the coconut at the end."}},
 extras:{},
 cmpRows:["Fat","Liquid","Sugar","Pan","Oven","Crumb"],
 cast:[["Brown sugar and butter","The caramel","Melt together in the oven into a glossy, sticky topping."],["Pineapple rings","The stained glass","Canned in juice, well drained. Save the juice for the batter."],["Pineapple juice","The secret","Replaces milk in the batter so the whole cake tastes of pineapple."],["Butter or oil","The crumb","Creamed butter is classic; oil and sour cream make it moister."],["Cast iron","The classic pan","Holds heat for a deeper caramel."]],
 oven:{melt:"The topping butter and brown sugar melt together under the batter.",set:"The cake sets from the edges in.",starch:"The crumb sets and the top domes slightly.",steam:"Steam and baking powder lift the cake.",maillard:"The cake browns on top (which becomes the bottom).",caramel:"The brown sugar caramelizes around the pineapple. That's the topping."},
 hw:[["A 10 in cast-iron skillet","Deep, even caramel and a classic look."],["A large flat plate","Bigger than the pan, for the flip."],["Oven mitts","The pan is heavy and the caramel is very hot."]],
 myth:["Fresh pineapple is better","Not here","Fresh pineapple has an enzyme that can make the cake gummy where they touch, and it's juicier. Canned rings are cooked, firm and sized just right."],
 begin:"Drain the pineapple well and pat it dry, and measure the juice before you start.",
 styles:{
 classic:{t:"Classic butter",d:"Buttery, tender, golden",sub:"A creamed butter cake under caramelized pineapple",temp:350,bake:[40,45],chill:0,bstate:"soft",bn:"softened",easy:1,prep:25,
  ing:{ubutter:56,ubrown:100,pring:1,mcherry:1,flour:190,powder:1.5,salt:.5,butter:113,white:150,egg:2,vanilla:1,pjuice:120},
  look:{crumb:"#f2cf7a",top:"#b9651e",frost:"#e2a72e",layers:1,h:80},
  why:[["Creamed butter","A buttery, tender crumb that holds the topping."],["Pineapple juice","Flavor through the whole cake."],["Topping in the pan first","It caramelizes as the cake bakes."],["Flip after 10 minutes","The caramel is still runny enough to release."]],
  cmp:["Butter","Pineapple juice","White + brown","Skillet","350°F","Tender, buttery"],
  steps:c=>[["Prep","Heat the oven to "+c.temp+"."],puTop(c),
   ["Cream","Beat the softened "+c.fat+" and sugar on medium for 2 to 3 minutes, until pale and fluffy. Beat in the "+c.egg+" one at a time, then the vanilla."+c.mixIn],
   ["Alternate","Whisk the flour, baking powder and salt. Add to the butter in three parts on low, alternating with the pineapple juice, mixing until just combined."],...puEnd(c)]},
 moist:{t:"Moist one-bowl",d:"Extra moist, no mixer",sub:"Oil and sour cream, whisked in one bowl",temp:350,bake:[40,45],chill:0,bstate:"oil",prep:20,
  ing:{ubutter:56,ubrown:100,pring:1,mcherry:1,flour:190,powder:1.5,soda:.25,salt:.5,oil:80,white:150,egg:2,vanilla:1,sourcream:60,pjuice:100},
  look:{crumb:"#f0c96a",top:"#b9651e",frost:"#e2a72e",layers:1,h:78},
  why:[["Oil","Stays moist for days."],["Sour cream","Tang and tenderness."],["A pinch of soda","Balances the sour cream's acid."],["One bowl","No mixer needed."]],
  cmp:["Oil + sour cream","Pineapple juice","White + brown","Skillet","350°F","Extra moist"],
  steps:c=>[["Prep","Heat the oven to "+c.temp+"."],puTop(c),
   ["Mix","Whisk the sugar, "+c.oil+", "+c.egg+", sour cream, pineapple juice and vanilla until smooth. Whisk in the flour, baking powder, baking soda and salt just until combined."+c.mixIn],...puEnd(c)]}}};
AX["pineapple-upside-down-cake"]={a:["Fat","Butter","Both","Oil"],b:["Crumb","Tender","Medium","Moist"],pos:{classic:[0,.2],moist:[1,1]},
 presets:[["Classic butter","classic"],["Our pick","",[.4,.5],"Buttery, a little moister"],["Moist one-bowl","moist"]]};
FIX["pineapple-upside-down-cake"]=[
 {q:"Topping stuck in the pan",cause:"Cooled too long before flipping.",fix:"Flip after 10 minutes. If it sticks, warm the pan on the stove for a minute."},
 {q:"Runny topping",cause:"Flipped too soon, or the pineapple was wet.",fix:"Drain and pat the rings dry, and wait 10 minutes."},
 {q:"Gummy layer by the fruit",cause:"Underbaked where the cake meets the wet fruit.",fix:"Bake until a toothpick from the center is clean."},
 {q:"Dry cake",cause:"Overbaked.",fix:"Check at the earliest time.",apply:{l:"Switch to Moist one-bowl",style:"moist"}}];
R["pineapple-upside-down-cake"].timeline=[[0,null,"Into the oven","Batter over butter, brown sugar and pineapple."],[.3,null,"Caramel melts","The topping bubbles under the batter."],[.6,180,"Cake sets","The crumb sets from the edges in."],[1,205,"Done","A toothpick from the center comes out clean."],[1.2,null,"Flip","After 10 minutes, onto a plate."]];

/* ===================== Tres leches cake ===================== */
const tlSoak=c=>[["Soak","Whisk the evaporated milk, condensed milk and cream for the soak. Poke the warm cake all over with a fork or skewer and pour the soak over slowly, letting it sink in.","A warm cake drinks the milk faster and more evenly."],
 ["Chill","Cover and chill at least 4 hours, or overnight, until the milk is absorbed. Keep it in the fridge."+c.top]];
R["tres-leches-cake"]={n:"Tres leches cake",baseA:117,full:"tres leches cake",hero:"#F1E2C2",isNew:1,lock:["egg"],
 lede:"Tres leches is a light cake soaked in three milks: evaporated, sweetened condensed and cream. It sounds like it should be soggy, but a sturdy, airy crumb drinks the milk up and stays tender and custardy. Served cold, under whipped cream and a dusting of cinnamon.",
 batch:"pan",unit:"servings",cap:"One square, side view",panDef:"p913",pans:{p913:{l:"9×13 in pan",s:"23×33 cm",a:117,sq:15},p9:{l:"9×9 in pan",s:"23 cm square, a smaller batch",a:81,sq:9,dt:-3}},
 mixL:"Flavor",mix:{classic:{l:"Classic vanilla"},cinnamon:{l:"Cinnamon",add:{cinnamon:.5},fold:"Whisk the cinnamon into the dry ingredients."},coconut:{l:"Coconut (cuatro leches)",names:{tlcream:"Coconut milk (full-fat), for the soak"}}},
 extras:{whip:{l:"Whipped cream and cinnamon",add:{wcream:360,wpow:30,cinnamon:.25},step:" Whip the cream with the powdered sugar to soft peaks (lift the whisk: the tips curl over), spread over the cold cake and dust with cinnamon."}},
 cmpRows:["Cake","Eggs","Fat","Soak","Oven","Texture"],
 cast:[["Three milks","The soak","Evaporated milk for body, condensed milk for sweetness, cream for richness."],["Eggs","The sponge","Lots of eggs give an airy, sturdy crumb that soaks without falling apart."],["The poke","The channels","Fork holes let the milk reach the middle."],["Time","The magic","A night in the fridge turns the cake custardy all the way through."],["Whipped cream","The top","Light and cold, with a pinch of cinnamon."]],
 oven:{melt:"In the butter cake, the butter melts and the batter loosens.",set:"The eggs set the airy crumb.",starch:"The flour sets the walls that hold the milk later.",steam:"Steam and whipped air lift the cake.",maillard:"The top turns light golden.",caramel:"Not wanted: a dark crust won't soak."},
 hw:[["A 9×13 in pan, glass or ceramic","You'll serve it from the pan, so pick a nice one."],["A fork or skewer","Lots of holes for the milk to soak in."],["A stand or hand mixer","For whipping the eggs."]],
 myth:["Tres leches is a soggy cake","Myth","It's moist, not soggy. The sponge drinks the milk in. If milk pools after a night in the fridge, the cake was too dense or underbaked."],
 begin:"Make it the day before: it needs at least 4 hours in the fridge, and it's better overnight.",
 styles:{
 classic:{t:"Classic butter cake",d:"Sturdy, rich, soaks evenly",sub:"A butter cake with five eggs, sturdy enough for a full soak",temp:350,bake:[25,30],chill:240,bstate:"soft",bn:"softened",easy:1,prep:30,
  ing:{flour:190,powder:1,salt:.25,butter:113,white:200,egg:5,vanilla:1.5,tlevap:354,tlsmilk:396,tlcream:120},
  look:{h:70,crumb:"#f6e6c3",top:"#e2bf7a",holes:6,cracks:0,shine:.5},
  why:[["Five eggs","An airy crumb that holds the milk."],["Creamed butter","Richer flavor, and it soaks evenly."],["Full soak","All three milks, poured warm."],["Chilled overnight","Custardy all the way through."]],
  cmp:["Butter cake","5","Butter","Three milks","350°F","Rich, custardy"],
  steps:c=>[["Prep","Heat the oven to "+c.temp+". Grease the pan."],
   ["Cream","Beat the softened "+c.fat+" and sugar on medium for 2 to 3 minutes, until pale and fluffy. Beat in the "+c.egg+" one at a time, then the vanilla."+c.mixIn],
   ["Mix","Whisk the flour, baking powder and salt, and mix in on low just until combined."],
   ["Bake","Spread in the pan and bake "+c.bake+", until light golden and a toothpick from the center comes out clean."],
   ...tlSoak(c)]},
 sponge:{t:"Airy sponge",d:"Light, springy, drinks more milk",sub:"Whipped eggs and just a little melted butter: lighter and spongier",temp:350,bake:[22,28],chill:240,bstate:"melted",bn:"melted",prep:30,
  ing:{flour:155,powder:1,salt:.25,white:200,egg:5,milk:60,butter:70,vanilla:1.5,tlevap:354,tlsmilk:396,tlcream:120},
  look:{h:75,crumb:"#f8edd0",top:"#e2bf7a",holes:10,cracks:0,shine:.5},
  why:[["Whipped eggs","Separated and whipped, for a springy, open crumb."],["A little melted butter","Flavor without weighing the sponge down, so it soaks up more milk."],["Folded, not creamed","Keeps the air in."],["Same soak","All three milks."]],
  cmp:["Sponge","5","A little","Three milks","350°F","Light, very milky"],
  steps:c=>[["Prep","Heat the oven to "+c.temp+". Grease the pan."],
   ["Whip","Separate the "+c.egg+". Whip the whites to soft peaks (lift the whisk: the tips curl over), then gradually whip in half the sugar until glossy and the peaks stand straight up. In another bowl, whip the yolks with the rest of the sugar until pale and thick, then whisk in the milk and vanilla."+c.mixIn],
   ["Fold","Sift the flour, baking powder and salt over the yolks and fold in, then fold in the whites in three parts, gently. Fold in the melted "+c.fat+" last, until no streaks remain."],
   ["Bake","Spread in the pan and bake "+c.bake+", until light golden and the top springs back."],
   ...tlSoak(c)]}}};
AX["tres-leches-cake"]={a:["Cake","Butter","Medium","Sponge"],b:["Milkiness","Rich","Medium","Very milky"],pos:{classic:[0,.3],sponge:[1,1]},
 presets:[["Classic butter cake","classic"],["Our pick","",[.35,.5],"Rich, a little lighter"],["Airy sponge","sponge"]]};
FIX["tres-leches-cake"]=[
 {q:"Milk pooled on top or underneath",cause:"The cake was too dense, or not poked enough.",fix:"Poke it all over while warm and pour the soak slowly.",apply:{l:"Switch to Airy sponge",style:"sponge"}},
 {q:"Soggy and falling apart",cause:"Underbaked cake.",fix:"Bake until the center springs back and a toothpick comes out clean."},
 {q:"Dry middle",cause:"Not chilled long enough.",fix:"Give it at least 4 hours, ideally overnight."},
 {q:"Flat sponge",cause:"Whites deflated while folding.",fix:"Fold in three gentle additions."}];
R["tres-leches-cake"].timeline=[[0,null,"Into the oven","An airy batter in a shallow pan."],[.4,140,"Rise","Whipped eggs and baking powder lift the cake."],[.8,null,"Set","The crumb sets light and springy."],[1,205,"Done","Light golden; a toothpick comes out clean."],[1.3,null,"Soak","Three milks over the warm cake, then a night in the fridge."]];

/* ===================== Flourless chocolate cake ===================== */
R["flourless-chocolate-cake"]={n:"Flourless chocolate cake",full:"flourless chocolate cake",hero:"#3A1C10",isNew:1,lock:["egg"],
 lede:"Flourless chocolate cake is just chocolate, butter, eggs and sugar: naturally gluten-free and intensely rich. Baked gently in a water bath it's dense and fudgy, like a chocolate truffle. Whip the eggs and bake it hotter, and it rises, cracks and falls into a lighter, mousse-like cake.",
 batch:"pan",unit:"slices",cap:"One slice, side view",panDef:"sp9",pans:{sp9:{l:"9 in springform",s:"23 cm",a:64,sq:12},sp8:{l:"8 in springform",s:"20 cm, taller",a:64,sq:10,dt:5},r9:{l:"9 in round, 2 in deep, lined",s:"23 cm",a:64,sq:12}},
 mixL:"Flavor",mix:{classic:{l:"Classic"},espresso:{l:"Espresso",add:{espresso:1.5},fold:"Stir the espresso powder into the warm chocolate."},orange:{l:"Orange",add:{orangezest:2},fold:"Stir the orange zest into the warm chocolate."}},
 extras:{dust:{l:"Cocoa or powdered sugar on top",add:{icing:1},step:" Dust with cocoa or powdered sugar to serve."},cream:{l:"Whipped cream",add:{wcream:240,wpow:15},step:" Serve with softly whipped cream."}},
 cmpRows:["Chocolate","Butter","Eggs","Method","Oven","Texture"],
 cast:[["Chocolate","The whole point","Use a good bittersweet bar, 60 to 70%. Chips have stabilizers and don't melt as smoothly."],["Eggs","The structure","With no flour, eggs hold it all together. Whipped, they make it rise."],["Butter","The richness","Makes it melt on the tongue."],["Sugar","The balance","Just enough to round out dark chocolate."],["Water bath","The gentle heat","Keeps the edges from overcooking before the center sets."]],
 oven:{melt:"The chocolate and butter soften as the cake warms.",set:"The eggs set the cake from the edges in; the center stays soft longest.",starch:"No flour here. The eggs and cocoa solids do the setting.",steam:"In the soufflé style, whipped eggs puff the cake, which falls as it cools.",maillard:"Only the very top darkens slightly.",caramel:"Not reached. A dry, crusty edge means overbaked."},
 hw:[["A springform pan","Lets you release a delicate cake without flipping."],["Heavy-duty foil","Wraps the springform so the water bath stays out."],["An instant-read thermometer","Tells you when the center is done without guessing."]],
 myth:["Flourless cake is underbaked if the middle looks soft","Myth","The center sets as it cools. Go by temperature, not by looks: pull it when the middle reaches the temperature in the method."],
 begin:"Check your chocolate's label if you're baking gluten-free: most bars are, but some are made on shared lines.",
 styles:{
 fudgy:{t:"Dense & fudgy",d:"Truffle-like, very rich",sub:"Baked low in a water bath: dense, smooth and truffle-like",temp:325,bake:[30,40],chill:360,bstate:"melted",bn:"melted",easy:1,prep:20,
  ing:{bchoc:340,butter:225,white:100,egg:6,vanilla:1,salt:.25},
  look:{crumb:"#3a1c10",top:"#2a140a",frost:"#3a1c10",layers:1,h:60},
  why:[["Lots of chocolate","Dense and intense."],["Unwhipped eggs, just whisked","A smooth, truffle-like texture."],["Water bath","Gentle heat, no dry edges."],["Overnight chill","Firms it to a clean slice."]],
  cmp:["Lots","Lots","6, whisked","Water bath","325°F","Dense, fudgy"],
  steps:c=>[["Prep","Heat the oven to "+c.temp+". Grease the springform, line the bottom with parchment and wrap the outside in two layers of heavy foil. Put a kettle on."],
   ["Melt","Melt the chocolate and "+c.fat+" together over low heat or in short bursts in the microwave, stirring until smooth. Cool 5 minutes."+c.mixIn],
   ["Mix","Whisk the "+c.egg+", sugar, vanilla and salt just to combine, then whisk into the chocolate until smooth and glossy. Don't whip in air."],
   ["Bake","Pour into the pan and set it in a roasting pan. Pour hot water into the roasting pan to come halfway up the sides. Bake "+c.bake+", until the edges are set and the center wobbles slightly, about 150°F (66°C) in the center.","Use pasteurized eggs if you're baking for anyone pregnant, very young, elderly or with a weakened immune system."],
   ["Chill","Lift out of the water, cool on a rack for 1 hour, then chill at least 6 hours or overnight. Run a hot knife round the edge before releasing."+c.top]]},
 souffle:{t:"Fallen soufflé",d:"Lighter, mousse-like, cracked top",sub:"Whipped eggs make it rise, crack and fall into a light, mousse-like cake",temp:350,bake:[35,40],chill:60,bstate:"melted",bn:"melted",prep:30,
  ing:{bchoc:225,butter:113,white:150,egg:6,cocoa:15,vanilla:1,salt:.25},
  look:{crumb:"#4a2516",top:"#2e170e",frost:"#4a2516",layers:1,h:75},
  why:[["Whipped eggs","Air lifts the cake, which falls into a light, mousse-like crumb."],["Less chocolate and butter","Lighter in every sense."],["A little cocoa","Adds depth and a bit of structure."],["No water bath","A hotter, drier bake to set the foam."]],
  cmp:["Less","Less","6, whipped","Whipped, no bath","350°F","Light, mousse-like"],
  steps:c=>[["Prep","Heat the oven to "+c.temp+". Grease the springform and line the bottom with parchment."],
   ["Melt","Melt the chocolate and "+c.fat+" together, stirring until smooth. Whisk in the cocoa, vanilla and salt and cool 5 minutes."+c.mixIn],
   ["Whip","Whip the "+c.egg+" and sugar on high for 5 to 7 minutes, until pale, thick and tripled, and batter dripped from the whisk sits on top in a ribbon for a few seconds."],
   ["Fold","Fold a third of the eggs into the chocolate to loosen it, then fold in the rest gently until no streaks remain."],
   ["Bake","Pour into the pan and bake "+c.bake+", until puffed, cracked on top and set at the edges, about 160°F (71°C) in the center."],
   ["Cool","Cool in the pan on a rack at least 1 hour. It sinks in the middle as it cools: that's the fallen soufflé. Release and serve at room temperature or chilled."+c.top]]}}};
AX["flourless-chocolate-cake"]={a:["Texture","Dense","Medium","Light"],b:["Richness","Light","Rich","Intense"],pos:{fudgy:[0,1],souffle:[1,.4]},
 presets:[["Dense & fudgy","fudgy"],["Our pick","",[.3,.8],"Fudgy with a little lift"],["Fallen soufflé","souffle"]]};
FIX["flourless-chocolate-cake"]=[
 {q:"Grainy or greasy",cause:"The chocolate overheated or seized.",fix:"Melt gently, stirring, and cool before the eggs go in."},
 {q:"Water got in",cause:"The foil leaked.",fix:"Wrap in two layers of heavy-duty foil, or set the springform inside a slightly bigger cake pan."},
 {q:"Dry, cracked edges",cause:"Overbaked or no water bath.",fix:"Use the water bath and go by the center temperature.",apply:{l:"Switch to Dense & fudgy",style:"fudgy"}},
 {q:"Messy slices",cause:"Cut warm or with a cold knife.",fix:"Chill overnight and cut with a knife dipped in hot water and wiped dry between cuts."}];
R["flourless-chocolate-cake"].timeline=[[0,null,"Into the oven","Glossy chocolate batter."],[.4,null,"Edges set","The eggs set at the edges first."],[.8,140,"Center thickens","The middle still wobbles."],[1,150,"Pull it","About 150°F (66°C) in the dense style, 160°F (71°C) in the soufflé style."],[1.5,null,"Chill","It sets firm as it cools."]];
}

const YLOAF={l95:{l:"9×5 in loaf",s:"23×13 cm",a:64,sq:14},l85:{l:"8½×4½ in loaf",s:"22×11 cm",a:64,sq:14,dt:3}};
const done190=" about 190°F (88°C) in the center.";

function batchC({R,ING,AX,FIX}){
Object.assign(ING,{
 poppy:{n:'Poppy seeds, for the top',tsp:3,top:1},
 tsesame:{n:'Sesame seeds, for the top',tsp:3,top:1,al:'sesame'},
 teverything:{n:'Everything bagel seasoning, for the top',tsp:3.5,top:1,al:'sesame'},
 swsugar:{n:'Granulated sugar, for the swirl',cup:200,top:1},
 swcin:{n:'Ground cinnamon, for the swirl',tsp:2.6,top:1},
 swbrown:{n:'Light brown sugar, for the swirl',cup:200,top:1},
 parm:{n:'Parmesan, finely grated',cup:90,top:1,al:'milk'},
 bkchoc:{n:'Bittersweet chocolate, finely chopped, for the filling',cup:170,top:1},
 bkbutter:{n:'Butter, softened, for the filling',cup:227,stick:1,top:1,al:'milk'},
 bkpsugar:{n:'Powdered sugar, for the filling',cup:120,top:1},
 bkcocoa:{n:'Cocoa powder, for the filling',cup:85,top:1},
 bksyrup:{n:'Simple syrup: equal parts sugar and water, simmered to dissolve',cup:300,top:1},
 stbutter:{n:'Butter, for the caramel',cup:227,stick:1,top:1,al:'milk'},
 stbrown:{n:'Light brown sugar, for the caramel',cup:200,top:1},
 sthoney:{n:'Honey or light corn syrup, for the caramel',cup:340,top:1},
 stcream:{n:'Heavy cream, for the caramel',cup:238,top:1,al:'milk'}});

/* ===================== Challah ===================== */
const chSteps=(dough,shape)=>c=>[["Dough",dough(c)+" Knead 8 to 10 minutes, until smooth, soft and elastic. The dough should feel tacky but not sticky.","Challah dough is stiffer than sandwich bread so the braid holds its shape."],
 ["Rise","Cover and let rise until doubled, 1½ to 2 hours."],
 ["Braid",shape],
 ["Proof","Brush with the egg wash, cover loosely and let rise until puffy and about 1½ times the size, 45 to 60 minutes. Heat the oven to "+c.temp+"."],
 ["Bake","Brush again with the egg wash"+(c.mixKey==="poppy"?" and sprinkle with poppy seeds":c.mixKey==="sesame"?" and sprinkle with sesame seeds":"")+" and bake "+c.bake+", until deep golden brown and shiny,"+done190,"Lay a sheet of foil loosely over the top after 20 minutes if it browns fast: the honey and eggs color quickly."],
 ["Cool","Cool on a rack at least 30 minutes before slicing."+c.top]];
const chBraid=c=>{const L=c.units*(c.panKey==="two"?2:1);return (L>1?"Divide the dough into "+L+" equal parts. For each loaf, divide":"Divide")+" into 6 equal pieces (or 3 for a simpler braid) and roll each into a rope about "+(c.panKey==="two"?"12 in (30 cm)":"16 in (40 cm)")+" long. "+(c.panKey==="round"?"Braid as usual, then coil the braid into a spiral and tuck the end underneath.":"Pinch the ends together at the top and braid, tucking the ends under.")+" Set on a parchment-lined sheet."};
R.challah={n:"Challah",full:"challah",hero:"#C98A3A",isNew:1,lock:["egg"],
 lede:"Challah is a braided egg bread: rich and golden but made with oil, not butter, so it's dairy-free. Honey gives a soft, sweet crumb and a deep mahogany crust. Braid three strands for an easy loaf or six for a showstopper.",
 batch:"pan",unit:"slices",cap:"One braided loaf, side view",panDef:"one",pans:{one:{l:"One large braid",s:"on a sheet",a:64,sq:14},two:{l:"Two smaller braids",s:"same dough, on one sheet",a:64,sq:16,dt:-8},round:{l:"One round loaf",s:"coiled, for holidays",a:64,sq:14,dt:5}},
 mixL:"Topping",mix:{plain:{l:"Plain"},sesame:{l:"Sesame",add:{tsesame:2}},poppy:{l:"Poppy seed",add:{poppy:2}},raisin:{l:"Raisin",add:{raisins:120},fold:"Knead in the raisins at the end of kneading."}},
 extras:{},
 cmpRows:["Sweetener","Eggs","Fat","Dough","Oven","Crumb"],
 cast:[["Eggs","The gold","Color, richness and a soft, cottony crumb."],["Oil","The pareve fat","Keeps it dairy-free and tender."],["Honey","The sweetness","Soft crumb and a deep, shiny crust."],["Bread flour","The strength","Enough gluten to hold a tight braid."],["Egg wash","The shine","Twice: once before proofing, once before baking."]],
 oven:{melt:"The oil in the dough warms and the braid relaxes.",set:"The egg proteins set the crumb.",starch:"Starches set the soft, stretchy crumb.",steam:"Oven spring opens the braid.",maillard:"Eggs and honey brown the crust deeply.",caramel:"The honey caramelizes on the crust. Lay a sheet of foil loosely over the top if it gets too dark."},
 hw:[["A large baking sheet","With parchment, for the braid."],["A pastry brush","For two coats of egg wash."],["An instant-read thermometer","About 190°F (88°C) in the center means it's done."]],
 myth:["A six-strand braid is too hard for beginners","Myth","It's the same move over and over: outside strand over two, under one. Start with three strands if you like."],
 begin:"Roll the ropes thicker in the middle and thinner at the ends for a braid that's plump in the center.",
 styles:{
 classic:{t:"Classic honey",d:"Soft, golden, lightly sweet",sub:"Honey, oil and eggs: the classic Shabbat loaf",temp:350,bake:[30,35],chill:0,bstate:"oil",easy:1,prep:45,
  ing:{bread:500,water:180,yeast:2.25,salt:1.75,egg:2,yolk:1,oil:60,honey:70,wash:1},
  look:{c1:"#a8601e",c2:"#f6d98c",dome:3},
  why:[["Honey","A soft crumb and a deep, shiny crust."],["Oil","Dairy-free and tender."],["Two eggs plus a yolk","Rich color and flavor."],["A stiff dough","Holds a crisp, defined braid."]],
  cmp:["Honey","2 + 1 yolk","Oil","Stiff","350°F","Soft, cottony"],
  steps:chSteps(c=>"Mix the flour, yeast and salt. Add the lukewarm water, "+c.egg+", yolk, oil and honey and mix into a shaggy dough."+c.mixIn,"")},
 rich:{t:"Extra rich",d:"Sweeter, eggier, softer",sub:"More eggs, oil and sugar for a sweeter, extra-soft loaf",temp:350,bake:[30,35],chill:0,bstate:"oil",prep:45,
  ing:{bread:500,water:130,yeast:2.25,salt:1.75,egg:3,yolk:1,oil:80,white:40,honey:40,wash:1},
  look:{c1:"#9a561a",c2:"#f8dc8a",dome:3},
  why:[["Three eggs plus a yolk","Deeper yellow and richer."],["More oil","Even softer and keeps longer."],["Sugar and honey","Sweeter, bakery-style."],["Less water","The extra eggs bring the liquid."]],
  cmp:["Sugar + honey","3 + 1 yolk","More oil","Soft","350°F","Rich, soft"],
  steps:chSteps(c=>"Mix the flour, sugar, yeast and salt. Add the lukewarm water, "+c.egg+", yolk, oil and honey and mix into a shaggy dough."+c.mixIn,"")}}};
for(const k in R.challah.styles){const st=R.challah.styles[k],f=st.steps;st.steps=c=>{const o=f(c);o[2]=["Braid",chBraid(c)];return o}}
AX.challah={a:["Richness","Classic","Medium","Rich"],b:["Sweetness","Light","Medium","Sweet"],pos:{classic:[0,.4],rich:[1,1]},
 presets:[["Classic honey","classic"],["Our pick","",[.4,.6],"Classic, a little richer"],["Extra rich","rich"]]};
FIX.challah=[
 {q:"Braid split or tore open",cause:"Underproofed.",fix:"Let it rise until puffy and 1½ times the size before baking."},
 {q:"Braid spread and lost its shape",cause:"Overproofed, or the dough was too wet.",fix:"Bake when a fingertip dent springs back slowly, and keep the dough tacky, not sticky."},
 {q:"Dark crust, raw middle",cause:"Honey and eggs brown before the center bakes.",fix:"Lay a sheet of foil loosely over the top after 20 minutes and bake to about 190°F (88°C) inside."},
 {q:"Dry",cause:"Too much flour added while kneading.",fix:"Knead with oiled hands instead of more flour.",apply:{l:"Switch to Extra rich",style:"rich"}}];
R.challah.timeline=[[0,null,"Into the oven","A shiny, puffy braid."],[.25,140,"Oven spring","The braid opens up."],[.6,170,"Crumb sets","The egg sets the crumb."],[.85,null,"Mahogany","The crust browns deeply; tent if needed."],[1,190,"Done","About 190°F (88°C) in the center."]];

/* ===================== Ciabatta ===================== */
const ciSteps=(mix,rise)=>c=>[["Mix",mix(c)+c.mixIn,"Very wet dough is what makes ciabatta's big, glossy holes. Don't add flour."],
 ["Stretch and fold",rise(c)],
 ["Shape","Turn the dough onto a well-floured counter. Without punching it down, "+(c.panKey==="rolls"?"cut it into "+8*c.units+" equal squares and gently stretch each to about 4 in (10 cm)":"cut it into "+(c.panKey==="big"?3:2)*c.units+" equal pieces and gently stretch each into a rough rectangle about 10×4 in (25×10 cm)")+". Set on a floured sheet of parchment, flour the tops and cover."],
 ["Proof","Let rise until puffy and wobbly, 45 to 60 minutes. Meanwhile put a baking stone or upside-down sheet pan on the middle rack, a metal pan on the bottom rack, and heat the oven to "+c.temp+"."],
 ["Bake","Slide the loaves, on their parchment, onto the hot stone and pour 1 cup (240 ml) of hot water into the pan below for steam. Bake "+c.bake+", until deep golden, crisp and about 205°F (96°C) in the center.","The steam keeps the crust soft for the first minutes so the loaves can spring."],
 ["Cool","Cool on a rack at least 45 minutes before slicing."+c.top]];
R.ciabatta={n:"Ciabatta",full:"ciabatta",hero:"#C99A55",isNew:1,
 lede:"Ciabatta is a very wet, slack dough that bakes into a flat, floury loaf with a crisp crust and huge, glossy holes. There's no kneading: a few rounds of stretch-and-fold build the strength. It's perfect for sandwiches and dipping in olive oil.",
 batch:"pan",unit:"slices",cap:"One loaf, side view",panDef:"two",pans:{two:{l:"Two loaves",s:"on one sheet",a:64,sq:16},rolls:{l:"8 sandwich rolls",s:"about 4 in (10 cm)",a:64,sq:8,dt:-8},big:{l:"Three loaves",s:"1½ times the dough",a:96,sq:24}},
 mixL:"Add-ins",mix:{plain:{l:"Plain"},olive:{l:"Olive",add:{olives:100},fold:"Fold in the olives during the first stretch and fold."},rosemary:{l:"Rosemary",add:{rosemary:4},fold:"Mix in the rosemary with the water."}},
 extras:{},
 cmpRows:["Flour","Water","Yeast","Method","Oven","Crumb"],
 cast:[["Water","The holes","About 80% of the flour's weight. The wetter the dough, the bigger the holes."],["Bread flour","The strength","High protein to hold all that water."],["Stretch and fold","The kneading","Four gentle folds build strength without knocking out the air."],["Olive oil","The tenderness","A little makes the crumb softer and the crust thinner."],["Steam","The crust","A pan of hot water gives a crisp, crackly crust."]],
 oven:{melt:"Not much fat. The wet dough relaxes on the hot stone.",set:"The crust sets once the steam clears.",starch:"Starches gelatinize around the big bubbles, making them glossy.",steam:"Water in the dough and the pan of steam help the loaves spring.",maillard:"The crust turns deep golden under the flour.",caramel:"Only the darkest edges."},
 hw:[["A baking stone or steel","Strong heat from below for spring and a crisp bottom."],["A bench scraper","Handles very wet dough."],["A metal pan for steam","Any old roasting pan on the bottom rack."]],
 myth:["Sticky dough needs more flour","Myth","For ciabatta, sticky is right. Wet your hands instead of flouring them, and use a scraper."],
 begin:"Use a scraper and wet hands, and resist adding flour: the stickiness is the recipe.",
 styles:{
 sameday:{t:"Same-day",d:"Open, chewy, ready by dinner",sub:"A wet dough and stretch-and-folds, ready in about 4 hours",temp:450,bake:[22,28],chill:150,bstate:"oil",easy:1,prep:30,
  ing:{bread:500,water:400,yeast:1.5,salt:1.75,olive:15},
  look:{c1:"#c99a55",c2:"#f3e6c8",dome:0},
  why:[["80% water","Big, open holes."],["Stretch and folds","Strength without kneading."],["Gentle shaping","Keeps the air in."],["Steam","A crisp, crackly crust."]],
  cmp:["Bread","80%","1½ tsp","Folds","450°F, steam","Open, chewy"],
  steps:ciSteps(c=>"Stir the flour, yeast and salt in a large bowl. Add the water and olive oil and stir until no dry flour remains. Cover and rest 30 minutes.",c=>"With wet hands, grab one side of the dough, stretch it up and fold it over. Turn the bowl and repeat on all four sides. Cover. Do this 4 times, 30 minutes apart, then let it rise until doubled and bubbly, about 1 hour more.")},
 overnight:{t:"Overnight",d:"Deeper flavor, bigger holes",sub:"Less yeast and a night in the fridge for more flavor",temp:450,bake:[22,28],chill:720,bstate:"oil",prep:30,
  ing:{bread:500,water:400,yeast:.5,salt:1.75,olive:15},
  look:{c1:"#b98a48",c2:"#f3e6c8",dome:0},
  why:[["Less yeast","A slow rise builds flavor."],["A night in the fridge","Deeper, wheatier taste and blistered crust."],["Same folds","Strength without kneading."],["Cold dough","Easier to handle."]],
  cmp:["Bread","80%","½ tsp","Folds, fridge","450°F, steam","Open, flavorful"],
  steps:ciSteps(c=>"Stir the flour, yeast and salt in a large bowl. Add the water and olive oil and stir until no dry flour remains. Cover and rest 30 minutes.",c=>"With wet hands, stretch and fold the dough over itself on all four sides. Do this 3 times, 30 minutes apart, then cover and refrigerate 12 to 24 hours. Let it sit at room temperature for 1 hour before shaping.")}}};
AX.ciabatta={a:["Rise","Same day","Medium","Overnight"],b:["Holes","Open","Very open","Huge"],pos:{sameday:[0,.5],overnight:[1,.8]},
 presets:[["Same-day","sameday"],["Our pick","",[.6,.7],"Mostly overnight flavor"],["Overnight","overnight"]]};
FIX.ciabatta=[
 {q:"Flat and dense",cause:"Too few folds, or the dough was degassed when shaping.",fix:"Do every fold and handle the dough gently."},
 {q:"Small, even holes",cause:"Too much flour added, or dough too dry.",fix:"Weigh the water and don't flour your hands; wet them."},
 {q:"Pale, soft crust",cause:"No steam, or stone not hot.",fix:"Heat the stone 45 minutes and add the hot water as the bread goes in."},
 {q:"Gummy crumb",cause:"Sliced too soon.",fix:"Bake to about 205°F (96°C) and cool 45 minutes."}];
R.ciabatta.timeline=[[0,null,"Into the oven","Flat, floury, wobbly loaves onto a hot stone."],[.2,null,"Steam","The pan of water steams; the loaves spring."],[.5,180,"Crust sets","The steam clears and the crust firms."],[.8,null,"Golden","The crust browns under the flour."],[1,205,"Done","About 205°F (96°C) in the center."]];

/* ===================== Pita ===================== */
const ptSteps=dough=>c=>[["Dough",dough(c)+" Knead 5 to 7 minutes, until smooth and elastic."+c.mixIn],
 ["Rise","Cover and let rise until doubled, about 1 to 1½ hours."],
 ["Heat the oven","Put a baking steel, stone or upside-down heavy sheet pan on the lowest rack and heat the oven to "+c.temp+" for 45 minutes.","Pitas puff when the bottom hits blazing heat and the water inside flashes to steam."],
 ["Shape","Divide into "+c.n+" equal pieces and roll into balls. Cover and rest 15 minutes. Roll each into a round about ¼ in (6 mm) thick, keeping it even and free of creases or tears."],
 ["Bake","Bake 2 or 3 at a time, right on the hot surface, "+c.bake+", until puffed like a balloon and pale with a few golden spots.","Don't let them brown much: a dark pita turns crisp instead of soft."],
 ["Keep soft",(c.mixKey==="zaatar"?"Brush the hot pitas lightly with olive oil and sprinkle with the garlic powder and oregano. ":"")+"Stack the hot pitas in a clean towel as they come out, so the steam keeps them soft."+c.top]];
R.pita={n:"Pita bread",full:"pita bread",hero:"#E2B46A",isNew:1,
 lede:"Pita is a simple lean dough rolled thin and baked on a screaming-hot surface. The bottom sets instantly, the water inside flashes to steam, and the bread puffs like a balloon, making the pocket. It takes 3 minutes in the oven and turns any meal into a feast.",
 batch:"pan",unit:"pitas",cap:"One pita, puffed",panDef:"eight",pans:{eight:{l:"8 pitas, about 7 in",s:"18 cm",a:64,sq:8},twelve:{l:"12 smaller pitas",s:"about 5 in (13 cm)",a:64,sq:12,dt:-1},big:{l:"12 pitas, 7 in",s:"1½ times the dough",a:96,sq:12}},
 mixL:"Flavor",mix:{plain:{l:"Plain"},zaatar:{l:"Garlic and herb",add:{herbs:2}}},
 extras:{},
 cmpRows:["Flour","Water","Oil","Knead","Oven","Texture"],
 cast:[["Heat","The puff","A preheated steel or stone at 475°F (245°C) sets the bottom fast and flashes the water to steam."],["Even rolling","The pocket","An even thickness with no tears lets the steam inflate the whole pita."],["Lean dough","The chew","Flour, water, yeast, salt and a splash of oil."],["A towel","The softness","Hot pitas stacked in a towel steam each other soft."]],
 oven:{melt:"A splash of oil keeps the dough supple.",set:"The bottom sets the instant it hits the hot surface.",starch:"The two thin layers set separately.",steam:"Water flashes to steam and puffs the pita into a balloon, splitting the layers into a pocket.",maillard:"A few golden spots. Any more and it goes crisp.",caramel:"Not wanted."},
 hw:[["A baking steel or stone","Stores the fierce heat that makes the puff."],["A rolling pin","For even, ¼ in (6 mm) rounds."],["A clean kitchen towel","Keeps the pitas soft."]],
 myth:["Pitas need a special oven","Myth","A home oven at full heat with a steel, stone or upside-down heavy sheet pan puffs them every time."],
 begin:"Roll evenly and don't flip or fold the rounds: a crease seals the layers together and that spot won't puff.",
 styles:{
 classic:{t:"Classic white",d:"Soft, puffy, big pocket",sub:"The classic soft white pita with a big pocket",temp:475,bake:[3,5],chill:0,bstate:"oil",easy:1,prep:30,
  ing:{flour:360,water:235,yeast:1.5,salt:1.5,olive:15,white:4},
  look:{c1:"#ecc483",c2:"#c88a3a"},
  why:[["65% water","Soft but easy to roll."],["A little oil","Tender and supple."],["A pinch of sugar","Helps the yeast and the golden spots."],["475°F on a steel","The heat that puffs them."]],
  cmp:["All-purpose","65%","A splash","5–7 min","475°F","Soft, puffy"],
  steps:ptSteps(c=>"Mix the flour, yeast, sugar and salt. Add the warm water and olive oil and mix into a shaggy dough.")},
 wheat:{t:"Whole wheat",d:"Nutty, hearty, still puffs",sub:"Half whole wheat, with a little more water",temp:475,bake:[3,5],chill:0,bstate:"oil",prep:30,
  ing:{flour:180,ww:180,water:250,yeast:1.5,salt:1.5,olive:15,white:4},
  look:{c1:"#d9a865",c2:"#a8692f"},
  why:[["Half whole wheat","Nutty and hearty."],["More water","Bran soaks it up."],["Same heat","Still puffs."],["A rest after dividing","Relaxes the bran-heavy dough so it rolls thin."]],
  cmp:["Half whole wheat","69%","A splash","5–7 min","475°F","Hearty"],
  steps:ptSteps(c=>"Mix both flours, the yeast, sugar and salt. Add the warm water and olive oil and mix into a shaggy dough.")}}};
AX.pita={a:["Flour","White","Part wheat","Whole wheat"],b:["Texture","Soft","Medium","Hearty"],pos:{classic:[0,0],wheat:[1,1]},
 presets:[["Classic white","classic"],["Our pick","",[.3,.3],"Mostly white, a little wheat"],["Whole wheat","wheat"]]};
FIX.pita=[
 {q:"Didn't puff",cause:"Surface not hot enough, or rolled unevenly, creased or torn.",fix:"Heat the steel 45 minutes and roll evenly without folds."},
 {q:"Crisp, not soft",cause:"Baked too long.",fix:"Pull them as soon as they puff, with only a few golden spots, and stack in a towel."},
 {q:"Puffed only in one spot",cause:"Thicker in some places.",fix:"Roll to an even ¼ in (6 mm)."},
 {q:"Tough",cause:"Too much flour while rolling.",fix:"Use the lightest dusting."}];
R.pita.timeline=[[0,null,"Onto the steel","A thin round hits a blazing-hot surface."],[.3,null,"Bottom sets","The bottom sets instantly."],[.6,212,"Puff","Water flashes to steam and inflates the pita."],[1,null,"Done","Puffed like a balloon, with a few golden spots."]];

/* ===================== Baguettes ===================== */
const bgSteps=(dough,rise)=>c=>[["Dough",dough(c)+" Knead 5 to 7 minutes, until smooth and springy."+c.mixIn],
 ["Rise",rise(c)],
 ["Pre-shape","Divide into "+(c.panKey==="six"?6:c.panKey==="two"?2:3)*c.units+" equal pieces. Pat each into a rectangle and roll up loosely into a log. Cover and rest 20 minutes."],
 ["Shape","Roll each log into a tight cylinder, then roll it out from the middle with both hands to about "+(c.panKey==="six"?"8 in (20 cm)":"15 in (38 cm)")+", tapering the ends. Set seam side up in a floured towel, pleated between loaves, or on parchment. Cover and proof 45 to 60 minutes, until puffy. Meanwhile put a stone or upside-down sheet pan on the middle rack, a metal pan on the bottom rack, and heat the oven to "+c.temp+"."],
 ["Bake","Score each loaf with 3 to 5 long, shallow diagonal slashes. Slide onto the hot stone, pour 1 cup (240 ml) of hot water into the pan below and bake "+c.bake+", until deep golden brown and crackly, about 205°F (96°C) in the center.","Score at a shallow angle, almost flat, so each cut opens into an ear."],
 ["Cool","Cool on a rack at least 30 minutes. Listen: the crust crackles as it cools."+c.top]];
R.baguettes={n:"Baguettes",full:"baguettes",hero:"#C98A3A",isNew:1,
 lede:"A baguette is four ingredients and all technique: a lean dough, a long, slow rise, tight shaping, sharp scoring and a burst of steam. Same-day loaves are crusty and good; an overnight rise in the fridge gives the creamy crumb and nutty flavor of a bakery loaf.",
 batch:"pan",unit:"slices",cap:"One loaf, side view",panDef:"three",pans:{three:{l:"Three baguettes",s:"about 15 in (38 cm)",a:64,sq:15},six:{l:"Six demi-baguettes",s:"about 8 in (20 cm)",a:64,sq:30,dt:-6},two:{l:"Two baguettes",s:"two-thirds of the dough",a:43,sq:10}},
 mixL:"Flour",mix:{plain:{l:"All-purpose"},rye:{l:"A little rye",names:{flour:"All-purpose flour, minus 50 g swapped for rye flour"},al:'wheat'}},
 extras:{},
 cmpRows:["Flour","Water","Yeast","Rise","Oven","Crumb"],
 cast:[["All-purpose flour","The body","French flour is moderate in protein. All-purpose is a closer match than bread flour."],["Water","The crumb","About 72%: wet enough for an open crumb, firm enough to shape."],["Time","The flavor","A long, cool rise brings out sweet, nutty wheat flavors."],["Scoring","The ears","Shallow, overlapping cuts let the loaf expand and open into ridges."],["Steam","The crust","Keeps the crust soft at first, then lets it turn thin and crackly."]],
 oven:{melt:"No fat. The dough relaxes onto the hot stone.",set:"The crust sets once the steam is gone.",starch:"Starches gelatinize into a creamy crumb.",steam:"Oven spring opens the score marks into ears.",maillard:"The crust turns deep golden.",caramel:"The edges of the ears darken and caramelize."},
 hw:[["A baking stone or steel","Even, strong bottom heat."],["A lame or razor blade","Scores clean, shallow cuts."],["A linen couche or floured towel","Holds the loaves' shape while they proof."]],
 myth:["Bread flour makes better baguettes","Myth","French flour is close to all-purpose. Bread flour gives a chewier, tighter crumb and a thicker crust."],
 begin:"Practice the shaping: a tight surface is what makes a baguette hold its shape and score cleanly.",
 styles:{
 sameday:{t:"Same-day",d:"Crusty, light, ready by dinner",sub:"More yeast and a warm rise, ready in about 4 hours",temp:475,bake:[20,25],chill:120,bstate:"oil",easy:1,prep:45,
  ing:{flour:500,water:360,yeast:1.5,salt:1.75},
  look:{c1:"#c98a3a",c2:"#f3e2bd",dome:1},
  why:[["72% water","Open but shapeable."],["More yeast","Rises in about 2 hours."],["Steam","A crackly crust."],["475°F","Fast spring and a deep crust."]],
  cmp:["All-purpose","72%","1½ tsp","2 h","475°F, steam","Light, open"],
  steps:bgSteps(c=>"Mix the flour, yeast and salt, add the lukewarm water and mix into a shaggy dough.",c=>"Cover and let rise until doubled, about 2 hours, folding the dough over itself once after the first hour.")},
 overnight:{t:"Overnight",d:"Nutty, creamy crumb, bakery-style",sub:"A pinch of yeast and a night in the fridge",temp:475,bake:[20,25],chill:840,bstate:"oil",prep:45,
  ing:{flour:500,water:360,yeast:.5,salt:1.75},
  look:{c1:"#b9772e",c2:"#f3e2bd",dome:1},
  why:[["Less yeast","A slow rise for flavor."],["A night in the fridge","Nutty flavor and a blistered crust."],["Same water","Same shaping."],["Cold dough","Easier to shape tightly."]],
  cmp:["All-purpose","72%","½ tsp","Overnight","475°F, steam","Creamy, nutty"],
  steps:bgSteps(c=>"Mix the flour, yeast and salt, add the cool water and mix into a shaggy dough.",c=>"Cover and leave at room temperature 1 hour, fold the dough over itself, then refrigerate 12 to 18 hours. Let it sit 1 hour at room temperature before dividing.")}}};
AX.baguettes={a:["Rise","Same day","Medium","Overnight"],b:["Crumb","Light","Medium","Creamy"],pos:{sameday:[0,0],overnight:[1,1]},
 presets:[["Same-day","sameday"],["Our pick","",[.7,.7],"Mostly overnight flavor"],["Overnight","overnight"]]};
FIX.baguettes=[
 {q:"Flat loaves that spread",cause:"Shaped loosely, or overproofed.",fix:"Roll a tight surface and bake when a dent springs back slowly."},
 {q:"Scores didn't open",cause:"Cuts too deep and vertical, or no steam.",fix:"Score shallow and almost flat, and add steam right away."},
 {q:"Thick, hard crust",cause:"Bread flour, or baked too long at too low a heat.",fix:"Use all-purpose and a hot 475°F (245°C) oven."},
 {q:"Pale",cause:"Oven or stone not hot enough.",fix:"Preheat the stone at least 45 minutes."}];
R.baguettes.timeline=[[0,null,"Into the oven","Scored loaves onto a hot stone, with steam."],[.25,null,"Oven spring","The scores burst open into ears."],[.5,180,"Crust sets","The steam clears and the crust firms."],[.85,null,"Deep golden","The crust browns and crackles."],[1,205,"Done","About 205°F (96°C) in the center."]];

/* ===================== Burger buns ===================== */
const bbSteps=dough=>c=>[["Dough",dough(c)+" Knead 6 to 8 minutes, until smooth, soft and elastic."+c.mixIn],
 ["Rise","Cover and let rise until doubled, about 1 to 1½ hours."],
 ["Shape","Divide into "+c.n+" equal pieces and roll each into a tight ball. Set on a parchment-lined sheet, 3 in (8 cm) apart, and flatten each with your palm to about "+({twelve:"2½ in (6 cm)",big:"4 in (10 cm)"}[c.panKey]||"3½ in (9 cm)")+" wide."],
 ["Proof","Cover and let rise until puffy, 45 to 60 minutes. Heat the oven to "+c.temp+"."],
 ["Bake","Brush with the egg wash"+({sesame:", sprinkle with sesame seeds,",everything:", sprinkle with everything seasoning,"}[c.mixKey]||"")+" and bake "+c.bake+", until golden brown,"+done190],
 ["Cool","Cool on a rack at least 30 minutes, then slice. Toast cut sides in a hot pan before serving."+c.top]];
R["burger-buns"]={n:"Burger buns",full:"burger buns",hero:"#D9963D",isNew:1,
 lede:"Homemade burger buns are soft, rich enough to stay tender and sturdy enough to hold a juicy burger. Milk, a little butter and an egg make the classic bun; more butter and egg make a brioche-style bun with a glossy top.",
 batch:"pan",unit:"buns",cap:"One bun, side view",panDef:"eight",pans:{eight:{l:"8 burger buns",s:"about 4 in (10 cm)",a:64,sq:8},twelve:{l:"12 slider buns",s:"about 2½ in (6 cm)",a:64,sq:12,dt:-4},big:{l:"6 big buns",s:"about 4½ in (11 cm)",a:64,sq:6,dt:3}},
 mixL:"Topping",mix:{sesame:{l:"Sesame",add:{tsesame:3}},plain:{l:"Plain"},everything:{l:"Everything",add:{teverything:3}}},
 extras:{},
 cmpRows:["Liquid","Fat","Egg","Sugar","Oven","Crumb"],
 cast:[["Milk","The softness","Milk proteins and sugar make a tender, soft crumb."],["Butter","The richness","Keeps the bun soft for days."],["Egg","The color","Richer dough and a golden crumb."],["Bread flour","The strength","Holds up to a juicy burger."],["Egg wash","The shine","A glossy, golden top that holds the seeds."]],
 oven:{melt:"The butter softens and the buns relax.",set:"The egg sets the crumb.",starch:"Starches set the soft crumb.",steam:"Oven spring puffs the buns.",maillard:"Milk sugars and the egg wash brown the tops.",caramel:"Not reached at this oven heat."},
 hw:[["A baking sheet with parchment","The buns spread a little as they rise."],["A bench scraper","Divides the dough evenly."],["An instant-read thermometer","About 190°F (88°C) means done."]],
 myth:["Homemade buns are too soft for burgers","Not these","Bread flour and a flattened shape make a bun that holds up. Toast the cut sides and it won't go soggy."],
 begin:"Flatten the balls before the last rise, or they bake up round like dinner rolls.",
 styles:{
 soft:{t:"Soft classic",d:"Soft, sturdy, everyday",sub:"Milk, a little butter and an egg",temp:375,bake:[15,18],chill:0,bstate:"soft",bn:"softened",easy:1,prep:40,
  ing:{bread:500,milk:240,water:60,egg:1,butter:45,white:30,yeast:2.25,salt:1.75,wash:1},
  look:{c1:"#c98a3a",c2:"#f6dfb0",soft:1},
  why:[["Milk","A soft, tender crumb."],["A little butter","Stays soft for days."],["One egg","Color and richness."],["Flattened shape","A wide, burger-sized bun."]],
  cmp:["Milk + water","A little butter","1","A little","375°F","Soft, sturdy"],
  steps:bbSteps(c=>"Mix the flour, sugar, yeast and salt. Add the warm milk and water, the "+c.egg+" and softened "+c.fat+" and mix into a shaggy dough.")},
 brioche:{t:"Brioche-style",d:"Rich, buttery, glossy",sub:"More butter and eggs for a rich, glossy bun",temp:375,bake:[15,18],chill:0,bstate:"soft",bn:"softened",prep:45,
  ing:{bread:500,milk:195,egg:2,butter:85,white:40,yeast:2.25,salt:1.75,wash:1},
  look:{c1:"#b8661e",c2:"#f6d98c",soft:1},
  why:[["More butter","Rich and tender."],["Two eggs","Golden crumb, glossy top."],["More sugar","Browns deeper."],["Same flattened shape","Burger-sized."]],
  cmp:["Milk","More butter","2","More","375°F","Rich, soft"],
  steps:bbSteps(c=>"Mix the flour, sugar, yeast and salt. Add the warm milk and the "+c.egg+" and mix until shaggy, then add the softened "+c.fat+" a piece at a time as you knead.")}}};
AX["burger-buns"]={a:["Richness","Classic","Medium","Brioche"],b:["Crumb","Light","Soft","Rich"],pos:{soft:[0,.5],brioche:[1,1]},
 presets:[["Soft classic","soft"],["Our pick","",[.4,.7],"Soft with a little extra butter"],["Brioche-style","brioche"]]};
FIX["burger-buns"]=[
 {q:"Buns came out round, not flat",cause:"Not flattened before the last rise.",fix:"Press each ball to about 3½ in (9 cm) wide."},
 {q:"Dense",cause:"Underproofed, or too much flour.",fix:"Let them get puffy before baking, and knead with oiled hands."},
 {q:"Dark tops, pale sides",cause:"Too high in the oven.",fix:"Bake on the middle rack."},
 {q:"Soggy under the burger",cause:"Not toasted.",fix:"Toast the cut sides in a hot pan."}];
R["burger-buns"].timeline=[[0,null,"Into the oven","Shiny, seeded rounds."],[.3,140,"Spring","The buns puff."],[.7,170,"Crumb sets","The egg sets the crumb."],[1,190,"Done","Golden brown, about 190°F (88°C) inside."]];

/* ===================== Cinnamon swirl bread ===================== */
const csSteps=dough=>c=>[["Dough",dough(c)+" Knead 8 to 10 minutes, until smooth and elastic."+c.mixIn],
 ["Rise","Cover and let rise until doubled, about 1 to 1½ hours."],
 ["Swirl","Mix the swirl sugar and cinnamon. Roll the dough into a rectangle about 8×16 in (20×40 cm). Brush with the egg wash, leaving a bare 1 in (2.5 cm) strip at one short end, and sprinkle the cinnamon sugar evenly. Roll up tightly from the other short end, pinch the seam and set seam side down in the greased pan.","Roll tight and skip butter in the filling: butter melts and opens a gap between the layers."],
 ["Proof","Cover and let rise until it crowns about 1 in (2.5 cm) above the rim, 45 to 60 minutes. Heat the oven to "+c.temp+"."],
 ["Bake","Brush the top with the egg wash and bake "+c.bake+", until deep golden,"+done190+" Lay a sheet of foil loosely over the top after 20 minutes if it browns fast."],
 ["Cool","Turn out and cool on a rack at least 1 hour before slicing."+c.top]];
R["cinnamon-swirl-bread"]={n:"Cinnamon swirl bread",full:"cinnamon swirl bread",hero:"#9A5A22",isNew:1,
 lede:"Cinnamon swirl bread is a soft sandwich loaf with a ribbon of cinnamon sugar rolled through it. Toast it, make French toast with it, or eat it plain. The trick is a tight roll and an egg-wash glue so the swirl doesn't open into a gap.",
 batch:"pan",unit:"slices",cap:"One loaf, sliced to show the swirl",panDef:"l85",pans:{l85:{l:"8½×4½ in loaf",s:"22×11 cm",a:64,sq:14},l95:{l:"9×5 in loaf",s:"23×13 cm, a little lower",a:64,sq:14,dt:-2}},
 mixL:"Add-ins",mix:{plain:{l:"Classic"},raisin:{l:"Raisin",add:{raisins:120},fold:"Knead in the raisins at the end of kneading."}},
 extras:{glaze:{l:"Vanilla glaze",add:{powdered:60,fmilk:15},step:" Whisk the powdered sugar and milk and drizzle over the cooled loaf."}},
 cmpRows:["Flour","Liquid","Sweetener","Swirl","Oven","Crumb"],
 cast:[["Soft dough","The loaf","Milk, butter and an egg for a tender sandwich crumb."],["Cinnamon sugar","The swirl","Dry, so it doesn't melt and leave a gap."],["Egg wash","The glue","Brushed under the sugar, it holds the layers together."],["A tight roll","The spiral","Loose rolling is what makes a hollow swirl."],["Thermometer","The doneness","Enriched loaves brown before they're done inside."]],
 oven:{melt:"The butter in the dough softens and the loaf relaxes.",set:"The egg sets the crumb.",starch:"Starches set the soft crumb around the swirl.",steam:"Oven spring lifts the loaf.",maillard:"Milk and egg brown the crust.",caramel:"Sugar at the ends of the swirl caramelizes."},
 hw:[["A metal 8½×4½ in loaf pan","A taller, rounder loaf."],["A rolling pin","An even rectangle rolls an even swirl."],["An instant-read thermometer","About 190°F (88°C) in the center."]],
 myth:["More butter in the swirl makes it better","Myth","Butter melts and steams, and the swirl separates into a cave. A dry cinnamon sugar on egg wash stays put."],
 begin:"Roll the dough as tightly as you can and pinch the seam well.",
 styles:{
 classic:{t:"Classic",d:"Soft, white, sweet swirl",sub:"A soft milk loaf with a cinnamon-sugar ribbon",temp:350,bake:[35,40],chill:0,bstate:"soft",bn:"softened",easy:1,prep:40,
  ing:{flour:400,milk:240,egg:1,butter:45,white:40,yeast:2.25,salt:1.5,swsugar:65,swcin:3,wash:1},
  look:{c1:"#c98a3a",c2:"#f6e6c3",dome:2},
  why:[["Milk and butter","Soft and tender, perfect for toast."],["An egg","Richer and golden."],["Dry cinnamon sugar","A tight swirl with no gap."],["8½×4½ in pan","A tall, rounded loaf."]],
  cmp:["All-purpose","Milk","Sugar","Cinnamon sugar","350°F","Soft"],
  steps:csSteps(c=>"Mix the flour, sugar, yeast and salt. Add the warm milk, the "+c.egg+" and softened "+c.fat+" and mix into a shaggy dough.")},
 wheat:{t:"Honey wheat",d:"Nutty, heartier, brown-sugar swirl",sub:"Part whole wheat with honey, and a brown-sugar swirl",temp:350,bake:[35,40],chill:0,bstate:"soft",bn:"softened",prep:40,
  ing:{flour:250,ww:150,milk:255,egg:1,butter:45,honey:45,yeast:2.25,salt:1.5,swbrown:70,swcin:3,wash:1},
  look:{c1:"#a8692f",c2:"#d9b88a",dome:2},
  why:[["Part whole wheat","Nutty and a little heartier."],["Honey","Mellow sweetness."],["Brown sugar swirl","Deeper, caramel flavor."],["A little more milk","Whole wheat drinks more."]],
  cmp:["Part whole wheat","Milk","Honey","Brown sugar","350°F","Hearty, soft"],
  steps:csSteps(c=>"Mix both flours, the yeast and salt. Add the warm milk, honey, the "+c.egg+" and softened "+c.fat+" and mix into a shaggy dough.")}}};
for(const k in R["cinnamon-swirl-bread"].styles){const st=R["cinnamon-swirl-bread"].styles[k];if(k==='wheat'){const f=st.steps;st.steps=c=>{const o=f(c);o[2]=["Swirl",o[2][1].replace("Mix the swirl sugar and cinnamon.","Mix the swirl brown sugar and cinnamon."),o[2][2]];return o}}}
AX["cinnamon-swirl-bread"]={a:["Flour","White","Part wheat","Wheat"],b:["Sweetness","Light","Medium","Sweet"],pos:{classic:[0,.6],wheat:[1,.5]},
 presets:[["Classic","classic"],["Our pick","",[.3,.6],"Classic, a little wheat"],["Honey wheat","wheat"]]};
FIX["cinnamon-swirl-bread"]=[
 {q:"Gap in the swirl",cause:"Rolled loosely, or butter in the filling.",fix:"Brush with egg wash, use dry cinnamon sugar and roll tightly."},
 {q:"Raw streak by the swirl",cause:"Underbaked.",fix:"Bake to about 190°F (88°C) in the center."},
 {q:"Sugar leaked and burned",cause:"No bare strip at the seam.",fix:"Leave 1 in (2.5 cm) bare and pinch the seam well."},
 {q:"Short, dense loaf",cause:"Underproofed.",fix:"Let it crown 1 in (2.5 cm) above the rim before baking."}];
R["cinnamon-swirl-bread"].timeline=[[0,null,"Into the oven","A domed loaf, swirl rolled inside."],[.25,140,"Oven spring","The loaf rises over the rim."],[.6,170,"Crumb sets","The egg sets the crumb."],[.85,null,"Golden","Lay a sheet of foil loosely over the top if needed."],[1,190,"Done","About 190°F (88°C) in the center."]];

/* ===================== Garlic knots ===================== */
const gkSteps=dough=>c=>[["Dough",dough(c)+" Knead 6 to 8 minutes, until smooth and springy."+c.mixIn],
 ["Rise","Cover and let rise until doubled, about 1 hour."],
 ["Shape","Divide into "+c.n+" equal pieces. Roll each into a rope about 8 in (20 cm) long and tie in a loose knot, tucking the ends under. Set on a parchment-lined sheet, 2 in (5 cm) apart."],
 ["Proof","Cover and let rise until puffy, about 30 minutes. Heat the oven to "+c.temp+"."],
 ["Bake","Bake "+c.bake+", until golden brown and the bottoms sound hollow when tapped."],
 ["Garlic butter","Meanwhile, stir the garlic powder and parsley into the melted garlic butter. Brush it generously over the hot knots"+(c.mixKey==="parm"?" and sprinkle with the Parmesan":"")+". Serve warm."+c.top,"Hot knots soak up the butter. Brush them the moment they come out."]];
R["garlic-knots"]={n:"Garlic knots",full:"garlic knots",hero:"#D9A04E",isNew:1,
 lede:"Garlic knots are pizza dough tied into knots, baked golden and brushed with garlic butter while they're hot. Soft and pull-apart or chewy like the pizzeria's, they're the best thing to make with a spare hour.",
 batch:"pan",unit:"knots",cap:"A few knots, top view",panDef:"sixteen",pans:{sixteen:{l:"16 knots",s:"on one sheet",a:64,sq:16},twelve:{l:"12 bigger knots",s:"on one sheet",a:64,sq:12,dt:2},big:{l:"24 knots",s:"1½ times the dough, two sheets",a:96,sq:24}},
 mixL:"Topping",mix:{classic:{l:"Garlic and parsley"},parm:{l:"Garlic Parmesan",add:{parm:25}}},
 extras:{},
 cmpRows:["Flour","Water","Fat","Knead","Oven","Texture"],
 cast:[["Pizza dough","The knot","Lean, springy dough ties into tidy knots."],["Garlic butter","The flavor","Brushed on hot so it soaks in."],["Parsley","The color","Dried keeps it simple; fresh is lovely too."],["A hot oven","The crust","Golden outside, soft inside."]],
 oven:{melt:"A little oil keeps the dough soft.",set:"The outside sets golden.",starch:"Starches set the soft, pull-apart crumb.",steam:"Oven spring puffs the knots.",maillard:"The knots brown to golden.",caramel:"Not reached."},
 hw:[["A baking sheet with parchment","Knots spread a little."],["A pastry brush","For plenty of garlic butter."],["A bench scraper","Divides the dough evenly."]],
 myth:["Fresh garlic is always better","Not here","Raw garlic in butter can taste harsh and burns on a hot knot. Garlic powder gives an even, mellow flavor. Use fresh only if you cook it gently in the butter first."],
 begin:"Tie the knots loosely: they puff as they rise and bake.",
 styles:{
 soft:{t:"Soft & buttery",d:"Pillowy, pull-apart",sub:"All-purpose flour and a little milk for soft, pillowy knots",temp:400,bake:[15,18],chill:0,bstate:"melted",bn:"melted",easy:1,prep:30,
  ing:{flour:375,water:120,milk:120,yeast:1.5,salt:1.5,olive:20,white:6,gbrush:56,tgarlic:1,parsley:1},
  look:{c1:"#e0a24e",c2:"#f6dfb0",soft:1},
  why:[["Milk","A softer, more tender knot."],["All-purpose flour","Less chew."],["A little sugar","Golden color."],["Garlic butter on hot","Soaks right in."]],
  cmp:["All-purpose","Water + milk","Olive oil","6–8 min","400°F","Soft"],
  steps:gkSteps(c=>"Mix the flour, yeast, sugar and salt. Add the warm water, milk and olive oil and mix into a shaggy dough.")},
 chewy:{t:"Pizzeria chewy",d:"Chewy, crisp outside",sub:"Bread flour and a hotter oven, like the pizzeria's",temp:425,bake:[13,16],chill:0,bstate:"melted",bn:"melted",prep:30,
  ing:{bread:375,water:245,yeast:1.5,salt:1.5,olive:15,white:4,gbrush:56,tgarlic:1,parsley:1},
  look:{c1:"#d39a45",c2:"#f3e2bd",soft:0},
  why:[["Bread flour","Chewy, like pizza crust."],["All water","A lean dough with a crisper outside."],["425°F","A crisper, browner knot."],["Same garlic butter","Brushed on hot."]],
  cmp:["Bread","Water","Olive oil","6–8 min","425°F","Chewy"],
  steps:gkSteps(c=>"Mix the flour, yeast, sugar and salt. Add the warm water and olive oil and mix into a shaggy dough.")}}};
AX["garlic-knots"]={a:["Texture","Soft","Medium","Chewy"],b:["Crust","Soft","Golden","Crisp"],pos:{soft:[0,.3],chewy:[1,1]},
 presets:[["Soft & buttery","soft"],["Our pick","",[.35,.5],"Soft with a little chew"],["Pizzeria chewy","chewy"]]};
FIX["garlic-knots"]=[
 {q:"Knots came untied",cause:"Ropes too short or too tight.",fix:"Roll 8 in (20 cm) ropes and tie loosely, tucking the ends under."},
 {q:"Dry",cause:"Overbaked, or not enough garlic butter.",fix:"Pull them at golden and brush generously while hot."},
 {q:"Burnt garlic taste",cause:"Fresh garlic browned in the oven.",fix:"Use garlic powder, or brush on after baking only."},
 {q:"Dense",cause:"Underproofed.",fix:"Let them puff for 30 minutes before baking."}];
R["garlic-knots"].timeline=[[0,null,"Into the oven","Puffy knots on a sheet."],[.3,null,"Spring","The knots puff."],[.7,null,"Golden","The tops brown."],[1,200,"Done","Golden; hollow when tapped underneath."],[1.1,null,"Garlic butter","Brushed on the moment they come out."]];

/* ===================== Chocolate babka ===================== */
const bkSteps=(fill,fillWhy)=>c=>[["Dough","Mix the flour, sugar, yeast and salt. Add the lukewarm milk and "+c.egg+" and knead 5 minutes. Add the softened "+c.fat+" a piece at a time, then knead 8 to 10 minutes more, until smooth, glossy and stretchy."+c.mixIn,"The gluten forms first, then takes in the butter."],
 ["Chill","Cover and refrigerate overnight, or at least 6 hours. Cold, firm dough is much easier to roll and twist."],
 ["Fill",(c.panKey==="l95x2"||c.units>1?"Divide the cold dough into "+(c.panKey==="l95x2"?2:1)*c.units+" equal pieces and fill, roll and twist each loaf the same way. ":"")+fill,fillWhy],
 ["Twist","Roll up tightly from a long side into a log. Chill 10 minutes, then cut it in half lengthwise to show the layers. Twist the two halves around each other, cut sides up, and set in the greased, parchment-lined pan."],
 ["Proof","Cover and let rise somewhere warm until puffy and risen about 1 in (2.5 cm), 1½ to 2 hours. Heat the oven to "+c.temp+"."],
 ["Bake","Bake "+c.bake+", until deep golden,"+done190+" Lay a sheet of foil loosely over the top after 25 minutes.","Babka browns long before the middle is done. Trust the thermometer."],
 ["Syrup","Brush the hot babka all over with the syrup. Cool in the pan 20 minutes, then lift out onto a wire rack and cool at least 1 hour before slicing."+c.top,"The syrup keeps it moist and gives it a glossy, sticky crust."]];
R.babka={n:"Chocolate babka",full:"chocolate babka",hero:"#4A2516",isNew:1,lock:["egg"],
 lede:"Babka is a rich, buttery yeast dough rolled around a thick chocolate filling, cut open and twisted so every slice shows the layers. Brushed with syrup straight from the oven, it's glossy, sticky and very hard to stop eating. The dough rests overnight, so plan a day ahead.",
 batch:"pan",unit:"slices",cap:"One loaf, sliced to show the twist",panDef:"l95",pans:{l95:{l:"9×5 in loaf",s:"23×13 cm",a:64,sq:12},l95x2:{l:"Two 9×5 in loaves",s:"23×13 cm each",a:128,sq:24}},
 mixL:"Extras",mix:{classic:{l:"Classic"},orange:{l:"Orange",add:{orangezest:2},fold:"Knead the orange zest in with the butter."},nuts:{l:"Walnut",add:{nuts:60},fold:"Scatter the walnuts over the filling before you roll."}},
 extras:{},
 cmpRows:["Dough","Filling","Fat","Rest","Oven","Crumb"],
 cast:[["Enriched dough","The layers","Butter and eggs make a soft, rich dough that bakes into tender layers."],["The filling","The ribbons","Chocolate, butter, cocoa and sugar: thick enough to stay put."],["The twist","The look","Cut lengthwise and twisted, so the layers show on top and in every slice."],["Overnight rest","The handle","Cold dough rolls thin without tearing."],["Syrup","The shine","Brushed on hot, for a glossy, moist loaf."]],
 oven:{melt:"The butter in the dough and filling melts.",set:"The eggs set the crumb around the filling.",starch:"Starches set the soft, layered crumb.",steam:"Oven spring lifts the twist.",maillard:"Butter and eggs brown the crust deeply.",caramel:"The exposed filling and sugar on top caramelize."},
 hw:[["A 9×5 in loaf pan","With a parchment sling."],["A long, sharp knife","Cuts the log cleanly in half."],["An instant-read thermometer","About 190°F (88°C) in the center."]],
 myth:["The filling should be runny","Myth","A thick, spreadable filling stays in the layers. A runny one leaks out and leaves hollow pockets."],
 begin:"Make the dough the day before. It's soft and sticky until it's cold.",
 styles:{
 choc:{t:"Classic chocolate",d:"Deep chocolate, glossy, rich",sub:"Rich dough twisted with a thick chocolate filling",temp:350,bake:[40,50],chill:480,bstate:"soft",bn:"softened",easy:1,prep:60,
  ing:{flour:400,white:60,yeast:2.25,salt:1.25,milk:140,egg:2,butter:113,bkchoc:130,bkbutter:85,bkpsugar:50,bkcocoa:15,bksyrup:80},
  look:{c1:"#8a4a1e",c2:"#f6d98c",dome:2},
  why:[["Butter added late","A rich, smooth, stretchy dough."],["Chocolate plus cocoa","Intense filling that stays thick."],["Cut and twisted","Layers in every slice."],["Syrup on hot","Glossy and moist for days."]],
  cmp:["Butter + egg","Chocolate","Butter","Overnight","350°F","Rich, layered"],
  steps:bkSteps("Melt the filling chocolate and butter together, then stir in the powdered sugar and cocoa until thick and spreadable. Roll the cold dough into a 10×15 in (25×38 cm) rectangle and spread the filling over it right to the edges.","Thick and spreadable, not runny.")},
 cinnamon:{t:"Cinnamon",d:"Warm spice, brown sugar, softer",sub:"The same dough twisted with brown sugar and cinnamon",temp:350,bake:[40,50],chill:480,bstate:"soft",bn:"softened",prep:60,
  ing:{flour:400,white:60,yeast:2.25,salt:1.25,milk:140,egg:2,butter:113,bkbutter:70,swbrown:100,swcin:4,bksyrup:80},
  look:{c1:"#a8692f",c2:"#f6d98c",dome:2},
  why:[["Same rich dough","Same layers."],["Brown sugar and cinnamon","Warm and caramelly."],["Softened butter","Binds the sugar so it stays in the layers."],["Same syrup","Glossy and moist."]],
  cmp:["Butter + egg","Cinnamon sugar","Butter","Overnight","350°F","Soft, spiced"],
  steps:bkSteps("Beat the filling butter with the brown sugar and cinnamon into a thick paste. Roll the cold dough into a 10×15 in (25×38 cm) rectangle and spread the filling over it right to the edges.","A paste stays put; loose sugar falls out when you twist.")}}};
AX.babka={a:["Filling","Chocolate","Both","Cinnamon"],b:["Richness","Rich","Medium","Light"],pos:{choc:[0,0],cinnamon:[1,.6]},
 presets:[["Classic chocolate","choc"],["Our pick","",[.2,.2],"Chocolate, a hint of cinnamon"],["Cinnamon","cinnamon"]]};
FIX.babka=[
 {q:"Raw, doughy middle",cause:"Underbaked: the crust browns first.",fix:"Lay a sheet of foil loosely over the top and bake to about 190°F (88°C) in the center."},
 {q:"Filling leaked out",cause:"Filling too runny or warm dough.",fix:"Make the filling thick and keep the dough cold."},
 {q:"Hollow gaps",cause:"Rolled loosely.",fix:"Roll the log tightly and chill it before cutting."},
 {q:"Dry",cause:"No syrup, or overbaked.",fix:"Brush syrup on while hot and pull at 190°F (88°C)."}];
R.babka.timeline=[[0,null,"Into the oven","A twisted, puffy loaf."],[.25,140,"Oven spring","The twist rises in the pan."],[.55,170,"Crumb sets","The egg sets the dough between the layers."],[.8,null,"Tent","The top browns; foil goes on."],[1,190,"Done","About 190°F (88°C) in the center."],[1.05,null,"Syrup","Brushed on hot for shine."]];

/* ===================== Sticky buns ===================== */
const sbSteps=rise=>c=>[["Dough","Mix the flour, sugar, yeast and salt. Add the warm milk, "+c.egg+" and softened "+c.fat+" and knead 6 to 8 minutes, until smooth and soft.","A soft dough makes tender buns."],
 ["Rise","Cover and let rise until doubled, about 1 to 1½ hours."],
 ["Caramel","Melt the caramel butter, brown sugar, honey and cream together in a saucepan, stirring until smooth. Pour into the "+(c.panKey==="r9"||c.units>1?"pans, dividing it evenly,":"pan")+" and spread it out."+(c.mixKey==="pecan"?" Scatter the pecan halves over it.":"")],
 ["Roll","Roll the dough into a "+(c.panKey==="p9"?"9×15 in (23×38 cm)":"12×18 in (30×45 cm)")+" rectangle. Spread with the very soft filling butter and sprinkle with the brown sugar and cinnamon. Roll up from a long side, pinch the seam and cut into "+c.n+" even pieces with floss or a sharp knife. Set them cut side down on the caramel."],
 ["Proof",rise(c)],
 ["Bake","Bake "+c.bake+", until deep golden and the caramel bubbles at the edges,"+done190+" Lay a sheet of foil loosely over the top if the tops brown too fast."],
 ["Flip","Cool 5 minutes, then run a knife round the edge, set a tray on top and flip. Scrape any caramel left in the pan over the buns."+c.top,"Flip while the caramel is hot and runny, or it sets and sticks."]];
R["sticky-buns"]={n:"Sticky buns",baseA:117,full:"sticky buns",hero:"#8F4A1C",isNew:1,
 lede:"Sticky buns are cinnamon rolls baked on a layer of caramel and pecans, then flipped out so the caramel drips down the sides. A soft, buttery dough, a cinnamon-sugar swirl and a brown sugar caramel that bakes glossy and chewy. Make them same-day or rise them overnight for an easy morning.",
 batch:"pan",unit:"buns",cap:"A pan of buns, flipped",panDef:"p913",pans:{p913:{l:"9×13 in pan",s:"23×33 cm, 12 buns",a:117,sq:12},r9:{l:"Two 9 in rounds",s:"23 cm, 8 buns each",a:127,sq:16},p9:{l:"9×9 in pan",s:"23 cm, 9 buns from less dough",a:81,sq:9,dt:-3}},
 mixL:"Nuts",mix:{pecan:{l:"Pecan",add:{phalves:120}},none:{l:"No nuts"}},
 extras:{},
 cmpRows:["Dough","Caramel","Filling","Rise","Oven","Bun"],
 cast:[["Soft dough","The bun","Milk, butter and eggs for a tender, fluffy crumb."],["Caramel","The sticky","Butter, brown sugar, honey and cream bake into a soft, glossy caramel."],["Pecans","The crunch","Toast in the caramel as the buns bake."],["Cinnamon sugar","The swirl","Rolled inside with soft butter."],["The flip","The finish","Done hot, so the caramel runs down the sides."]],
 oven:{melt:"The caramel melts and bubbles under the buns.",set:"The eggs set the crumb.",starch:"Starches set the fluffy bun.",steam:"Oven spring lifts the buns into each other.",maillard:"The tops brown, and the bottoms brown in the caramel.",caramel:"The brown sugar deepens into a true caramel around the pecans."},
 hw:[["A 9×13 in metal or glass pan","Glass lets you watch the caramel bubble."],["Unflavored dental floss","Cuts clean rolls without squashing them."],["A tray bigger than the pan","For the flip."]],
 myth:["Sticky buns are just cinnamon rolls upside down","Partly","The caramel cooks with the bun, so the bottoms fry and caramelize in it, which a frosted roll never does."],
 begin:"Flip them 5 minutes out of the oven, while the caramel is still hot and runny. Use oven mitts.",
 styles:{
 sameday:{t:"Same-day",d:"Soft, gooey, ready by brunch",sub:"Rise, roll and bake the same day",temp:375,bake:[25,30],chill:0,bstate:"soft",bn:"softened",easy:1,prep:60,
  ing:{flour:500,white:60,yeast:2.25,salt:1.5,milk:240,egg:2,butter:85,stbutter:113,stbrown:200,sthoney:60,stcream:60,fbutter2:56,fbrown:100,fcin:2},
  look:{swirl:4.5,c1:"#c47a33",c2:"#8f4f22",glaze:"#8f4a1c",gooey:1},
  why:[["Soft, rich dough","Fluffy, tender buns."],["Cream in the caramel","Keeps it soft and chewy, not hard."],["Honey","Glossy, and stops the caramel crystallizing."],["Flip while hot","The caramel runs down the sides."]],
  cmp:["Milk + butter + eggs","Brown sugar + cream","Cinnamon sugar","Same day","375°F","Fluffy, gooey"],
  steps:sbSteps(c=>"Cover and let rise until puffy and touching, 45 to 60 minutes. Heat the oven to "+c.temp+".")},
 overnight:{t:"Overnight",d:"Make tonight, bake for breakfast",sub:"Less yeast and a night in the fridge",temp:375,bake:[28,34],chill:600,bstate:"soft",bn:"softened",prep:60,
  ing:{flour:500,white:60,yeast:1.5,salt:1.5,milk:240,egg:2,butter:85,stbutter:113,stbrown:200,sthoney:60,stcream:60,fbutter2:56,fbrown:100,fcin:2},
  look:{swirl:4.5,c1:"#c47a33",c2:"#8f4f22",glaze:"#8f4a1c",gooey:1},
  why:[["Less yeast","A slow, cold rise overnight."],["Same caramel","Same sticky finish."],["Bakes from cold","A few more minutes in the oven."],["Better flavor","The slow rise deepens the taste."]],
  cmp:["Milk + butter + eggs","Brown sugar + cream","Cinnamon sugar","Overnight","375°F","Fluffy, gooey"],
  steps:sbSteps(c=>"Cover and refrigerate overnight, 8 to 16 hours. In the morning, let them sit at room temperature until puffy, about 1 hour, and heat the oven to "+c.temp+".")}}};
AX["sticky-buns"]={a:["Rise","Same day","Medium","Overnight"],b:["Goo","Light","Medium","Extra"],pos:{sameday:[0,.7],overnight:[1,.7]},
 presets:[["Same-day","sameday"],["Our pick","",[.5,.7],"Either way: start by lunch, bake by dinner"],["Overnight","overnight"]]};
FIX["sticky-buns"]=[
 {q:"Caramel stuck in the pan",cause:"Cooled too long before flipping.",fix:"Flip after 5 minutes. Rewarm the pan on the stove to loosen any that stuck."},
 {q:"Hard caramel",cause:"No cream, or overbaked.",fix:"Keep the cream in and pull the buns when they reach 190°F (88°C)."},
 {q:"Raw middle buns",cause:"The center buns bake slowest.",fix:"Check the middle bun with a thermometer and cover the top loosely with foil."},
 {q:"Squashed buns",cause:"A dull knife.",fix:"Cut with unflavored floss."}];
R["sticky-buns"].timeline=[[0,null,"Into the oven","Puffy buns on a layer of caramel."],[.3,null,"Caramel melts","The caramel bubbles at the edges."],[.6,170,"Crumb sets","The buns rise into each other and set."],[.9,null,"Deep golden","The tops brown."],[1,190,"Done","About 190°F (88°C) in the center bun."],[1.1,null,"Flip","After 5 minutes, while the caramel is hot."]];
}

const CKS={small:{l:"Small",m:.6,dt:-2,rs:.82},regular:{l:"Regular",m:1,dt:0,rs:1},large:{l:"Large",m:1.6,dt:3,rs:1.13}};
const SQ8={p8:{l:'8×8 in',s:'20 cm square',a:64,sq:16},p9:{l:'9×9 in',s:'23 cm square',a:81,sq:16,dt:3},p913:{l:'9×13 in',s:'23×33 cm',a:117,sq:24,dt:5}};
const sheetPrep=c=>"Heat the oven to "+c.temp+" and line your sheets with parchment.";

function batchD({R,ING,AX,FIX}){
Object.assign(ING,{
 jam:{n:'Raspberry jam (seedless), for filling',cup:320,top:1},
 rjam:{n:'Raspberry jam or preserves',cup:320,top:1},
 mms:{n:'Candy-coated chocolate candies',cup:200,oz:1,al:'milk'},
 dchoc:{n:'Semisweet chocolate, chopped, for dipping',cup:170,top:1},
 rcocoa:{n:'Cocoa powder, for the ramekins',cup:85,top:1},
 rbutter2:{n:'Butter, softened, for the ramekins',cup:227,top:1,al:'milk'},
 strawb:{n:'Strawberries, hulled and sliced',cup:165,top:1},
 ssugar:{n:'Granulated sugar, for the berries',cup:200,top:1}});

/* ===================== Thumbprint cookies ===================== */
const tpSteps=(beat,roll)=>c=>[["Cream",beat],
 ["Dry","Add the flour and salt and mix on low just until a soft dough forms."+c.mixIn],
 ["Chill","Cover and chill "+c.chill+", until firm enough to roll."],
 ["Shape",sheetPrep(c)+" Roll the dough into "+c.piece+" balls"+roll+" and set "+c.per+" per sheet, 2 in (5 cm) apart. Press a deep well in each with your thumb or the back of a ½ teaspoon. Fill each well with jam, just to the top."],
 ["Bake","Bake "+c.bake+", until the edges are just turning golden and the bottoms are lightly browned. Cool 5 minutes on the sheet, then move to a rack."+c.top,"Jam is molten when hot. Let it set before stacking."]];
R["thumbprint-cookies"]={n:"Thumbprint cookies",full:"thumbprint cookies",hero:"#B3263A",isNew:1,pieceKind:"scoop",
 lede:"Thumbprints are tender, buttery cookies with a little well of jam baked in the middle. The dough uses only yolks, so it stays short and melt-in-your-mouth, and it holds the well without cracking. Roll them in chopped almonds for crunch, or keep them plain.",
 batch:"count",unit:"cookies",def:36,min:12,max:96,quick:[18,36,48,60],cap:"Top view and side profile, drawn to relative scale",sizes:CKS,perBase:"sheet",
 mixL:"Jam",mix:{rasp:{l:"Raspberry",c:"#b3263a"},apricot:{l:"Apricot",names:{jam:"Apricot jam, for filling"},c:"#e08a2a"},straw:{l:"Strawberry",names:{jam:"Strawberry jam, for filling"},c:"#c8323c"}},
 extras:{glaze:{l:"Almond glaze drizzle",add:{vgsugar:60,vgmilk:10},step:" Once cool, whisk the powdered sugar and milk and drizzle thin lines over the cookies."}},
 cmpRows:["Fat","Egg","Sugar","Roll","Oven","Texture"],
 cast:[["Butter","The melt","Lots of butter and no whites for a short, tender cookie."],["Egg yolks","The richness","Yolks bind without the puff and spread whites bring."],["Chill","The shape","Cold dough holds a clean well."],["Jam","The jewel","Thick jam or preserves stay put. Runny jelly bubbles over."]],
 oven:{melt:"The butter softens but the chilled dough barely spreads.",set:"The edges set around the jam well.",starch:"The flour sets a tender, sandy crumb.",steam:"Very little: these are short cookies, not puffy ones.",maillard:"Just the edges and bottoms turn golden.",caramel:"The jam thickens and glazes as its sugar heats."},
 hw:[["A cookie scoop","Even balls bake evenly."],["A light, heavy baking sheet","Dark sheets brown the bottoms too fast."],["A ½ teaspoon","Its back makes neat, even wells."]],
 myth:["Fill the wells after baking","Either way","Filling before baking sets the jam glossy and chewy. Filling after keeps it bright and soft. We bake it in so the cookies stack."],
 begin:"If the well cracks, the dough is too cold. Let it sit 5 minutes and try again.",
 styles:{
 classic:{t:"Classic butter",d:"Tender, buttery, jam-filled",sub:"A short, buttery dough with a jam center",piece:18,temp:350,bake:[12,14],chill:30,sheet:20,bstate:"soft",easy:1,
  ing:{butter:226,white:100,yolk:2,vanilla:1.5,flour:280,salt:.5,jam:160},
  look:{r:96,h:26,dome:7,wob:.03,c1:"#f3d69e",c2:"#e0b571",chips:0,jam:1},
  why:[["Yolks only","Rich and short, no puff."],["Granulated sugar","A crisp edge and tender middle."],["A short chill","A clean, uncracked well."],["Jam baked in","Glossy, chewy and stackable."]],
  cmp:["Butter","Yolks","Granulated","Plain","350°F","Tender"],
  steps:tpSteps("Beat the softened butter and sugar on medium for 2 to 3 minutes, until light and fluffy. Beat in the yolks and vanilla.","")},
 almond:{t:"Almond crunch",d:"Nutty coat, brown sugar",sub:"Brown sugar dough rolled in chopped almonds",piece:21,temp:350,bake:[13,15],chill:30,sheet:20,bstate:"soft",
  ing:{butter:226,brown:110,yolk:2,vanilla:1,almond:.5,flour:270,salt:.5,ralmonds:120,jam:160},
  look:{r:98,h:28,dome:7,wob:.05,c1:"#e2b06a",c2:"#b98245",chips:8,jam:1},
  why:[["Brown sugar","A deeper, caramel flavor."],["Almond extract","Pairs with the jam."],["Almond coat","Toasty crunch outside."],["A minute longer","Lets the nuts toast."]],
  cmp:["Butter","Yolks","Brown","Almonds","350°F","Crunchy outside"],names:{ralmonds:"Almonds, finely chopped, for rolling"},
  steps:tpSteps("Beat the softened butter and brown sugar on medium for 2 to 3 minutes, until creamy. Beat in the yolks, vanilla and almond extract.",", roll each in the chopped almonds, pressing so they stick,")}}};
AX["thumbprint-cookies"]={a:["Sugar","White","Half","Brown"],b:["Crunch","Tender","Medium","Nutty"],pos:{classic:[0,0],almond:[1,1]},
 presets:[["Classic butter","classic"],["Our pick","",[.4,.4],"Classic with a little brown sugar"],["Almond crunch","almond"]]};
FIX["thumbprint-cookies"]=[
 {q:"Wells cracked",cause:"Dough too cold or too dry.",fix:"Let the dough warm 5 minutes, or press the cracks closed with a fingertip."},
 {q:"Cookies spread flat",cause:"Butter too soft or no chill.",fix:"Chill the dough at least 30 minutes."},
 {q:"Jam bubbled over",cause:"Overfilled, or runny jelly.",fix:"Fill just to the top with thick jam or preserves."},
 {q:"Pale and soft",cause:"Underbaked.",fix:"Bake until the edges just turn golden."}];
R["thumbprint-cookies"].timeline=[[0,null,"Into the oven","Chilled balls with jam wells."],[.4,null,"Butter softens","The cookies settle without much spread."],[.75,null,"Edges set","The jam bubbles and thickens."],[1,null,"Done","Edges just golden, bottoms lightly browned."]];

/* ===================== Coconut macaroons ===================== */
const cmSteps=mix=>c=>[["Mix",sheetPrep(c)+" "+mix],
 ["Whip","Beat the egg whites and salt to stiff peaks (lift the beaters: the tips stand straight up), then fold them gently into the coconut mixture."+c.mixIn],
 ["Scoop","Scoop "+c.piece+" mounds, "+c.per+" per sheet, 1 in (2.5 cm) apart. Pinch the tops into peaks if you like."],
 ["Bake","Bake "+c.bake+", until golden on the bottoms, edges and tips. Cool completely on the sheet, about 30 minutes.","They're soft when hot and firm up as they cool."],
 ["Finish",c.mixKey==="dipped"?"Melt the dipping chocolate gently in 20-second bursts, stirring. Dip the cooled bottoms, set on parchment and let set.":"Store airtight up to 5 days."]];
R["coconut-macaroons"]={n:"Coconut macaroons",full:"coconut macaroons",hero:"#E8C98F",isNew:1,pieceKind:"scoop",lock:["egg"],nosw:["gf"],
 lede:"Coconut macaroons are chewy mounds of shredded coconut with toasty golden tips. They're naturally flour-free. The classic uses sweetened condensed milk for a dense, chewy middle; the egg-white style is lighter and dairy-free.",
 batch:"count",unit:"macaroons",def:24,min:12,max:72,quick:[12,24,36,48],cap:"Top view and side profile, drawn to relative scale",sizes:CKS,perBase:"sheet",
 mixL:"Finish",mix:{plain:{l:"Plain"},dipped:{l:"Chocolate-dipped",add:{dchoc:110},c:"#3a1f12"}},
 extras:{},
 cmpRows:["Binder","Eggs","Sugar","Dairy","Oven","Texture"],
 cast:[["Coconut","The body","Sweetened shredded coconut toasts on the outside and stays moist inside."],["Condensed milk","The chew","Sugar and milk solids bind the coconut into a dense, chewy middle."],["Egg whites","The lift","Whipped whites make them lighter and hold the shape."],["Low oven","The toast","325°F toasts the tips without burning the bottoms."]],
 oven:{melt:"The sugar softens and binds the coconut.",set:"The egg whites set the mounds.",starch:"No flour: the egg and sugar hold everything.",steam:"A little moisture steams off and the outside dries.",maillard:"The coconut tips and bottoms toast golden.",caramel:"The condensed milk caramelizes on the bottoms."},
 hw:[["A cookie scoop","Neat, even mounds."],["Parchment paper","Macaroons stick to bare sheets."],["A stand or hand mixer","For the whites."]],
 myth:["Macaroons and macarons are the same","Myth","Macarons are almond-meringue sandwich cookies. Macaroons are chewy coconut mounds."],
 begin:"Line the sheets with parchment: the sugar glues them to bare metal.",
 styles:{
 classic:{t:"Classic chewy",d:"Dense, chewy, toasty",sub:"Condensed milk for a dense, chewy middle",piece:28,temp:325,bake:[20,25],chill:0,sheet:20,bstate:"oil",easy:1,
  ing:{shcoconut:400,smilk:200,vanilla:2,eggwhite:2,salt:.25},
  look:{r:86,h:52,dome:22,wob:.12,c1:"#f2ddb0",c2:"#c98a45",chips:0},
  why:[["Condensed milk","Chewy and rich."],["Two whites","Just enough lift."],["325°F","Golden tips, chewy middle."],["Cool on the sheet","They firm as they cool."]],
  cmp:["Condensed milk","2 whites","In the milk","Milk","325°F","Chewy"],
  steps:cmSteps("Stir the coconut, condensed milk and vanilla together in a large bowl.")},
 light:{t:"Light & dairy-free",d:"Lighter, crisp outside",sub:"Egg whites and sugar, no dairy",piece:24,temp:325,bake:[18,22],chill:0,sheet:20,bstate:"oil",
  ing:{shcoconut:340,white:100,vanilla:1,eggwhite:4,salt:.25},
  look:{r:84,h:48,dome:20,wob:.12,c1:"#f6e6c3",c2:"#d39a55",chips:0},
  why:[["More whites","Lighter and crisper."],["Sugar, no milk","Dairy-free."],["Same low oven","Golden tips."],["Slightly smaller","Bake a bit faster."]],
  cmp:["Sugar","4 whites","Granulated","None","325°F","Light, crisp"],
  steps:cmSteps("Stir the coconut, sugar and vanilla together in a large bowl.")}}};
AX["coconut-macaroons"]={a:["Binder","Condensed milk","Both","Egg white"],b:["Texture","Dense","Medium","Light"],pos:{classic:[0,0],light:[1,1]},
 presets:[["Classic chewy","classic"],["Our pick","",[.2,.2],"Classic, a touch lighter"],["Light & dairy-free","light"]]};
FIX["coconut-macaroons"]=[
 {q:"Spread flat",cause:"Whites underwhipped or folded too hard.",fix:"Whip to stiff peaks and fold gently."},
 {q:"Stuck to the sheet",cause:"No parchment.",fix:"Line with parchment and cool completely before lifting."},
 {q:"Burnt bottoms, pale tops",cause:"Rack too low or dark sheets.",fix:"Bake in the middle on light sheets."},
 {q:"Too sweet",cause:"Sweetened coconut plus condensed milk.",fix:"Try the light style, or dip in dark chocolate.",apply:{l:"Switch to Light & dairy-free",style:"light"}}];
R["coconut-macaroons"].timeline=[[0,null,"Into the oven","Soft, peaked mounds."],[.4,null,"Whites set","The mounds hold their shape."],[.8,null,"Tips toast","The coconut tips turn golden."],[1,null,"Done","Golden bottoms, edges and tips."]];

/* ===================== Snowball cookies ===================== */
const sbcSteps=beat=>c=>[["Cream",beat],
 ["Dry","Add the flour, salt and nuts and mix on low until the dough comes together."+c.mixIn],
 ["Shape",sheetPrep(c)+" Roll into "+c.piece+" balls and set "+c.per+" per sheet, 1 in (2.5 cm) apart."],
 ["Bake","Bake "+c.bake+", until the bottoms are lightly golden and the tops are set but still pale."],
 ["Roll","Cool 5 minutes on the sheet, then roll the warm cookies in powdered sugar and set them on a wire rack. Cool completely, about 30 minutes, and roll again for a thick, snowy coat."+c.top,"The first coat melts a little and glues the second one on."]];
R["snowball-cookies"]={n:"Snowball cookies",full:"snowball cookies",hero:"#F4EBDC",isNew:1,pieceKind:"scoop",
 lede:"Snowballs are buttery, nutty little cookies rolled twice in powdered sugar. There are no eggs, so they're short and crumbly and melt in your mouth. They're also known as Russian tea cakes or Mexican wedding cookies.",
 batch:"count",unit:"cookies",def:36,min:12,max:96,quick:[24,36,48,72],cap:"Top view and side profile, drawn to relative scale",sizes:CKS,perBase:"sheet",
 mixL:"Nuts",mix:{pecan:{l:"Pecan"},walnut:{l:"Walnut",names:{pecans:"Walnuts, toasted and finely chopped"}},almond:{l:"Almond",names:{pecans:"Almonds, toasted and finely chopped"}}},
 notes:{pecans:'finely chopped'},
 extras:{},
 cmpRows:["Fat","Sugar","Starch","Nuts","Oven","Texture"],
 cast:[["Butter","The melt","No eggs, so the butter makes them short and tender."],["Powdered sugar","The fine crumb","In the dough and twice on the outside."],["Toasted nuts","The flavor","Finely chopped so the cookies stay round."],["Two coats","The snow","Warm then cool, for a thick white coat."]],
 oven:{melt:"The butter softens, but with no egg they barely spread.",set:"The flour sets a sandy crumb.",starch:"Starches set the tender inside.",steam:"Almost none.",maillard:"Just the bottoms turn golden.",caramel:"Not reached."},
 hw:[["A cookie scoop","Even balls bake evenly."],["A light, heavy baking sheet","Keeps the bottoms pale golden."],["A wire rack","For cooling between coats."]],
 myth:["They need eggs to hold together","Myth","Butter and powdered sugar bind them. Leaving out eggs is what makes them melt in your mouth."],
 begin:"Chop the nuts finely: big pieces make the balls crack.",
 styles:{
 classic:{t:"Classic",d:"Buttery, nutty, crumbly",sub:"Butter, powdered sugar and toasted nuts",piece:18,temp:350,bake:[12,14],chill:0,sheet:24,bstate:"soft",easy:1,
  ing:{butter:226,psugar:60,vanilla:2,flour:250,salt:.25,pecans:110,rollpow:120},
  look:{r:80,h:52,dome:24,wob:.04,c1:"#fbf6ec",c2:"#efe3cd",chips:0,crinkle:1},
  why:[["No eggs","Short and crumbly."],["Powdered sugar","A fine, tender crumb."],["Toasted nuts","Deep flavor."],["Two coats","Thick snowy finish."]],
  cmp:["Butter","Powdered","Flour","Pecans","350°F","Crumbly"],
  steps:sbcSteps("Beat the softened butter, powdered sugar and vanilla on medium for 2 to 3 minutes, until creamy.")},
 tender:{t:"Extra tender",d:"Softer, melt-away",sub:"A little cornstarch for an extra-tender crumb",piece:18,temp:350,bake:[12,14],chill:0,sheet:24,bstate:"soft",
  ing:{butter:226,psugar:60,vanilla:2,flour:220,corn:10,salt:.25,pecans:110,rollpow:120},
  look:{r:80,h:50,dome:24,wob:.04,c1:"#fdf8ef",c2:"#f2e7d3",chips:0,crinkle:1},
  why:[["Cornstarch","Softens the crumb."],["Less flour","Melts away."],["Same nuts","Same flavor."],["Same two coats","Snowy."]],
  cmp:["Butter","Powdered","Flour + cornstarch","Pecans","350°F","Melt-away"],
  steps:sbcSteps("Beat the softened butter, powdered sugar and vanilla on medium for 2 to 3 minutes, until creamy.")}}};
AX["snowball-cookies"]={a:["Crumb","Sandy","Medium","Melt-away"],b:["Nuts","Light","Medium","Nutty"],pos:{classic:[0,.6],tender:[1,.6]},
 presets:[["Classic","classic"],["Our pick","",[.5,.6],"Halfway to extra tender"],["Extra tender","tender"]]};
FIX["snowball-cookies"]=[
 {q:"Powdered sugar disappeared",cause:"Rolled while too hot, only once.",fix:"Roll once warm, then again when cool."},
 {q:"Flat cookies",cause:"Butter too soft.",fix:"Chill the dough 20 minutes before rolling."},
 {q:"Crumbly dough won't roll",cause:"Too much flour.",fix:"Weigh the flour, or knead in a teaspoon of soft butter."},
 {q:"Brown bottoms",cause:"Dark sheets or overbaked.",fix:"Use light sheets and pull when the bottoms are just golden."}];
R["snowball-cookies"].timeline=[[0,null,"Into the oven","Pale, round balls."],[.5,null,"Crumb sets","They hold their round shape."],[1,null,"Done","Bottoms lightly golden, tops pale."],[1.1,null,"First coat","Rolled warm in powdered sugar."]];

/* ===================== Raspberry crumb bars ===================== */
const rbSteps=(dough,crumb)=>c=>[["Pan","Heat the oven to "+c.temp+". Line the pan with a parchment sling, with the paper hanging over two sides so you can lift it out."],
 ["Dough",dough],
 ["Base","Press about two-thirds of the mixture firmly into the pan."+crumb],
 ["Jam","Spread the jam over the base, leaving a ¼ in (6 mm) border."+c.mixIn+" Scatter the rest of the crumb mixture over the top."],
 ["Bake","Bake "+c.bake+", until the top is golden and the jam bubbles at the edges."],
 ["Cool","Cool completely in the pan on a wire rack, at least 2 hours, before lifting out and cutting."+c.top,"Warm jam is runny. It sets as it cools, so the bars cut clean."]];
R["raspberry-crumb-bars"]={n:"Raspberry crumb bars",full:"raspberry crumb bars",hero:"#9E1F3A",isNew:1,
 lede:"One buttery dough does double duty here: pressed in as a shortbread base, then crumbled over a layer of raspberry jam. They're easy, they travel well and they taste like a jam-filled shortbread cookie.",
 batch:"pan",unit:"bars",cap:"One bar, side view",panDef:"p8",pans:SQ8,
 mixL:"Fruit",mix:{jam:{l:"Jam only"},fresh:{l:"Jam and fresh berries",add:{mberries:120},fold:"Scatter the berries over the jam."}},
 extras:{drizzle:{l:"Vanilla drizzle",add:{vgsugar:60,vgmilk:10},step:" Whisk the powdered sugar and milk and drizzle over the cooled bars."}},
 cmpRows:["Fat","Sugar","Egg","Crumb","Oven","Texture"],
 cast:[["Cold butter","The shortbread","Cut in cold for a sandy, crisp base and crumb."],["One dough","The shortcut","Base and topping come from the same bowl."],["Jam","The filling","Thick jam or preserves stay put."],["An egg","The binder","Holds the base together so the bars cut clean."]],
 oven:{melt:"The butter melts into the flour for a crisp base.",set:"The egg sets the base.",starch:"The crumb sets sandy and crisp.",steam:"The jam bubbles and thickens.",maillard:"The crumb turns golden.",caramel:"The jam edges caramelize a little."},
 hw:[["A metal pan","Bakes the base crisp."],["A parchment sling","Lifts the bars out whole."],["A pastry blender or grater","For cutting in the cold butter."]],
 myth:["Bars should be cut warm","Myth","Warm jam is runny and the crumb is fragile. Cool them fully and they cut clean."],
 begin:"Press the base firmly and evenly, especially into the corners.",
 styles:{
 classic:{t:"Classic shortbread",d:"Crisp base, sandy crumb",sub:"A shortbread dough for base and topping",temp:350,bake:[40,45],chill:0,bstate:"cold",bn:"cold, cubed",easy:1,
  ing:{flour:250,white:150,powder:1,salt:.5,butter:170,egg:1,vanilla:1,rjam:300},
  look:{crust:"#e2b06a",fill:"#9e1f3a",top:"#e8c17a",ch:26,fh:18},
  why:[["Cold butter","A crisp, sandy crumb."],["One egg","Holds the base."],["Two-thirds below","A sturdy base."],["Cool fully","Clean cuts."]],
  cmp:["Butter","Granulated","1","Shortbread","350°F","Crisp"],
  steps:rbSteps("Whisk the flour, sugar, baking powder and salt. Cut in the cold butter with a pastry blender or your fingertips until it looks like coarse crumbs, then mix in the beaten egg and vanilla with a fork until crumbly.","")},
 oat:{t:"Oat crumble",d:"Chewy, toasty oats on top",sub:"Brown sugar and oats in the crumb",temp:350,bake:[40,45],chill:0,bstate:"cold",bn:"cold, cubed",
  ing:{flour:220,oats:70,brown:150,powder:1,salt:.5,cinnamon:.5,butter:170,egg:1,vanilla:1,rjam:300},
  look:{crust:"#c99350",fill:"#9e1f3a",top:"#b98245",ch:26,fh:18},
  why:[["Oats","Chewy, toasty top."],["Brown sugar","Caramel flavor."],["A little cinnamon","Warmth."],["Same jam","Same filling."]],
  cmp:["Butter","Brown","1","Oat crumble","350°F","Chewy"],
  steps:rbSteps("Whisk the flour, oats, brown sugar, baking powder, cinnamon and salt. Cut in the cold butter with a pastry blender or your fingertips until it looks like coarse crumbs, then mix in the beaten egg and vanilla with a fork until crumbly.","")}}};
AX["raspberry-crumb-bars"]={a:["Topping","Shortbread","Mixed","Oats"],b:["Texture","Crisp","Medium","Chewy"],pos:{classic:[0,0],oat:[1,1]},
 presets:[["Classic shortbread","classic"],["Our pick","",[.4,.4],"Shortbread with a few oats"],["Oat crumble","oat"]]};
FIX["raspberry-crumb-bars"]=[
 {q:"Base is soggy",cause:"Base pressed too thin or jam too runny.",fix:"Press two-thirds firmly and use thick preserves."},
 {q:"Bars fall apart",cause:"Cut warm.",fix:"Cool on a wire rack at least 2 hours, or chill before cutting."},
 {q:"Jam burned at the edges",cause:"Spread right to the pan.",fix:"Leave a ¼ in (6 mm) border."},
 {q:"Pale top",cause:"Underbaked.",fix:"Bake until golden and the jam bubbles."}];
R["raspberry-crumb-bars"].timeline=[[0,null,"Into the oven","Jam between two layers of crumb."],[.4,null,"Base sets","The butter melts into the base."],[.8,null,"Jam bubbles","The jam bubbles at the edges."],[1,null,"Done","Golden crumb on top."]];

/* ===================== Spritz cookies ===================== */
const spSteps=(beat,dry)=>c=>[["Cream",sheetPrep(c).replace(" and line your sheets with parchment"," and set out cool, unlined, ungreased sheets")+" "+beat],
 ["Dry",dry+c.mixIn],
 ["Press","Fill a cookie press with dough. Hold it straight up against the cool sheet and press out cookies, about "+c.per+" per sheet, 1 in (2.5 cm) apart. Top with sprinkles if you like.","The dough has to grip a bare sheet to release from the press, so skip the parchment."],
 ["Bake","Bake "+c.bake+", until set and just golden at the edges. Cool 2 minutes, then move to a rack."+c.top]];
R["spritz-cookies"]={n:"Spritz cookies",full:"spritz cookies",hero:"#E9C27A",isNew:1,
 lede:"Spritz are buttery little cookies pressed into shapes with a cookie press. They're a holiday classic: crisp at the edges, tender inside, and fast, because a press makes a whole sheet in a minute.",
 batch:"count",unit:"cookies",def:72,min:24,max:144,quick:[36,72,108,144],cap:"Top view and side profile, drawn to relative scale",sizes:CKS,perBase:"sheet",
 mixL:"Decorate",mix:{sprinkles:{l:"Sprinkles",add:{tsprink:6}},plain:{l:"Plain"},almond:{l:"Almond",add:{almond:.5},fold:"Beat in the almond extract with the vanilla."}},
 extras:{dip:{l:"Chocolate-dipped",add:{dchoc:110},step:" Melt the chocolate gently, dip half of each cooled cookie and let set on parchment."}},
 cmpRows:["Fat","Sugar","Egg","Flour","Oven","Texture"],
 cast:[["Butter","The flavor","Soft, but not melty, so the dough pushes through the press."],["One egg","The grip","Just enough to bind without making the dough sticky."],["Flour","The shape","Enough to hold crisp ridges."],["A cool sheet","The release","The dough sticks to bare, cool metal and lifts off the press."]],
 oven:{melt:"The butter softens; the ridges stay sharp.",set:"The egg sets the shape.",starch:"Starches set the crisp crumb.",steam:"Very little.",maillard:"The edges turn golden.",caramel:"Not reached."},
 hw:[["A cookie press","Makes the shapes."],["A light, heavy baking sheet","Bare and cool, so the dough grips."],["A wire rack","Cookies crisp as they cool."]],
 myth:["Chill spritz dough first","Myth","Cold dough is too stiff for a press. Use it at room temperature."],
 begin:"If the dough won't stick, the sheet is warm or greasy. Use a cool, clean, bare sheet.",
 styles:{
 classic:{t:"Classic butter",d:"Crisp edges, buttery",sub:"Butter, sugar and vanilla",piece:10,temp:350,bake:[8,10],chill:0,sheet:24,bstate:"soft",easy:1,
  ing:{butter:226,white:135,egg:1,vanilla:1.5,flour:280,salt:.25},
  look:{r:78,h:20,dome:3,wob:.12,c1:"#f3d69e",c2:"#e0b571",chips:0},
  why:[["Soft butter","Pushes through the press."],["One egg","Binds, not sticky."],["280 g flour","Holds crisp ridges."],["350°F","Golden edges, pale tops."]],
  cmp:["Butter","Granulated","1","All-purpose","350°F","Crisp"],
  steps:spSteps("Beat the softened butter and sugar on medium for 2 to 3 minutes, until light. Beat in the egg and vanilla.","Mix in the flour and salt on low until a soft dough forms.")},
 chocolate:{t:"Chocolate",d:"Cocoa, a little richer",sub:"Cocoa swapped in for some of the flour",piece:10,temp:350,bake:[8,10],chill:0,sheet:24,bstate:"soft",
  ing:{butter:226,white:150,egg:1,vanilla:1.5,flour:245,cocoa:25,salt:.25},
  look:{r:78,h:20,dome:3,wob:.12,c1:"#7a4426",c2:"#5a2e1a",chips:0},
  why:[["Cocoa","Chocolate flavor."],["A bit more sugar","Balances the cocoa."],["Less flour","Keeps the dough pressable."],["Same bake","Same crisp edges."]],
  cmp:["Butter","Granulated","1","Flour + cocoa","350°F","Crisp"],
  steps:spSteps("Beat the softened butter and sugar on medium for 2 to 3 minutes, until light. Beat in the egg and vanilla.","Mix in the flour, cocoa and salt on low until a soft dough forms.")}}};
AX["spritz-cookies"]={a:["Flavor","Butter","Mixed","Chocolate"],b:["Sweetness","Light","Medium","Sweet"],pos:{classic:[0,.4],chocolate:[1,.6]},
 presets:[["Classic butter","classic"],["Our pick","",[0,.4],"Classic butter"],["Chocolate","chocolate"]]};
FIX["spritz-cookies"]=[
 {q:"Dough won't stick to the sheet",cause:"Sheet warm, greasy or lined.",fix:"Use a cool, bare, ungreased sheet."},
 {q:"Dough too stiff to press",cause:"Too cold or too much flour.",fix:"Let it warm to room temperature."},
 {q:"Shapes spread and blur",cause:"Butter too soft or warm kitchen.",fix:"Chill the filled press 10 minutes."},
 {q:"Brown bottoms",cause:"Dark sheets.",fix:"Use light sheets and pull at just-golden edges."}];
R["spritz-cookies"].timeline=[[0,null,"Into the oven","Pressed shapes on a cool sheet."],[.5,null,"Set","The ridges hold."],[1,null,"Done","Edges just golden."]];

/* ===================== Monster cookies ===================== */
const mcSteps=dry=>c=>[["Cream",sheetPrep(c)+" Beat the softened butter, peanut butter and both sugars on medium for 2 minutes, until creamy. Beat in the "+c.egg+" and vanilla."],
 ["Dry",dry+" Stir in the chocolate chips and candies."+c.mixIn],
 ["Scoop","Scoop "+c.piece+" balls, "+c.per+" per sheet, 2 in (5 cm) apart. Press a few extra candies on top."],
 ["Bake","Bake "+c.bake+", until the edges are golden and the centers look just set. Cool 10 minutes on the sheet, then move them to a wire rack.","They look underdone in the middle when ready. They firm as they cool."]];
R["monster-cookies"]={n:"Monster cookies",full:"monster cookies",hero:"#D8913A",isNew:1,pieceKind:"scoop",
 lede:"Monster cookies are big, chewy peanut butter oatmeal cookies loaded with chocolate chips and candy-coated chocolates. The classic has no flour at all: oats and peanut butter hold them together. Add a little flour for a thicker, softer cookie.",
 batch:"count",unit:"cookies",def:36,min:12,max:72,quick:[12,24,36,48],cap:"Top view and side profile, drawn to relative scale",sizes:CKS,perBase:"sheet",
 mixL:"Extras",mix:{classic:{l:"Classic"},raisin:{l:"Add raisins",add:{raisins:75}}},
 extras:{flaky:{l:"Flaky salt",add:{flaky:.5},step:" Sprinkle with flaky salt while warm."}},
 cmpRows:["Peanut butter","Sugar","Flour","Oats","Oven","Texture"],
 cast:[["Peanut butter","The glue","Fat and protein hold the oats together."],["Oats","The body","Old-fashioned oats make a chewy cookie."],["Brown sugar","The chew","Moist and caramelly."],["Candies","The fun","Candy-coated chocolates and chips."]],
 oven:{melt:"The butter and peanut butter melt and the cookies spread a little.",set:"The egg sets the edges.",starch:"The oats soften and set chewy.",steam:"Steam keeps the middle soft.",maillard:"Peanut butter and brown sugar brown the edges.",caramel:"The edges caramelize."},
 hw:[["A large cookie scoop","Big, even cookies."],["A light, heavy baking sheet","Even browning."],["A stand mixer on low","Heavy dough is a workout by hand."]],
 myth:["Cookies need flour","Not these","Oats and peanut butter bind them. Use certified gluten-free oats for a gluten-free cookie."],
 begin:"Pull them when the middles still look soft.",
 styles:{
 classic:{t:"Classic flourless",d:"Chewy, peanut-buttery",sub:"No flour: oats and peanut butter do the work",piece:45,temp:350,bake:[10,12],chill:0,sheet:12,bstate:"soft",easy:1,
  ing:{butter:113,pb:390,brown:200,white:100,egg:2,vanilla:2,soda:2,salt:.25,oats:360,chips:170,mms:150},
  look:{r:120,h:26,dome:5,wob:.08,c1:"#d8913a",c2:"#b06d2a",chips:14},
  why:[["No flour","Chewy and dense."],["Lots of oats","Body and chew."],["Peanut butter","The binder and the flavor."],["Pull them soft","Stay chewy for days."]],
  cmp:["1½ cups","Brown + white","None","4½ cups","350°F","Chewy"],
  steps:mcSteps("Mix in the baking soda and salt, then the oats on low.")},
 thick:{t:"Thick & soft",d:"Taller, softer, less spread",sub:"A little flour for thicker cookies",piece:42,temp:350,bake:[11,13],chill:0,sheet:12,bstate:"soft",
  ing:{butter:113,pb:300,brown:200,white:80,egg:2,vanilla:2,flour:90,soda:2,salt:.25,oats:270,chips:170,mms:150},
  look:{r:110,h:32,dome:8,wob:.07,c1:"#d8913a",c2:"#b06d2a",chips:14},
  why:[["A little flour","Less spread, thicker."],["Fewer oats","Softer."],["Less peanut butter","Lighter."],["A minute longer","For the thicker cookie."]],
  cmp:["1¼ cups","Brown + white","A little","3 cups","350°F","Soft, thick"],
  steps:mcSteps("Mix in the flour, baking soda and salt, then the oats on low.")}}};
AX["monster-cookies"]={a:["Flour","None","Some","More"],b:["Thickness","Chewy","Medium","Thick"],pos:{classic:[0,0],thick:[1,1]},
 presets:[["Classic flourless","classic"],["Our pick","",[.3,.3],"Mostly flourless, a bit thicker"],["Thick & soft","thick"]]};
FIX["monster-cookies"]=[
 {q:"Spread flat",cause:"Butter too soft or natural peanut butter.",fix:"Use regular stabilized peanut butter, or try Thick & soft.",apply:{l:"Switch to Thick & soft",style:"thick"}},
 {q:"Dry and crumbly",cause:"Overbaked.",fix:"Pull while the middles look soft."},
 {q:"Candies cracked",cause:"Mixed too hard.",fix:"Stir them in by hand at the end."},
 {q:"Greasy",cause:"Oil separated from natural peanut butter.",fix:"Stir natural peanut butter well, or use regular."}];
R["monster-cookies"].timeline=[[0,null,"Into the oven","Big, lumpy balls."],[.4,null,"Spread","Peanut butter melts; cookies spread."],[.8,null,"Edges set","The edges turn golden."],[1,null,"Done","Middles look just set."]];

/* ===================== Molten lava cakes ===================== */
const lvSteps=(extra,center)=>c=>[["Ramekins","Heat the oven to "+c.temp+". Brush the ramekins with soft butter, dust with cocoa and tap out the extra. Set them on a baking sheet."],
 ["Melt","Melt the chocolate and butter together in 30-second bursts, stirring, until smooth. Cool 5 minutes."],
 ["Batter","Whisk in the powdered sugar, then the "+c.egg+" and yolks, then the vanilla and salt. Fold in the flour."+extra+c.mixIn],
 ["Bake","Divide among the ramekins and bake "+c.bake+", until the edges are firm and "+center+" The middle isn't fully cooked, so for young kids, pregnant people, older adults or anyone with a weak immune system, use pasteurized eggs.","Ovens vary: bake one test cake first and note the minute that gives you the center you like."],
 ["Turn out","Rest 1 minute, run a thin knife around the edge, set a plate on top and flip. Lift off the ramekin and serve right away."+c.top]];
R["lava-cakes"]={n:"Molten lava cakes",full:"molten lava cakes",hero:"#3A1A10",isNew:1,lock:["egg"],
 lede:"Lava cakes are individual chocolate cakes baked just long enough to set the outside, so the middle stays warm and runny. They take 15 minutes in the oven and you can make the batter ahead. Time them to the minute: one minute too long and the lava is gone.",
 batch:"pan",unit:"cakes",cap:"One cake, turned out",panDef:"r4",pans:{r4:{l:"4 ramekins, 6 oz",s:"175 ml each",a:64,sq:4},r6:{l:"6 ramekins, 4 oz",s:"120 ml each",a:64,sq:6,dt:-2},r8:{l:"8 ramekins, 6 oz",s:"double batch",a:128,sq:8}},
 mixL:"Flavor",mix:{classic:{l:"Classic"},espresso:{l:"Mocha",add:{espresso:1},fold:"Whisk the espresso powder in with the sugar."},orange:{l:"Orange",add:{orangezest:1.5},fold:"Stir in the orange zest with the vanilla."}},
 extras:{serve:{l:"Berries and ice cream",add:{berries2:150,icecream:240},step:" Serve with berries and a scoop of ice cream."}},
 cmpRows:["Chocolate","Eggs","Flour","Center","Oven","Texture"],
 cast:[["Chocolate","The lava","Good bittersweet chocolate is most of the flavor."],["Eggs and yolks","The structure","They set the outside while the middle stays soft."],["A little flour","The wall","Just enough to hold the cake when you flip it."],["Hot oven","The timing","425°F sets the outside fast before the middle cooks."]],
 oven:{melt:"The chocolate and butter re-melt.",set:"The eggs set from the outside in.",starch:"The little flour firms the walls.",steam:"The tops puff.",maillard:"Barely: the tops just dry.",caramel:"Not reached."},
 hw:[["Ramekins","Six-ounce ramekins are the classic size."],["A baking sheet underneath","Easy in and out of the oven."],["Oven mitts","For the flip."]],
 myth:["Lava cakes are underbaked cake","Sort of","They're a soufflé-like batter baked just until the edges set. The runny center is the point."],
 begin:"Set a timer and check at the low end. Every oven runs a little different.",
 styles:{
 molten:{t:"Molten",d:"Runny center, set edges",sub:"Pulled early for a flowing center",temp:425,bake:[12,14],chill:0,bstate:"melted",bn:"melted",easy:1,
  ing:{bchoc:115,butter:113,psugar:90,egg:2,yolk:2,vanilla:1,salt:.125,flour:25,rbutter2:14,rcocoa:8},
  look:{c1:"#3a1a10",c2:"#24100a",crack:0},
  why:[["Two eggs plus yolks","Set walls, soft middle."],["Very little flour","A flowing center."],["425°F","Edges set fast."],["12 to 14 minutes","Lava."]],
  cmp:["Bittersweet","2 + 2 yolks","3 tbsp","Runny","425°F","Molten"],
  steps:lvSteps("","the center is puffed but still soft and jiggles when nudged.")},
 fudgy:{t:"Fudgy",d:"Gooey, not runny",sub:"A little more flour and time for a fudgy, safer center",temp:425,bake:[14,16],chill:0,bstate:"melted",bn:"melted",
  ing:{bchoc:115,butter:113,psugar:90,egg:2,yolk:2,vanilla:1,salt:.125,flour:35,rbutter2:14,rcocoa:8},
  look:{c1:"#3a1a10",c2:"#2e160c",crack:1},
  why:[["More flour","Sturdier walls."],["Two minutes longer","Gooey, not runny."],["Same chocolate","Same flavor."],["Easier to flip","Less risk of collapse."]],
  cmp:["Bittersweet","2 + 2 yolks","More","Gooey","425°F","Fudgy"],
  steps:lvSteps("","the center has just a slight wobble.")}}};
AX["lava-cakes"]={a:["Center","Runny","Gooey","Fudgy"],b:["Bake","Short","Medium","Longer"],pos:{molten:[0,0],fudgy:[1,1]},
 presets:[["Molten","molten"],["Our pick","",[.3,.3],"Mostly molten, a little sturdier"],["Fudgy","fudgy"]]};
FIX["lava-cakes"]=[
 {q:"No lava",cause:"Baked a minute or two too long.",fix:"Pull when the center still jiggles."},
 {q:"Collapsed when flipped",cause:"Underbaked edges, or flipped too late.",fix:"Wait for firm edges and flip after 1 minute."},
 {q:"Stuck in the ramekin",cause:"Not buttered and cocoa-dusted well.",fix:"Butter every corner and dust with cocoa."},
 {q:"Grainy batter",cause:"Chocolate too hot when eggs went in.",fix:"Cool 5 minutes first."}];
R["lava-cakes"].timeline=[[0,null,"Into the oven","Batter in buttered ramekins."],[.4,null,"Edges set","The outside sets first."],[.8,null,"Puff","The tops puff and dry."],[1,null,"Done","Firm edges, jiggly center."]];

/* ===================== Madeleines ===================== */
const mdSteps=(butter,mix)=>c=>[["Butter",butter],
 ["Whip","Whisk the "+c.egg+" and sugar for 3 to 4 minutes, until pale, thick and doubled. "+mix+c.mixIn],
 ["Fold","Sift the flour and baking powder over and fold in gently. Fold in the cooled butter."],
 ["Chill","Cover and chill "+c.chill+", or up to 2 days.","Cold batter hitting a hot oven makes the signature hump."],
 ["Pan","Heat the oven to "+c.temp+". Brush the madeleine pan with soft butter and dust with flour. Spoon a heaped "+(c.panKey==="mini"?"teaspoon":"tablespoon")+" of batter into each shell; don't spread it."],
 ["Bake","Bake "+c.bake+", until the edges are golden, the humps have risen and the tops spring back when touched."],
 ["Unmold","Tap them out right away onto a rack. Best eaten the same day."+c.top]];
R.madeleines={n:"Madeleines",full:"madeleines",hero:"#E6B263",isNew:1,lock:["egg"],
 lede:"Madeleines are small French butter cakes baked in shell-shaped molds. Whipped eggs make them light, browned or melted butter makes them rich, and a cold batter in a hot oven gives them the little hump on the back. They're best warm, the day you bake them.",
 batch:"pan",unit:"madeleines",cap:"One madeleine",panDef:"m12",pans:{m12:{l:"One 12-shell pan",s:"standard",a:64,sq:12},m24:{l:"Two 12-shell pans",s:"double batch",a:128,sq:24},mini:{l:"Mini pan, 24 shells",s:"bite-size",a:64,sq:24,dt:-3}},
 mixL:"Flavor",mix:{lemon:{l:"Lemon",add:{lemonzest:1.5},fold:"Stir in the lemon zest."},vanilla:{l:"Vanilla"},orange:{l:"Orange",add:{orangezest:1.5},fold:"Stir in the orange zest."}},
 extras:{dust:{l:"Powdered sugar",add:{icing:15},step:" Dust with powdered sugar."},dip:{l:"Chocolate-dipped",add:{dchoc:110},step:" Dip one end of each cooled madeleine in melted chocolate and let set."}},
 cmpRows:["Butter","Eggs","Sweetener","Chill","Oven","Crumb"],
 cast:[["Whipped eggs","The lift","Beaten until thick, they make a light sponge crumb."],["Butter","The flavor","Melted, or browned for a nutty flavor."],["Cold batter","The hump","The temperature shock makes the center rise into a bump."],["A buttered, floured pan","The shell","Crisp, golden ridges that release cleanly."]],
 oven:{melt:"The cold batter warms quickly at the edges.",set:"The edges set first.",starch:"The crumb sets light and tender.",steam:"Steam and baking powder push the soft center up into a hump.",maillard:"The ridged side turns golden.",caramel:"Not reached."},
 hw:[["A madeleine pan","Metal gives the crispest shells."],["A pastry brush","Butter every ridge."],["A wire rack","Unmold right away."]],
 myth:["The hump needs a special trick","Mostly a chill","Cold batter in a hot oven does most of it. A little baking powder helps."],
 begin:"Don't overfill: a heaped tablespoon per shell.",
 styles:{
 classic:{t:"Classic butter",d:"Light, buttery, golden",sub:"Melted butter and whipped eggs",temp:375,bake:[9,11],chill:60,bstate:"melted",bn:"melted and cooled",easy:1,
  ing:{egg:2,white:100,vanilla:1,salt:.125,flour:100,powder:.5,butter:100},
  look:{r:96,h:30,dome:10,wob:.04,c1:"#e8b86a",c2:"#c98a3a",chips:0},
  why:[["Whipped eggs","Light crumb."],["Melted butter","Rich and tender."],["An hour's chill","The hump."],["375°F","Golden shells."]],
  cmp:["Melted","2","Sugar","1 hour","375°F","Light"],
  steps:mdSteps("Melt the butter and let it cool until just warm, about 10 minutes.","Whisk in the vanilla and salt.")},
 brown:{t:"Brown butter honey",d:"Nutty, honeyed, deeper",sub:"Browned butter and a spoon of honey",temp:375,bake:[9,11],chill:120,bstate:"melted",bn:"browned and cooled",
  ing:{egg:2,white:85,honey:21,vanilla:1,salt:.125,flour:100,powder:.5,butter:100},
  look:{r:96,h:30,dome:10,wob:.04,c1:"#d9a24e",c2:"#b2752e",chips:0},
  why:[["Browned butter","Toasty, nutty."],["Honey","Moist, deeper color."],["Longer chill","A bigger hump."],["Same oven","Golden shells."]],
  cmp:["Browned","2","Sugar + honey","2 hours","375°F","Rich"],
  steps:mdSteps("Melt the butter in a light-colored pan over medium heat, swirling, until it smells nutty and the bits on the bottom turn golden brown, 5 to 7 minutes. Cool until just warm, about 10 minutes.","Whisk in the honey, vanilla and salt.")}}};
AX.madeleines={a:["Butter","Melted","Mixed","Browned"],b:["Sweetness","Light","Medium","Honeyed"],pos:{classic:[0,.4],brown:[1,.8]},
 presets:[["Classic butter","classic"],["Our pick","",[.5,.6],"Half browned butter"],["Brown butter honey","brown"]]};
FIX.madeleines=[
 {q:"No hump",cause:"Batter not cold, or oven not hot.",fix:"Chill at least an hour and heat the oven fully."},
 {q:"Stuck in the pan",cause:"Pan not buttered and floured.",fix:"Butter every ridge and dust with flour."},
 {q:"Dry",cause:"Overbaked.",fix:"Pull as soon as the tops spring back."},
 {q:"Flat and dense",cause:"Eggs not whipped enough.",fix:"Whisk until thick and doubled."}];
R.madeleines.timeline=[[0,null,"Into the oven","Cold batter in a hot pan."],[.4,null,"Edges set","The shells set first."],[.7,null,"Hump","The center pushes up."],[1,null,"Done","Golden edges, springy tops."]];

/* ===================== Strawberry shortcake ===================== */
const scSteps=dough=>c=>[["Berries","Toss the strawberries with the berry sugar and let them sit at least 30 minutes, until juicy."],
 ["Dough","Heat the oven to "+c.temp+" and line a sheet with parchment. "+dough],
 ["Shape","Pat the dough 1 in (2.5 cm) thick and cut "+c.n+" rounds, then press the scraps together and pat them out once more to cut the rest. Set on the sheet, brush the tops with a little cream or milk and sprinkle with sugar."],
 ["Bake","Bake "+c.bake+", until risen and golden brown on top and bottom. Cool on a wire rack at least 15 minutes."],
 ["Cream","Whip the cold cream with the powdered sugar and vanilla to soft peaks (lift the whisk: the tips curl over)."],
 ["Assemble","Split the warm or cooled shortcakes. Spoon berries and their juice over the bottoms, add cream and set the tops on."+c.top]];
R["strawberry-shortcake"]={n:"Strawberry shortcake",full:"strawberry shortcake",hero:"#D6303F",isNew:1,
 lede:"Strawberry shortcake is a tender, lightly sweet biscuit split and piled with juicy sugared strawberries and softly whipped cream. Buttermilk biscuits are flaky; cream biscuits are softer and need no butter to cut in.",
 batch:"pan",unit:"shortcakes",cap:"One shortcake, assembled",panDef:"eight",pans:{eight:{l:"8 shortcakes",s:"about 3 in (7.5 cm)",a:64,sq:8},twelve:{l:"12 smaller shortcakes",s:"about 2½ in (6 cm)",a:64,sq:12,dt:-3},sixteen:{l:"16 shortcakes",s:"double batch",a:128,sq:16}},
 mixL:"Fruit",mix:{straw:{l:"Strawberry"},mixed:{l:"Mixed berries",names:{strawb:"Strawberries and other berries, sliced"}}},
 extras:{},
 cmpRows:["Fat","Liquid","Sugar","Lift","Oven","Texture"],
 cast:[["Biscuit","The base","Lightly sweet, so the berries shine."],["Cold butter","The flake","Cut in cold for flaky layers."],["Sugared berries","The sauce","Sugar pulls out the juice to soak the biscuit."],["Whipped cream","The softness","Soft peaks, lightly sweet."]],
 oven:{melt:"Cold butter melts and steams, making layers.",set:"The crumb sets.",starch:"Starches set a tender biscuit.",steam:"Steam and baking powder lift the shortcakes.",maillard:"The tops and bottoms brown.",caramel:"The sugar on top crisps."},
 hw:[["A sharp metal cutter","Clean edges rise tall."],["A pastry blender or grater","Cuts in the cold butter."],["A light, heavy baking sheet","Even browning."]],
 myth:["Shortcake is sponge cake","Not the classic","The original American shortcake is a sweet biscuit. Sponge versions are a later twist."],
 begin:"Sugar the berries first so they're juicy by the time the shortcakes are done.",
 styles:{
 biscuit:{t:"Flaky buttermilk",d:"Flaky, tender, classic",sub:"Cold butter and buttermilk",temp:425,bake:[14,17],chill:0,bstate:"cold",bn:"cold, cubed",easy:1,
  ing:{flour:250,white:40,powder:2.5,soda:.25,salt:.5,butter:113,buttermilk:180,strawb:660,ssugar:50,wcream:360,wpow:30,wvan:1},
  look:{h:96,w:210,layers:6,peel:0,c1:"#e2a95e",c2:"#f6e2bd"},
  why:[["Cold butter","Flaky layers."],["Buttermilk","Tender and tangy."],["A little sugar","Lightly sweet."],["425°F","Tall and golden."]],
  cmp:["Butter","Buttermilk","A little","Powder + soda","425°F","Flaky"],
  steps:scSteps("Whisk the flour, sugar, baking powder, soda and salt. Cut in the cold butter with a pastry blender or your fingertips until the largest pieces are pea-size, then stir in the buttermilk just until a shaggy dough forms.")},
 cream:{t:"Cream biscuits",d:"Soft, tender, no cutting in",sub:"Heavy cream as both fat and liquid",temp:425,bake:[14,17],chill:0,bstate:"oil",
  ing:{flour:250,white:40,powder:3,salt:.5,cream:300,strawb:660,ssugar:50,wcream:360,wpow:30,wvan:1},
  look:{h:90,w:210,layers:3,peel:0,c1:"#e8b46a",c2:"#f6e6c6"},
  why:[["Heavy cream","Fat and liquid in one."],["No butter to cut in","Fast and easy."],["A bit more powder","Light rise."],["Soft crumb","Soaks up the juice."]],
  cmp:["Cream","Cream","A little","Powder","425°F","Soft"],
  steps:scSteps("Whisk the flour, sugar, baking powder and salt. Stir in the cream just until a shaggy dough forms.")}}};
AX["strawberry-shortcake"]={a:["Fat","Butter","Both","Cream"],b:["Texture","Flaky","Medium","Soft"],pos:{biscuit:[0,0],cream:[1,1]},
 presets:[["Flaky buttermilk","biscuit"],["Our pick","",[.3,.3],"Mostly flaky"],["Cream biscuits","cream"]]};
FIX["strawberry-shortcake"]=[
 {q:"Shortcakes didn't rise",cause:"Butter warm, dough overworked, or old baking powder.",fix:"Keep the butter cold and stir just until shaggy."},
 {q:"Dry",cause:"Overbaked, or not enough juice.",fix:"Pull at golden and let the berries sit 30 minutes."},
 {q:"Soggy",cause:"Assembled too early.",fix:"Assemble right before serving."},
 {q:"Cream turned grainy",cause:"Overwhipped.",fix:"Stop at soft peaks. Stir in a splash of cold cream to rescue it."}];
R["strawberry-shortcake"].timeline=[[0,null,"Into the oven","Cut rounds, brushed and sugared."],[.3,null,"Steam","The butter steams; they rise."],[.7,null,"Set","The crumb sets."],[1,null,"Done","Golden top and bottom."]];
}

const TIN={tin12:{l:"12-cup muffin tin",s:"regular muffins",a:64,sq:12},mini:{l:"24-cup mini muffin tin",s:"bite-size",a:64,sq:24,dt:-7},jumbo:{l:"6-cup jumbo muffin tin",s:"bakery-size",a:64,sq:6,dt:8}};
const BDISH={d913:{l:"9×13 in dish",s:"23×33 cm",a:117,sq:12},d8:{l:"8×8 in dish",s:"20 cm square, half batch",a:58,sq:6,dt:-10},d913x2:{l:"Two 9×13 in dishes",s:"double batch",a:234,sq:24}};
const mfBake=(c,extra)=>["Bake","Bake "+c.bake+", until domed and "+extra+" and a toothpick in the center comes out clean or with a few moist crumbs."];
const mfOut=c=>["Cool","Cool in the tin 5 minutes, then lift out onto a rack."+c.top];

function batchE({R,ING,AX,FIX}){
Object.assign(ING,{
 wbran:{n:'Wheat bran (not bran cereal)',cup:60,al:'wheat'},
 pseed:{n:'Poppy seeds',tsp:3},
 bcubes:{n:'Day-old bread (challah, brioche or French), in 1 in (2.5 cm) cubes',cup:45,al:['wheat','eggs','milk']},
 sausage:{n:'Breakfast sausage, casings removed',cup:140,oz:1},
 cottage:{n:'Full-fat cottage cheese',cup:225,al:'milk'},
 puff:{n:'Frozen puff pastry sheets, thawed (a 17.3 oz box has 2)',each:245,al:['wheat','milk']},
 fyolk:{n:'Egg yolk, for the filling',egg:18,top:1,al:'eggs'},
 dmustard:{n:'Dijon mustard',tsp:5},
 dsugar:{n:'Granulated sugar, for coating',cup:200,top:1},
 dcin:{n:'Ground cinnamon, for coating',tsp:2.6,top:1},
 dbutter:{n:'Butter, melted, for dipping',cup:227,top:1,al:'milk'}});

/* ===================== Popovers ===================== */
const ppSteps=batter=>c=>[["Batter",batter+c.mixIn+" Rest 30 minutes at room temperature.","A rested, room-temperature batter climbs higher."],
 ["Heat the pan","Put the "+(c.panKey==="tin12"?"muffin tin":"popover pan")+" on a rack in the lower third of the oven and heat the oven to "+c.temp+"."],
 ["Fill","Carefully pull out the hot pan, brush the cups with melted butter and fill each about halfway with batter."],
 ["Bake","Bake "+c.bake+", until tall, deep golden brown and crisp. Don't open the oven for the first 20 minutes, or they'll fall."],
 ["Vent","Pierce each popover with a small knife to let the steam out and serve hot."+c.top,"Releasing the steam keeps them crisp instead of soggy."]];
R.popovers={n:"Popovers",full:"popovers",hero:"#C98A3A",isNew:1,lock:["egg"],
 lede:"Popovers are made from a thin batter of eggs, milk and flour that puffs into tall, hollow, crisp-shelled rolls in a hot oven. There's no yeast and no baking powder: steam does all the lifting. Serve them hot with butter and jam.",
 batch:"pan",unit:"popovers",cap:"One popover, side view",panDef:"pop6",pans:{pop6:{l:"6-cup popover pan",s:"tall popovers",a:64,sq:6},tin12:{l:"12-cup muffin tin",s:"shorter popovers",a:64,sq:12,dt:-8},pop12:{l:"Two popover pans",s:"double batch",a:128,sq:12}},
 mixL:"Flavor",mix:{plain:{l:"Plain"},herb:{l:"Herb",add:{chives:3},fold:"Whisk in the chives."}},
 extras:{honeybutter:{l:"Honey butter",add:{hbsoft:56,hbhoney:20},step:" Stir the soft butter and honey together to serve."}},
 cmpRows:["Eggs","Milk","Flour","Rest","Oven","Shell"],
 cast:[["Eggs","The walls","Egg proteins stretch and set into a crisp shell."],["Milk","The steam","Its water turns to steam and inflates the batter."],["Flour","The structure","Just enough gluten to stretch without tearing."],["A hot pan","The jump","Batter hits hot metal and starts rising at once."]],
 oven:{melt:"The butter in the cups sizzles.",set:"The eggs set the walls once they've climbed.",starch:"The flour sets the shell.",steam:"Steam inflates the batter into a tall, hollow popover.",maillard:"The shell browns deeply.",caramel:"Not reached."},
 hw:[["A popover pan","Deep, narrow cups push them tall."],["A whisk","A smooth, lump-free batter."],["Oven mitts","The pan goes in hot."]],
 myth:["Popovers need a cold oven","Myth","Some old recipes start cold, but a preheated pan gives the tallest, most reliable rise."],
 begin:"Room-temperature eggs and milk. Cold batter rises less.",
 styles:{
 classic:{t:"Classic",d:"Tall, crisp, hollow",sub:"Eggs, milk, flour and a little butter",temp:425,bake:[30,35],chill:0,bstate:"melted",bn:"melted",easy:1,
  ing:{egg:2,milk:240,flour:125,salt:.5,butter:28,hbutter:14},
  look:{dh:170,w:200,c1:"#c98a3a",c2:"#8f5a28",crack:1},
  why:[["Equal milk and flour by volume","The classic ratio."],["Two eggs","Strong walls."],["A rested batter","Higher rise."],["Hot pan","A fast start."]],
  cmp:["2","1 cup","1 cup","30 min","425°F","Crisp, hollow"],
  steps:ppSteps("Whisk the eggs, milk, melted butter and salt until smooth, then whisk in the flour until no lumps remain.")},
 cheese:{t:"Gruyère",d:"Cheesy, savory, crisp",sub:"Gruyère in the batter",temp:425,bake:[30,35],chill:0,bstate:"melted",bn:"melted",
  ing:{egg:2,milk:240,flour:125,salt:.5,butter:28,gruyere:50,pepper:.25,hbutter:14},
  look:{dh:160,w:200,c1:"#b87a2e",c2:"#8f5a28",crack:1},
  why:[["Gruyère","Nutty, savory."],["Pepper","A little bite."],["Same batter","Same rise."],["Cheese browns","A deeper crust."]],
  cmp:["2","1 cup","1 cup","30 min","425°F","Cheesy, crisp"],
  steps:ppSteps("Whisk the eggs, milk, melted butter, salt and pepper until smooth, then whisk in the flour until no lumps remain. Stir in the cheese.")}}};
AX.popovers={a:["Flavor","Plain","Some cheese","Cheesy"],b:["Height","Tall","Medium","Short"],pos:{classic:[0,0],cheese:[1,.3]},
 presets:[["Classic","classic"],["Our pick","",[.3,.1],"Classic with a little cheese"],["Gruyère","cheese"]]};
FIX.popovers=[
 {q:"Didn't rise",cause:"Cold batter or pan, or the oven was opened early.",fix:"Use room-temperature batter, a hot pan, and keep the door shut for 20 minutes."},
 {q:"Collapsed after baking",cause:"Underbaked: walls not set.",fix:"Bake until deep brown and firm; vent the steam."},
 {q:"Soggy inside",cause:"Steam trapped.",fix:"Pierce each one as soon as they come out."},
 {q:"Stuck to the pan",cause:"Cups not buttered.",fix:"Brush every cup with melted butter."}];
R.popovers.timeline=[[0,null,"Into the oven","Batter in a hot pan."],[.3,null,"Climb","Steam pushes the batter up."],[.65,null,"Walls set","The egg sets the shell."],[1,null,"Done","Tall, deep golden and crisp."]];

/* ===================== Muffins: bran, lemon poppy seed, double chocolate ===================== */
const mfPan=c=>"Heat the oven to "+c.temp+" and line a muffin tin with paper liners or grease it.";
R["bran-muffins"]={n:"Bran muffins",full:"bran muffins",hero:"#7A4A24",isNew:1,
 lede:"Good bran muffins are dark, moist and tender, not dry and dusty. Soaking the bran in buttermilk softens it, molasses and brown sugar give them depth, and oil keeps them soft for days.",
 batch:"pan",unit:"muffins",cap:"One muffin, side view",panDef:"tin12",pans:TIN,
 mixL:"Add-ins",mix:{raisin:{l:"Raisin",add:{raisins:120},fold:"Fold in the raisins in the last few strokes."},plain:{l:"Plain"},nut:{l:"Walnut",add:{nuts:80},fold:"Fold in the walnuts in the last few strokes."}},
 extras:{},
 cmpRows:["Bran","Liquid","Fat","Sweetener","Oven","Crumb"],
 cast:[["Wheat bran","The flavor","Nutty and hearty. Soak it so it softens and doesn't dry the muffins."],["Buttermilk","The tenderness","Its acid softens the bran and powers the soda."],["Molasses","The depth","Dark color and a toffee flavor."],["Oil","The moisture","Stays soft for days."]],
 oven:{melt:"The batter loosens as it warms.",set:"The egg sets the crumb.",starch:"Starches set the tender crumb.",steam:"Soda and powder lift the muffins.",maillard:"Molasses darkens the tops.",caramel:"The tops caramelize a little."},
 hw:[["A muffin tin and liners","Liners keep them moist."],["A large ice-cream scoop","Even muffins."],["A wire rack","Out of the tin after 5 minutes."]],
 myth:["Bran muffins have to be dry","Myth","Soaked bran and oil make them some of the moistest muffins there are."],
 begin:"Let the bran soak 10 minutes. It makes all the difference.",
 styles:{
 classic:{t:"Classic",d:"Dark, moist, molasses",sub:"Soaked bran, molasses and oil",temp:400,bake:[16,20],chill:0,bstate:"oil",easy:1,
  ing:{wbran:75,buttermilk:270,oil:80,brown:100,molasses:40,egg:1,vanilla:1,flour:155,soda:1,powder:1,salt:.5,cinnamon:.5},
  look:{dh:140,w:250,c1:"#8a5229",c2:"#5f3517",crack:1},
  why:[["Soaked bran","Soft, not dusty."],["Molasses","Deep flavor."],["Oil","Moist for days."],["400°F","A good dome."]],
  cmp:["¾ cup","Buttermilk","Oil","Brown sugar + molasses","400°F","Moist"],
  steps:c=>[["Soak","Stir the bran and buttermilk together and let sit 10 minutes. "+mfPan(c)],["Wet","Whisk the oil, brown sugar, molasses, "+c.egg+" and vanilla into the bran."],["Dry","Whisk the flour, baking soda, baking powder, salt and cinnamon in another bowl. Stir into the wet mix just until no dry flour remains."+c.mixIn],["Fill","Divide among the cups, filling them nearly to the top."],mfBake(c,"dark golden"),mfOut(c)]},
 honey:{t:"Honey whole wheat",d:"Lighter, honey-sweet",sub:"Honey and whole wheat, no molasses",temp:400,bake:[16,20],chill:0,bstate:"oil",
  ing:{wbran:60,buttermilk:270,oil:80,brown:60,honey:85,egg:1,vanilla:1,flour:80,ww:80,soda:1,powder:1,salt:.5,cinnamon:.5},
  look:{dh:140,w:250,c1:"#a8692f",c2:"#7a4a24",crack:1},
  why:[["Honey","Mellow sweetness."],["Whole wheat","Nutty."],["Less bran","A lighter crumb."],["Same soak","Still soft."]],
  cmp:["½ cup","Buttermilk","Oil","Honey","400°F","Lighter"],
  steps:c=>[["Soak","Stir the bran and buttermilk together and let sit 10 minutes. "+mfPan(c)],["Wet","Whisk the oil, brown sugar, honey, "+c.egg+" and vanilla into the bran."],["Dry","Whisk both flours, the baking soda, baking powder, salt and cinnamon in another bowl. Stir into the wet mix just until no dry flour remains."+c.mixIn],["Fill","Divide among the cups, filling them nearly to the top."],mfBake(c,"golden brown"),mfOut(c)]}}};
AX["bran-muffins"]={a:["Sweetener","Molasses","Both","Honey"],b:["Crumb","Hearty","Medium","Light"],pos:{classic:[0,0],honey:[1,1]},
 presets:[["Classic","classic"],["Our pick","",[.3,.3],"Mostly classic"],["Honey whole wheat","honey"]]};
FIX["bran-muffins"]=[
 {q:"Dry and crumbly",cause:"Bran not soaked, or overbaked.",fix:"Soak the bran 10 minutes and pull at the low time."},
 {q:"Gummy",cause:"Underbaked.",fix:"Bake until a toothpick comes out clean."},
 {q:"Flat tops",cause:"Overmixed or tin underfilled.",fix:"Stir just until combined and fill nearly to the top."},
 {q:"Bitter",cause:"Blackstrap molasses.",fix:"Use regular unsulfured molasses."}];
R["bran-muffins"].timeline=[[0,null,"Into a hot oven","Full cups of dark batter."],[.3,null,"Lift","Soda and powder push up a dome."],[.7,190,"Set","The crumb sets."],[1,205,"Done","A toothpick comes out clean."]];

R["lemon-poppy-seed-muffins"]={n:"Lemon poppy seed muffins",full:"lemon poppy seed muffins",hero:"#F2D23A",isNew:1,
 lede:"Lemon poppy seed muffins are bright, tender and lightly crunchy. Rubbing the zest into the sugar releases its oils, yogurt keeps them moist, and a tart lemon glaze finishes them like the bakery's.",
 batch:"pan",unit:"muffins",cap:"One muffin, side view",panDef:"tin12",pans:TIN,
 mixL:"Seeds",mix:{poppy:{l:"Poppy seed"},none:{l:"Lemon only",names:{pseed:"Poppy seeds (optional)"}}},
 extras:{glaze:{l:"Lemon glaze",add:{vgsugar:120,gljuice:25},step:" Whisk the powdered sugar and lemon juice and spoon over the warm muffins."}},
 cmpRows:["Fat","Dairy","Lemon","Seeds","Oven","Crumb"],
 cast:[["Lemon zest","The flavor","Rub it into the sugar to release the oils."],["Yogurt","The tenderness","Moist and a little tangy."],["Poppy seeds","The crunch","Tiny, nutty crunch."],["Butter","The richness","Melted for a tender crumb."]],
 oven:{melt:"The butter keeps the crumb soft.",set:"The eggs set the crumb.",starch:"Starches set a tender crumb.",steam:"Powder and soda lift the dome.",maillard:"The tops turn golden.",caramel:"Not reached."},
 hw:[["A muffin tin and liners","Even, tidy muffins."],["A microplane","Zest without the bitter pith."],["A large ice-cream scoop","Even muffins."]],
 myth:["Lemon juice makes muffins lemony","Mostly zest","The flavor is in the zest's oils. Juice adds tang; zest adds lemon."],
 begin:"Rub the zest into the sugar with your fingers until it smells strongly of lemon.",
 styles:{
 classic:{t:"Classic butter",d:"Tender, bright, buttery",sub:"Melted butter, yogurt and lots of zest",temp:375,bake:[18,22],chill:0,bstate:"melted",bn:"melted and cooled",easy:1,
  ing:{white:150,lemonzest:3,flour:250,powder:2,soda:.5,salt:.5,pseed:4,egg:2,yogurt:180,butter:113,ljuice:45,vanilla:1},
  look:{dh:140,w:250,c1:"#f0cf78",c2:"#d9a845",crack:1},
  why:[["Zest in the sugar","Big lemon flavor."],["Yogurt","Moist and tangy."],["Melted butter","Rich and tender."],["375°F","Even bake."]],
  cmp:["Butter","Yogurt","Zest + juice","Poppy","375°F","Tender"],
  steps:c=>[["Zest",mfPan(c)+" Rub the lemon zest into the sugar with your fingers until fragrant."],["Dry","Whisk the flour, baking powder, baking soda, salt and poppy seeds."],["Wet","Whisk the lemon sugar with the "+c.egg+", yogurt, melted "+c.fat+", lemon juice and vanilla."],["Mix","Fold the dry ingredients into the wet just until no dry flour remains."+c.mixIn],["Fill","Divide among the cups, filling them about three-quarters full."],mfBake(c,"golden"),mfOut(c)]},
 oil:{t:"Extra moist",d:"Softer, stays moist longer",sub:"Oil and buttermilk for a softer muffin",temp:375,bake:[18,22],chill:0,bstate:"oil",
  ing:{white:150,lemonzest:3,flour:250,powder:2,soda:.5,salt:.5,pseed:4,egg:2,buttermilk:180,oil:100,ljuice:45,vanilla:1},
  look:{dh:135,w:250,c1:"#f2d384",c2:"#ddb050",crack:1},
  why:[["Oil","Soft for days."],["Buttermilk","Tender and tangy."],["Same zest","Same lemon."],["Same bake","Same dome."]],
  cmp:["Oil","Buttermilk","Zest + juice","Poppy","375°F","Soft"],
  steps:c=>[["Zest",mfPan(c)+" Rub the lemon zest into the sugar with your fingers until fragrant."],["Dry","Whisk the flour, baking powder, baking soda, salt and poppy seeds."],["Wet","Whisk the lemon sugar with the "+c.egg+", buttermilk, "+c.oil+", lemon juice and vanilla."],["Mix","Fold the dry ingredients into the wet just until no dry flour remains."+c.mixIn],["Fill","Divide among the cups, filling them about three-quarters full."],mfBake(c,"golden"),mfOut(c)]}}};
AX["lemon-poppy-seed-muffins"]={a:["Fat","Butter","Both","Oil"],b:["Crumb","Rich","Medium","Soft"],pos:{classic:[0,0],oil:[1,1]},
 presets:[["Classic butter","classic"],["Our pick","",[.4,.4],"Mostly butter, a little oil"],["Extra moist","oil"]]};
FIX["lemon-poppy-seed-muffins"]=[
 {q:"Not lemony enough",cause:"Zest not rubbed into the sugar.",fix:"Rub until the sugar is damp and fragrant, and add the glaze."},
 {q:"Dense",cause:"Overmixed.",fix:"Fold just until no flour shows."},
 {q:"Dry",cause:"Overbaked.",fix:"Pull when a toothpick has a few moist crumbs.",apply:{l:"Switch to Extra moist",style:"oil"}},
 {q:"Glaze soaked in",cause:"Glaze too thin or muffins too hot.",fix:"Add powdered sugar and glaze when warm, not hot."}];
R["lemon-poppy-seed-muffins"].timeline=[[0,null,"Into the oven","Full cups of pale batter."],[.3,null,"Lift","The muffins dome."],[.7,190,"Set","The crumb sets."],[1,205,"Done","Golden, toothpick clean."]];

R["double-chocolate-muffins"]={n:"Double chocolate muffins",full:"double chocolate muffins",hero:"#3A1E14",isNew:1,
 lede:"Double chocolate muffins are dark, soft and loaded with chips: cocoa in the batter, chocolate chips throughout. A hot start gives them tall, bakery-style domes.",
 batch:"pan",unit:"muffins",cap:"One muffin, side view",panDef:"tin12",pans:TIN,
 mixL:"Chips",mix:{semi:{l:"Semisweet",add:{chips:170},c:"#2a160d"},white:{l:"White chocolate",add:{wchips:170},c:"#f2e4c6"},none:{l:"No chips"}},
 extras:{coarse:{l:"Crunchy sugar top",add:{coarse:6}}},
 cmpRows:["Cocoa","Fat","Dairy","Chips","Oven","Crumb"],
 cast:[["Cocoa","The chocolate","Natural cocoa plus soda for a dark, tender crumb."],["Oil","The moisture","Soft for days."],["Buttermilk","The tang","Reacts with the soda and tenderizes."],["Chips","The second chocolate","Melty pockets throughout."]],
 oven:{melt:"The chips soften.",set:"The eggs set the crumb.",starch:"Starches set a soft crumb.",steam:"A hot start pushes up a tall dome.",maillard:"Hidden under the cocoa.",caramel:"Not reached."},
 hw:[["A muffin tin and liners","Even, tidy muffins."],["A large ice-cream scoop","Even muffins."],["A wire rack","Cool out of the tin."]],
 myth:["Chocolate muffins are just cupcakes","Not quite","They're less sweet, with oil and a sturdier crumb, and no frosting."],
 begin:"Fill the cups to the top for big domes.",
 styles:{
 classic:{t:"Classic",d:"Soft, dark, chocolatey",sub:"Cocoa, oil and buttermilk",temp:400,bake:[18,22],chill:0,bstate:"oil",easy:1,
  ing:{flour:220,cocoa:40,white:150,brown:50,soda:1,powder:1,salt:.5,egg:2,buttermilk:225,oil:110,vanilla:2},
  look:{dh:150,w:255,c1:"#4a2818",c2:"#2e170e",crack:1},
  why:[["Cocoa and chips","Double chocolate."],["Oil","Soft for days."],["Buttermilk","Tender."],["400°F","Tall domes."]],
  cmp:["Natural","Oil","Buttermilk","Semisweet","400°F","Soft"],
  steps:c=>[["Dry",mfPan(c)+" Whisk the flour, cocoa, both sugars, baking soda, baking powder and salt."],["Wet","Whisk the "+c.egg+", buttermilk, "+c.oil+" and vanilla."],["Mix","Fold the wet into the dry just until no dry flour remains."+c.mixIn+" Fold in the chips, saving a few for the tops."],["Fill","Fill the cups to the top and press the saved chips on top."],mfBake(c,"springy"),mfOut(c)]},
 bakery:{t:"Bakery mocha",d:"Richer, buttery, a hint of coffee",sub:"Melted butter, sour cream and espresso",temp:400,bake:[18,22],chill:0,bstate:"melted",bn:"melted and cooled",
  ing:{flour:220,cocoa:40,white:150,brown:50,soda:.5,powder:2,salt:.5,espresso:1,egg:2,milk:170,sourcream:50,butter:113,vanilla:2},
  look:{dh:150,w:255,c1:"#3e2216",c2:"#26120a",crack:1},
  why:[["Butter","Richer flavor."],["Sour cream","Moist and tender."],["Espresso","Deepens the chocolate."],["Same hot oven","Same domes."]],
  cmp:["Natural + espresso","Butter","Milk + sour cream","Semisweet","400°F","Rich"],
  steps:c=>[["Dry",mfPan(c)+" Whisk the flour, cocoa, both sugars, baking soda, baking powder, espresso and salt."],["Wet","Whisk the "+c.egg+", milk, sour cream, melted "+c.fat+" and vanilla."],["Mix","Fold the wet into the dry just until no dry flour remains."+c.mixIn+" Fold in the chips, saving a few for the tops."],["Fill","Fill the cups to the top and press the saved chips on top."],mfBake(c,"springy"),mfOut(c)]}}};
AX["double-chocolate-muffins"]={a:["Fat","Oil","Both","Butter"],b:["Flavor","Chocolate","Medium","Mocha"],pos:{classic:[0,0],bakery:[1,1]},
 presets:[["Classic","classic"],["Our pick","",[.3,.3],"Mostly classic"],["Bakery mocha","bakery"]]};
FIX["double-chocolate-muffins"]=[
 {q:"Flat tops",cause:"Cups underfilled, or oven not hot.",fix:"Fill to the top and heat the oven fully."},
 {q:"Dry",cause:"Overbaked: hard to see on dark muffins.",fix:"Use the toothpick test at the low time."},
 {q:"Chips sank",cause:"Thin batter.",fix:"Toss the chips in a spoon of flour first."},
 {q:"Bitter",cause:"Dutch cocoa with baking soda.",fix:"Use natural cocoa here."}];
R["double-chocolate-muffins"].timeline=[[0,null,"Into a hot oven","Full cups of dark batter."],[.3,null,"Dome","The tops rise fast."],[.7,190,"Set","The crumb sets."],[1,205,"Done","Springy; toothpick clean."]];

/* ===================== Baked donuts ===================== */
const dnSteps=finish=>c=>[["Pan","Heat the oven to "+c.temp+" and grease the donut pan well."],
 ["Dry","Whisk the flour, both sugars, baking powder, baking soda, salt and nutmeg."],
 ["Wet","Whisk the "+c.egg+", buttermilk, melted "+c.fat+" and vanilla, then stir into the dry ingredients just until combined."+c.mixIn],
 ["Fill","Spoon or pipe the batter into the cavities, filling each about two-thirds full."],
 ["Bake","Bake "+c.bake+", until the tops spring back when touched and a toothpick comes out clean."],
 ["Finish",finish+c.top]];
R["baked-donuts"]={n:"Baked donuts",full:"baked donuts",hero:"#E8A0B8",isNew:1,
 lede:"Baked donuts are soft, cakey donuts made in a donut pan: no frying, no yeast, ready in 30 minutes. Buttermilk and a little nutmeg make them taste like the old-fashioned kind. Dip them in vanilla glaze or roll them in cinnamon sugar.",
 batch:"pan",unit:"donuts",cap:"One donut",panDef:"d12",pans:{d12:{l:"Two 6-cavity donut pans",s:"3½ in (9 cm) donuts",a:64,sq:12},d6:{l:"One 6-cavity donut pan",s:"half batch",a:32,sq:6},mini:{l:"Mini donut pan, 24",s:"bite-size",a:64,sq:24,dt:-3}},
 mixL:"Topping",mix:{plain:{l:"Plain"},sprinkles:{l:"Sprinkles",add:{tsprink:6}}},
 extras:{},
 cmpRows:["Fat","Dairy","Sugar","Spice","Oven","Crumb"],
 cast:[["Buttermilk","The tenderness","Soft, tangy, old-fashioned crumb."],["Nutmeg","The donut taste","The flavor most people know as donut."],["A donut pan","The shape","Bakes the ring with no frying."],["Glaze or sugar","The finish","Dip warm, so it sets glossy."]],
 oven:{melt:"The batter loosens slightly.",set:"The egg sets the crumb.",starch:"Starches set a soft, cakey crumb.",steam:"Powder and soda puff the donuts.",maillard:"The tops turn golden.",caramel:"Not reached."},
 hw:[["A donut pan","Nonstick is easiest."],["A piping bag or zip-top bag","Fills the cavities neatly."],["A wire rack","For glazing."]],
 myth:["Baked donuts taste like muffins","Not these","Nutmeg, buttermilk and a glaze dip make them taste like cake donuts."],
 begin:"Pipe the batter: it's neater than spooning.",
 styles:{
 glazed:{t:"Vanilla glazed",d:"Soft, sweet, glossy",sub:"A buttermilk cake donut dipped in vanilla glaze",temp:350,bake:[9,11],chill:0,bstate:"melted",bn:"melted",easy:1,
  ing:{flour:250,white:100,brown:50,powder:1.5,soda:.5,salt:.5,nutmeg:.25,egg:1,buttermilk:240,butter:45,vanilla:2,vgsugar:180,vgmilk:45,vgpaste:.5},
  look:{c1:"#e3b06a",c2:"#f6e3c2"},
  why:[["Buttermilk","Soft and tangy."],["Nutmeg","Donut flavor."],["Melted butter","Rich."],["Glaze","Sweet, glossy shell."]],
  cmp:["Butter","Buttermilk","Brown + white","Nutmeg","350°F","Soft"],
  steps:dnSteps("Cool 5 minutes in the pan, then turn out onto a wire rack. Whisk the powdered sugar, milk and vanilla until smooth. Dip the tops of the warm donuts and set on a rack. Add sprinkles before the glaze sets.")},
 cinnamon:{t:"Cinnamon sugar",d:"Buttery, crunchy coat",sub:"Dipped in butter and rolled in cinnamon sugar",temp:350,bake:[9,11],chill:0,bstate:"melted",bn:"melted",
  ing:{flour:250,white:100,brown:50,powder:1.5,soda:.5,salt:.5,nutmeg:.25,cinnamon:1,egg:1,buttermilk:240,butter:45,vanilla:2,dbutter:56,dsugar:100,dcin:3},
  look:{c1:"#d9a25e",c2:"#f6e3c2"},
  why:[["Cinnamon in the batter","Warm spice throughout."],["Butter dip","Helps the sugar stick."],["Cinnamon sugar","A crunchy coat."],["Warm coat","Sticks best."]],
  cmp:["Butter","Buttermilk","Brown + white","Nutmeg + cinnamon","350°F","Soft, crunchy coat"],
  steps:dnSteps("Cool 5 minutes in the pan, then turn out onto a wire rack. Mix the coating sugar and cinnamon. Brush or dip each warm donut in the melted butter, then roll in the cinnamon sugar.")}}};
AX["baked-donuts"]={a:["Finish","Glazed","Both","Cinnamon"],b:["Sweetness","Sweet","Medium","Light"],pos:{glazed:[0,0],cinnamon:[1,.6]},
 presets:[["Vanilla glazed","glazed"],["Our pick","",[0,0],"Vanilla glazed"],["Cinnamon sugar","cinnamon"]]};
FIX["baked-donuts"]=[
 {q:"No hole",cause:"Cavities overfilled.",fix:"Fill only two-thirds."},
 {q:"Stuck in the pan",cause:"Pan not greased.",fix:"Grease well, even nonstick, and turn out after 5 minutes."},
 {q:"Dry",cause:"Overbaked.",fix:"Pull when the tops spring back."},
 {q:"Glaze too thin",cause:"Too much milk.",fix:"Add powdered sugar a spoon at a time."}];
R["baked-donuts"].timeline=[[0,null,"Into the oven","Batter rings in the pan."],[.4,null,"Puff","The donuts rise."],[.8,null,"Set","The tops spring back."],[1,null,"Done","Golden and springy."]];

/* ===================== Sheet-pan pancakes ===================== */
const spkSteps=wet=>c=>[["Pan","Heat the oven to "+c.temp+". Butter the pan well, line the bottom with parchment and butter the parchment."],
 ["Batter","Whisk the flour, sugar, baking powder"+(wet.soda?", baking soda":"")+" and salt. Whisk the "+wet.liq+", "+c.egg+", melted "+c.fat+" and vanilla, then whisk into the dry ingredients until just combined; a few lumps are fine."],
 ["Spread","Pour into the pan and spread evenly."+(c.mixKey==="plain"?"":" Scatter the toppings over the batter.")],
 ["Bake","Bake "+c.bake+", until golden at the edges, the top springs back and a toothpick comes out clean."],
 ["Serve","Cut into squares and serve warm with butter and maple syrup."+c.top]];
R["sheet-pan-pancakes"]={n:"Sheet-pan pancakes",full:"sheet-pan pancakes",hero:"#E2A04A",isNew:1,
 lede:"Sheet-pan pancakes are pancake batter baked in one big pan, then cut into squares. Everyone eats at once, nobody stands at the stove, and you can top each section differently. They're fluffy and tender, a little like a soft cake.",
 batch:"pan",unit:"squares",cap:"One square, side view",panDef:"half",pans:{half:{l:"Half sheet pan",s:"18×13 in (46×33 cm)",a:64,sq:12},quarter:{l:"Quarter sheet pan",s:"13×9 in (33×23 cm), half batch",a:32,sq:6,dt:-2},two:{l:"Two half sheet pans",s:"double batch",a:128,sq:24}},
 mixL:"Toppings",mix:{blue:{l:"Blueberry",add:{tberries:150}},plain:{l:"Plain"},choc:{l:"Chocolate chip",add:{chips:120}},sprinkles:{l:"Sprinkles",add:{tsprink:6}}},
 extras:{},
 cmpRows:["Liquid","Lift","Fat","Sugar","Oven","Texture"],
 cast:[["Baking powder","The fluff","Lifts a thin layer in the oven."],["Melted butter","The flavor","Tender, rich squares."],["A lined pan","The release","Parchment lifts it out clean."],["Toppings","The fun","Scatter on top so they don't sink."]],
 oven:{melt:"The butter keeps the batter tender.",set:"The eggs set the batter.",starch:"Starches set a fluffy crumb.",steam:"Steam and powder puff it.",maillard:"The edges and bottom turn golden.",caramel:"Not reached."},
 hw:[["A half sheet pan","18×13 in (46×33 cm) with rims."],["Parchment","Easy release."],["An offset spatula","Spreads the batter evenly."]],
 myth:["They taste like cake","A little","They're softer than griddle pancakes, with less crisp edge. Broil 1 minute for more color."],
 begin:"Spread the batter right into the corners.",
 styles:{
 classic:{t:"Classic milk",d:"Fluffy, light, golden",sub:"Milk and baking powder",temp:425,bake:[12,15],chill:0,bstate:"melted",bn:"melted",easy:1,
  ing:{flour:250,white:25,powder:3,salt:.75,milk:420,egg:2,butter:56,vanilla:2},
  look:{h:44,crumb:"#f2d38c",top:"#d99a4e",holes:6,cracks:0,shine:.2},
  why:[["Milk","Light and tender."],["Baking powder","Fluffy rise."],["Melted butter","Rich."],["425°F","Quick bake, golden edges."]],
  cmp:["Milk","Powder","Butter","A little","425°F","Fluffy"],
  steps:spkSteps({liq:"milk"})},
 buttermilk:{t:"Buttermilk",d:"Tangy, extra tender",sub:"Buttermilk with soda and powder",temp:425,bake:[12,15],chill:0,bstate:"melted",bn:"melted",
  ing:{flour:250,white:25,powder:2,soda:.75,salt:.75,buttermilk:450,egg:2,butter:56,vanilla:2},
  look:{h:46,crumb:"#f2d38c",top:"#d39448",holes:8,cracks:0,shine:.2},
  why:[["Buttermilk","Tangy and tender."],["Soda plus powder","Extra lift."],["Same butter","Rich."],["Same bake","Golden edges."]],
  cmp:["Buttermilk","Powder + soda","Butter","A little","425°F","Tender"],
  steps:spkSteps({liq:"buttermilk",soda:1})}}};
AX["sheet-pan-pancakes"]={a:["Liquid","Milk","Both","Buttermilk"],b:["Tang","Mild","Medium","Tangy"],pos:{classic:[0,0],buttermilk:[1,1]},
 presets:[["Classic milk","classic"],["Our pick","",[.5,.5],"Half buttermilk"],["Buttermilk","buttermilk"]]};
FIX["sheet-pan-pancakes"]=[
 {q:"Stuck to the pan",cause:"No parchment.",fix:"Line the bottom with buttered parchment."},
 {q:"Pale top",cause:"Bakes without a griddle sear.",fix:"Broil 1 minute at the end, watching closely."},
 {q:"Dense",cause:"Overmixed.",fix:"Whisk just until combined."},
 {q:"Toppings sank",cause:"Mixed into the batter.",fix:"Scatter them on top after spreading."}];
R["sheet-pan-pancakes"].timeline=[[0,null,"Into the oven","An even layer of batter."],[.4,null,"Puff","The batter rises."],[.8,null,"Set","The top springs back."],[1,null,"Done","Golden edges."]];

/* ===================== French toast casserole ===================== */
const ftSteps=soak=>c=>[["Dish","Butter the baking dish and spread the bread cubes in it."],
 ["Custard","Whisk the "+c.egg+", milk, cream, brown sugar, vanilla, cinnamon and salt. Pour evenly over the bread and press the cubes down so they all soak."+c.mixIn],
 ["Soak",soak(c)],
 ["Topping","Rub the topping flour, brown sugar and soft butter together into crumbs and scatter over the top."],
 ["Bake","Bake "+c.bake+", uncovered, until puffed and golden, the center is set and doesn't look wet when pressed, and it reads 160°F (71°C) in the center. Lay a sheet of foil loosely over the top if the top browns too fast.","160°F is the USDA safe temperature for egg dishes."],
 ["Rest","Rest 10 minutes, then serve with maple syrup."+c.top]];
R["french-toast-casserole"]={n:"French toast casserole",full:"French toast casserole",baseA:117,hero:"#C98A3A",isNew:1,lock:["egg"],
 lede:"French toast casserole is bread soaked in a cinnamon-vanilla custard and baked under a crunchy brown sugar topping. Make it the night before and bake it in the morning, or soak it 30 minutes and bake the same day.",
 batch:"pan",unit:"servings",cap:"One serving, side view",panDef:"d913",pans:BDISH,
 mixL:"Add-ins",mix:{plain:{l:"Classic"},blue:{l:"Blueberry",add:{mberries:150},fold:"Scatter the berries between the bread cubes."},pecan:{l:"Pecan",add:{pecans:80},fold:"Scatter the pecans over the bread before the topping."}},
 extras:{},
 cmpRows:["Bread","Custard","Soak","Topping","Oven","Texture"],
 cast:[["Day-old bread","The sponge","Stale, rich bread soaks up custard without turning to mush."],["Custard","The French toast","Eggs, milk and a little cream, with vanilla and cinnamon."],["The soak","The texture","Overnight soaks every cube through."],["Crumb topping","The crunch","Brown sugar and butter bake crisp on top."]],
 oven:{melt:"The topping butter melts into the sugar.",set:"The custard sets from the edges in.",starch:"The bread soaks and softens.",steam:"The custard puffs the casserole.",maillard:"The top and edges brown.",caramel:"The brown sugar topping caramelizes."},
 hw:[["A glass or ceramic baking dish","9×13 in (23×33 cm)."],["An instant-read thermometer","160°F (71°C) in the center."],["Foil","Tent if it browns early."]],
 myth:["Fresh bread works fine","Not as well","Fresh bread turns soggy. Dry or day-old bread holds its shape. Toast fresh cubes 10 minutes at 300°F (150°C) to dry them."],
 begin:"Use day-old challah or brioche, or dry fresh cubes in a low oven.",
 styles:{
 overnight:{t:"Overnight",d:"Make ahead, custardy",sub:"Soak overnight, bake in the morning",temp:350,bake:[45,55],chill:480,bstate:"soft",bn:"softened",easy:1,
  ing:{bcubes:450,egg:8,milk:480,cream:120,brown:100,vanilla:2,cinnamon:1,salt:.25,sflour:40,sbrown:100,sbutter:56},
  look:{fill:"#e8c27a",top:"#b9773a",th:30,oats:0},
  why:[["Overnight soak","Custardy all the way through."],["Day-old bread","Holds its shape."],["Cream in the custard","Rich."],["160°F center","Safely set."]],
  cmp:["Day-old","8 eggs","Overnight","Brown sugar crumb","350°F","Custardy"],
  steps:ftSteps(c=>"Cover and refrigerate overnight, 8 to 12 hours. In the morning, let it sit at room temperature for 30 minutes while you heat the oven to "+c.temp+".")},
 sameday:{t:"Same-day",d:"Ready in about 90 minutes",sub:"A 30-minute soak, then bake",temp:350,bake:[40,50],chill:30,bstate:"soft",bn:"softened",
  ing:{bcubes:450,egg:8,milk:480,cream:120,brown:100,vanilla:2,cinnamon:1,salt:.25,sflour:40,sbrown:100,sbutter:56},
  look:{fill:"#e8c27a",top:"#b9773a",th:30,oats:0},
  why:[["30-minute soak","Enough for day-old bread."],["Press the cubes","Helps them soak evenly."],["Same custard","Same flavor."],["A bit shorter bake","The custard starts at room temperature."]],
  cmp:["Day-old","8 eggs","30 min","Brown sugar crumb","350°F","Soft, a bit lighter"],
  steps:ftSteps(c=>"Let it soak 30 minutes, pressing the cubes down once or twice. Meanwhile heat the oven to "+c.temp+".")}}};
AX["french-toast-casserole"]={a:["Soak","30 min","Few hours","Overnight"],b:["Texture","Bready","Medium","Custardy"],pos:{sameday:[0,.4],overnight:[1,1]},
 presets:[["Same-day","sameday"],["Our pick","",[1,1],"Overnight"],["Overnight","overnight"]]};
FIX["french-toast-casserole"]=[
 {q:"Soggy middle",cause:"Fresh bread, or underbaked.",fix:"Use dry bread and bake to 160°F (71°C) in the center."},
 {q:"Dry top cubes",cause:"Not pressed into the custard.",fix:"Press the cubes down so they all soak."},
 {q:"Topping burned",cause:"Oven runs hot.",fix:"Lay a sheet of foil loosely over the top after 30 minutes."},
 {q:"Eggy",cause:"Too few bread cubes for the custard.",fix:"Weigh the bread: about 1 lb (450 g)."}];
R["french-toast-casserole"].timeline=[[0,null,"Into the oven","Soaked bread under crumbs."],[.4,null,"Edges set","The custard sets at the sides."],[.8,null,"Puff","The center rises."],[1,160,"Done","160°F (71°C) in the center."]];

/* ===================== Breakfast strata ===================== */
const stSteps=(prep,fill)=>c=>[["Prep",prep],
 ["Layer","Butter the baking dish. Spread half the bread cubes in it, scatter over "+fill+", then the rest of the bread and cheese."],
 ["Custard","Whisk the "+c.egg+", milk, mustard, salt and pepper and pour evenly over the top. Press the bread down so it all soaks."+c.mixIn],
 ["Soak","Cover and refrigerate at least 4 hours or overnight. Let it sit at room temperature 30 minutes while you heat the oven to "+c.temp+"."],
 ["Bake","Bake "+c.bake+", uncovered, until puffed and golden, the center is set, and it reads 160°F (71°C) in the center.","160°F is the USDA safe temperature for egg dishes."],
 ["Rest","Rest 10 minutes before cutting."+c.top]];
R["breakfast-strata"]={n:"Breakfast strata",full:"breakfast strata",baseA:117,hero:"#D9A04E",isNew:1,lock:["egg"],
 lede:"A strata is a savory bread pudding: layers of bread, cheese and fillings soaked in an egg custard overnight and baked puffed and golden. It's the easiest way to feed a crowd breakfast.",
 batch:"pan",unit:"servings",cap:"One serving, side view",panDef:"d913",pans:BDISH,
 mixL:"Extras",mix:{classic:{l:"Classic"},chive:{l:"Chives",add:{chives:3},fold:"Scatter the chives over the top."}},
 extras:{},
 cmpRows:["Bread","Filling","Cheese","Soak","Oven","Texture"],
 cast:[["Bread","The structure","Day-old bread soaks without collapsing."],["Eggs and milk","The custard","Sets the strata into soft, sliceable layers."],["Cheese","The flavor","Melts through every layer."],["Mustard","The secret","A spoon of Dijon brightens the custard."]],
 oven:{melt:"The cheese melts.",set:"The custard sets from the edges in.",starch:"The bread soaks and softens.",steam:"The custard puffs.",maillard:"The top turns golden and the cheese browns.",caramel:"Not reached."},
 hw:[["A glass or ceramic baking dish","9×13 in (23×33 cm)."],["An instant-read thermometer","160°F (71°C) in the center."],["A cast-iron skillet","For browning the sausage."]],
 myth:["Strata needs to soak overnight","Not quite","4 hours is enough. Overnight is just convenient."],
 begin:"Make it the night before; bake it in the morning.",
 styles:{
 sausage:{t:"Sausage & cheddar",d:"Hearty, cheesy, classic",sub:"Breakfast sausage and sharp cheddar",temp:350,bake:[50,60],chill:240,bstate:"soft",easy:1,
  ing:{bcubes:340,sausage:340,cheddar:170,egg:8,milk:600,dmustard:1,salt:.75,pepper:.25},
  look:{h:70,crumb:"#e8c27a",top:"#c98a3a",holes:12,cracks:0,shine:.3},
  why:[["Sausage","Savory and hearty."],["Sharp cheddar","Big flavor."],["Mustard","Brightness."],["160°F center","Safely set."]],
  cmp:["Day-old","Sausage","Cheddar","4 h to overnight","350°F","Soft, puffed"],
  steps:stSteps("Cook the sausage in a skillet over medium-high heat, breaking it up, until browned and no longer pink, 8 to 10 minutes. Drain.","the sausage and half the cheese")},
 veg:{t:"Spinach & Gruyère",d:"Vegetarian, nutty, savory",sub:"Spinach, onion and Gruyère",temp:350,bake:[50,60],chill:240,bstate:"soft",
  ing:{bcubes:340,onion:160,spinach:280,gruyere:150,egg:8,milk:600,dmustard:1,salt:.75,pepper:.25,butter:15},
  look:{h:70,crumb:"#e2c08a",top:"#c99350",holes:12,cracks:0,shine:.3},
  why:[["Spinach","Squeezed dry so it doesn't water down the custard."],["Gruyère","Nutty and melty."],["Onion","Sweet, soft."],["Same custard","Same set."]],
  cmp:["Day-old","Spinach + onion","Gruyère","4 h to overnight","350°F","Soft, puffed"],
  steps:stSteps("Cook the onion in the butter over medium heat until soft, 6 to 8 minutes. Squeeze the spinach very dry.","the onion, spinach and half the cheese")}}};
AX["breakfast-strata"]={a:["Filling","Sausage","Mixed","Vegetable"],b:["Richness","Hearty","Medium","Light"],pos:{sausage:[0,0],veg:[1,1]},
 presets:[["Sausage & cheddar","sausage"],["Our pick","",[0,0],"Sausage & cheddar"],["Spinach & Gruyère","veg"]]};
FIX["breakfast-strata"]=[
 {q:"Soggy, wet middle",cause:"Underbaked, or wet spinach.",fix:"Bake to 160°F (71°C) and squeeze the spinach very dry."},
 {q:"Dry",cause:"Overbaked or too much bread.",fix:"Pull at 160°F (71°C) and weigh the bread."},
 {q:"Greasy",cause:"Sausage not drained.",fix:"Drain on paper towels."},
 {q:"Bland",cause:"Under-seasoned custard.",fix:"Keep the mustard and salt."}];
R["breakfast-strata"].timeline=[[0,null,"Into the oven","A soaked, layered dish."],[.4,null,"Edges set","The custard sets at the sides."],[.8,null,"Puff","The center rises."],[1,160,"Done","160°F (71°C) in the center."]];

/* ===================== Cheese danish ===================== */
const cdSteps=fill=>c=>[["Filling","Heat the oven to "+c.temp+" and line a sheet with parchment. Beat the filling cream cheese, sugar, yolk, vanilla and lemon zest until smooth."+fill],
 ["Cut","Unfold the puff pastry on a lightly floured counter and roll gently to smooth the creases. Cut into "+c.n+" squares."],
 ["Shape","Set the squares on the sheet. Fold each corner to the middle and press down, or cut a shallow line ½ in (1 cm) in from the edge all the way round, without cutting through. Spoon the filling into the middle."+c.mixIn],
 ["Bake","Brush the pastry edges with egg wash and bake "+c.bake+", until puffed and deep golden and the filling is set."],
 ["Cool","Cool on a wire rack at least 10 minutes. The filling is very hot."+c.top]];
R["cheese-danish"]={n:"Cheese danish",full:"cheese danish",hero:"#E8B260",isNew:1,
 lede:"These cheese danishes use store-bought puff pastry, so they're bakery-flaky in 30 minutes. A sweet cream cheese filling with a hint of lemon bakes into a soft, creamy center. Add a spoon of jam for a fruit danish.",
 batch:"pan",unit:"danishes",cap:"One danish",panDef:"eight",pans:{eight:{l:"8 danishes",s:"from 2 sheets",a:64,sq:8},four:{l:"4 danishes",s:"from 1 sheet",a:32,sq:4},sixteen:{l:"16 danishes",s:"from 4 sheets",a:128,sq:16}},
 mixL:"Fruit",mix:{cheese:{l:"Cheese only"},berry:{l:"Berry",add:{jam:80},fold:"Add a teaspoon of jam on top of each."}},
 extras:{glaze:{l:"Vanilla drizzle",add:{vgsugar:60,vgmilk:10},step:" Drizzle with the powdered sugar and milk whisked together."}},
 cmpRows:["Pastry","Filling","Fruit","Shape","Oven","Texture"],
 cast:[["Puff pastry","The flake","Hundreds of butter layers puff in a hot oven."],["Cream cheese","The filling","Rich and tangy."],["Egg yolk","The set","Bakes the filling creamy and sliceable."],["Egg wash","The shine","A deep golden, glossy edge."]],
 oven:{melt:"The pastry's butter melts and steams.",set:"The yolk sets the filling.",starch:"The flour layers set crisp.",steam:"Steam separates the layers and puffs them.",maillard:"The edges turn deep golden.",caramel:"The sugar in the filling edges caramelizes."},
 hw:[["A baking sheet with parchment","Even, crisp bottoms."],["A pastry brush","For the egg wash."],["A sharp knife","Clean cuts puff higher."]],
 myth:["Store-bought puff pastry is cheating","It's what bakeries use","Plenty of good bakeries buy their puff pastry. An all-butter brand tastes best."],
 begin:"Keep the pastry cold: work quickly and chill it 10 minutes if it goes soft.",
 styles:{
 classic:{t:"Classic",d:"Flaky, creamy, lemony",sub:"Puff pastry and a sweet cream cheese filling",temp:400,bake:[15,20],chill:0,bstate:"cold",easy:1,
  ing:{puff:490,ccfill:225,ccwhite:50,fyolk:1,cvan:1,lemonzest:1,wash:1},
  look:{c1:"#d99a48",c2:"#f6ecd2",crack:0},
  why:[["Puff pastry","Flaky with no work."],["Cream cheese and a yolk","Creamy, set filling."],["Lemon zest","Brightness."],["400°F","High puff."]],
  cmp:["Puff","Cream cheese","None","Folded","400°F","Flaky"],
  steps:cdSteps("")},
 rich:{t:"Bakery rich",d:"Richer, sweeter filling",sub:"Extra filling with a little sour cream",temp:400,bake:[16,21],chill:0,bstate:"cold",
  ing:{puff:490,ccfill:300,ccwhite:70,fyolk:1,cvan:1,lemonzest:1,sourcream:30,wash:1},
  look:{c1:"#d39545",c2:"#f8eed6",crack:0},
  why:[["More filling","Bakery-generous."],["Sour cream","Silky and tangy."],["More sugar","Sweeter."],["A minute longer","Sets the bigger filling."]],
  cmp:["Puff","Cream cheese + sour cream","None","Folded","400°F","Rich"],
  steps:cdSteps(" Beat in the sour cream.")}}};
AX["cheese-danish"]={a:["Filling","Classic","More","Rich"],b:["Sweetness","Light","Medium","Sweet"],pos:{classic:[0,.4],rich:[1,.8]},
 presets:[["Classic","classic"],["Our pick","",[.5,.6],"A little more filling"],["Bakery rich","rich"]]};
FIX["cheese-danish"]=[
 {q:"Pastry didn't puff",cause:"Pastry warm, or egg wash dripped down the cut edges.",fix:"Keep it cold and brush only the tops."},
 {q:"Filling ran out",cause:"Overfilled, or corners not pressed.",fix:"Use about 2 tablespoons and press the folds firmly."},
 {q:"Soggy bottoms",cause:"Oven not hot enough.",fix:"Heat the oven fully and bake on the middle rack."},
 {q:"Corners unfolded",cause:"Not pressed down.",fix:"Press hard, or dab egg wash under each corner."}];
R["cheese-danish"].timeline=[[0,null,"Into the oven","Folded pastry around cream cheese."],[.3,null,"Puff","Steam lifts the layers."],[.7,null,"Set","The filling sets."],[1,null,"Done","Deep golden and puffed."]];

/* ===================== Egg bites ===================== */
const ebSteps=(prep,fill)=>c=>[["Prep","Heat the oven to "+c.temp+". "+prep],
 ["Blend","Blend the "+c.egg+", cottage cheese, half the cheese, salt and pepper until smooth and frothy, about 30 seconds.","Blending in cottage cheese makes them velvety instead of rubbery."],
 ["Fill","Grease the cups well. Divide "+fill+" and the rest of the cheese among them, then pour in the egg mixture, filling each about three-quarters full."+c.mixIn],
 ["Water bath","Set the tin in a roasting pan and pour hot water into the roasting pan to come about 1 in (2.5 cm) up the sides. Cover the tin loosely with foil.","Gentle, steamy heat keeps them smooth and tender."],
 ["Bake","Bake "+c.bake+", until just set with no liquid in the middle, and they read 160°F (71°C) in the center."],
 ["Unmold","Cool 5 minutes, run a thin knife around each and lift out. Keep in the fridge up to 4 days."+c.top]];
R["egg-bites"]={n:"Egg bites",full:"egg bites",hero:"#F2D06B",isNew:1,lock:["egg"],nosw:["gf"],
 lede:"Egg bites are little velvety egg custards baked in a gentle water bath. Blending the eggs with cottage cheese makes them smooth and creamy, not rubbery. Make a batch on Sunday and reheat them all week.",
 batch:"pan",unit:"egg bites",cap:"One egg bite",panDef:"tin12",pans:{tin12:{l:"12-cup muffin tin",s:"regular cups",a:64,sq:12},mold7:{l:"7-cup silicone egg bite mold",s:"on a baking sheet",a:37,sq:7,dt:-3},tin24:{l:"Two 12-cup tins",s:"double batch",a:128,sq:24}},
 mixL:"Extras",mix:{classic:{l:"Classic"},chive:{l:"Chives",add:{chives:3},fold:"Sprinkle with chives."}},
 extras:{},
 cmpRows:["Eggs","Dairy","Cheese","Filling","Oven","Texture"],
 cast:[["Eggs","The custard","Set gently for a soft, silky texture."],["Cottage cheese","The velvet","Blended smooth, it keeps them creamy."],["Water bath","The gentleness","Low, steamy heat prevents a rubbery, bubbly texture."],["Cheese","The flavor","Gruyère or feta melts in."]],
 oven:{melt:"The cheese melts into the custard.",set:"The eggs set gently in the steam.",starch:"No flour.",steam:"The water bath keeps the heat soft and even.",maillard:"Barely: they stay pale.",caramel:"Not reached."},
 hw:[["A 12-cup muffin tin","Or a silicone egg bite mold."],["A roasting pan","For the water bath."],["An instant-read thermometer","160°F (71°C) in the center."]],
 myth:["You need a sous vide machine","Myth","A water bath in a low oven gets them just as smooth."],
 begin:"Grease the cups well, even nonstick ones.",
 styles:{
 bacon:{t:"Bacon & Gruyère",d:"Savory, smoky, silky",sub:"Bacon and nutty Gruyère",temp:300,bake:[25,30],chill:0,bstate:"oil",easy:1,
  ing:{egg:8,cottage:170,gruyere:100,salt:.25,pepper:.25,bacon:120},
  look:{dh:70,w:210,c1:"#f2d06b",c2:"#d9a845",crack:0},
  why:[["Bacon","Smoky and salty."],["Gruyère","Nutty and melty."],["Cottage cheese","Velvety."],["300°F water bath","Smooth, not rubbery."]],
  cmp:["8","Cottage cheese","Gruyère","Bacon","300°F","Velvety"],
  steps:ebSteps("Cook the bacon in a skillet over medium heat until crisp, 8 to 10 minutes. Drain and crumble.","the bacon")},
 veg:{t:"Spinach & feta",d:"Vegetarian, tangy, bright",sub:"Spinach and feta",temp:300,bake:[25,30],chill:0,bstate:"oil",
  ing:{egg:8,cottage:170,feta:100,salt:.125,pepper:.25,spinach:90},
  look:{dh:70,w:210,c1:"#f0d27a",c2:"#7a9a3a",crack:0},
  why:[["Spinach","Squeezed very dry."],["Feta","Tangy and salty, so less salt."],["Same custard","Same velvet."],["Same water bath","Same smooth set."]],
  cmp:["8","Cottage cheese","Feta","Spinach","300°F","Velvety"],
  steps:ebSteps("Squeeze the spinach very dry.","the spinach")}}};
AX["egg-bites"]={a:["Filling","Bacon","Mixed","Veg"],b:["Richness","Rich","Medium","Light"],pos:{bacon:[0,0],veg:[1,1]},
 presets:[["Bacon & Gruyère","bacon"],["Our pick","",[0,0],"Bacon & Gruyère"],["Spinach & feta","veg"]]};
FIX["egg-bites"]=[
 {q:"Rubbery and bubbly",cause:"Oven too hot or no water bath.",fix:"Bake at 300°F (150°C) in a water bath."},
 {q:"Stuck to the tin",cause:"Not greased.",fix:"Grease every cup well, or use silicone."},
 {q:"Watery",cause:"Wet spinach.",fix:"Squeeze the spinach very dry."},
 {q:"Sank after baking",cause:"Normal: they puff in the oven.",fix:"They settle as they cool. Overbaking makes it worse."}];
R["egg-bites"].timeline=[[0,null,"Into the oven","Cups of blended eggs in a water bath."],[.5,null,"Edges set","The edges set first."],[.85,null,"Puff","They puff slightly."],[1,160,"Done","160°F (71°C) in the center."]];

/* ===================== Breakfast cookies ===================== */
const bkcSteps=mix=>c=>[["Mix",sheetPrep(c)+" "+mix],
 ["Dry","Stir in the oats, flour, cinnamon, baking soda and salt, then the add-ins."+c.mixIn],
 ["Shape","Scoop "+c.piece+" mounds, "+c.per+" per sheet, 2 in (5 cm) apart, and flatten each to about ½ in (1 cm) thick.","They don't spread, so shape them the way you want them."],
 ["Bake","Bake "+c.bake+", until golden at the edges and set in the middle. Cool on the sheet 10 minutes, then move them to a wire rack."+c.top]];
R["breakfast-cookies"]={n:"Breakfast cookies",full:"breakfast cookies",hero:"#B9824A",isNew:1,pieceKind:"scoop",
 lede:"Breakfast cookies are soft, hearty oat cookies sweetened mostly with ripe banana and a little honey, held together with peanut butter. They're grab-and-go breakfasts: big, chewy and filling.",
 batch:"count",unit:"cookies",def:12,min:6,max:36,quick:[6,12,18,24],cap:"Top view and side profile, drawn to relative scale",sizes:CKS,perBase:"sheet",
 mixL:"Add-ins",mix:{raisin:{l:"Raisin",add:{raisins:80}},choc:{l:"Chocolate chip",add:{chips:85}},cran:{l:"Cranberry",add:{cranberries:80}}},
 extras:{},
 cmpRows:["Binder","Sweetener","Fat","Oats","Oven","Texture"],
 cast:[["Banana","The sweetness","Very ripe banana sweetens and binds."],["Peanut butter","The glue","Fat and protein hold the oats together."],["Oats","The body","Hearty and chewy."],["Whole wheat","The structure","A little flour helps them hold."]],
 oven:{melt:"The peanut butter softens.",set:"The banana and flour set the cookie.",starch:"The oats soften and set chewy.",steam:"Banana moisture keeps them soft.",maillard:"The edges turn golden.",caramel:"Not reached."},
 hw:[["A large cookie scoop","Even, big cookies."],["A light, heavy baking sheet","Even browning."],["Parchment paper","Banana sticks."]],
 myth:["They're health food","Somewhere in between","Less sugar than most cookies and plenty of oats, but still a treat."],
 begin:"Use the ripest bananas you have: spotty brown is perfect.",
 styles:{
 pb:{t:"Banana peanut butter",d:"Soft, chewy, lightly sweet",sub:"Banana, peanut butter and honey",piece:60,temp:350,bake:[13,16],chill:0,sheet:12,bstate:"oil",easy:1,
  ing:{banana:225,pb:130,honey:60,vanilla:1,oats:180,ww:60,cinnamon:1,soda:.5,salt:.25},
  look:{r:118,h:38,dome:8,wob:.08,c1:"#c99350",c2:"#a8692f",chips:10},
  why:[["Banana","Sweet and binding."],["Peanut butter","Rich and filling."],["Honey","A little sweetness."],["Flattened","They don't spread."]],
  cmp:["Banana + PB","Honey","Peanut butter","2 cups","350°F","Soft, chewy"],
  steps:bkcSteps("Mash the bananas, then stir in the peanut butter, honey and vanilla until smooth.")},
 egg:{t:"Oatmeal egg",d:"Sturdier, cakier",sub:"An egg and a little oil for a sturdier cookie",piece:64,temp:350,bake:[13,16],chill:0,sheet:12,bstate:"oil",
  ing:{banana:170,pb:65,oil:40,egg:1,honey:60,brown:30,vanilla:1,oats:180,ww:90,cinnamon:1,soda:.5,salt:.25},
  look:{r:114,h:40,dome:9,wob:.07,c1:"#c99350",c2:"#a8692f",chips:10},
  why:[["An egg","Sturdier, more like a cookie."],["Oil","Moist."],["Less peanut butter","Milder."],["A bit of brown sugar","Better browning."]],
  cmp:["Banana + egg","Honey + brown sugar","Oil + PB","2 cups","350°F","Sturdy, soft"],
  steps:bkcSteps("Mash the bananas, then stir in the peanut butter, oil, "+"egg, honey, brown sugar and vanilla until smooth.")}}};
AX["breakfast-cookies"]={a:["Binder","Peanut butter","Both","Egg"],b:["Texture","Chewy","Medium","Cakey"],pos:{pb:[0,0],egg:[1,1]},
 presets:[["Banana peanut butter","pb"],["Our pick","",[.3,.3],"Mostly banana peanut butter"],["Oatmeal egg","egg"]]};
FIX["breakfast-cookies"]=[
 {q:"Fell apart",cause:"Not enough binder, or underbaked.",fix:"Use very ripe bananas and bake until set."},
 {q:"Too dense",cause:"Packed oats.",fix:"Spoon and level the oats, or weigh them."},
 {q:"Bland",cause:"Bananas not ripe.",fix:"Use spotty brown bananas and a pinch more salt."},
 {q:"Stuck to the sheet",cause:"No parchment.",fix:"Line with parchment."}];
R["breakfast-cookies"].timeline=[[0,null,"Into the oven","Flattened mounds."],[.5,null,"Set","The edges firm."],[1,null,"Done","Golden edges, set middle."]];
}
