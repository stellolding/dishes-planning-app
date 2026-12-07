import { Component } from 'react';
import { DISHES, CATS, OCCS, GROUPS, poolFor, metaOf, shuffle } from './dishes.js';
import { loadSettings, saveSettings, logCooked, unlogCooked } from './storage.js';
import { loadFont } from './fonts.js';

// Visual styles to compare on this branch. ?style=… in the URL wins over the saved choice.
const STYLES = [['porcelain', '青花'], ['lacquer', '漆'], ['ru', '汝窑'], ['mahjong', '麻将'], ['ticket', '饭票']];
const THEME_BG = { porcelain: '#F3ECDD', lacquer: '#141010', ru: '#E8ECE7', mahjong: '#1D5442', ticket: '#EDE3C8' };
function initialStyle() {
  const q = new URLSearchParams(location.search).get('style');
  return THEME_BG[q] ? q : (THEME_BG[loadSettings().style] ? loadSettings().style : 'porcelain');
}
function applyStyle(style) {
  document.documentElement.dataset.style = style;
  if (style === 'ticket') loadFont('Noto Sans SC', '500;700;900');
  const meta = document.querySelector('meta[name=theme-color]');
  if (meta) meta.content = THEME_BG[style];
}
applyStyle(initialStyle());
const POS = {
  1: [{ x: 0, y: 0, r: 0 }],
  2: [{ x: -52, y: 10, r: -6 }, { x: 52, y: 10, r: 6 }],
  3: [{ x: -80, y: 24, r: -11 }, { x: 0, y: 0, r: 0 }, { x: 80, y: 24, r: 11 }]
};
// How many different dishes an occasion can deal, counting a dish once even if it fits two courses.
function dishCount(occ, lc) {
  const n = new Set(occ.slots.flatMap((sl) => poolFor(sl, lc).list.map((d) => d.id))).size;
  return n === 1 ? '1 dish' : n + ' dishes';
}

const SECTIONS = [
  { groups: [0], zh: '日常', label: 'Everyday' },
  { groups: [1], zh: '宴客', label: 'Special occasions' },
  { groups: [2, 3], zh: '甜品 · 学习', label: 'Dessert & learning' }
];

export default class App extends Component {
  state = {
    screen: 'home', occ: 0, step: 0, lc: loadSettings().lc, deck: [], hand: [], total: 0, fb: false,
    picked: null, flipAll: false, dealt: false, menu: [], finished: false, cooked: null, showAll: false,
    style: initialStyle()
  };

  setStyle(style) { saveSettings({ style }); applyStyle(style); this.setState({ style }); }

  componentWillUnmount() { clearTimeout(this.ta); clearTimeout(this.tb); }

  slotOf(s) { return OCCS[s.occ].slots[s.step]; }

  startSlot(next) {
    const m = { ...this.state, ...next };
    const p = poolFor(this.slotOf(m), m.lc);
    const deck = shuffle(p.list.map((d) => d.id));
    const hand = deck.splice(0, 3);
    this.show({ ...next, deck, hand, total: p.list.length, fb: p.fb });
  }

  show(patch) {
    clearTimeout(this.ta); clearTimeout(this.tb);
    this.setState({ ...patch, picked: null, flipAll: false, dealt: false, showAll: false });
    this.ta = setTimeout(() => this.setState({ dealt: true }), 80);
  }

  redeal() {
    const s = this.state;
    if (s.finished) return;
    let deck = s.deck.slice();
    if (!deck.length) {
      const ids = poolFor(this.slotOf(s), s.lc).list.map((d) => d.id);
      deck = shuffle(ids.filter((id) => s.hand.indexOf(id) < 0));
      if (!deck.length) deck = shuffle(ids);
    }
    const hand = deck.splice(0, 3);
    this.show({ deck, hand });
  }

  pick(i) {
    const s = this.state;
    if (!s.dealt || s.finished || s.picked === i) return;
    if (s.picked !== null) { if (s.flipAll) this.setState({ picked: i }); return; }
    this.setState({ picked: i });
    this.tb = setTimeout(() => this.setState({ flipAll: true }), 800);
  }

