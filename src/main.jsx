import { createRoot } from 'react-dom/client';
import { loadFont } from './fonts.js';
import App from './App.jsx';
import './styles.css';
import './styles-variants.css';
import './styles-mahjong-ticket.css';

loadFont('Noto Serif SC', '400;500;700');

createRoot(document.getElementById('root')).render(<App />);
