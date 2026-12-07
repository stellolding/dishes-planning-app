import { DISHES, CATS } from './dishes.js';

// Chinese fonts are huge, so Google Fonts only sends the characters we list.
// The list is built from the dish data at runtime, so new dishes never need a manual step.
// If new UI text adds Chinese characters, add them here.
const UI = '今天吃什么日常宴客甜品学习民以食为天饭菜凉汤早糖宴聚学小饮青花漆汝窑麻将票壹份';
const ascii = Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i)).join('');
const chars = new Set([...UI, ...ascii, ...'·…’éû—№', ...Object.values(CATS).map((c) => c.glyph).join('')]);
DISHES.forEach((d) => [...d.name, ...d.t].forEach((ch) => chars.add(ch)));
const text = encodeURIComponent([...chars].join(''));

const loaded = new Set();
export function loadFont(family, weights) {
  if (loaded.has(family)) return;
  loaded.add(family);
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = 'https://fonts.googleapis.com/css2?family=' + family.replace(/ /g, '+') + ':wght@' + weights + '&display=swap&text=' + text;
  document.head.appendChild(link);
}
