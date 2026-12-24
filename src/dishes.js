// The dish list. Keep in sync with the project doc claude/dish-list.md.
// [name, courses, effort (e = everyday, f = fancy), low-carb (1/0), note, recipe link]
export const DISHES = [
  ['Chicken and rice', 'main lunch dinner prep west', 'e', 0], ['Beef and rice', 'main lunch dinner prep west', 'e', 0], ['Turkey pesto sandwiches', 'main lunch dinner prep west', 'e', 0],
  ['Carnitas tacos', 'main lunch dinner', 'f', 0], ['麻酱面', 'main lunch dinner', 'e', 0], ['Rice noodles with cucumber & egg', 'main lunch dinner prep east', 'e', 0],
  ['Baked pork katsu', 'main lunch dinner', 'e', 0], ['Tofu shrimp egg casserole', 'main lunch dinner', 'e', 1, 'Instagram reel', 'https://www.instagram.com/reel/DGcGN-Yxs4H/'],
  ['鲜虾粉丝煲', 'main dinner', 'f', 0], ['虾仁葱油 spaghetti', 'main dinner lunch', 'e', 0], ['Miso mushroom pasta', 'main dinner lunch', 'e', 0],
  ['Cold noodles, tofu, edamame & shrimp', 'main dinner lunch', 'e', 0], ['Miso soy sea bass', 'main dinner', 'f', 1], ['Clam pasta', 'main dinner', 'f', 0],
  ['Carbonara', 'main dinner', 'f', 0], ['葱油面', 'main dinner lunch', 'e', 0], ['油泼面', 'main dinner lunch', 'e', 0], ['Baked salmon with thyme', 'main dinner prep west', 'e', 1],
  ['Pork chop with hot oil & green onion', 'main dinner prep east', 'e', 1], ['Green bean noodles, Italian meatballs & pickles', 'main dinner lunch', 'e', 0],
  ['Cold soba noodles', 'main dinner lunch', 'e', 0], ['炒粉丝', 'main lunch prep east', 'e', 0], ['鸡翅', 'main lunch prep east', 'e', 1], ['腐竹排骨', 'main lunch prep east', 'e', 1],
  ['炒年糕', 'main lunch prep east', 'e', 0], ['糯米饭', 'main lunch prep east', 'e', 0], ['鱼香鸡蛋', 'main lunch prep east', 'e', 1], ['Vietnamese meatloaf', 'main lunch prep east', 'e', 1],
  ['毛豆炒咸肉', 'main veg lunch prep east', 'e', 1], ['Omurice', 'main lunch prep east', 'e', 0], ['毛豆酱油炒饭', 'main lunch prep east', 'e', 0], ['红烧豆腐', 'main lunch', 'e', 1],
  ['蟹黄蛋', 'main lunch', 'e', 1], ['牛肉烧粉丝', 'main lunch prep east', 'e', 0], ['Hot wings', 'main starter lunch prep west', 'e', 1], ['Larb moo', 'main lunch prep east', 'e', 1],
  ['孜然炒羊肉', 'main lunch prep east', 'e', 1], ['糯米排骨饭', 'main lunch', 'f', 0], ['Chicken thigh with peppers & tomato', 'main lunch prep west', 'e', 1],
  ['红烧鸡翅', 'main lunch prep east', 'e', 1], ['Thai chicken red curry', 'main lunch prep east', 'e', 1], ['Chickpea tomato curry', 'main lunch prep east', 'e', 0],
  ['黑米麻油鸡饭', 'main lunch prep east', 'e', 0], ['排骨土豆豆角', 'main lunch prep east', 'e', 0], ['牛肉土豆胡萝卜', 'main lunch prep east', 'e', 0], ['Asian chicken lettuce wraps', 'main lunch prep east', 'e', 1],
  ['醋溜白菜', 'veg', 'e', 1], ['炝炒莲白', 'veg', 'e', 1], ['白菜火锅炖豆腐', 'veg', 'e', 1], ['豆腐包菜米纸', 'veg prep east', 'e', 0],
  ['Edamame with tiny shrimp', 'veg prep east', 'e', 1], ['Garlic bacon Brussels sprouts', 'veg', 'e', 1], ['Cauliflower with bacon', 'veg prep west', 'e', 1],
  ['西红柿炒蛋', 'veg main lunch prep east', 'e', 1],
  ['凉拌茄子', 'cold', 'e', 1], ['凉拌黄瓜', 'cold', 'e', 1], ['凉拌香菜鸡蛋', 'cold', 'e', 1], ['凉拌豆腐丝香菜', 'cold', 'e', 1],
  ['凉拌菠菜', 'cold', 'e', 1], ['Sweet cold yamaimo', 'cold', 'e', 0], ['Soy eggs', 'cold', 'e', 1], ['Vinegar dipping eggs', 'cold', 'e', 1, "Mother-in-law's recipe"],
  ['Agedashi tofu', 'starter', 'f', 0], ['Baba ganoush', 'starter potluck', 'f', 1], ['Muhammara', 'starter potluck', 'f', 0],
  ['豆腐脑', 'starter bfast', 'e', 1], ['Drunken mussels', 'starter', 'f', 1], ['Garlic lemon scallops', 'starter', 'f', 1],
  ['Beef negimaki', 'starter', 'f', 1], ['Seafood or veggie tempura', 'starter', 'f', 0], ['Mushroom gravy', 'potluck', 'f', 0, 'Friendsgiving side'],
  ['Garlic bread', 'starter', 'e', 0], ['Mozzarella snowmen', 'starter potluck', 'f', 1], ['Garlic butter shrimp', 'starter', 'e', 1], ['Baked mussels', 'starter', 'f', 1],
  ['Butternut squash soup', 'soup', 'e', 0], ['Pea soup', 'soup', 'e', 0], ['Piti soup', 'soup', 'f', 0], ['Pork rib, corn & carrot soup', 'soup', 'e', 0],
  ['Lamb rib & radish soup', 'soup lunch', 'e', 1], ['Chinese-style chicken soup', 'soup lunch', 'e', 1], ['Georgian chikhirtma', 'soup lunch', 'f', 1],
  ['Turkish-style fish soup', 'soup lunch', 'f', 1], ['西红柿鸡蛋汤', 'soup', 'e', 1], ['鱼头汤', 'soup', 'e', 1], ['Pork bone soup (gamjatang)', 'soup', 'f', 0],
  ['Japanese/Korean tofu soup', 'soup main dinner prep east', 'e', 1],
  ['海鲜饭', 'party potluck', 'f', 0], ['Cioppino', 'party', 'f', 1], ['Cajun boil', 'party', 'f', 0], ['Gumbo', 'party potluck', 'f', 0],
  ['Clam chowder', 'party potluck', 'f', 0], ['Scallion & ginger crab', 'party', 'f', 1, 'Crab season'], ['Garlic lemon crab', 'party', 'f', 1, 'Crab season'],
  ['Army stew', 'party', 'f', 0], ['Chinese hotpot', 'party', 'f', 1], ['Onigirazu', 'party potluck', 'f', 0], ['Korean barbecue', 'party', 'f', 1],
  ['Japchae', 'party potluck', 'f', 0],
  ['萝卜烙', 'bfast', 'f', 0], ['Ricotta pancakes', 'bfast', 'f', 0], ['Ube or classic pancakes', 'bfast', 'f', 0], ['Omelette', 'bfast', 'e', 1],
  ['Japanese egg rolls', 'bfast', 'f', 1], ['鸡蛋羹', 'bfast', 'e', 1], ['French toast', 'bfast', 'f', 0], ['葱油鸡蛋肉松饼', 'bfast', 'f', 0],
  ['蚵仔煎', 'bfast', 'f', 0], ['Crepes with fruit', 'bfast', 'f', 0], ['小米粥', 'bfast', 'e', 0], ['Fruit smoothie', 'bfast', 'e', 0],
  ['Oatmeal', 'bfast', 'e', 0], ['Chinese dim sum', 'bfast', 'e', 0], ['Chia pudding', 'bfast', 'e', 1], ['Avocado toast', 'bfast main lunch prep west', 'e', 0],
  ['Salmon ricotta toast', 'bfast main lunch prep west', 'e', 0],
  ['Corn cake', 'sweet potluck', 'e', 0], ['Corn mochi', 'sweet csweet potluck', 'e', 0], ['绿豆糕', 'sweet csweet potluck', 'e', 0],
  ['Lemony butter cookies', 'sweet potluck', 'e', 0, 'Food & Wine', 'https://www.foodandwine.com/recipes/lemony-butter-cookies'],
  ['Orange ricotta cake', 'sweet potluck', 'f', 0, 'This Italian Kitchen', 'https://thisitaliankitchen.com/orange-ricotta-cake/'],
  ['Date walnut cake', 'sweet potluck', 'e', 0], ['NYT plum torte', 'sweet potluck', 'e', 0, 'NYT Cooking'], ['抹茶海绵蛋糕', 'sweet', 'f', 0], ['Honey lavender shortbread', 'sweet potluck', 'e', 0],
  ['Lemon blueberry scones', 'sweet potluck', 'e', 0, 'YouTube', 'https://youtu.be/T8x43DNPpj4'],
  ['红豆紫米粥', 'csweet', 'e', 0], ['绿豆汤', 'csweet', 'e', 0], ['姜撞奶', 'csweet', 'f', 0], ['红枣银耳羹', 'csweet', 'e', 0], ['红枣糯米饭', 'csweet', 'e', 0, 'YouTube', 'https://youtube.com/shorts/mH6YTsvc7y4'],
  ['Lemon basil popsicles', 'csweet', 'e', 0], ['Pear mint ginger popsicles', 'csweet', 'e', 0],
  ['Mango basil seed drink', 'drink', 'e', 0], ['Lychee grass jelly tea', 'drink', 'e', 0, 'With basil seeds'],
  ['Lemon bars', 'learn', 'f', 0, 'Preppy Kitchen', 'https://preppykitchen.com/lemon-bars/'], ['Crème brûlée', 'learn', 'f', 0],
  ['Tiramisu', 'learn', 'f', 0], ['Swiss rolls', 'learn', 'f', 0], ['Berry trifle', 'learn', 'f', 0]
].map((x, i) => ({ id: i, name: x[0], c: x[1].split(' '), e: x[2], lc: !!x[3], t: x[4] || '', url: x[5] || '' }));

