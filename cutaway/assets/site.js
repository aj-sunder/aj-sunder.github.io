// Shared by the home page, the lesson browser and the guides.
(() => {
  const LEVELS = ['', 'Beginner', 'Intermediate', 'Advanced'];
  const root = document.currentScript.dataset.root || '';
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const subjects = new Map(SUBJECTS.flatMap(g => g.items).map(s => [s.id, s]));

  const lessons = [];
  for (const g of GUIDES) for (const l of g.lessons || [g]) {
    const id = g.folder + (g.lessons ? '#' + l.at : '');
    lessons.push({ id, title: l.title, about: l.about, subjects: l.subjects, level: l.level, minutes: l.minutes, find: l.find || '',
      guide: g, href: root + g.folder + '/index.html' + (g.lessons ? '#' + l.at : '') });
  }
  const byId = new Map(lessons.map(l => [l.id, l]));

  // Spelling mistakes in topics.js show up in the browser console.
  for (const l of lessons) for (const s of l.subjects) if (!subjects.has(s)) console.warn(`topics.js: "${l.title}" uses an unknown subject "${s}"`);
  for (const p of PATHS) for (const s of p.steps) if (!byId.has(s)) console.warn(`topics.js: the path "${p.name}" points to a missing lesson "${s}"`);

  // Search: words match the start of a word in the lesson, and titles count most.
  const words = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, '').split(/[^\p{L}\p{N}+]+/u).filter(Boolean)
    .map(w => w.length > 4 ? w.replace(/([^s])s$/, '$1').replace(/(ing|e|y)$/, m => m === 'y' ? 'i' : '') : w);
  const small = new Set('a an and the of to in on for how does do is are what why with it i my'.split(' '));
  const index = lessons.map(l => ({ l, f: [[words(l.title), 6], [words(l.find), 4], [words(l.subjects.map(s => subjects.get(s)?.name || '').join(' ')), 3], [words(l.guide.title), 2], [words(l.about), 1]] }));
  function search(q) {
    let t = words(q); const k = t.filter(w => !small.has(w)); if (k.length) t = k;
    if (!t.length) return lessons;
    // If no lesson has every word, fall back to lessons that have some of them.
    const all = rank(t, true); return all.length ? all : rank(t, false);
  }
  function rank(t, every) {
    const out = [];
    for (const { l, f } of index) {
      let score = 0;
      for (const w of t) {
        let best = 0;
        for (const [ws, v] of f) for (const x of ws) if (x === w) best = Math.max(best, v * 1.5); else if (x.startsWith(w)) best = Math.max(best, v);
        if (!best && every) { score = 0; break; }
        score += best;
      }
      if (score) out.push([score, l]);
    }
    return out.sort((a, b) => b[0] - a[0]).map(x => x[1]);
  }

  // Reading history stays in this browser.
  const KEY = 'field-guide-reading';
  const history = {
    get() { try { const h = JSON.parse(localStorage.getItem(KEY)); return { last: h?.last || null, done: Array.isArray(h?.done) ? h.done : [] }; } catch { return { last: null, done: [] }; } },
    set(h) { try { localStorage.setItem(KEY, JSON.stringify(h)); } catch {} },
    clear() { try { localStorage.removeItem(KEY); } catch {} }
  };

  const time = m => m < 60 ? `${m} min` : `${Math.floor(m / 60)} hr${m % 60 ? ` ${m % 60} min` : ''}`;
  const count = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
  const row = (l, done) => `<a class="row" href="${esc(l.href)}"><h3>${esc(l.title)}</h3><p>${esc(l.about)}</p><div class="meta"><span>${LEVELS[l.level]}</span><span>About ${l.minutes} min</span>${done?.has(l.id) ? '<span class="done">Read</span>' : ''}</div></a>`;

  // A small solid block in a subject group's color.
  const cube = c => `<svg class="cube" viewBox="0 0 26 30" aria-hidden="true" fill="${c}"><path d="M13 0 26 7.5 13 15 0 7.5Z"/><path d="M0 7.5 13 15V30L0 22.5Z" opacity=".78"/><path d="M26 7.5 13 15V30L26 22.5Z" opacity=".56"/></svg>`;

  window.FG = { cube, LEVELS, root, esc, subjects, lessons, byId, search, history, time, count, row };
})();
