(() => {
  const $ = id => document.getElementById(id), { esc, lessons, byId, search, history, time, count, LEVELS } = FG;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');

  // ---- The opened block. BLOCK, in index.html, says where each part and wire is. ----
  const STOPS = [
    { at: 'door', tag: 'Internet', way: 'door', t: 'The request arrives', x: 'Before anything is sent, two strangers agree on a secret key in the open, and nobody listening in can work it out.', l: 'how-the-web-works#w6' },
    { at: 'cache', tag: 'Cache', way: 'cache', t: 'The cache is checked first', x: 'If a fresh copy is stored here, the trip ends early. This time there isn’t one, so the request carries on.', l: 'how-the-web-works#w11' },
    { at: 'svc', tag: 'Service', way: 'svc', t: 'The service asks who you are', x: 'HTTP forgets you between requests, so your session has to travel with each one and be checked again.', l: 'how-the-web-works#w9' },
    { at: 'db', tag: 'Database', way: 'db', t: 'The database finds your rows', x: 'With the right index it reads a handful of rows. Without one it may read the whole table.', l: 'systems#p5' },
    { at: 'ai', tag: 'AI search', way: 'ai', t: 'AI search looks for meaning', x: 'Your question becomes a list of numbers, and the closest passages come back. The best answer may still sit fifth until a reranker moves it up.', l: 'reranking' },
    { at: 'que', tag: 'Queue and workers', way: 'que', t: 'Slow work joins a queue', x: 'The reply doesn’t have to wait for it. If a worker dies partway through, another one has to notice and take over.', l: 'systems#c7' },
    { at: 'door', tag: 'Browser', way: 'out', t: 'The page appears', x: 'The reply travels back, and the browser turns text into pixels. One script in the wrong place can hold up all of it.', l: 'how-the-web-works#w7' }
  ];
  const block = $('block'), pkt = $('pkt'), tag = $('tag'), parts = [...block.querySelectorAll('.part')];
  let cur = -1, frame = 0;
  function label(at, text) {
    tag.toggleAttribute('hidden', !text); if (!text) return;
    const [x, y] = BLOCK.top[at], r = tag.firstElementChild, t = tag.lastElementChild;
    t.textContent = text; const w = t.getComputedTextLength() + 34, vb = block.viewBox.baseVal;
    const cx = Math.min(Math.max(x, vb.x + w / 2), vb.x + vb.width - w / 2), cy = y - 40;
    r.setAttribute('x', cx - w / 2); r.setAttribute('y', cy - 23); r.setAttribute('width', w); t.setAttribute('x', cx); t.setAttribute('y', cy + 9);
  }
  function paint(move) {
    const s = STOPS[cur];
    $('st').textContent = s ? s.t : 'Send one request and follow it';
    $('sx').textContent = s ? s.x : 'It makes seven stops on its way to a finished page. At each one something can be slow, unsafe or broken, and there’s a lesson that shows you how.';
    const a = $('sl'); if (s) { const l = byId.get(s.l); a.href = l.href; a.textContent = 'Lesson: ' + l.title; } else { a.textContent = ''; a.removeAttribute('href'); }
    $('go').textContent = cur < 0 ? 'Send a request' : cur === STOPS.length - 1 ? 'Send another' : 'Next stop';
    cancelAnimationFrame(frame); parts.forEach(p => p.classList.remove('now')); label();
    if (!s) return;
    const pts = BLOCK.way[s.way], len = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])), all = len.reduce((x, y) => x + y, 0);
    const put = d => { let i = 0; while (i < len.length - 1 && d > len[i]) d -= len[i++]; const u = Math.min(1, d / len[i]); pkt.setAttribute('cx', pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u); pkt.setAttribute('cy', pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u); };
    // On arrival the part lifts out of the block. Outside it, the dot stays in view.
    const land = () => { put(all); pkt.toggleAttribute('hidden', s.at !== 'door'); parts.find(p => p.dataset.k === s.at)?.classList.add('now'); label(s.at, s.tag); };
    if (!move || calm.matches) return land();
    pkt.removeAttribute('hidden');
    const ms = 350 + all * 1.7, t0 = performance.now();
    const tick = t => { const u = Math.min(1, Math.max(0, (t - t0) / ms)); put(all * (u < .5 ? 2 * u * u : 1 - 2 * (1 - u) ** 2)); if (u < 1) frame = requestAnimationFrame(tick); else land(); };
    tick(t0);
  }
  const visit = i => { const move = i === cur + 1 || i === 0; cur = i; paint(move); };
  $('go').onclick = () => visit((cur + 1) % STOPS.length);
  const pick = e => { const p = e.target.closest('.part'); if (p) visit(STOPS.findIndex(s => s.at === p.dataset.k)); return p; };
  block.addEventListener('click', pick);
  block.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && pick(e)) e.preventDefault(); });
  paint(false);

  // ---- Search ---------------------------------------------------------------
  const q = $('q'), hits = $('hits'); let on = -1;
  q.placeholder = `Search ${lessons.length} lessons`;
  const close = () => { hits.hidden = true; on = -1; q.setAttribute('aria-expanded', 'false'); q.removeAttribute('aria-activedescendant'); };
  q.addEventListener('input', () => {
    on = -1; q.removeAttribute('aria-activedescendant');
    if (!q.value.trim()) return close();
    const r = search(q.value);
    hits.innerHTML = r.slice(0, 5).map((l, i) => `<a role="option" id="h${i}" aria-selected="false" tabindex="-1" href="${esc(l.href)}"><b>${esc(l.title)}</b><span>${esc(l.about)}</span></a>`).join('')
      + (r.length > 5 ? `<a role="option" id="h5" aria-selected="false" tabindex="-1" href="lessons.html?q=${encodeURIComponent(q.value)}"><b>See all ${r.length} matching lessons</b></a>` : '')
      || '<p>No lesson covers that yet. Try a broader word, such as cache or login.</p>';
    hits.hidden = false; q.setAttribute('aria-expanded', 'true');
  });
  q.addEventListener('keydown', e => {
    const a = [...hits.querySelectorAll('a')];
    if (e.key === 'Escape') return close();
    if (hits.hidden || !a.length) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault(); on = (on + (e.key === 'ArrowDown' ? 1 : on < 0 ? 0 : -1) + a.length) % a.length;
      a.forEach((x, i) => { x.classList.toggle('on', i === on); x.setAttribute('aria-selected', i === on); });
      q.setAttribute('aria-activedescendant', a[on].id);
    } else if (e.key === 'Enter' && on >= 0) { e.preventDefault(); location.href = a[on].href; }
  });
  addEventListener('click', e => { if (!e.target.closest('.search')) close(); });
  addEventListener('keydown', e => { if (e.key === '/' && !e.metaKey && !e.ctrlKey && !/^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName)) { e.preventDefault(); q.focus(); } });

  // ---- Subjects ---------------------------------------------------------------
  $('groups').innerHTML = SUBJECTS.map(g => `<div><h3>${FG.cube(g.color)}${esc(g.group)}</h3>${g.items.map(s =>
    `<a href="lessons.html?subject=${s.id}" title="${esc(s.about)}"><b>${esc(s.name)}</b><span aria-label="${count(lessons.filter(l => l.subjects.includes(s.id)).length, 'lesson')}">${lessons.filter(l => l.subjects.includes(s.id)).length}</span></a>`).join('')}</div>`).join('');

  // ---- Paths ------------------------------------------------------------------
  let role = 0;
  const roles = $('roles');
  roles.innerHTML = PATHS.map((p, i) => `<button type="button" role="tab" id="t${i}" aria-controls="route">${esc(p.name)}</button>`).join('');
  function path(i) {
    role = i; const p = PATHS[i], done = new Set(history.get().done), st = p.steps.map(s => byId.get(s)).filter(Boolean), rd = st.filter(l => done.has(l.id)).length;
    [...roles.children].forEach((b, j) => { b.setAttribute('aria-selected', j === i); b.tabIndex = j === i ? 0 : -1; });
    $('route').setAttribute('aria-labelledby', 't' + i);
    $('route').innerHTML = `<p>${esc(p.about)}</p><p>${count(st.length, 'lesson')}, about ${time(st.reduce((a, l) => a + l.minutes, 0))}${rd ? `. You’ve read ${rd}.` : ''}</p><ol>${st.map((l, k) =>
      `<li class="${done.has(l.id) ? 'rd' : ''}"><span class="num" aria-hidden="true">${k + 1}</span><a href="${esc(l.href)}"><b>${esc(l.title)}</b><span>${esc(l.about)}</span></a></li>`).join('')}</ol>`;
  }
  roles.addEventListener('click', e => { const i = [...roles.children].indexOf(e.target.closest('button')); if (i >= 0) path(i); });
  roles.addEventListener('keydown', e => {
    const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (!d) return;
    e.preventDefault(); path((role + d + PATHS.length) % PATHS.length); roles.children[role].focus();
  });

  // ---- Volumes ------------------------------------------------------------------
  $('shelf').innerHTML = GUIDES.filter(g => g.lessons).map(g => `<a href="${g.folder}/index.html${g.at ? '#' + g.at : ''}" title="${esc(g.about)}"><img src="assets/covers/${esc(g.art || 'closed')}.svg" alt="" width="290" height="308"><b>${esc(g.title)}</b><span>${count(g.lessons.length, 'chapter')}, ${time(g.lessons.reduce((a, l) => a + l.minutes, 0))}</span></a>`).join('');

  // ---- Pick up where you left off ------------------------------------------------
  function resume() {
    const h = history.get(), l = byId.get(h.last), n = h.done.filter(x => byId.has(x)).length, el = $('resume');
    el.hidden = !l; path(role); if (!l) return;
    el.innerHTML = `<div class="res"><h2 id="rh">Continue with <a href="${esc(l.href)}">${esc(l.title)}</a></h2>${n ? `<span>${count(n, 'lesson')} read</span>` : ''}<button type="button">Clear history</button></div>`;
    el.querySelector('button').onclick = () => { history.clear(); resume(); };
  }
  resume(); addEventListener('pageshow', e => { if (e.persisted) resume(); });
})();