export const CATS = {
  main: { glyph: '饭', color: '#C8442B' }, veg: { glyph: '菜', color: '#3E7D4F' }, cold: { glyph: '凉', color: '#2F6E8E' },
  soup: { glyph: '汤', color: '#9A6214' }, starter: { glyph: '小', color: '#5E6B2A' }, party: { glyph: '宴', color: '#7A3E2A' },
  bfast: { glyph: '早', color: '#A5582A' }, sweet: { glyph: '甜', color: '#9B4A7B' }, csweet: { glyph: '糖', color: '#8C3F5E' },
  drink: { glyph: '饮', color: '#2E6B6B' }, potluck: { glyph: '聚', color: '#8C3F5E' }, learn: { glyph: '学', color: '#4A5A8C' }
};

export const OCCS = [
  { g: 0, name: 'Dinner', sub: 'Home-style: a main, a veg, a soup and an appetizer.', result: "Tonight's dinner", slots: [{ label: 'Main', cat: 'main', c: ['main'], e: 'e' }, { label: 'Veg', cat: 'veg', c: ['veg'] }, { label: 'Soup', cat: 'soup', c: ['soup'], e: 'e' }, { label: 'Appetizer', cat: 'starter', c: ['starter', 'cold'] }] },
  { g: 0, name: 'Lunch', sub: 'One everyday lunch dish.', result: 'Lunch is', slots: [{ label: 'Lunch', cat: 'main', c: ['lunch'] }] },
  { g: 0, name: 'Meal prep', sub: 'One dish to batch for the week.', result: "This week's prep", slots: [{ label: 'Meal prep', cat: 'main', c: ['prep'], split: [['east', 'Eastern'], ['west', 'Western']] }] },
  { g: 0, name: 'Breakfast', sub: 'Quick, no-fuss mornings.', result: 'Breakfast is', slots: [{ label: 'Breakfast', cat: 'bfast', c: ['bfast'], e: 'e' }] },
  { g: 1, name: 'Friends over', sub: 'Chinese-style spread: a main, a veg, an appetizer, a soup and dessert.', result: "Tonight's menu", slots: [{ label: 'Main', cat: 'main', c: ['main', 'party'] }, { label: 'Veg', cat: 'veg', c: ['veg'] }, { label: 'Appetizer', cat: 'cold', c: ['cold', 'starter'] }, { label: 'Soup', cat: 'soup', c: ['soup'] }, { label: 'Dessert', cat: 'sweet', c: ['sweet', 'csweet'] }] },
  { g: 1, name: 'Fancy dinner', sub: 'Not an everyday thing, but worth the effort.', result: 'Tonight we feast', slots: [{ label: 'Something nice', cat: 'party', c: ['main', 'party'], e: 'f' }, { label: 'Appetizer', cat: 'starter', c: ['starter', 'cold'] }] },
  { g: 1, name: 'Fancy brunch', sub: 'Slow mornings when you feel like making something.', result: 'Brunch is', slots: [{ label: 'Brunch', cat: 'bfast', c: ['bfast'], e: 'f' }] },
  { g: 1, name: 'Party', sub: 'A star dish, an appetizer, and something sweet or to sip.', result: 'Party menu', slots: [{ label: 'Star dish', cat: 'party', c: ['party'] }, { label: 'Appetizer', cat: 'starter', c: ['starter', 'cold'] }, { label: 'Sweet or sip', cat: 'sweet', c: ['sweet', 'csweet', 'drink'] }] },
  { g: 1, name: 'Potluck', sub: 'Friendsgiving and the like: one dish that travels well.', result: "You're bringing", slots: [{ label: 'Bring-along', cat: 'potluck', c: ['potluck'] }] },
  { g: 2, name: 'Western', sub: 'Cakes, cookies, scones and mochi.', result: 'Dessert is', slots: [{ label: 'Dessert', cat: 'sweet', c: ['sweet'] }] },
  { g: 2, name: 'Chinese', sub: '糖水, sweet soups and cooling treats.', result: 'Dessert is', slots: [{ label: 'Chinese dessert', cat: 'csweet', c: ['csweet'] }] },
  { g: 3, name: 'Learn something new', sub: 'From your want-to-learn list.', result: 'Time to learn', slots: [{ label: 'New skill', cat: 'learn', c: ['learn'] }] }
];
export const GROUPS = ['Everyday', 'Special', 'Dessert', 'Learn'];

export function poolFor(slot, lc) {
  const base = DISHES.filter((d) => d.c.some((c) => slot.c.indexOf(c) >= 0) && (!slot.e || d.e === slot.e));
  if (!lc) return { list: base, fb: false };
  const f = base.filter((d) => d.lc);
  return f.length ? { list: f, fb: false } : { list: base, fb: true };
}
export function metaOf(d) { return [d.e === 'f' ? 'Fancy' : 'Everyday', d.lc ? 'Low-carb' : '', d.t].filter(Boolean).join(' · '); }
export function shuffle(arr) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
