// Runs inside each guide. Remembers where the reader is, in this browser only.
(() => {
  const folder = document.currentScript.dataset.guide;
  const mine = FG.lessons.filter(l => l.guide.folder === folder);
  const parts = mine.map(l => ({ id: l.id, el: l.id.includes('#') ? document.getElementById(l.id.split('#')[1]) : document.body, secs: 0 })).filter(p => p.el);
  // A chapter counts as read after 20 seconds in it, once its end has been on screen.
  setInterval(() => {
    if (document.hidden) return;
    const h = innerHeight, now = parts.find(p => { const r = p.el.getBoundingClientRect(); return r.top <= h / 2 && r.bottom > h / 2; });
    if (!now) return;
    now.secs++;
    const end = now.el.getBoundingClientRect().bottom;
    if (end <= h + 80) now.end = true;
    if (now.secs < 4) return;
    const s = FG.history.get(), read = now.end && now.secs >= 20 && !s.done.includes(now.id);
    if (s.last === now.id && !read) return;
    s.last = now.id; if (read) s.done.push(now.id);
    FG.history.set(s);
  }, 1000);
})();