  nextOpen(menu, from, n) {
    for (let k = 1; k <= n; k++) { const j = (from + k) % n; if (!menu[j]) return j; }
    return -1;
  }

  // Changing the menu after logging it means the log no longer matches, so drop it.
  resetCooked() {
    if (this.state.cooked) unlogCooked(this.state.cooked);
    return { cooked: null };
  }

  commit(dish) {
    const s = this.state;
    const menu = s.menu.slice();
    menu[s.step] = dish;
    const n = OCCS[s.occ].slots.length;
    const next = this.nextOpen(menu, s.step, n);
    if (next >= 0) this.startSlot({ menu, step: next, ...this.resetCooked() });
    else { clearTimeout(this.tb); this.setState({ menu, finished: true, showAll: false, ...this.resetCooked() }); }
  }

  assign(i, dish) {
    const menu = this.state.menu.slice();
    menu[i] = (menu[i] && menu[i].id === dish.id) ? undefined : dish;
    this.setState({ menu, ...this.resetCooked() });
  }

  closeAll() {
    const s = this.state;
    const n = OCCS[s.occ].slots.length;
    if (n === 1) { this.setState({ showAll: false }); return; }
    const filled = s.menu.filter(Boolean).length === n && s.menu.length === n;
    if (filled) { clearTimeout(this.tb); this.setState({ showAll: false, finished: true }); return; }
    if (s.menu[s.step] || s.finished) {
      const next = s.menu[s.step] ? this.nextOpen(s.menu, s.step, n) : s.step;
      this.startSlot({ step: next, finished: false });
      return;
    }
    this.setState({ showAll: false });
  }

  goSlot(i) {
    const s = this.state;
    if (i === s.step && !s.finished) return;
    this.startSlot({ step: i, finished: false, ...this.resetCooked() });
  }

  keep() {
    const s = this.state;
    if (s.picked === null) return;
    this.commit(DISHES[s.hand[s.picked]]);
  }

  toggleCooked() {
    const s = this.state;
    if (s.cooked) { unlogCooked(s.cooked); this.setState({ cooked: null }); return; }
    const entry = logCooked(OCCS[s.occ].name, s.menu.filter(Boolean).map((d) => d.name));
    this.setState({ cooked: entry.id });
  }

  toggleLc() {
    const lc = !this.state.lc;
    saveSettings({ lc });
    if (this.state.screen === 'home') this.setState({ lc });
    else this.startSlot({ lc });
  }

  goHome() {
    clearTimeout(this.ta); clearTimeout(this.tb);
    this.setState({ screen: 'home', showAll: false });
  }

  openOcc(i) {
    this.startSlot({ occ: i, step: 0, menu: [], finished: false, cooked: null, screen: 'deal' });
  }

  render() {
    const s = this.state;
    return (
      <div className="app">
        <header className="header">
          <h1 lang="zh">今天吃什么</h1>
          <button className="switch" role="switch" aria-checked={s.lc ? 'true' : 'false'} onClick={() => this.toggleLc()}>
            Low-carb<span className="track" aria-hidden="true"><span className="knob" /></span>
          </button>
        </header>
        {s.screen === 'home' ? this.renderHome() : this.renderDeal()}
        {s.screen === 'deal' && s.showAll && this.renderAll()}
      </div>
    );
  }

  renderHome() {
    return (
      <div className="home">
        {SECTIONS.map((sec) => (
          <section className="section" key={sec.zh}>
            <div className="section-head">
              <span className="zh" lang="zh">{sec.zh}</span>
              <span className="eyebrow">{sec.label}</span>
            </div>
            <div className="tiles">
              {OCCS.map((o, i) => ({ o, i })).filter(({ o }) => sec.groups.includes(o.g)).map(({ o, i }) => (
                <button className="tile" key={o.name} onClick={() => this.openOcc(i)}>
                  <span className={'seal g' + o.g} aria-hidden="true">{CATS[o.slots[0].cat].glyph}</span>
                  <span className="txt">
                    <span className="name">{o.name}</span>
                    <span className="count">{dishCount(o, this.state.lc)}</span>
                  </span>
                </button>
              ))}
            </div>
          </section>
        ))}
        <div className="footer">
          <span className="rule" aria-hidden="true" />
          <span className="motto" lang="zh">民以食为天</span>
          <span className="rule" aria-hidden="true" />
        </div>
        <div className="styles" role="radiogroup" aria-label="Style">
          {STYLES.map(([k, zh]) => (
            <button key={k} role="radio" aria-checked={this.state.style === k} lang="zh" onClick={() => this.setStyle(k)}>{zh}</button>
          ))}
        </div>
      </div>
    );
  }

