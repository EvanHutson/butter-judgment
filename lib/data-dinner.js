/* eslint-disable */
// Dinner, phase 2 (14 Dec 2026): oven dinners. Every recipe with meat, poultry or eggs gives the USDA safe internal
// temperature in °F and °C (foodsafety.gov chart): poultry and anything with poultry 165°F (74°C), ground beef and
// pork 160°F (71°C), whole cuts of pork 145°F (63°C) plus a 3-minute rest, fish 145°F (63°C), egg dishes 160°F (71°C),
// casseroles 165°F (74°C). tests/recipe-audit.test.js checks these against the meat in each style (MEAT_TEMP).
export function addDinner(T){dinnerA(T);dinnerB(T);}

const DISH={d913:{l:"9×13 in dish",s:"23×33 cm",a:117,sq:12},d8:{l:"8×8 in dish",s:"20 cm square, half batch",a:58,sq:6,dt:-5},d913x2:{l:"Two 9×13 in dishes",s:"double batch",a:234,sq:24}};

function dinnerA({R,ING,AX,FIX}){
Object.assign(ING,{
 elbows:{n:'Elbow macaroni',lb:1,cup:105,al:'wheat'},
 ziti:{n:'Ziti or penne',lb:1,cup:90,al:'wheat'},
 lnoodles:{n:'Lasagna noodles (regular, not no-boil)',each:19,al:'wheat'},
 gbeef:{n:'Ground beef (85% lean)',lb:1,cup:225},
 gpork:{n:'Ground pork',lb:1,cup:225},
 gturkey:{n:'Ground turkey (93% lean)',lb:1,cup:225},
 isausage:{n:'Italian sausage, casings removed',lb:1,cup:225},
 wchicken:{n:'Whole chicken, about 4 lb (1.8 kg)',lb:1,cnt:[1800,'chicken','chickens']},
 thighs:{n:'Bone-in, skin-on chicken thighs',lb:1,cnt:[200,'thigh','thighs']},
 potatoes:{n:'Baby or small Yukon Gold potatoes, halved',lb:1,cup:150},
 ctomato:{n:'Crushed tomatoes (28 oz / 794 g cans)',cup:240,cnt:[794,'can','cans']},
 tpaste:{n:'Tomato paste',tsp:5.3},
 ricotta:{n:'Whole-milk ricotta',cup:246,al:'milk'},
 mozz:{n:'Low-moisture mozzarella, grated',cup:113,oz:1,al:'milk'},
 parm2:{n:'Parmesan, finely grated',cup:90,al:'milk'},
 oregano:{n:'Dried oregano',tsp:1},
 rpflake:{n:'Red pepper flakes (optional)',tsp:1.8},
 paprika:{n:'Smoked paprika',tsp:2.3},
 panko:{n:'Panko breadcrumbs',cup:50,al:'wheat'},
 ketchup:{n:'Ketchup',cup:240},
 worce:{n:'Worcestershire sauce',tsp:5.7,al:'fish'},
 gketch:{n:'Ketchup, for the glaze',cup:240,top:1},
 gbsug:{n:'Brown sugar, for the glaze',cup:200,top:1},
 gvin:{n:'Cider vinegar, for the glaze',tsp:5,top:1},
 tpanko:{n:'Panko, for the topping',cup:50,top:1,al:'wheat'},
 tbutter:{n:'Butter, melted, for the topping',cup:227,top:1,al:'milk'},
 lemonw:{n:'Lemon, halved',each:100},
 onionw:{n:'Onion, cut in thin wedges',each:160},
 ghead:{n:'Head of garlic, halved crosswise',each:50},
 fthyme:{n:'Fresh thyme or rosemary sprigs',fixed:'A few sprigs',top:1},
 basil:{n:'Fresh basil, torn, to serve',fixed:'A handful',top:1}});

/* ===================== Baked mac and cheese ===================== */
R["mac-and-cheese"]={n:"Baked mac and cheese",full:"baked mac and cheese",baseA:117,hero:"#E8A93A",isNew:1,
 lede:"Baked mac and cheese is pasta folded into a cheese sauce and baked until bubbling, with a crisp top. The classic way thickens milk with a butter-flour roux; the Southern way sets the cheese with eggs and evaporated milk into sliceable, custardy squares.",
 batch:"pan",unit:"servings",cap:"One serving, side view",panDef:"d913",pans:DISH,
 mixL:"Topping",mix:{panko:{l:"Buttered panko",add:{tpanko:60,tbutter:28}},plain:{l:"Just cheese"}},
 extras:{},
 cmpRows:["Pasta","Sauce","Cheese","Eggs","Oven","Texture"],
 cast:[["Sharp cheddar","The flavor","Aged cheese tastes like more."],["The roux or eggs","The hold","Flour or eggs keep the cheese from turning greasy and grainy."],["Underdone pasta","The texture","It finishes in the oven, soaking up sauce instead of going mushy."],["Mustard","The secret","A spoon of Dijon brightens the cheese."]],
 oven:{melt:"The cheese sauce loosens and bubbles at the edges.",set:"The sauce thickens around the pasta.",starch:"The pasta drinks up sauce and finishes cooking.",steam:"Steam bubbles up through the sauce.",maillard:"The top and the edges turn golden and crisp.",caramel:"Cheese on the edges browns."},
 hw:[["A glass or ceramic baking dish","9×13 in (23×33 cm)."],["A big pot","For the pasta."],["A whisk","A smooth sauce."],["An instant-read thermometer","165°F (74°C) in the center."]],
 myth:["Pre-shredded cheese is just as good","Not here","Bagged cheese is coated in starch to stop clumping, so it melts grainy. Grate a block."],
 begin:"Undercook the pasta by 2 minutes. It finishes in the oven.",
 styles:{
 classic:{t:"Classic creamy",d:"Creamy, saucy, golden top",sub:"A cheddar and Gruyère sauce on a roux",temp:375,bake:[20,25],chill:0,prep:30,bstate:"soft",easy:1,
  ing:{elbows:450,butter:85,flour:48,milk:950,cheddar:340,gruyere:113,dmustard:1,salt:1.5,pepper:.25},
  look:{h:70,crumb:"#f2c14e",top:"#d9902e",holes:14,cracks:0,shine:.4},
  why:[["A roux","Thick, smooth, never grainy."],["Cheddar plus Gruyère","Sharp and melty."],["Pasta 2 minutes under","Finishes in the sauce."],["A short bake","Stays creamy."]],
  cmp:["Elbows","Roux + milk","Cheddar, Gruyère","None","375°F","Creamy"],
  steps:c=>[["Pasta","Heat the oven to "+c.temp+". Boil the pasta in well-salted water for 2 minutes less than the package says. Drain."],
   ["Sauce","Melt the butter in the pot over medium heat, whisk in the flour and cook 1 minute. Slowly whisk in the milk and simmer, whisking, until it thickens enough to coat a spoon, 5 to 7 minutes. Take it off the heat and stir in the mustard, salt, pepper and all but a handful of the cheese until smooth."],
   ["Assemble","Stir in the pasta and pour into the baking dish. Scatter over the last of the cheese"+(c.mixKey==="panko"?", then the panko tossed with the melted butter":"")+"."],
   ["Bake","Bake "+c.bake+", until bubbling at the edges and golden on top, and it reads 165°F (74°C) in the center."],
   ["Rest","Rest 5 minutes before serving."+c.top]]},
 southern:{t:"Southern baked",d:"Sliceable, custardy, extra cheesy",sub:"Eggs and evaporated milk, no roux",temp:350,bake:[35,40],chill:0,prep:40,bstate:"soft",
  ing:{elbows:450,butter:56,evap:340,milk:240,egg:2,cheddar:450,dmustard:1,salt:1.5,pepper:.25},
  look:{h:70,crumb:"#f0b94a",top:"#c9802a",holes:8,cracks:0,shine:.3},
  why:[["Eggs","Set it into squares."],["Evaporated milk","Rich, never splits."],["Lots of cheddar","Layered through and on top."],["160°F center","Safely set eggs."]],
  cmp:["Elbows","Evaporated milk","Cheddar","2","350°F","Custardy, sliceable"],
  steps:c=>[["Pasta","Heat the oven to "+c.temp+" and butter the baking dish with some of the butter. Boil the pasta in well-salted water for 2 minutes less than the package says. Drain and toss with the rest of the butter."],
   ["Custard","Whisk the "+c.egg+", evaporated milk, milk, mustard, salt and pepper."],
   ["Layer","Layer half the pasta in the dish with a third of the cheese, then the rest of the pasta and another third. Pour the custard over evenly and top with the last of the cheese"+(c.mixKey==="panko"?", then the panko tossed with the melted butter":"")+"."],
   ["Bake","Bake "+c.bake+", until set at the edges, golden and bubbling, with only a slight jiggle in the middle, and it reads 160°F (71°C) in the center.","160°F is the USDA safe temperature for egg dishes."],
   ["Rest","Rest 15 minutes so it slices cleanly."+c.top]]}}};
AX["mac-and-cheese"]={a:["Style","Creamy","Medium","Custardy"],b:["Cheese","Saucy","Medium","Sliceable"],pos:{classic:[0,0],southern:[1,1]},
 presets:[["Classic creamy","classic"],["Our pick","",[0,0],"Classic creamy"],["Southern baked","southern"]]};
FIX["mac-and-cheese"]=[
 {q:"Grainy, greasy sauce",cause:"Pre-shredded cheese, or the sauce boiled after the cheese went in.",fix:"Grate a block and stir it in off the heat."},
 {q:"Dry",cause:"Overbaked, or pasta fully cooked first.",fix:"Undercook the pasta by 2 minutes and pull it when bubbling."},
 {q:"Bland",cause:"Unsalted pasta water.",fix:"Salt the water well and keep the mustard."},
 {q:"Southern style won't set",cause:"Underbaked.",fix:"Bake to 160°F (71°C) in the center."}];
R["mac-and-cheese"].timeline=[[0,null,"Into the oven","Saucy pasta under a cheese top."],[.5,null,"Bubbling","The edges bubble."],[1,165,"Done","Golden, bubbling, 165°F (74°C) in the center."]];

/* ===================== Lasagna ===================== */
const lsLayer=(fill)=>c=>[["Noodles","Heat the oven to "+c.temp+". Boil the noodles in well-salted water until just tender, then drain and lay them flat on oiled foil."],
 ["Ricotta","Stir the ricotta, "+c.egg+", half the Parmesan, the salt and pepper together."],
 ...fill(c),
 ["Layer","Spread a cup of sauce in the baking dish. Layer noodles, a third of the ricotta, a quarter of the mozzarella and a cup of sauce. Repeat twice, then finish with noodles, the rest of the sauce, mozzarella and Parmesan."],
 ["Bake","Cover with foil (arch it up so it doesn't touch the cheese) and bake 25 minutes. Uncover and bake "+c.bake+" more, until bubbling at the edges and browned on top, and it reads 165°F (74°C) in the center."],
 ["Rest","Rest 20 minutes before cutting, or it slides apart."+c.top]];
R.lasagna={n:"Lasagna",full:"lasagna",baseA:117,hero:"#B5452A",isNew:1,lock:["egg"],
 lede:"Lasagna is layers of noodles, meat sauce, ricotta and mozzarella, baked until bubbling and browned. Make it a day ahead: it slices better and tastes better.",
 batch:"pan",unit:"servings",cap:"One slice, side view",panDef:"d913",pans:DISH,
 mixL:"Finish",mix:{basil:{l:"Fresh basil",add:{basil:1}},plain:{l:"Plain"}},
 extras:{},
 cmpRows:["Sauce","Meat","Cheese","Noodles","Oven","Texture"],
 cast:[["Meat sauce","The heart","Beef and sausage simmered with tomatoes."],["Ricotta and egg","The creamy layer","The egg sets it so it doesn't run."],["Low-moisture mozzarella","The stretch","Fresh mozzarella makes it watery."],["The rest","The clean slice","20 minutes lets the layers set."]],
 oven:{melt:"The cheeses melt into the sauce.",set:"The egg in the ricotta sets.",starch:"The noodles soften and soak up sauce.",steam:"Steam under the foil heats it through.",maillard:"The top browns once the foil comes off.",caramel:"The cheese on the edges crisps."},
 hw:[["A glass or ceramic baking dish","9×13 in (23×33 cm), at least 3 in (7.5 cm) deep."],["A big pot","For the noodles and the sauce."],["Foil","Covers it for the first half."],["An instant-read thermometer","165°F (74°C) in the center."]],
 myth:["No-boil noodles are a shortcut","They are, with care","They need extra sauce. These steps are written for regular noodles."],
 begin:"Make it a day ahead if you can. Bake it covered from cold and add 15 minutes.",
 styles:{
 meat:{t:"Classic meat",d:"Hearty, saucy, cheesy",sub:"Beef and Italian sausage sauce",temp:375,bake:[20,25],chill:0,prep:95,bstate:"soft",easy:1,
  ing:{lnoodles:228,gbeef:450,isausage:450,onion:160,garlic:3,olive:15,ctomato:1588,tpaste:6,oregano:2,ricotta:680,egg:1,parm2:90,mozz:450,salt:1.5,pepper:.5},
  look:{h:80,crumb:"#c8572f",top:"#d99a4a",holes:6,cracks:0,shine:.4},
  why:[["Beef and sausage","Rich, seasoned sauce."],["Egg in the ricotta","A creamy layer that holds."],["Covered, then uncovered","Heated through, then browned."],["A long rest","Clean slices."]],
  cmp:["Tomato","Beef + sausage","Ricotta, mozzarella","Boiled","375°F","Hearty"],
  steps:lsLayer(c=>[["Sauce","Cook the beef and sausage in the olive oil in a large pot over medium-high heat, breaking them up, until browned with no pink left, 8 to 10 minutes. Add the onion and cook 5 minutes, then the garlic for 1 minute. Stir in the tomato paste, crushed tomatoes and oregano and simmer 20 minutes, stirring often."]])},
 spinach:{t:"Spinach & three cheese",d:"Meatless, creamy, green",sub:"Marinara, spinach and extra ricotta",temp:375,bake:[20,25],chill:0,prep:90,bstate:"soft",
  ing:{lnoodles:228,onion:160,garlic:3,olive:30,ctomato:1588,tpaste:6,oregano:2,spinach:570,ricotta:900,egg:1,parm2:110,mozz:450,salt:1.5,pepper:.5,rpflake:.5},
  look:{h:80,crumb:"#c8572f",top:"#e0a85a",holes:6,cracks:0,shine:.4},
  why:[["Spinach","Squeezed very dry, folded into the ricotta."],["More ricotta","Creamy without meat."],["Red pepper","A little warmth."],["Same bake","Same bubbling top."]],
  cmp:["Tomato","None","Ricotta, mozzarella, Parmesan","Boiled","375°F","Creamy"],
  steps:lsLayer(c=>[["Sauce","Cook the onion in the olive oil in a large pot over medium heat until soft, 6 to 8 minutes, then the garlic and pepper flakes for 1 minute. Stir in the tomato paste, crushed tomatoes and oregano and simmer 20 minutes."],["Spinach","Squeeze the spinach very dry and stir it into the ricotta mixture."]])}}};
AX.lasagna={a:["Filling","Meat","Mixed","Vegetable"],b:["Style","Hearty","Medium","Light"],pos:{meat:[0,0],spinach:[1,1]},
 presets:[["Classic meat","meat"],["Our pick","",[0,0],"Classic meat"],["Spinach & three cheese","spinach"]]};
FIX.lasagna=[
 {q:"Watery",cause:"Wet spinach, fresh mozzarella, or cut too soon.",fix:"Squeeze the spinach, use low-moisture mozzarella and rest 20 minutes."},
 {q:"Dry",cause:"Too little sauce.",fix:"Finish with a full layer of sauce over the top noodles."},
 {q:"Cold middle",cause:"Baked straight from the fridge.",fix:"Add 15 minutes covered and check for 165°F (74°C)."},
 {q:"Burnt cheese",cause:"Foil off too soon.",fix:"Keep it covered for the first 25 minutes."}];
R.lasagna.timeline=[[0,null,"Into the oven","Covered with foil."],[.5,null,"Foil off","Hot through, now browning."],[1,165,"Done","Bubbling, browned, 165°F (74°C) in the center."]];

/* ===================== Meatloaf ===================== */
const mlSteps=(meat,T,why)=>c=>[["Prep","Heat the oven to "+c.temp+". "+(c.panKey==="free"||c.panKey==="free2"?"Line a rimmed sheet with foil.":"Grease the loaf "+(c.panKey==="l95x2"?"pans":"pan")+".")],
 ["Panade","In a big bowl, mash the panko with the milk and let it soak 5 minutes. Stir in the "+c.egg+", ketchup, Worcestershire, salt, pepper, onion and garlic.","A panade keeps the meat juicy and tender."],
 ["Mix","Add the "+meat+" and mix gently with your hands until just combined. Overmixing makes it dense."],
 ["Shape",c.panKey==="free"||c.panKey==="free2"?"Shape into "+(c.panKey==="free2"?"two loaves":"a loaf")+" about 9×5 in (23×13 cm) on the sheet.":"Pack into the loaf "+(c.panKey==="l95x2"?"pans":"pan")+" without pressing hard."],
 ["Glaze","Stir the glaze ketchup, brown sugar and vinegar together and spread half over the top."],
 ["Bake","Bake 45 minutes, spread on the rest of the glaze, then bake "+c.bake+" more, until the glaze is sticky and it reads "+T+" in the center.",why],
 ["Rest","Rest 10 minutes before slicing."+c.top]];
R.meatloaf={n:"Meatloaf",full:"meatloaf",hero:"#8A3A22",isNew:1,lock:["egg"],
 lede:"Meatloaf is ground meat bound with soaked breadcrumbs and egg, baked under a sweet-tangy ketchup glaze. The soaked crumbs, called a panade, are the secret to keeping it juicy.",
 batch:"pan",unit:"slices",cap:"A slice, side view",panDef:"l95",
 pans:{l95:{l:"9×5 in loaf pan",s:"23×13 cm",a:64,sq:8},free:{l:"Free-form loaf",s:"on a foil-lined sheet, crustier edges",a:64,sq:8},l95x2:{l:"Two 9×5 in loaf pans",s:"double batch",a:128,sq:16},free2:{l:"Two free-form loaves",s:"double batch on one sheet",a:128,sq:16}},
 mixL:"Glaze",mix:{classic:{l:"Ketchup glaze"}},
 extras:{},
 cmpRows:["Meat","Binder","Liquid","Glaze","Oven","Texture"],
 cast:[["Ground meat","The body","Some fat keeps it juicy: 85% lean beef is right."],["The panade","The juiciness","Breadcrumbs soaked in milk hold on to the meat's juices."],["Egg","The binder","Holds the slices together."],["Glaze","The finish","Sweet, tangy and sticky."]],
 oven:{melt:"The fat in the meat softens and bastes it.",set:"The egg and meat proteins set.",starch:"The panade swells and holds the juices.",steam:"Juices bubble at the edges.",maillard:"The outside browns.",caramel:"The glaze turns sticky and dark at the edges."},
 hw:[["A 9×5 in loaf pan","Or shape it free-form on a sheet."],["An instant-read thermometer","The only sure doneness test for ground meat."],["A rimmed sheet and foil","Catches drips."]],
 myth:["You can tell it's done when the juices run clear","Myth","Color isn't a safe test for ground meat. Only a thermometer is."],
 begin:"Mix with your hands, gently, just until combined.",
 styles:{
 beef:{t:"Classic beef",d:"Hearty, juicy, glazed",sub:"85% lean beef with a ketchup glaze",temp:350,bake:[15,25],chill:0,prep:70,bstate:"soft",easy:1,
  ing:{gbeef:900,panko:60,milk:120,egg:2,ketchup:60,worce:1,salt:1.5,pepper:.5,onion:80,garlic:2,gketch:120,gbsug:25,gvin:1},
  look:{c1:"#7a3420",c2:"#8a4a2e",dome:6},
  why:[["85% lean beef","Juicy, not greasy."],["A panade","Tender."],["Glazed twice","Sticky top."],["160°F center","USDA safe for ground beef."]],
  cmp:["Beef","Panko + egg","Milk","Ketchup","350°F","Hearty"],
  steps:mlSteps("beef","160°F (71°C)","160°F (71°C) is the USDA safe temperature for ground beef.")},
 turkey:{t:"Turkey",d:"Lighter, tender, glazed",sub:"Ground turkey with a little extra moisture",temp:350,bake:[15,25],chill:0,prep:70,bstate:"soft",
  ing:{gturkey:900,panko:60,milk:120,egg:2,ketchup:60,worce:1.5,salt:1.5,pepper:.5,onion:120,garlic:3,gketch:120,gbsug:25,gvin:1},
  look:{c1:"#a8673a",c2:"#b07a4e",dome:6},
  why:[["Ground turkey","Lean and mild."],["More onion and ketchup","Moisture and flavor."],["Same glaze","Same sticky top."],["165°F center","Poultry needs 165°F (74°C)."]],
  cmp:["Turkey","Panko + egg","Milk","Ketchup","350°F","Lighter"],
  steps:mlSteps("turkey","165°F (74°C)","Poultry, including ground turkey, is safe at 165°F (74°C), not 160°F.")}}};
AX.meatloaf={a:["Meat","Beef","Mixed","Turkey"],b:["Richness","Hearty","Medium","Light"],pos:{beef:[0,0],turkey:[1,1]},
 presets:[["Classic beef","beef"],["Our pick","",[0,0],"Classic beef"],["Turkey","turkey"]]};
FIX.meatloaf=[
 {q:"Dry",cause:"Too-lean meat or overbaked.",fix:"Use 85% lean beef and pull it at the safe temperature."},
 {q:"Falls apart",cause:"Sliced hot.",fix:"Rest 10 minutes."},
 {q:"Dense and tough",cause:"Overmixed.",fix:"Mix gently, just until combined."},
 {q:"Pink inside",cause:"Pink color can stay even when it's safe, or it may be underdone.",fix:"Trust the thermometer: 160°F (71°C) for beef, 165°F (74°C) for turkey."}];
R.meatloaf.timeline=[[0,null,"Into the oven","Glazed loaf."],[.6,null,"Second glaze","Spread on the rest."],[1,160,"Done","160°F (71°C) for beef, 165°F (74°C) for turkey."]];

/* ===================== Sheet-pan chicken thighs ===================== */
const thSteps=(rub)=>c=>[["Prep","Heat the oven to "+c.temp+" with a rack in the upper-middle. Pat the chicken very dry."],
 ["Season",rub],
 ["Arrange","Toss the potatoes and onion with the rest of the oil and seasoning and spread on the "+(c.panKey==="two"?"sheets":"sheet")+". Set the thighs on top, skin side up, with space between them"+(c.mixKey==="lemon"?", and tuck in the lemon halves, cut side up":"")+"."],
 ["Roast","Roast "+c.bake+", until the skin is deep golden and crisp, the potatoes are tender, and the thickest part of a thigh, not touching bone, reads 175°F (79°C) in the center. The safe minimum is 165°F (74°C); thighs are juicier and more tender at 175°F (79°C) to 185°F (85°C).","Thigh meat has more connective tissue than breast, so it gets better, not drier, past 165°F."],
 ["Rest","Rest 5 minutes."+(c.mixKey==="lemon"?" Squeeze the roasted lemon over everything.":"")+c.top]];
R["sheet-pan-chicken"]={n:"Sheet-pan chicken thighs",full:"sheet-pan chicken thighs",hero:"#C0782E",isNew:1,
 lede:"Crisp-skinned chicken thighs roasted on one pan over potatoes and onions, which soak up the drippings. Dinner for four, one pan to wash.",
 batch:"pan",unit:"servings",cap:"A thigh with potatoes",panDef:"half",
 pans:{half:{l:"Half sheet pan",s:"18×13 in (46×33 cm), 8 thighs",a:64,sq:4},quarter:{l:"Quarter sheet pan",s:"13×9 in (33×23 cm), 4 thighs",a:32,sq:2},two:{l:"Two half sheet pans",s:"16 thighs",a:128,sq:8}},
 mixL:"Finish",mix:{lemon:{l:"Roasted lemon",add:{lemonw:100}},plain:{l:"Plain"}},
 extras:{},
 cmpRows:["Chicken","Seasoning","Fat","Veg","Oven","Texture"],
 cast:[["Bone-in thighs","The forgiving cut","They stay juicy even well past done."],["Dry skin","The crunch","Patted dry and roasted hot, it renders and crisps."],["Potatoes","The bonus","They roast in the drippings."],["High heat","The color","Crisp skin and browned edges."]],
 oven:{melt:"The fat under the skin renders.",set:"The meat firms as it cooks.",starch:"The potatoes turn creamy inside.",steam:"Moisture steams off, so the skin can crisp.",maillard:"The skin and potatoes brown deeply.",caramel:"The onions caramelize in the drippings."},
 hw:[["A rimmed half sheet pan","Room for everything in one layer."],["An instant-read thermometer","Check the thickest thigh, away from the bone."],["Paper towels","Dry skin crisps."]],
 myth:["Rinse chicken before cooking","Don't","Rinsing spreads bacteria around the sink. Cooking to a safe temperature kills them."],
 begin:"Pat the skin bone-dry. That's the whole trick.",
 styles:{
 garlic:{t:"Lemon garlic",d:"Bright, garlicky, crisp",sub:"Garlic, thyme and lemon",temp:425,bake:[35,45],chill:0,prep:20,bstate:"oil",easy:1,
  ing:{thighs:1600,potatoes:900,onionw:160,olive:45,garlic:4,thyme:2,salt:3,pepper:1},
  look:{c1:"#c0782e",c2:"#f0d6a0"},
  why:[["Garlic and thyme","Classic, savory."],["425°F","Crisp skin."],["Potatoes underneath","Roast in the drippings."],["175°F thighs","Tender, juicy."]],
  cmp:["Thighs","Garlic, thyme","Olive oil","Potatoes","425°F","Crisp skin"],
  steps:thSteps("Mix the olive oil, garlic, thyme, salt and pepper. Rub a third of it all over the chicken, under the skin too where you can.")},
 smoky:{t:"Smoky paprika",d:"Smoky, sweet, deep red",sub:"Smoked paprika and garlic powder",temp:425,bake:[35,45],chill:0,prep:20,bstate:"oil",
  ing:{thighs:1600,potatoes:900,onionw:160,olive:45,paprika:3,garlicp:1.5,oregano:1,salt:3,pepper:1},
  look:{c1:"#a8461e",c2:"#f0d6a0"},
  why:[["Smoked paprika","Smoky, no grill needed."],["Garlic powder","Doesn't burn at high heat."],["Same pan","Same crisp skin."],["175°F thighs","Tender, juicy."]],
  cmp:["Thighs","Paprika, garlic","Olive oil","Potatoes","425°F","Crisp skin"],
  steps:thSteps("Mix the olive oil, paprika, garlic powder, oregano, salt and pepper. Rub a third of it all over the chicken, under the skin too where you can.")}}};
AX["sheet-pan-chicken"]={a:["Flavor","Herby","Both","Smoky"],b:["Color","Golden","Medium","Deep red"],pos:{garlic:[0,0],smoky:[1,1]},
 presets:[["Lemon garlic","garlic"],["Our pick","",[0,0],"Lemon garlic"],["Smoky paprika","smoky"]]};
FIX["sheet-pan-chicken"]=[
 {q:"Flabby skin",cause:"Wet skin or crowded pan.",fix:"Pat dry and leave space between pieces."},
 {q:"Potatoes not done",cause:"Cut too big.",fix:"Halve them, about 1½ in (4 cm)."},
 {q:"Pink near the bone",cause:"Bone marrow can tint safe meat pink.",fix:"Trust the thermometer: at least 165°F (74°C)."},
 {q:"Garlic burnt",cause:"Fresh garlic on top of the skin.",fix:"Rub it under the skin."}];
R["sheet-pan-chicken"].timeline=[[0,null,"Into the oven","Thighs on potatoes at 425°F (220°C)."],[.5,null,"Rendering","Fat renders, skin turns golden."],[1,175,"Done","Crisp skin, thighs at 175°F (79°C)."]];

/* ===================== Roast chicken ===================== */
R["roast-chicken"]={n:"Roast chicken",chillL:"dry brine",full:"roast chicken",hero:"#C98A3A",isNew:1,
 lede:"A whole roast chicken with crisp, salty skin and juicy meat. Salting it ahead (a dry brine) seasons it through and dries the skin for crunch. Spatchcocking, or cutting out the backbone, cooks it flat and fast.",
 batch:"pan",unit:"servings",cap:"A roast chicken",panDef:"one",
 pans:{one:{l:"One chicken",s:"in a 12 in (30 cm) skillet or roasting pan",a:64,sq:4},two:{l:"Two chickens",s:"in a large roasting pan",a:128,sq:8}},
 mixL:"Aromatics",mix:{lemon:{l:"Lemon and garlic",add:{lemonw:100,ghead:50,fthyme:1}},plain:{l:"Plain"}},
 extras:{},
 cmpRows:["Prep","Salt","Fat","Shape","Oven","Texture"],
 cast:[["A dry brine","The seasoning","Salt draws out moisture, then pulls it back in, seasoning the meat to the bone."],["Dry skin","The crunch","An uncovered night in the fridge dries the skin."],["Two temperatures","The doneness","Breast is done at 165°F (74°C); thighs are best at 175°F (79°C)."],["The rest","The juice","15 minutes keeps the juices in the meat."]],
 oven:{melt:"The fat under the skin renders and bastes the meat.",set:"The breast meat firms first.",starch:"None here.",steam:"Moisture steams off the skin.",maillard:"The skin turns deep golden and crisp.",caramel:"The drippings brown in the pan."},
 hw:[["A 12 in cast-iron skillet or roasting pan","Hot, even heat."],["An instant-read thermometer","Check the breast and the thigh."],["Kitchen shears","For spatchcocking."]],
 myth:["Baste often for a juicy bird","Not needed","Opening the oven cools it, and basting softens the skin. Salt ahead and roast to temperature instead."],
 begin:"Salt the chicken the night before if you can.",
 styles:{
 classic:{t:"Classic whole",d:"Golden, juicy, classic",sub:"Dry-brined and roasted whole",temp:425,bake:[60,75],chill:720,prep:30,bstate:"soft",easy:1,
  ing:{wchicken:1800,salt:2.5,pepper:.75,butter:28},
  look:{c1:"#c98a3a",c2:"#f0d6a0"},
  why:[["Dry brine","Seasoned through."],["425°F","Crisp skin."],["Two checks","Breast 165°F, thigh 175°F."],["Rest 15 minutes","Juicy."]],
  cmp:["Overnight salt","2½ tsp","Butter","Whole","425°F","Juicy, crisp skin"],
  steps:c=>[["Dry brine","Pat the chicken dry, remove anything in the cavity and season all over with the salt. Refrigerate uncovered on a rack 12 to 24 hours (or at least 1 hour)."],
   ["Prep","Heat the oven to "+c.temp+". Take the chicken straight from the fridge and pat it dry again, rub with the soft butter and season with pepper."+(c.mixKey==="lemon"?" Tuck the lemon, garlic and herbs into the cavity.":"")+" Tie the legs and set it breast up in the pan."],
   ["Roast","Roast "+c.bake+", until the skin is deep golden and the thickest part of the breast reads 165°F (74°C) in the center and the thigh, not touching bone, reads 175°F (79°C).","165°F (74°C) is the USDA safe temperature for poultry, everywhere in the bird."],
   ["Rest","Move the chicken to a cutting board, rest 15 minutes, then carve."+c.top]]},
 spatch:{t:"Spatchcocked",d:"Fast, flat, extra crisp",sub:"Backbone out, roasted flat",temp:450,bake:[40,50],chill:720,prep:35,bstate:"soft",
  ing:{wchicken:1800,salt:2.5,pepper:.75,butter:28},
  look:{c1:"#b97a2e",c2:"#f0d6a0"},
  why:[["Flat","Breast and legs finish together."],["450°F","Faster, crisper."],["Every bit of skin up","More crunch."],["Same safe temperature","165°F breast."]],
  cmp:["Overnight salt","2½ tsp","Butter","Flat","450°F","Extra crisp"],
  steps:c=>[["Spatchcock","With kitchen shears, cut along both sides of the backbone and remove it. Flip the bird and press hard on the breastbone to flatten it."],
   ["Dry brine","Pat dry and season all over with the salt. Refrigerate uncovered on a rack 12 to 24 hours (or at least 1 hour)."],
   ["Prep","Heat the oven to "+c.temp+". Take the chicken straight from the fridge and pat it dry again, rub with the soft butter and season with pepper. Lay it skin up in the pan"+(c.mixKey==="lemon"?" over the lemon halves, garlic and herbs":"")+"."],
   ["Roast","Roast "+c.bake+", until the skin is deep golden and the thickest part of the breast reads 165°F (74°C) in the center and the thigh, not touching bone, reads 175°F (79°C).","165°F (74°C) is the USDA safe temperature for poultry, everywhere in the bird."],
   ["Rest","Move the chicken to a cutting board, rest 15 minutes, then carve."+c.top]]}}};
AX["roast-chicken"]={a:["Shape","Whole","Medium","Flat"],b:["Speed","Classic","Medium","Fast"],pos:{classic:[0,0],spatch:[1,1]},
 presets:[["Classic whole","classic"],["Our pick","",[1,1],"Spatchcocked"],["Spatchcocked","spatch"]]};
FIX["roast-chicken"]=[
 {q:"Pale, soft skin",cause:"Wet skin or no dry brine.",fix:"Dry-brine uncovered and pat dry before roasting."},
 {q:"Dry breast",cause:"Roasted past 165°F (74°C).",fix:"Check the breast early; spatchcocking helps it finish with the legs."},
 {q:"Thighs underdone",cause:"Whole birds cook unevenly.",fix:"Keep roasting until the thigh reads 175°F (79°C), tenting the breast with foil."},
 {q:"Smoky oven",cause:"Dripping fat burning.",fix:"Use a skillet or add a little water to the roasting pan."}];
R["roast-chicken"].timeline=[[0,null,"Into the oven","Dry skin into a hot oven."],[.5,null,"Rendering","The skin renders and colors."],[1,165,"Done","Breast 165°F (74°C), thigh 175°F (79°C)."]];

/* ===================== Baked ziti ===================== */
const zSteps=(sauce)=>c=>[["Pasta","Heat the oven to "+c.temp+". Boil the pasta in well-salted water for 2 minutes less than the package says. Drain."],
 ["Sauce",sauce],
 ["Assemble","Stir the ricotta with half the Parmesan. Toss the pasta with the sauce and half the mozzarella, then spread half in the baking dish, dot with the ricotta, and top with the rest of the pasta, the mozzarella and Parmesan."],
 ["Bake","Bake covered with foil for 20 minutes, then uncover and bake "+c.bake+" more, until bubbling and browned in spots, and it reads 165°F (74°C) in the center."],
 ["Rest","Rest 10 minutes."+c.top]];
R["baked-ziti"]={n:"Baked ziti",full:"baked ziti",baseA:117,hero:"#B84A2C",isNew:1,
 lede:"Baked ziti is lasagna without the layering: pasta tossed with tomato sauce, pockets of ricotta and a blanket of melted mozzarella. Easy, cheesy, and great for a crowd.",
 batch:"pan",unit:"servings",cap:"A scoop, side view",panDef:"d913",pans:DISH,
 mixL:"Finish",mix:{basil:{l:"Fresh basil",add:{basil:1}},plain:{l:"Plain"}},
 extras:{},
 cmpRows:["Pasta","Sauce","Meat","Cheese","Oven","Texture"],
 cast:[["Ziti","The shape","Tubes hold sauce inside and out."],["Ricotta pockets","The creaminess","Dolloped, not mixed, for creamy bites."],["Mozzarella","The stretch","Low-moisture melts without watering down."],["Foil first","The cook","Heats through before browning."]],
 oven:{melt:"The mozzarella melts into a blanket.",set:"The sauce thickens.",starch:"The pasta soaks up sauce and finishes cooking.",steam:"Steam under the foil heats it through.",maillard:"The cheese browns in spots.",caramel:"The edges crisp."},
 hw:[["A glass or ceramic baking dish","9×13 in (23×33 cm)."],["A big pot","For pasta and sauce."],["Foil","Covers it at first."],["An instant-read thermometer","165°F (74°C) in the center."]],
 myth:["Cook the pasta fully first","No","It finishes in the oven. Fully cooked pasta goes mushy."],
 begin:"Undercook the pasta by 2 minutes.",
 styles:{
 sausage:{t:"Sausage",d:"Hearty, saucy, cheesy",sub:"Italian sausage in the sauce",temp:375,bake:[15,20],chill:0,prep:65,bstate:"soft",easy:1,
  ing:{ziti:450,isausage:450,onion:160,garlic:3,olive:15,ctomato:1588,oregano:2,ricotta:425,mozz:450,parm2:60,salt:1,pepper:.5},
  look:{h:70,crumb:"#c8572f",top:"#e0a85a",holes:8,cracks:0,shine:.4},
  why:[["Italian sausage","Seasoned, hearty."],["Ricotta pockets","Creamy bites."],["Covered, then uncovered","Hot through, then browned."],["165°F center","Heated through safely."]],
  cmp:["Ziti","Tomato","Sausage","Ricotta, mozzarella","375°F","Hearty"],
  steps:zSteps("Cook the sausage in the olive oil over medium-high heat, breaking it up, until browned with no pink left, 8 to 10 minutes. Add the onion for 5 minutes, then the garlic for 1 minute. Stir in the crushed tomatoes and oregano and simmer 15 minutes.")},
 cheese:{t:"Three cheese",d:"Meatless, extra cheesy",sub:"Marinara with three cheeses",temp:375,bake:[15,20],chill:0,prep:60,bstate:"soft",
  ing:{ziti:450,onion:160,garlic:4,olive:30,ctomato:1588,oregano:2,rpflake:.5,ricotta:565,mozz:450,parm2:90,salt:1.25,pepper:.5},
  look:{h:70,crumb:"#c8572f",top:"#e8b060",holes:8,cracks:0,shine:.4},
  why:[["More ricotta","Creamier."],["More Parmesan","Savory depth."],["Pepper flakes","A little heat."],["Same bake","Same browned top."]],
  cmp:["Ziti","Tomato","None","Ricotta, mozzarella, Parmesan","375°F","Creamy"],
  steps:zSteps("Cook the onion in the olive oil over medium heat until soft, 6 to 8 minutes, then the garlic and pepper flakes for 1 minute. Stir in the crushed tomatoes and oregano and simmer 15 minutes.")}}};
AX["baked-ziti"]={a:["Filling","Sausage","Mixed","Cheese only"],b:["Style","Hearty","Medium","Creamy"],pos:{sausage:[0,0],cheese:[1,1]},
 presets:[["Sausage","sausage"],["Our pick","",[0,0],"Sausage"],["Three cheese","cheese"]]};
FIX["baked-ziti"]=[
 {q:"Dry",cause:"Too little sauce or overbaked.",fix:"Pull it when bubbling and 165°F (74°C) in the center."},
 {q:"Mushy pasta",cause:"Fully cooked before baking.",fix:"Boil it 2 minutes under."},
 {q:"Watery",cause:"Fresh mozzarella.",fix:"Use low-moisture mozzarella."},
 {q:"Bland",cause:"Unsalted pasta water.",fix:"Salt the water like the sea."}];
R["baked-ziti"].timeline=[[0,null,"Into the oven","Covered with foil."],[.55,null,"Foil off","Hot through, cheese melting."],[1,165,"Done","Bubbling, browned, 165°F (74°C) in the center."]];
}

