/* eslint-disable */
// Dinner, phase 3 (14 Dec 2026): stovetop cooking. r.heat 'pan' = skillet, style.temp is the pan surface (°F);
// r.heat 'pot' = simmered in a pot, style.temp is the simmer (about 200°F). Ids are in gear.js COOK (POT for pots).
// Meat follows the USDA chart, checked by MEAT_T in tests/recipe-audit.test.js.
export function addCook(T){cookA(T);}

const POTS={pot6:{l:"6 qt (5.7 L) Dutch oven",s:"about 8 servings",a:64,sq:8},pot4:{l:"4 qt (3.8 L) pot",s:"half batch",a:32,sq:4,dt:-10},pot8:{l:"8 qt (7.6 L) stockpot",s:"double batch",a:128,sq:16,dt:15}};

function cookA({R,ING,AX,FIX}){
Object.assign(ING,{
 bpepper:{n:'Bell pepper, diced',cup:150},
 chilip:{n:'Chili powder',tsp:2.7},
 kbeans:{n:'Kidney or pinto beans from 15 oz (425 g) cans, drained and rinsed',cup:170,cnt:[250,'can','cans']},
 wbeans:{n:'White beans from 15 oz (425 g) cans, drained and rinsed',cup:170,cnt:[250,'can','cans']},
 chtop:{n:'Grated cheddar, sour cream and scallions, to serve',fixed:'To serve',top:1,al:'milk'},
 cbreast:{n:'Boneless, skinless chicken breasts',lb:1,cnt:[225,'breast','breasts']},
 crice:{n:'Cooked long-grain rice, cold from the fridge',cup:160},
 cthigh:{n:'Boneless, skinless chicken thighs, in ½ in (1 cm) pieces',lb:1},
 scal2:{n:'Scallions, thinly sliced',cup:50},
 sesoil2:{n:'Toasted sesame oil',tsp:4.5,al:'sesame'},
 arborio:{n:'Arborio or carnaroli rice',cup:200},
 hstock:{n:'Chicken or vegetable stock, kept hot',cup:240},
 wwine:{n:'Dry white wine (or more stock)',cup:240},
 mush:{n:'Cremini mushrooms, sliced',lb:1,cup:70},
 onhalf:{n:'Onion, peeled and halved',each:200},
 sbasil:{n:'Fresh basil leaves',fixed:'A few sprigs',top:1}});

/* ===================== Chili ===================== */
const chSteps=(meat,T)=>c=>[["Cook","Heat the oil in the pot over medium-high heat. Add the "+meat+" and cook, breaking it up, until browned with no pink left, 8 to 10 minutes. Spoon off all but 2 tablespoons of fat."],
 ["Aromatics","Add the onion and pepper and cook until soft, 6 to 8 minutes. Stir in the garlic, chili powder, cumin, oregano and tomato paste and cook 1 minute, until fragrant."],
 ["Simmer","Add the tomatoes, beans, stock, salt and pepper and bring to a boil. Lower the heat to a gentle simmer, about "+c.temp+", partly cover and simmer "+c.bake+", stirring now and then, until thick and the flavors have melded. A simmer keeps it far above the safe "+T+" for the meat.","Chili tastes even better the next day. Cool it quickly in shallow containers and refrigerate within 2 hours."],
 ["Serve","Taste for salt. Serve with cheddar, sour cream and scallions."+c.top]];
R.chili={n:"Chili",full:"chili",hero:"#9A2E1A",isNew:1,heat:"pot",chillL:"rest",
 lede:"A big pot of beef and bean chili: browned meat, onions and peppers, chili powder and cumin, simmered with tomatoes until thick. Better the next day.",
 batch:"pan",unit:"servings",cap:"A bowl",panDef:"pot6",pans:POTS,
 mixL:"Toppings",mix:{classic:{l:"Cheddar and sour cream",add:{chtop:1}},plain:{l:"Plain"}},
 extras:{},
 cmpRows:["Meat","Beans","Spice","Liquid","Simmer","Texture"],
 cast:[["Browned meat","The depth","Browning builds flavor the simmer can't."],["Blooming the spices","The aroma","A minute in the hot fat wakes up chili powder and cumin."],["A long simmer","The body","Thickens it and blends the flavors."],["Beans","The heft","Hearty and filling."]],
 oven:{melt:"The fat renders from the meat.",set:"The meat firms as it browns.",starch:"The beans soften and thicken the pot.",steam:"Steam rises off the simmer as it reduces.",maillard:"The meat and tomato paste brown.",caramel:"The onions sweeten."},
 hw:[["A Dutch oven or heavy pot","Even heat for browning and simmering."],["A wooden spoon","Breaks up the meat."],["An instant-read thermometer","For reheating leftovers to 165°F (74°C)."]],
 myth:["Real chili never has beans","Depends where you are","Texas chili con carne skips them; most home chili has them. Both are chili."],
 begin:"Brown the meat well. That's where the flavor is.",
 styles:{
 beef:{t:"Beef & bean",d:"Rich, meaty, classic",sub:"Ground beef, kidney beans, tomatoes",temp:200,bake:[60,90],chill:0,prep:30,bstate:"oil",easy:1,
  ing:{gbeef:900,olive:15,onion:320,bpepper:150,garlic:4,chilip:9,cumin:2,oregano:1,tpaste:6,ctomato:794,kbeans:500,bstock:480,salt:2,pepper:.5},
  look:{c1:"#8a2a18",c2:"#e8e2d6"},
  why:[["Browned beef","Deep flavor."],["Bloomed spices","Aroma."],["An hour's simmer","Thick and melded."],["Kidney beans","Classic heft."]],
  cmp:["Beef","Kidney","Chili powder, cumin","Tomato + stock","1 hour or more","Thick, hearty"],
  steps:chSteps("beef","160°F (71°C)")},
 turkey:{t:"Turkey & white bean",d:"Lighter, mild, cozy",sub:"Ground turkey and white beans",temp:200,bake:[45,60],chill:0,prep:30,bstate:"oil",
  ing:{gturkey:900,olive:30,onion:320,bpepper:150,garlic:4,chilip:6,cumin:3,oregano:1.5,tpaste:6,ctomato:794,wbeans:500,bstock:480,salt:2,pepper:.5},
  look:{c1:"#a8502a",c2:"#e8e2d6"},
  why:[["Ground turkey","Lean and mild."],["More oil","Turkey has little fat to brown in."],["White beans","Creamy."],["165°F","Poultry's safe temperature."]],
  cmp:["Turkey","White","Cumin-forward","Tomato + stock","45 minutes or more","Lighter"],
  steps:chSteps("turkey","165°F (74°C)")}}};
AX.chili={a:["Meat","Beef","Mixed","Turkey"],b:["Richness","Rich","Medium","Light"],pos:{beef:[0,0],turkey:[1,1]},
 presets:[["Beef & bean","beef"],["Our pick","",[0,0],"Beef & bean"],["Turkey & white bean","turkey"]]};
FIX.chili=[
 {q:"Thin and watery",cause:"Not simmered long enough.",fix:"Simmer uncovered for the last 20 minutes."},
 {q:"Bitter or dusty",cause:"Spices burned or not bloomed.",fix:"Cook them 1 minute in the fat, stirring, then add the liquid."},
 {q:"Greasy",cause:"Fat not spooned off.",fix:"Leave only 2 tablespoons after browning."},
 {q:"Bland",cause:"Under-salted.",fix:"Salt at the end, tasting as you go."}];
R.chili.timeline=[[0,null,"Brown","Meat browning in the pot."],[.3,null,"Simmer","Tomatoes and beans in, at a gentle simmer."],[1,200,"Done","Thick and glossy, simmering at about 200°F (95°C)."]];

/* ===================== Pan-seared chicken breasts ===================== */
const pcSteps=(finish,but="the butter")=>c=>[["Prep","Pound the chicken to an even ¾ in (2 cm) thickness between sheets of plastic wrap. Pat dry and season both sides with the salt and pepper."],
 ["Heat","Heat the oil in a large skillet over medium-high heat to about "+c.temp+", until it shimmers."],
 ["Cook","Lay the chicken in, smooth side down, and leave it alone 5 to 6 minutes, until deep golden. Flip, lower the heat to medium and add "+but+", the garlic and thyme. Cook "+c.bake+" more, spooning the butter over the top, until it reads 165°F (74°C) in the center of the thickest part.","165°F (74°C) is the USDA safe temperature for poultry. Pounding it even means it finishes before the thin end dries out."],
 ["Rest","Move to a board and rest 5 minutes."+finish(c)+c.top]];
R["pan-seared-chicken"]={n:"Pan-seared chicken",full:"pan-seared chicken",hero:"#C88A3E",isNew:1,heat:"pan",
 lede:"Juicy, golden chicken breasts in 20 minutes: pounded even, seared hard, then basted with butter, garlic and thyme. The lemon version makes a quick pan sauce from the browned bits.",
 batch:"pan",unit:"servings",cap:"A seared breast",panDef:"s12",
 pans:{s12:{l:"12 in (30 cm) skillet",s:"4 breasts",a:64,sq:4},s10:{l:"10 in (25 cm) skillet",s:"2 breasts",a:32,sq:2}},
 mixL:"Herbs",mix:{thyme:{l:"Thyme"},plain:{l:"No herbs",names:{thyme:"Dried thyme (optional)"}}},
 extras:{},
 cmpRows:["Cut","Prep","Fat","Sauce","Pan","Texture"],
 cast:[["Even thickness","The secret","Pounded flat, it cooks evenly."],["A hot pan","The crust","Golden outside before the inside overcooks."],["Butter baste","The flavor","Garlic and thyme butter spooned over."],["A thermometer","The doneness","165°F (74°C), not a minute more."]],
 oven:{melt:"The butter foams.",set:"The meat turns opaque from the bottom up.",starch:"None here.",steam:"Moisture sizzles off.",maillard:"The crust turns deep golden.",caramel:"The browned bits stick to the pan, the start of a sauce."},
 hw:[["A 12 in cast-iron or stainless skillet","A good crust."],["An instant-read thermometer","165°F (74°C) in the thickest part."],["A meat mallet or heavy pan","For pounding."]],
 myth:["Cut it open to check","Don't","You lose the juices. A thermometer is faster and certain."],
 begin:"Pound it even and leave it alone in the pan.",
 styles:{
 butter:{t:"Garlic butter",d:"Golden, juicy, buttery",sub:"Butter-basted with garlic and thyme",temp:400,bake:[5,7],chill:0,prep:15,bstate:"soft",easy:1,
  ing:{cbreast:900,salt:1.5,pepper:.5,olive:15,butter:28,garlic:2,thyme:1},
  look:{c1:"#c88a3e",c2:"#f2dcb4"},
  why:[["Pounded even","Cooks evenly."],["Medium-high sear","Golden crust."],["Butter baste","Rich and garlicky."],["165°F","Safe and juicy."]],
  cmp:["Breast","Pounded","Oil + butter","None","400°F","Juicy"],
  steps:pcSteps(c=>"")},
 lemon:{t:"Lemon pan sauce",d:"Bright, saucy",sub:"A quick sauce from the pan drippings",temp:400,bake:[5,7],chill:0,prep:20,bstate:"soft",
  ing:{cbreast:900,salt:1.5,pepper:.5,olive:15,butter:42,garlic:2,thyme:1,stock:120,lemon:6},names:{lemon:"Fresh lemon juice"},
  look:{c1:"#d09a4a",c2:"#f2dcb4"},
  why:[["Pan sauce","Uses the browned bits."],["Lemon","Bright."],["Butter to finish","Glossy."],["165°F","Safe and juicy."]],
  cmp:["Breast","Pounded","Oil + butter","Lemon butter","400°F","Saucy"],
  steps:pcSteps(c=>" Pour the stock into the hot skillet and scrape up the browned bits. Boil until reduced by half, about 3 minutes, then take it off the heat and swirl in the lemon juice and the last tablespoon of butter. Spoon over the chicken.","2 tablespoons of the butter")}}};
AX["pan-seared-chicken"]={a:["Finish","Butter","Both","Lemon sauce"],b:["Style","Simple","Medium","Saucy"],pos:{butter:[0,0],lemon:[1,1]},
 presets:[["Garlic butter","butter"],["Our pick","",[0,0],"Garlic butter"],["Lemon pan sauce","lemon"]]};
FIX["pan-seared-chicken"]=[
 {q:"Dry",cause:"Uneven thickness or overcooked.",fix:"Pound to ¾ in (2 cm) and pull it at 165°F (74°C)."},
 {q:"Stuck to the pan",cause:"Moved too soon or pan not hot.",fix:"Let it sear undisturbed; it releases when browned."},
 {q:"Burnt garlic",cause:"Added too early.",fix:"Add it with the butter after flipping."},
 {q:"Pale",cause:"Wet chicken or crowded pan.",fix:"Pat dry and leave space between pieces."}];
R["pan-seared-chicken"].timeline=[[0,null,"Into the pan","Smooth side down in shimmering oil."],[.5,null,"Flip","Deep golden. Butter in."],[1,165,"Done","165°F (74°C) in the thickest part."]];

/* ===================== Fried rice ===================== */
const frSteps=(meat)=>c=>[["Prep","Break up the cold rice with your hands so there are no clumps. Have everything chopped and next to the stove: it goes fast.","Use rice cooked a day ahead, cooled and refrigerated within an hour of cooking. Fresh rice turns mushy, and rice left out too long can grow bacteria."],
 ...meat,
 ["Egg","Heat 1 tablespoon of the oil in a wok or large skillet over high heat to about "+c.temp+". Scramble the "+c.egg+" until just set with no runny parts, then move to a plate."],
 ["Cook","Add the rest of the oil, then the garlic, carrots and peas, and stir-fry 1 minute. Add the rice and spread it out. Let it sizzle without stirring for 1 minute, then toss. Cook "+c.bake+" in all, tossing, until the rice is steaming hot through and some grains are crisp and golden."],
 ["Season","Add the soy sauce, sesame oil, eggs"+(meat.length?", chicken":"")+" and most of the scallions and toss to combine. Taste and serve hot, topped with the rest of the scallions."+c.top]];
R["fried-rice"]={n:"Fried rice",full:"fried rice",hero:"#D9A43E",isNew:1,heat:"pan",lock:["egg"],
 lede:"Takeout-style fried rice at home: day-old rice stir-fried on high heat with egg, vegetables, soy sauce and sesame oil. Ready in 15 minutes once everything's chopped.",
 batch:"pan",unit:"servings",cap:"A bowl",panDef:"wok",
 pans:{wok:{l:"Wok or 12 in (30 cm) skillet",s:"4 servings",a:64,sq:4},half:{l:"10 in (25 cm) skillet",s:"2 servings",a:32,sq:2}},
 mixL:"Finish",mix:{plain:{l:"Classic"}},
 extras:{},
 cmpRows:["Rice","Protein","Veg","Sauce","Pan","Texture"],
 cast:[["Day-old rice","The texture","Dry, firm grains fry instead of steaming."],["High heat","The toast","Some grains crisp and brown."],["Soy and sesame","The flavor","Salty, nutty, savory."],["Speed","The method","Everything's prepped before the pan heats."]],
 oven:{melt:"The oil shimmers.",set:"The egg sets in seconds.",starch:"The cold rice warms and separates.",steam:"Moisture flashes off the grains.",maillard:"Some grains toast golden.",caramel:"The soy darkens on the hot pan."},
 hw:[["A wok or 12 in skillet","Room to toss."],["A wide spatula","Flips and breaks up the rice."],["An instant-read thermometer","For the chicken: 165°F (74°C)."]],
 myth:["You need a restaurant burner","Not really","Cook in a smaller batch so the pan stays hot."],
 begin:"Prep everything first. Once the pan's hot, it's 5 minutes.",
 styles:{
 egg:{t:"Egg & vegetable",d:"Classic, light, fast",sub:"Egg, peas, carrots and scallions",temp:450,bake:[4,6],chill:0,prep:15,bstate:"oil",easy:1,
  ing:{crice:640,egg:3,oil:40,garlic:2,carrotd:65,peas:140,soy:6,sesoil2:2,scal2:50},
  look:{c1:"#e8c66a",c2:"#e8e2d6"},
  why:[["Day-old rice","Separate grains."],["Egg cooked first","Stays tender."],["High heat","Toasty grains."],["Sesame oil at the end","Nutty aroma."]],
  cmp:["Day-old","Egg","Peas, carrots","Soy + sesame","450°F","Light, toasty"],
  steps:frSteps([])},
 chicken:{t:"Chicken",d:"Hearty, takeout-style",sub:"Diced chicken thigh, cooked first",temp:450,bake:[4,6],chill:0,prep:20,bstate:"oil",
  ing:{crice:640,cthigh:340,egg:2,oil:45,garlic:2,carrotd:65,peas:140,soy:8,sesoil2:2,scal2:50},
  look:{c1:"#d9b05a",c2:"#e8e2d6"},
  why:[["Chicken thigh","Stays juicy on high heat."],["Cooked first","Then added back at the end."],["More soy","Seasons the chicken too."],["165°F","Poultry's safe temperature."]],
  cmp:["Day-old","Chicken, egg","Peas, carrots","Soy + sesame","450°F","Hearty"],
  steps:frSteps([["Chicken","Heat 1 tablespoon of the oil in the wok over high heat. Stir-fry the chicken until browned and no longer pink, 4 to 5 minutes, until the thickest piece reads 165°F (74°C) in the center. Move to a plate."]])}}};
AX["fried-rice"]={a:["Protein","Egg","Both","Chicken"],b:["Style","Light","Medium","Hearty"],pos:{egg:[0,0],chicken:[1,1]},
 presets:[["Egg & vegetable","egg"],["Our pick","",[0,0],"Egg & vegetable"],["Chicken","chicken"]]};
FIX["fried-rice"]=[
 {q:"Mushy",cause:"Fresh rice.",fix:"Use rice cooked a day ahead and chilled."},
 {q:"Stuck to the pan",cause:"Pan not hot or not enough oil.",fix:"Heat until shimmering and use the full amount of oil."},
 {q:"Bland",cause:"Too little soy or salt.",fix:"Add soy a teaspoon at a time."},
 {q:"Steamed, not fried",cause:"Pan overcrowded.",fix:"Cook a half batch at a time in a smaller pan."}];
R["fried-rice"].timeline=[[0,null,"Into the pan","Rice spread across a hot wok."],[.4,null,"Sizzle","Grains toast underneath."],[1,null,"Done","Hot through, some grains golden."]];

/* ===================== Risotto ===================== */
const rsSteps=(start)=>c=>[["Start",start+" Keep the stock hot in a saucepan on a back burner."],
 ["Toast","Add the rice and stir 2 minutes, until the edges look clear. Pour in the wine and stir until it's absorbed."],
 ["Cook","Add a ladle of hot stock and stir until it's almost absorbed, keeping it at a lively simmer, about "+c.temp+". Keep adding stock a ladle at a time, stirring often. Cook "+c.bake+" in all, until the rice is creamy and tender with a little bite in the center. You may not need all the stock.","The stirring rubs starch off the rice, which is what makes it creamy without cream."],
 ["Finish","Take it off the heat. Stir in the last of the butter and the Parmesan, then a splash more stock so it flows like lava. Season with salt and pepper, rest 2 minutes and serve right away."+c.top]];
R.risotto={n:"Risotto",full:"risotto",hero:"#E4C98A",isNew:1,heat:"pot",
 lede:"Risotto is short-grain rice cooked slowly in hot stock, stirred until creamy, then finished with butter and Parmesan. Twenty minutes of stirring, no cream needed.",
 batch:"pan",unit:"servings",cap:"A bowl",panDef:"pot",
 pans:{pot:{l:"Wide 4 qt (3.8 L) pan",s:"4 servings",a:64,sq:4},half:{l:"Wide 3 qt (2.8 L) pan",s:"2 servings",a:32,sq:2,dt:-2}},
 mixL:"Finish",mix:{plain:{l:"Classic"},lemon:{l:"Lemon zest",add:{lemzest:1},fold:"Stir in the lemon zest with the cheese."}},
 extras:{},
 cmpRows:["Rice","Stock","Wine","Add-ins","Simmer","Texture"],
 cast:[["Arborio rice","The creaminess","Short, starchy grains release starch as you stir."],["Hot stock","The steady cook","Cold stock stalls the simmer."],["Stirring","The method","Rubs off starch for creaminess."],["Butter and Parmesan","The finish","Rich and glossy."]],
 oven:{melt:"The butter melts and coats the rice.",set:"The grains soften from the outside in.",starch:"Starch thickens the stock into a creamy sauce.",steam:"Stock simmers and reduces.",maillard:"Only the onion and mushrooms brown.",caramel:"The onion sweetens."},
 hw:[["A wide, heavy pan","More surface for even cooking."],["A ladle","A ladle of stock at a time."],["A wooden spoon","Gentle, constant stirring."]],
 myth:["You must stir nonstop","Often, not constantly","Stir every 30 seconds or so. It still turns out creamy."],
 begin:"Keep the stock hot and add it a ladle at a time.",
 styles:{
 parm:{t:"Parmesan",d:"Classic, creamy, cheesy",sub:"Onion, wine, butter and Parmesan",temp:200,bake:[18,22],chill:0,prep:15,bstate:"soft",easy:1,
  ing:{arborio:300,hstock:1440,wwine:120,butter:42,onion:80,parm2:60,salt:.75,pepper:.25},
  look:{c1:"#ecd9a6",c2:"#e8e2d6"},
  why:[["Arborio","Creamy."],["Hot stock","Steady simmer."],["Wine","Brightness."],["Butter and Parmesan","The finish."]],
  cmp:["Arborio","Hot stock","Yes","Parmesan","Lively simmer","Creamy"],
  steps:rsSteps("Melt half the butter in the pan over medium heat and cook the onion until soft, 5 minutes.")},
 mushroom:{t:"Mushroom",d:"Earthy, savory, creamy",sub:"Browned cremini mushrooms",temp:200,bake:[18,22],chill:0,prep:20,bstate:"soft",
  ing:{arborio:300,hstock:1440,wwine:120,butter:56,olive:15,onion:80,mush:340,thyme:.5,parm2:60,salt:1,pepper:.25},
  look:{c1:"#c9a878",c2:"#e8e2d6"},
  why:[["Browned mushrooms","Deep, savory flavor."],["Thyme","Earthy."],["Same method","Same creaminess."],["A little more salt","Mushrooms need it."]],
  cmp:["Arborio","Hot stock","Yes","Mushrooms","Lively simmer","Earthy, creamy"],
  steps:rsSteps("Heat the oil and half the butter in the pan over medium-high heat. Brown the mushrooms with the thyme, without stirring at first, 6 to 8 minutes. Add the onion and cook until soft, 5 minutes.")}}};
AX.risotto={a:["Add-in","Cheese","Both","Mushroom"],b:["Flavor","Classic","Medium","Earthy"],pos:{parm:[0,0],mushroom:[1,1]},
 presets:[["Parmesan","parm"],["Our pick","",[0,0],"Parmesan"],["Mushroom","mushroom"]]};
FIX.risotto=[
 {q:"Gluey",cause:"Overcooked or rested too long.",fix:"Pull it with a little bite left and serve right away."},
 {q:"Crunchy center",cause:"Undercooked or stock too cold.",fix:"Keep the stock hot and cook a few minutes more."},
 {q:"Soupy",cause:"Too much stock at once.",fix:"Add a ladle at a time."},
 {q:"Stiff on the plate",cause:"Not loose enough at the end.",fix:"Add a splash of stock until it flows."}];
R.risotto.timeline=[[0,null,"Toast","Rice in the hot butter."],[.5,null,"Creamy","Starch thickens the stock."],[1,null,"Done","Tender with a little bite, flowing like lava."]];

/* ===================== Tomato sauce ===================== */
R["tomato-sauce"]={n:"Tomato sauce",full:"tomato sauce",hero:"#C0301E",isNew:1,heat:"pot",
 lede:"Two simple tomato sauces for pasta and pizza: a bright, garlicky marinara in 25 minutes, or the famous buttery onion sauce that simmers quietly for 45. Both start from canned tomatoes.",
 batch:"pan",unit:"servings",cap:"A bowl of sauce",panDef:"pot",
 pans:{pot:{l:"Large saucepan",s:"enough for 1 lb (450 g) pasta",a:64,sq:4},double:{l:"Dutch oven",s:"double batch, for the freezer",a:128,sq:8,dt:10}},
 mixL:"Finish",mix:{basil:{l:"Fresh basil",add:{sbasil:1}},plain:{l:"Plain"}},
 extras:{},
 cmpRows:["Tomatoes","Fat","Aromatics","Time","Simmer","Texture"],
 cast:[["Canned tomatoes","The base","Picked ripe; better than winter fresh ones."],["Fat","The roundness","Olive oil for bright, butter for sweet and mellow."],["Garlic or onion","The aromatics","Garlic is punchy; a whole onion is sweet and gentle."],["A gentle simmer","The body","Thickens without scorching."]],
 oven:{melt:"The fat warms and carries flavor.",set:"None here.",starch:"None here.",steam:"Water simmers off and the sauce thickens.",maillard:"Only the garlic, gently golden.",caramel:"The tomatoes sweeten as they reduce."},
 hw:[["A heavy saucepan","Even heat, no scorching."],["A wooden spoon","Crushes and stirs."]],
 myth:["Good sauce needs hours","Not these","25 to 45 minutes is plenty with good canned tomatoes."],
 begin:"Keep the heat low enough that it just bubbles.",
 styles:{
 marinara:{t:"Garlic marinara",d:"Bright, garlicky, quick",sub:"Olive oil, garlic and basil",temp:200,bake:[20,25],chill:0,prep:10,bstate:"oil",easy:1,
  ing:{ctomato:794,olive:45,garlic:4,rpflake:.25,salt:1,oregano:.5},
  look:{c1:"#b8301e",c2:"#e8e2d6"},
  why:[["Olive oil","Bright and fruity."],["Gently golden garlic","Sweet, not bitter."],["Short simmer","Fresh tomato taste."],["Basil at the end","Fragrant."]],
  cmp:["Crushed","Olive oil","Garlic","25 minutes","Gentle","Bright"],
  steps:c=>[["Garlic","Warm the olive oil and garlic together in the saucepan over medium-low heat until the garlic is fragrant and barely golden, 2 to 3 minutes. Add the pepper flakes and oregano for 30 seconds."],
   ["Cook","Add the tomatoes and salt and bring to a simmer, about "+c.temp+". Cook "+c.bake+", stirring now and then, until slightly thickened and the oil pools a little on top."],
   ["Finish",(c.mixKey==="basil"?"Tear in the basil. ":"")+"Taste for salt. Keeps 5 days in the fridge or 3 months in the freezer."+c.top]]},
 butter:{t:"Butter and onion",d:"Sweet, mellow, velvety",sub:"Butter and a whole onion, simmered slowly",temp:200,bake:[45,50],chill:0,prep:5,bstate:"soft",
  ing:{ctomato:794,butter:70,onhalf:200,salt:1},
  look:{c1:"#c84a2a",c2:"#e8e2d6"},
  why:[["Butter","Sweet and round."],["A whole onion","Gentle flavor, removed at the end."],["Long simmer","Velvety."],["Only four ingredients","Nothing to hide."]],
  cmp:["Crushed","Butter","Onion","45 minutes","Gentle","Velvety"],
  steps:c=>[["Cook","Put the tomatoes, butter, onion halves (cut side down) and salt in the saucepan and bring to a simmer, about "+c.temp+". Cook "+c.bake+" uncovered, stirring now and then and crushing any big pieces, until thick and the butter has separated from the tomatoes."],
   ["Onion","Lift out the onion halves and discard them, or save them to eat on toast."],
   ["Finish",(c.mixKey==="basil"?"Tear in the basil. ":"")+"Taste for salt. Keeps 5 days in the fridge or 3 months in the freezer."+c.top]]}}};
AX["tomato-sauce"]={a:["Fat","Olive oil","Both","Butter"],b:["Flavor","Bright","Medium","Mellow"],pos:{marinara:[0,0],butter:[1,1]},
 presets:[["Garlic marinara","marinara"],["Our pick","",[0,0],"Garlic marinara"],["Butter and onion","butter"]]};
FIX["tomato-sauce"]=[
 {q:"Sour",cause:"Underripe tomatoes or too short a simmer.",fix:"Simmer longer, or add a pinch of sugar."},
 {q:"Bitter garlic",cause:"Garlic browned.",fix:"Start it in cool oil over medium-low."},
 {q:"Scorched bottom",cause:"Heat too high.",fix:"Keep it at a bare simmer and stir."},
 {q:"Watery",cause:"Not reduced.",fix:"Simmer uncovered a few minutes more."}];
R["tomato-sauce"].timeline=[[0,null,"Simmer","Tomatoes in, just bubbling."],[.6,null,"Thickening","Water simmers off."],[1,200,"Done","Thick, glossy, at a simmer of about 200°F (95°C)."]];
}
