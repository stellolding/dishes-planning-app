import { createRoot } from 'react-dom/client';
import { DISHES, CATS } from './dishes.js';
import App from './App.jsx';
import './styles.css';
import './styles-variants.css';

// Noto Serif SC is huge, so Google Fonts only sends the characters we list.
// Build that list from the dish data at runtime, so new dishes never need a manual step.
const UI = '今天吃什么日常宴客甜品学习民以食为天饭菜凉汤早糖宴聚学小饮青花漆汝窑';
const ascii = Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i)).join('');
const chars = new Set([...UI, ...ascii, ...'·…’éû—', ...Object.values(CATS).map((c) => c.glyph).join('')]);
DISHES.forEach((d) => [...d.name, ...d.t].forEach((ch) => chars.add(ch)));
const link = document.createElement('link');
link.rel = 'stylesheet';
link.href = 'https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@400;500;700&display=swap&text=' + encodeURIComponent([...chars].join(''));
document.head.appendChild(link);

createRoot(document.getElementById('root')).render(<App />);