/* ===================== Batch B: shepherd's pie, enchiladas, salmon, pork tenderloin ===================== */
function dinnerB({R,ING,AX,FIX}){
Object.assign(ING,{
 glamb:{n:'Ground lamb',lb:1,cup:225},
 russet:{n:'Russet potatoes, peeled and cut in 2 in (5 cm) chunks',lb:1,cup:150},
 bstock:{n:'Beef or chicken stock',cup:240},
 mash_milk:{n:'Whole milk, warm, for the mash',cup:240,al:'milk'},
 mash_butter:{n:'Butter, for the mash',cup:227,stick:1,al:'milk'},
 esauce:{n:'Red enchilada sauce, 10 oz (283 g) cans (many brands contain wheat; check the label)',cup:240,cnt:[283,'can','cans'],al:'wheat'},
 ctort:{n:'Corn tortillas, 6 in (15 cm)',each:26},
 mjack:{n:'Monterey Jack, grated',cup:113,oz:1,al:'milk'},
 bbeans:{n:'Black beans from 15 oz (425 g) cans, drained and rinsed',cup:170,cnt:[250,'can','cans']},
 cumin:{n:'Ground cumin',tsp:2},
 cilsour:{n:'Cilantro and sour cream, to serve',fixed:'To serve',top:1,al:'milk'},
 salmon:{n:'Salmon fillets, about 1 in (2.5 cm) thick',lb:1,cnt:[170,'fillet','fillets'],al:'fish'},
 lemzest:{n:'Lemon zest',tsp:2},
 dill:{n:'Fresh dill or parsley, chopped',tsp:1},
 soy:{n:'Soy sauce',tsp:5.5,al:['soy','wheat']},
 honey2:{n:'Honey',tsp:7},
 ptender:{n:'Pork tenderloin',lb:1,cnt:[570,'tenderloin','tenderloins']},
 drosemary:{n:'Dried rosemary, crumbled',tsp:1.2},
 gmust:{n:'Dijon mustard, for the glaze',tsp:5,top:1},
 gbrown2:{n:'Brown sugar, for the glaze',tsp:4.2,top:1}});

/* ===================== Shepherd's pie ===================== */
const spSteps=(meat)=>c=>[["Potatoes","Cover the potatoes with cold, salted water, bring to a boil and simmer until a knife slides in easily, 15 to 20 minutes. Drain, then mash with the butter, warm milk and half the salt."],
 ["Filling","Heat the oven to "+c.temp+". Cook the "+meat+" in a large skillet over medium-high heat, breaking it up, until browned with no pink left, 8 to 10 minutes. Spoon off all but 2 tablespoons of fat. Add the onion and carrots and cook 5 minutes, then the garlic and tomato paste for 1 minute."],
 ["Gravy","Sprinkle in the flour and stir 1 minute. Add the stock, Worcestershire, thyme, the rest of the salt and the pepper and simmer until thick, 5 minutes. Stir in the peas."],
 ["Top","Spread the filling in the baking dish. Spoon the mash over, spread it to the edges to seal, and rough up the top with a fork."],
 ["Bake","Bake "+c.bake+", on a sheet to catch drips, until bubbling at the edges and golden on the ridges, and it reads 165°F (74°C) in the center."],
 ["Rest","Rest 10 minutes before serving."+c.top]];
R["shepherds-pie"]={n:"Shepherd's pie",full:"shepherd's pie",baseA:117,hero:"#B9803A",isNew:1,
 lede:"Shepherd's pie is a savory ground lamb and vegetable filling in a rich gravy, under a blanket of mashed potatoes baked until golden on the ridges. Made with beef, it's called cottage pie.",
 batch:"pan",unit:"servings",cap:"A scoop, side view",panDef:"d913",pans:DISH,
 mixL:"Topping",mix:{plain:{l:"Classic mash"},cheddar:{l:"Cheddar mash",add:{cheddar:113},fold:"Stir the cheddar into the mash."}},
 extras:{},
 cmpRows:["Meat","Veg","Gravy","Topping","Oven","Texture"],
 cast:[["Ground meat","The filling","Browned well for deep flavor."],["Tomato paste and Worcestershire","The savory depth","Rich, meaty, a little tangy."],["A thick gravy","The hold","Thick enough that the mash sits on top."],["Fork ridges","The crunch","More edges to turn golden."]],
 oven:{melt:"The butter in the mash melts.",set:"The gravy thickens around the filling.",starch:"The potatoes form a crust.",steam:"The filling bubbles up the sides.",maillard:"The potato ridges turn golden.",caramel:"The edges brown."},
 hw:[["A glass or ceramic baking dish","9×13 in (23×33 cm)."],["A potato masher","Smooth, fluffy mash."],["A large skillet","For the filling."],["An instant-read thermometer","165°F (74°C) in the center."]],
 myth:["Shepherd's pie and cottage pie are the same","Close","Shepherd's pie is lamb; cottage pie is beef. Same method."],
 begin:"Make the gravy thick, or the mash sinks.",
 styles:{
 lamb:{t:"Lamb (shepherd's)",d:"Rich, savory, classic",sub:"Ground lamb, peas and carrots",temp:400,bake:[25,30],chill:0,prep:55,bstate:"soft",easy:1,
  ing:{glamb:900,onion:160,carrotd:130,garlic:3,tpaste:6,flour:16,bstock:360,worce:2,thyme:1,peas:140,russet:1360,mash_butter:85,mash_milk:180,salt:2.5,pepper:.5},
  look:{h:80,crumb:"#8a4a2e",top:"#f0cf8a",holes:4,cracks:0,shine:.2},
  why:[["Lamb","Rich and traditional."],["Thick gravy","Holds up the mash."],["Fork ridges","Golden crunch."],["165°F center","Heated through."]],
  cmp:["Lamb","Peas, carrots","Stock","Mash","400°F","Hearty"],
  steps:spSteps("lamb")},
 beef:{t:"Beef (cottage pie)",d:"Hearty, familiar",sub:"Ground beef, same method",temp:400,bake:[25,30],chill:0,prep:55,bstate:"soft",
  ing:{gbeef:900,onion:160,carrotd:130,garlic:3,tpaste:6,flour:16,bstock:360,worce:2,thyme:1,peas:140,russet:1360,mash_butter:85,mash_milk:180,salt:2.5,pepper:.5},
  look:{h:80,crumb:"#7a3a22",top:"#f0cf8a",holes:4,cracks:0,shine:.2},
  why:[["Beef","Milder, familiar."],["Same gravy","Same hold."],["Same mash","Same ridges."],["165°F center","Heated through."]],
  cmp:["Beef","Peas, carrots","Stock","Mash","400°F","Hearty"],
  steps:spSteps("beef")}}};
AX["shepherds-pie"]={a:["Meat","Lamb","Mixed","Beef"],b:["Flavor","Rich","Medium","Mild"],pos:{lamb:[0,0],beef:[1,1]},
 presets:[["Lamb (shepherd's)","lamb"],["Our pick","",[0,0],"Lamb"],["Beef (cottage pie)","beef"]]};
FIX["shepherds-pie"]=[
 {q:"Mash sank into the filling",cause:"Gravy too thin.",fix:"Simmer until it coats a spoon thickly."},
 {q:"Greasy",cause:"Fat not spooned off.",fix:"Leave only 2 tablespoons of fat in the pan."},
 {q:"Pale top",cause:"Smooth top or low oven.",fix:"Rough it up with a fork; broil 2 minutes at the end if needed."},
 {q:"Gluey mash",cause:"Overworked potatoes.",fix:"Mash by hand, not in a blender."}];
R["shepherds-pie"].timeline=[[0,null,"Into the oven","Mash over hot filling."],[.6,null,"Bubbling","Gravy bubbles up the sides."],[1,165,"Done","Golden ridges, 165°F (74°C) in the center."]];

/* ===================== Enchiladas ===================== */
const enSteps=(fill,what)=>c=>[["Prep","Heat the oven to "+c.temp+". Spread a third of the sauce in the baking dish."],
 ["Filling",fill],
 ["Warm the tortillas","Wrap the tortillas in a damp towel and microwave 45 to 60 seconds, or warm them a few at a time in a dry skillet, until soft and bendable.","Cold corn tortillas crack when rolled."],
 ["Roll","Spoon "+what+" down each tortilla, roll up and set seam side down in the dish, snug together. Pour over the rest of the sauce and scatter over the rest of the cheese."],
 ["Bake","Bake "+c.bake+", until the sauce bubbles and the cheese is melted and browned in spots, and it reads 165°F (74°C) in the center."],
 ["Serve","Rest 5 minutes and serve with cilantro and sour cream."+c.top]];
R.enchiladas={n:"Enchiladas",full:"enchiladas",baseA:117,hero:"#A8351E",isNew:1,
 lede:"Enchiladas are corn tortillas rolled around a filling, smothered in red chile sauce and cheese, and baked until bubbling. A rotisserie chicken makes them a weeknight dinner.",
 batch:"pan",unit:"enchiladas",cap:"Two enchiladas, side view",panDef:"d913",pans:{d913:{l:"9×13 in dish",s:"23×33 cm, 12 enchiladas",a:117,sq:12},d8:{l:"8×8 in dish",s:"20 cm square, 6 enchiladas",a:58,sq:6,dt:-5},d913x2:{l:"Two 9×13 in dishes",s:"24 enchiladas",a:234,sq:24}},
 mixL:"Serve with",mix:{classic:{l:"Cilantro and sour cream",add:{cilsour:1}},plain:{l:"Plain"}},
 extras:{},
 cmpRows:["Filling","Sauce","Cheese","Tortilla","Oven","Texture"],
 cast:[["Corn tortillas","The wrap","Warmed so they roll without cracking."],["Red chile sauce","The flavor","Smothers everything and soaks in."],["Monterey Jack","The melt","Mild and melty."],["A snug dish","The shape","Packed tight, they hold together."]],
 oven:{melt:"The cheese melts.",set:"The tortillas soften into the sauce.",starch:"The tortillas soak up sauce.",steam:"The sauce bubbles at the edges.",maillard:"The cheese browns in spots.",caramel:"The sauce darkens at the edges."},
 hw:[["A glass or ceramic baking dish","9×13 in (23×33 cm)."],["A clean tea towel","For warming tortillas."],["An instant-read thermometer","165°F (74°C) in the center."]],
 myth:["Enchiladas need flour tortillas","Traditionally corn","Corn holds up to the sauce. Warm them first so they bend."],
 begin:"Warm the tortillas so they roll without cracking.",
 styles:{
 chicken:{t:"Chicken",d:"Saucy, cheesy, classic",sub:"Shredded chicken and red sauce",temp:375,bake:[20,25],chill:0,prep:25,bstate:"soft",easy:1,
  ing:{chicken:450,esauce:565,ctort:312,mjack:340,onion:80,cumin:1,salt:.5},
  look:{h:50,crumb:"#a8351e",top:"#f0cf8a",holes:4,cracks:0,shine:.4},
  why:[["Rotisserie chicken","Fast and flavorful."],["Sauce inside and on top","Never dry."],["Monterey Jack","Melty."],["165°F center","Heated through."]],
  cmp:["Chicken","Red","Jack","Corn","375°F","Saucy"],
  steps:enSteps("Toss the chicken with the onion, cumin, salt, half the cheese and ½ cup of the sauce.","the chicken filling")},
 bean:{t:"Black bean & cheese",d:"Meatless, hearty",sub:"Black beans, onion and extra cheese",temp:375,bake:[20,25],chill:0,prep:20,bstate:"soft",
  ing:{bbeans:500,esauce:565,ctort:312,mjack:400,onion:80,cumin:1.5,salt:.5},
  look:{h:50,crumb:"#a8351e",top:"#f2d28a",holes:4,cracks:0,shine:.4},
  why:[["Black beans","Hearty, no meat."],["More cheese","Rich."],["More cumin","Earthy."],["Same bake","Same bubbling top."]],
  cmp:["Black beans","Red","Jack","Corn","375°F","Hearty"],
  steps:enSteps("Lightly mash half the beans and stir in the rest with the onion, cumin, salt, half the cheese and ½ cup of the sauce.","the bean filling")}}};
AX.enchiladas={a:["Filling","Chicken","Mixed","Beans"],b:["Style","Saucy","Medium","Hearty"],pos:{chicken:[0,0],bean:[1,1]},
 presets:[["Chicken","chicken"],["Our pick","",[0,0],"Chicken"],["Black bean & cheese","bean"]]};
FIX.enchiladas=[
 {q:"Tortillas cracked",cause:"Cold tortillas.",fix:"Warm them until soft before rolling."},
 {q:"Soggy",cause:"Too much sauce or baked too long.",fix:"Bake just until bubbling."},
 {q:"Dry edges",cause:"Tortillas not covered.",fix:"Pour sauce over every exposed edge."},
 {q:"Bland",cause:"Mild sauce.",fix:"Add cumin and a pinch of chili powder to the filling."}];
R.enchiladas.timeline=[[0,null,"Into the oven","Rolled and sauced."],[.6,null,"Bubbling","The sauce bubbles."],[1,165,"Done","Cheese browned, 165°F (74°C) in the center."]];

/* ===================== Roast salmon ===================== */
const smSteps=(season)=>c=>[["Prep","Heat the oven to "+c.temp+". Line the "+(c.panKey==="two"?"sheets":"sheet")+" with foil or parchment and brush with oil. Pat the salmon dry and set it skin side down."],
 ["Season",season],
 ["Roast","Roast "+c.bake+", until it flakes easily with a fork and reads 145°F (63°C) in the thickest part.","145°F (63°C) is the USDA safe temperature for fish. Thinner fillets finish sooner, so start checking early."],
 ["Serve","Serve right away."+c.top]];
R["roast-salmon"]={n:"Roast salmon",full:"roast salmon",hero:"#E07A52",isNew:1,
 lede:"Salmon fillets roasted hot and fast on one pan, with lemon herb butter or a sticky honey garlic glaze. Dinner in 20 minutes.",
 batch:"pan",unit:"servings",cap:"A fillet",panDef:"half",
 pans:{half:{l:"Half sheet pan",s:"18×13 in (46×33 cm), 4 fillets",a:64,sq:4},quarter:{l:"Quarter sheet pan",s:"13×9 in (33×23 cm), 2 fillets",a:32,sq:2},two:{l:"Two half sheet pans",s:"8 fillets",a:128,sq:8}},
 mixL:"Finish",mix:{plain:{l:"Plain"}},
 extras:{},
 cmpRows:["Fish","Fat","Flavor","Glaze","Oven","Texture"],
 cast:[["Salmon","The star","Fatty fish stays moist in a hot oven."],["High heat","The speed","Cooks it through before it dries."],["Lemon or glaze","The flavor","Bright or sticky-sweet."],["A thermometer","The certainty","145°F (63°C) in the thickest part."]],
 oven:{melt:"The butter or glaze melts over the fish.",set:"The flesh turns opaque from the edges in.",starch:"None here.",steam:"Juices bead on the surface.",maillard:"The top browns lightly.",caramel:"The honey glaze turns sticky and dark at the edges."},
 hw:[["A rimmed half sheet pan","Room for the fillets."],["An instant-read thermometer","145°F (63°C) in the thickest part."],["A fish spatula","Lifts fillets in one piece."]],
 myth:["White stuff on salmon means it's spoiled","No","That's albumin, a protein pushed out as it cooks. Less of it means gentler cooking."],
 begin:"Pat the fillets dry so they roast, not steam.",
 styles:{
 lemon:{t:"Lemon herb butter",d:"Bright, buttery, herby",sub:"Lemon zest, garlic and dill butter",temp:425,bake:[12,15],chill:0,prep:10,bstate:"melted",easy:1,
  ing:{salmon:680,butter:28,lemzest:1,garlic:1,dill:2,salt:.75,pepper:.25,olive:4.5},
  look:{c1:"#e07a52",c2:"#f6c3a8"},
  why:[["Butter","Rich and glossy."],["Lemon zest","Bright, no extra liquid."],["425°F","Fast and moist."],["145°F","USDA safe for fish."]],
  cmp:["Salmon","Butter","Lemon, dill","None","425°F","Moist, flaky"],
  steps:smSteps("Season with the salt and pepper. Stir the melted butter with the lemon zest, garlic and dill and spoon it over the fillets.")},
 honey:{t:"Honey garlic glaze",d:"Sticky, sweet, savory",sub:"Honey, soy and garlic",temp:425,bake:[12,15],chill:0,prep:10,bstate:"oil",
  ing:{salmon:680,honey2:9,soy:6,garlic:2,olive:4.5,salt:.25,pepper:.25},
  look:{c1:"#c9602e",c2:"#f6c3a8"},
  why:[["Honey","Sticky glaze."],["Soy","Savory and salty."],["Garlic","Punchy."],["145°F","USDA safe for fish."]],
  cmp:["Salmon","Oil","Honey, soy","Yes","425°F","Sticky, flaky"],
  steps:smSteps("Season lightly with salt and pepper. Whisk the honey, soy sauce and garlic and brush half over the fillets. Brush on the rest halfway through roasting.")}}};
AX["roast-salmon"]={a:["Flavor","Bright","Both","Sweet"],b:["Finish","Buttery","Medium","Sticky"],pos:{lemon:[0,0],honey:[1,1]},
 presets:[["Lemon herb butter","lemon"],["Our pick","",[0,0],"Lemon herb butter"],["Honey garlic glaze","honey"]]};
FIX["roast-salmon"]=[
 {q:"Dry",cause:"Overcooked or thin fillets.",fix:"Check early; thin pieces can be done in 8 minutes."},
 {q:"Stuck to the pan",cause:"Bare pan.",fix:"Use oiled foil or parchment."},
 {q:"Glaze burnt",cause:"Too much sugar too early.",fix:"Brush half on at the start and half midway."},
 {q:"Raw center",cause:"Thick fillets.",fix:"Roast until 145°F (63°C) in the thickest part."}];
R["roast-salmon"].timeline=[[0,null,"Into the oven","Fillets on a hot pan."],[.5,null,"Opaque edges","The color changes from the edges in."],[1,145,"Done","Flakes easily, 145°F (63°C) in the thickest part."]];

/* ===================== Pork tenderloin ===================== */
const ptSteps=(rub,glaze)=>c=>[["Prep","Heat the oven to "+c.temp+". Pat the pork dry and slide a thin knife under the shiny silver skin and trim it off. "+rub],
 ["Sear","Heat the oil in a large oven-safe skillet over medium-high heat until shimmering. Brown the pork on all sides, 5 to 6 minutes in all."],
 ["Roast",(glaze?glaze+" ":"")+"Move the skillet to the oven and roast "+c.bake+", until it reads 145°F (63°C) in the center of the thickest part. It will still be a little pink in the middle; that's safe.","145°F (63°C) plus a 3-minute rest is the USDA safe temperature for whole cuts of pork."],
 ["Rest","Move the pork to a cutting board and rest at least 3 minutes (5 is better) before slicing."+c.top]];
R["pork-tenderloin"]={n:"Pork tenderloin",full:"pork tenderloin",hero:"#C9805A",isNew:1,
 lede:"Pork tenderloin is lean, tender and fast: seared in a skillet, then roasted for about 15 minutes. Pull it at 145°F and rest it 3 minutes for juicy, blush-pink slices.",
 batch:"pan",unit:"servings",cap:"Sliced tenderloin",panDef:"one",
 pans:{one:{l:"Two tenderloins",s:"in a 12 in (30 cm) oven-safe skillet",a:64,sq:6},half:{l:"One tenderloin",s:"in a 10 in (25 cm) skillet",a:32,sq:3,dt:-2}},
 mixL:"Finish",mix:{plain:{l:"Plain"}},
 extras:{},
 cmpRows:["Cut","Rub","Sear","Glaze","Oven","Texture"],
 cast:[["Tenderloin","The cut","Lean and tender, so it must not overcook."],["A hard sear","The flavor","Browns the outside before roasting."],["145°F","The doneness","Safe, juicy and slightly pink."],["The rest","The juice","3 minutes minimum."]],
 oven:{melt:"The rub blooms in the fat.",set:"The meat firms as it cooks.",starch:"None here.",steam:"Juices bead on the surface.",maillard:"The seared crust deepens.",caramel:"The brown sugar glaze turns sticky."},
 hw:[["A 12 in oven-safe skillet","Sear and roast in one pan."],["An instant-read thermometer","145°F (63°C) in the center."],["A sharp knife","For the silver skin and slicing."]],
 myth:["Pork must be cooked until white","Not anymore","Since 2011 the USDA says whole cuts of pork are safe at 145°F with a 3-minute rest. A blush of pink is fine."],
 begin:"Pull it at 145°F. It's very lean and dries out fast past that.",
 styles:{
 herb:{t:"Garlic herb",d:"Savory, juicy, simple",sub:"Garlic, rosemary and thyme rub",temp:425,bake:[12,18],chill:0,prep:20,bstate:"oil",easy:1,
  ing:{ptender:1140,olive:15,garlicp:1,drosemary:1,thyme:1,salt:1.5,pepper:.5},
  look:{c1:"#b9703e",c2:"#f2c0a8"},
  why:[["Herb rub","Classic flavor."],["Seared first","A browned crust."],["425°F","Fast roast."],["145°F + rest","Safe and juicy."]],
  cmp:["Tenderloin","Garlic, herbs","Yes","None","425°F","Juicy"],
  steps:ptSteps("Mix the garlic powder, rosemary, thyme, salt and pepper and rub all over the pork.","")},
 glazed:{t:"Brown sugar Dijon",d:"Sweet, tangy, sticky",sub:"Seared, then glazed",temp:425,bake:[12,18],chill:0,prep:20,bstate:"oil",
  ing:{ptender:1140,olive:15,garlicp:1,salt:1.5,pepper:.5,gmust:6,gbrown2:6},
  look:{c1:"#a85a2e",c2:"#f2c0a8"},
  why:[["Brown sugar","Sticky glaze."],["Dijon","Tang."],["Glazed after searing","No burning."],["145°F + rest","Safe and juicy."]],
  cmp:["Tenderloin","Salt, pepper","Yes","Brown sugar Dijon","425°F","Sticky, juicy"],
  steps:ptSteps("Season all over with the garlic powder, salt and pepper.","Stir the mustard and brown sugar together and brush over the seared pork.")}}};
AX["pork-tenderloin"]={a:["Flavor","Savory","Both","Sweet"],b:["Finish","Herby","Medium","Glazed"],pos:{herb:[0,0],glazed:[1,1]},
 presets:[["Garlic herb","herb"],["Our pick","",[0,0],"Garlic herb"],["Brown sugar Dijon","glazed"]]};
FIX["pork-tenderloin"]=[
 {q:"Dry",cause:"Roasted past 145°F (63°C).",fix:"Start checking at 10 minutes and pull it at 145°F."},
 {q:"Chewy strip",cause:"Silver skin left on.",fix:"Slide a knife under it and trim it off."},
 {q:"No crust",cause:"Wet meat or cool pan.",fix:"Pat dry and heat the oil until it shimmers."},
 {q:"Burnt glaze",cause:"Glazed before searing.",fix:"Glaze after searing, before roasting."}];
R["pork-tenderloin"].timeline=[[0,null,"Into the oven","Seared tenderloin."],[.6,null,"Firming","Juices bead on top."],[1,145,"Done","145°F (63°C), then rest 3 minutes."]];
}
