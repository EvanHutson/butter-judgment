/* eslint-disable */
// Dinner, phase 2 (14 Dec 2026): oven dinners. Every recipe with meat, poultry or eggs gives the USDA safe internal
// temperature in °F and °C (foodsafety.gov chart): poultry and anything with poultry 165°F (74°C), ground beef and
// pork 160°F (71°C), whole cuts of pork 145°F (63°C) plus a 3-minute rest, fish 145°F (63°C), egg dishes 160°F (71°C),
// casseroles 165°F (74°C). tests/recipe-audit.test.js checks these against the meat in each style (MEAT_TEMP).
export function addDinner(T){dinnerA(T);}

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
 ctomato:{n:'Crushed tomatoes',cup:240,cnt:[794,'large 28 oz can','large 28 oz cans']},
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
 ["Bake","Cover with foil (tent it so it doesn't touch the cheese) and bake 25 minutes. Uncover and bake "+c.bake+" more, until bubbling at the edges and browned on top, and it reads 165°F (74°C) in the center."],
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
   ["Prep","Heat the oven to "+c.temp+". Pat the chicken dry again, rub with the soft butter and season with pepper."+(c.mixKey==="lemon"?" Tuck the lemon, garlic and herbs into the cavity.":"")+" Tie the legs and set it breast up in the pan."],
   ["Roast","Roast "+c.bake+", until the skin is deep golden and the thickest part of the breast reads 165°F (74°C) in the center and the thigh, not touching bone, reads 175°F (79°C).","165°F (74°C) is the USDA safe temperature for poultry, everywhere in the bird."],
   ["Rest","Rest 15 minutes, then carve."+c.top]]},
 spatch:{t:"Spatchcocked",d:"Fast, flat, extra crisp",sub:"Backbone out, roasted flat",temp:450,bake:[40,50],chill:720,prep:35,bstate:"soft",
  ing:{wchicken:1800,salt:2.5,pepper:.75,butter:28},
  look:{c1:"#b97a2e",c2:"#f0d6a0"},
  why:[["Flat","Breast and legs finish together."],["450°F","Faster, crisper."],["Every bit of skin up","More crunch."],["Same safe temperature","165°F breast."]],
  cmp:["Overnight salt","2½ tsp","Butter","Flat","450°F","Extra crisp"],
  steps:c=>[["Spatchcock","With kitchen shears, cut along both sides of the backbone and remove it. Flip the bird and press hard on the breastbone to flatten it."],
   ["Dry brine","Pat dry and season all over with the salt. Refrigerate uncovered on a rack 12 to 24 hours (or at least 1 hour)."],
   ["Prep","Heat the oven to "+c.temp+". Pat dry again, rub with the soft butter and season with pepper. Lay it skin up in the pan"+(c.mixKey==="lemon"?" over the lemon halves, garlic and herbs":"")+"."],
   ["Roast","Roast "+c.bake+", until the skin is deep golden and the thickest part of the breast reads 165°F (74°C) in the center and the thigh, not touching bone, reads 175°F (79°C).","165°F (74°C) is the USDA safe temperature for poultry, everywhere in the bird."],
   ["Rest","Rest 15 minutes, then carve."+c.top]]}}};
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