  renderDeal() {
    const s = this.state;
    const occ = OCCS[s.occ];
    const slots = occ.slots;
    const slot = slots[s.step];
    const glyph = CATS[slot.cat].glyph;
    const multi = slots.length > 1;
    const hand = s.hand.map((id) => DISHES[id]);
    const pos = POS[hand.length] || POS[3];
    const others = hand.map((_, k) => k).filter((k) => k !== s.picked);
    const last = s.step + 1 >= slots.length;
    const nextLabel = last ? '' : slots[s.step + 1].label.toLowerCase();
    const lcNote = s.lc && s.fb && !s.finished ? 'No low-carb ' + slot.label.toLowerCase() + ' on your list yet, so these are everything.' : '';
    const redealLabel = s.deck.length ? 'Redeal' : 'Reshuffle';

    return (
      <div className="deal">
        <button className="chip" onClick={() => this.goHome()} aria-label="Back to occasions">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 6l-6 6 6 6" /></svg>
          {occ.name}<span className="group">· {GROUPS[occ.g]}</span>
        </button>

        {lcNote && <div className="lc-note">{lcNote}</div>}

        <div className="table">
          {hand.map((d, i) => {
            let { x, y, r } = pos[i];
            let sc = 1, op = 1, z = x === 0 ? 2 : 1, delay = i * 0.08;
            if (!s.dealt) { x = 0; y = 360; r = 0; sc = 0.9; op = 0; delay = 0; }
            else if (s.picked !== null) {
              delay = 0;
              if (s.picked === i) { x = 0; y = -4; r = 0; sc = 1.1; z = 5; }
              else { const k = others.indexOf(i); x = k === 0 ? -118 : 118; y = 40; r = k === 0 ? -7 : 7; sc = 0.68; z = 1; op = s.flipAll ? 0.92 : 1; }
            }
            const flipped = s.picked === i || s.flipAll;
            const aria = flipped ? (s.picked !== null && s.picked !== i ? 'Switch to ' + d.name : slot.label + ': ' + d.name) : 'Face-down card ' + (i + 1);
            return (
              <button key={s.step + '-' + i} className="cardbtn" aria-label={aria} onClick={() => this.pick(i)}
                style={{
                  transform: `translate(${x}px,${y}px) rotate(${r}deg) scale(${sc})`, opacity: op, zIndex: z,
                  transition: `transform .55s cubic-bezier(.2,.8,.2,1) ${delay}s, opacity .35s ${delay}s`
                }}>
                <div className="lift">
                  <div className="flipper" style={{ transform: `rotateY(${flipped ? 180 : 0}deg)` }}>
                    <div className="face back">
                      <div className="panel"><div className="medal"><span>{glyph}</span></div></div>
                    </div>
                    <div className="face front">
                      <div className="ghost" aria-hidden="true">{glyph}</div>
                      <div className="top">
                        <span className="stamp" aria-hidden="true">{glyph}</span>
                        <span className="eyebrow">{slot.label}</span>
                      </div>
                      <div className="bottom">
                        <div className="dish">{d.name}</div>
                        <div className="meta">{metaOf(d)}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {!s.finished && s.picked === null && (
          <div className="actions">
            <button className="btn grow" onClick={() => this.setState({ showAll: true })}>{multi ? 'See all courses' : 'See all ' + s.total}</button>
            <button className="btn grow" onClick={() => this.redeal()}>{redealLabel}</button>
          </div>
        )}
        {!s.finished && s.picked !== null && (
          <div className="actions">
            <button className="btn grow primary" onClick={() => this.keep()}>{multi ? (last ? 'Keep · finish menu' : 'Keep · next: ' + nextLabel) : 'Keep it'}</button>
            <button className="btn" onClick={() => this.redeal()}>{redealLabel}</button>
          </div>
        )}
        {s.finished && (
          <div className="actions">
            <button className={'btn grow ' + (s.cooked ? 'logged' : 'primary')} onClick={() => this.toggleCooked()}>{s.cooked ? 'Logged' : 'Cooked it'}</button>
            <button className="btn" onClick={() => this.startSlot({ step: 0, menu: [], finished: false, cooked: null })}>Start over</button>
          </div>
        )}

        <div className="tray">
          <div className="tray-title">{occ.result}</div>
          {slots.map((sl, i) => {
            const chosen = s.menu[i];
            const current = i === s.step && !s.finished;
            return (
              <div className="tray-line" key={i}>
                <button className={'row' + (current ? ' current' : '')} onClick={() => this.goSlot(i)} aria-label={(chosen ? 'Re-pick ' : 'Pick ') + sl.label}>
                  <span className={'box' + (chosen ? ' filled' : '')} aria-hidden="true">{CATS[sl.cat].glyph}</span>
                  <span className="label">{sl.label}</span>
                  <span className={'pick' + (chosen ? ' filled' : '')}>{chosen ? chosen.name : (current ? 'Picking…' : '—')}</span>
                </button>
                {chosen && chosen.url && <a className="recipe" href={chosen.url} target="_blank" rel="noopener noreferrer">Recipe</a>}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  renderAll() {
    const s = this.state;
    const occ = OCCS[s.occ];
    const slots = occ.slots;
    const slot = slots[s.step];
    const multi = slots.length > 1;
    const title = multi ? 'The whole menu' : 'All ' + slot.label.toLowerCase() + ' (' + s.total + ')';
    const pickedCount = s.menu.filter(Boolean).length;

    return (
      <div className="sheet" role="dialog" aria-label={title}>
        <div className="sheet-head">
          <div className="t">
            <div className="eb">{occ.name + (s.lc ? ' · Low-carb' : '')}</div>
            <div className="title">{title}</div>
          </div>
          <button className="pill" onClick={() => this.closeAll()}>Close</button>
        </div>
        <div className="hint">{multi ? 'Pick one per course in any order. Tap again to unpick.' : 'Tap a dish to use it.'}</div>
        <div className="list">
          {slots.map((sl, i) => {
            const chosen = s.menu[i];
            const list = poolFor(sl, s.lc).list;
            const glyph = CATS[sl.cat].glyph;
            // A course with `split` (Meal prep) is listed in sections by style tag, e.g. Eastern / Western.
            const groups = sl.split
              ? sl.split.map(([tag, label]) => ({ label, items: list.filter((d) => d.c.includes(tag)) })).filter((g) => g.items.length)
              : [{ label: sl.label, items: list }];
            return groups.map((g) => (
              <div className="course" key={i + g.label}>
                {(multi || sl.split) && (
                  <div className="course-head">
                    <span className="eyebrow">{g.label} · {g.items.length}</span>
                    <span className="chosen">{multi && chosen ? chosen.name : ''}</span>
                  </div>
                )}
                {g.items.map((d) => {
                  const picked = !!(chosen && chosen.id === d.id);
                  return (
                    <button key={d.id} className={'item' + (picked ? ' picked' : '')} aria-pressed={picked}
                      onClick={() => (multi ? this.assign(i, d) : this.commit(d))}>
                      <span className="seal" aria-hidden="true">{glyph}</span>
                      <span className="txt">
                        <span className="name">{d.name}</span>
                        <span className="meta">{metaOf(d)}</span>
                      </span>
                      {picked && <span className="badge">Picked</span>}
                    </button>
                  );
                })}
              </div>
            ));
          })}
        </div>
        {multi && (
          <button className="btn primary" style={{ width: '100%' }} onClick={() => this.closeAll()}>
            Done · {pickedCount} of {slots.length} picked
          </button>
        )}
      </div>
    );
  }
}
