(() => {
  const $ = id => document.getElementById(id), { esc, lessons, byId, search, history, time, count, LEVELS } = FG;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');

  // ---- The running system -------------------------------------------------
  const STOPS = [
    { at: 'browser', from: [], t: 'The browser looks up the name', x: 'You press Enter. The browser takes the address apart and asks which machine answers to that name.', l: 'how-the-web-works#w2' },
    { at: 'net', from: ['browser', 'net'], t: 'Two strangers agree on a key', x: 'Browser and server settle on a shared key in the open, and nobody listening in can work it out.', l: 'how-the-web-works#w6' },
    { at: 'cache', from: ['net', 'cache'], t: 'The cache is checked first', x: 'If a fresh copy is stored here, the trip ends early. This time there isn’t one, so the request carries on.', l: 'how-the-web-works#w11' },
    { at: 'svc', from: ['cache', 'svc'], t: 'The service asks who you are', x: 'HTTP forgets you between requests, so your session has to travel with each one and be checked again.', l: 'how-the-web-works#w9' },
    { at: 'db', from: ['svc', 'db'], t: 'The database finds your rows', x: 'With the right index it reads a handful of rows. Without one it may read the whole table.', l: 'systems-field-guide#p5' },
    { at: 'vec', from: ['db', 'svc', 'vec'], t: 'AI search looks for meaning', x: 'Your question becomes a list of numbers, and the closest passages come back. The best answer may still sit fifth until a reranker moves it up.', l: 'reranking' },
    { at: 'wrk', from: ['vec', 'svc', 'que', 'wrk'], t: 'Slow work goes to a worker', x: 'The reply doesn’t have to wait for it. If the worker dies partway through, another one has to notice and take over.', l: 'systems-field-guide#c7' },
    { at: 'browser', from: ['svc', 'cache', 'net', 'browser'], t: 'The page appears', x: 'The reply travels back, and the browser turns text into pixels. One script in the wrong place can hold up all of it.', l: 'how-the-web-works#w7' }
  ];
  const NAMES = { browser: 'Browser', net: 'Internet', cache: 'Cache', svc: 'Service', db: 'Database', vec: 'AI search', que: 'Queue', wrk: 'Worker' };
  const WIRES = [['browser', 'net'], ['net', 'cache'], ['cache', 'svc'], ['svc', 'db'], ['svc', 'vec'], ['svc', 'que'], ['que', 'wrk']];
  const WIDE = { w: 1140, h: 372, zone: [388, 26, 726, 326], p: { browser: [92, 178], net: [278, 178], cache: [476, 178], svc: [672, 178], db: [896, 92], vec: [1034, 92], que: [896, 262], wrk: [1034, 262] },
    bend: { 'svc-db': [[784, 178], [784, 92]], 'svc-vec': [[784, 178], [965, 178], [965, 92]], 'svc-que': [[784, 178], [784, 262]] } };
  const TALL = { w: 360, h: 590, zone: [12, 142, 336, 436], p: { browser: [90, 62], net: [262, 62], cache: [262, 218], svc: [90, 218], db: [90, 360], vec: [262, 360], que: [90, 498], wrk: [262, 498] },
    bend: { 'svc-vec': [[176, 218], [176, 360]], 'svc-que': [[24, 218], [24, 498]] } };
  // Small drawings, centred on 0,0 inside a 104 by 68 box.
  const box = '<rect class="box" x="-52" y="-34" width="104" height="68" rx="8"/>';
  const ART = {
    browser: box + '<path class="g" d="M-52-16H52"/><circle class="f" cx="-42" cy="-25" r="2.5"/><circle class="f" cx="-33" cy="-25" r="2.5"/><circle class="f" cx="-24" cy="-25" r="2.5"/><path class="g" d="M-36 0H8M-36 12H28M-36 24H-6"/>',
    net: box + '<path class="g" d="M-30 14 0-18 30 14M-30 14H30"/><circle class="f" cx="-30" cy="14" r="6"/><circle class="f" cx="30" cy="14" r="6"/><circle class="f" cx="0" cy="-16" r="6"/>',
    cache: box + '<path class="g" d="M-28-14H28V-4H-28ZM-28 6H28V16H-28Z"/><path class="f" d="M-28-14H4V-4H-28ZM-28 6H-10V16H-28Z"/>',
    svc: '<rect class="box" x="-40" y="-46" width="104" height="68" rx="8"/><rect class="box" x="-46" y="-40" width="104" height="68" rx="8"/>' + box + '<path class="g" d="m-16-12-14 12 14 12M16-12 30 0 16 12M6-16-6 16"/>',
    db: box + '<ellipse class="g" cx="0" cy="-15" rx="22" ry="7"/><path class="g" d="M-22-15V16C-22 26 22 26 22 16V-15M-22 0C-22 10 22 10 22 0"/>',
    vec: box + '<path class="g" d="M-24 20 14-20M-24 20 24-12M-24 20 28 14M4-19 14-20 13-10M14-13 24-12 19-3M20 8 28 14 20 20"/>',
    que: box + '<path class="g" d="M-38-10H-18V10H-38ZM-10-10H10V10H-10ZM18-10H38V10H18Z"/><path class="f" d="M18-10H38V10H18Z"/>',
    wrk: box + '<circle class="g" cx="0" cy="0" r="15"/><path class="g" d="M0-22V-15M0 15V22M-22 0H-15M15 0H22M-15.500-15.500-10.600-10.600M10.600 10.600 15.500 15.500M-15.500 15.500-10.600 10.600M10.600-10.600 15.500-15.500"/><circle class="f" cx="0" cy="0" r="5"/>'
  };
  const narrow = matchMedia('(max-width: 700px)');
  let L, cur = -1, frame = 0;
  const leg = (a, b) => {
    const f = L.bend[a + '-' + b], r = L.bend[b + '-' + a];
    return [L.p[a], ...(f || (r ? [...r].reverse() : [])), L.p[b]];
  };
  const line = pts => 'M' + pts.map(p => p.join(' ')).join('L');
  const map = $('map');
  function draw() {
    L = narrow.matches ? TALL : WIDE; cancelAnimationFrame(frame);
    const [zx, zy, zw, zh] = L.zone;
    map.innerHTML = `<svg viewBox="0 0 ${L.w} ${L.h}" role="group" aria-label="A browser, the internet, and a system with a cache, a service, a database, AI search, a queue and a worker">
      <rect class="zone" x="${zx}" y="${zy}" width="${zw}" height="${zh}" rx="14"/><text class="zl" x="${zx + 16}" y="${zy + 25}">Your system</text>
      ${WIRES.map(([a, b]) => `<path class="wire" d="${line(leg(a, b))}"/>`).join('')}<path class="trail" id="trail"/>
      ${Object.entries(L.p).map(([k, [x, y]]) => `<g class="node" data-k="${k}" transform="translate(${x} ${y})" tabindex="0" role="button" aria-label="${NAMES[k]}">${ART[k]}<text y="56">${NAMES[k]}</text></g>`).join('')}
      <circle class="pkt" id="pkt" r="9" hidden/></svg>`;
    paint(false);
  }
  const stopFor = k => k === 'que' ? 6 : k === 'browser' && cur === 0 ? 7 : STOPS.findIndex(s => s.at === k);
  function paint(move) {
    const s = STOPS[cur], pkt = $('pkt'), trail = $('trail');
    const seen = new Set(STOPS.slice(0, cur + 1).flatMap(x => [x.at, ...x.from]));
    map.querySelectorAll('.node').forEach(n => { n.classList.toggle('seen', seen.has(n.dataset.k)); n.classList.toggle('now', !!s && s.at === n.dataset.k); });
    $('st').textContent = s ? s.t : 'Send one request and follow it';
    $('sx').textContent = s ? s.x : 'It visits eight places on its way to a finished page. At each one, something can be slow, unsafe or broken, and there’s a lesson that shows you how.';
    const a = $('sl'); if (s) { const l = byId.get(s.l); a.href = l.href; a.textContent = 'Lesson: ' + l.title; } else { a.textContent = ''; a.removeAttribute('href'); }
    $('go').textContent = cur < 0 ? 'Send a request' : cur === STOPS.length - 1 ? 'Send another' : 'Next stop';
    cancelAnimationFrame(frame);
    pkt.toggleAttribute('hidden', !s); trail.setAttribute('d', '');
    if (!s) return;
    const pts = s.from.length ? s.from.slice(1).flatMap((b, i) => leg(s.from[i], b)) : [L.p[s.at]];
    // The dot rests on the corner of its stop so the drawing stays visible.
    const rest = () => { const [x, y] = L.p[s.at]; pkt.setAttribute('cx', x + 52); pkt.setAttribute('cy', y - 34); };
    if (pts.length < 2) return rest();
    trail.setAttribute('d', line(pts));
    if (!move || calm.matches) return rest();
    const len = trail.getTotalLength(), ms = Math.min(1500, 450 + len * 1.3), t0 = performance.now();
    trail.style.strokeDasharray = len;
    const tick = t => {
      const u = Math.min(1, Math.max(0, (t - t0) / ms)), e = u < .5 ? 2 * u * u : 1 - 2 * (1 - u) ** 2, p = trail.getPointAtLength(len * e);
      pkt.setAttribute('cx', p.x); pkt.setAttribute('cy', p.y); trail.style.strokeDashoffset = len * (1 - e);
      if (u < 1) frame = requestAnimationFrame(tick); else { trail.style.strokeDasharray = trail.style.strokeDashoffset = ''; rest(); }
    };
    tick(t0);
  }
  const visit = i => { const next = i === cur + 1; cur = i; $('trail').style.strokeDasharray = ''; paint(next); };
  $('go').onclick = () => visit(cur === STOPS.length - 1 ? 0 : cur + 1);
  map.addEventListener('click', e => { const n = e.target.closest('.node'); if (n) visit(stopFor(n.dataset.k)); });
  map.addEventListener('keydown', e => { const n = e.target.closest('.node'); if (n && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); visit(stopFor(n.dataset.k)); } });
  narrow.addEventListener('change', draw);
  draw();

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
  $('groups').innerHTML = SUBJECTS.map(g => `<div><h3>${esc(g.group)}</h3>${g.items.map(s => {
    const n = lessons.filter(l => l.subjects.includes(s.id)).length;
    return `<a href="lessons.html?subject=${s.id}"><b>${esc(s.name)}</b><span>${esc(s.about)}</span><i>${n ? count(n, 'lesson') : 'Lessons to come'}</i></a>`; }).join('')}</div>`).join('');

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
  const COVER = {
    web: '<path d="M10 70H62V20H150" stroke="#8fd3ff"/><rect x="6" y="56" width="36" height="28" rx="4" fill="#111317" stroke="#8fd3ff"/><path d="M6 64H42" stroke="#8fd3ff"/><rect x="50" y="34" width="24" height="20" rx="3" fill="#111317" stroke="#ffd66b"/><path d="M55 34V28a7 7 0 0 1 14 0V34" stroke="#ffd66b"/><rect x="118" y="6" width="32" height="12" rx="2" fill="#111317" stroke="#8fd3ff"/><rect x="118" y="22" width="32" height="12" rx="2" fill="#111317" stroke="#8fd3ff"/>',
    workers: '<g stroke="#8fd3ff"><rect x="6" y="8" width="42" height="80" rx="4"/><rect x="58" y="8" width="42" height="80" rx="4"/></g><g stroke="#ff5c8a"><rect x="110" y="8" width="42" height="80" rx="4"/><path d="m122 38 18 18M140 38 122 56"/></g><path d="M12 82V60H42V82ZM64 82V44H94V82Z" fill="#8fd3ff" stroke="none"/>',
    latency: '<path d="M6 88H154" stroke="#7c8794"/><path d="M6 86C24 86 26 12 42 12S62 74 96 80 140 85 154 85" stroke="#8fd3ff"/><path d="M118 88V52" stroke="#ff5c8a"/><circle cx="118" cy="46" r="5" fill="#ff5c8a" stroke="none"/>',
    architecture: '<path d="M80 26V48M80 48H28V64M80 48H132V64M80 48V64" stroke="#7c8794"/><g fill="#111317" stroke="#8fd3ff"><rect x="58" y="6" width="44" height="22" rx="3"/><rect x="8" y="64" width="40" height="22" rx="3"/><rect x="112" y="64" width="40" height="22" rx="3"/></g><rect x="60" y="64" width="40" height="22" rx="3" fill="#111317" stroke="#ffd66b" stroke-dasharray="4 4"/>',
    security: '<g stroke="#8fd3ff"><path d="M10 90V40a70 34 0 0 1 140 0V90"/><path d="M34 90V52a46 24 0 0 1 92 0V90" stroke-dasharray="4 5"/></g><circle cx="80" cy="62" r="9" fill="#ff5c8a" stroke="none"/><path d="M74 90 77 66H83L86 90Z" fill="#ff5c8a" stroke="none"/>'
  };
  $('shelf').innerHTML = GUIDES.filter(g => g.lessons).map(g => `<a href="${g.folder}/index.html${g.at ? '#' + g.at : ''}"><div class="cover"><b>${esc(g.title)}</b>${COVER[g.art] ? `<svg viewBox="0 0 160 96" fill="none" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${COVER[g.art]}</svg>` : ''}</div>
    <p>${esc(g.about)}</p><p>${count(g.lessons.length, 'chapter')}, ${time(g.lessons.reduce((a, l) => a + l.minutes, 0))}</p></a>`).join('');

  // ---- Pick up where you left off ------------------------------------------------
  function resume() {
    const h = history.get(), l = byId.get(h.last), n = h.done.filter(x => byId.has(x)).length, el = $('resume');
    el.hidden = !l; path(role); if (!l) return;
    el.innerHTML = `<div class="res"><h2 id="rh">Continue with <a href="${esc(l.href)}">${esc(l.title)}</a></h2>${n ? `<span>${count(n, 'lesson')} read</span>` : ''}<button type="button">Clear history</button></div>`;
    el.querySelector('button').onclick = () => { history.clear(); resume(); };
  }
  resume(); addEventListener('pageshow', e => { if (e.persisted) resume(); });
})();
