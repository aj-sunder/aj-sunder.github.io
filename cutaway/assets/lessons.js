(() => {
  const $ = id => document.getElementById(id), { esc, lessons, subjects, search, history, count, row, LEVELS } = FG;
  const PAGE = 60, side = $('side'), wide = matchMedia('(min-width: 861px)');
  let S, limit = PAGE;
  // The address holds the filters, so any view can be bookmarked or shared.
  const read = () => { const u = new URLSearchParams(location.search); S = { q: u.get('q') || '', subject: subjects.has(u.get('subject')) ? u.get('subject') : '', level: +u.get('level') in { 1: 1, 2: 1, 3: 1 } ? +u.get('level') : 0 }; };
  const write = push => { const u = new URLSearchParams(); for (const k in S) if (S[k]) u.set(k, S[k]); const s = u.toString(), url = location.pathname + (s ? '?' + s : ''); try { window.history[push ? 'pushState' : 'replaceState'](null, '', url); } catch {} };
  function draw() {
    const found = search(S.q), bySub = found.filter(l => !S.subject || l.subjects.includes(S.subject)), byLev = found.filter(l => !S.level || l.level === S.level);
    const r = bySub.filter(l => !S.level || l.level === S.level), done = new Set(history.get().done), plain = !S.q.trim();
    const name = S.subject ? subjects.get(S.subject).name : 'All lessons';
    $('title').textContent = name; document.title = name + ' | ' + SITE.name;
    $('n').textContent = count(r.length, 'lesson') + (S.level ? `, ${LEVELS[S.level].toLowerCase()}` : '') + (plain ? '' : ` matching “${S.q.trim()}”`);
    const b = (k, v, t, n) => `<button type="button" data-k="${k}" data-v="${v}" aria-pressed="${S[k] === v}">${esc(t)}<span>${n}</span></button>`;
    const kept = document.activeElement?.dataset?.k && [document.activeElement.dataset.k, document.activeElement.dataset.v];
    $('filters').innerHTML = `<div><h2>Level</h2>${b('level', 0, 'Any level', bySub.length)}${[1, 2, 3].map(v => b('level', v, LEVELS[v], bySub.filter(l => l.level === v).length)).join('')}</div>`
      + `<div><h2>Subject</h2>${b('subject', '', 'All subjects', byLev.length)}</div>`
      + SUBJECTS.map(g => `<div><h2>${FG.cube(g.color)}${esc(g.group)}</h2>${g.items.map(s => b('subject', s.id, s.name, byLev.filter(l => l.subjects.includes(s.id)).length)).join('')}</div>`).join('');
    if (kept) $('filters').querySelector(`[data-k="${kept[0]}"][data-v="${kept[1]}"]`)?.focus();
    let html = '', last;
    for (const l of r.slice(0, limit)) {
      const v = l.guide.lessons ? l.guide.title : 'Single lessons';
      if (plain && v !== last) html += `<h2 class="vol">${esc(v)}</h2>`;
      last = v; html += row(l, done);
    }
    $('list').innerHTML = html || `<div class="none"><p>No lesson matches ${plain ? 'these filters' : 'that search'} yet.</p><p><button type="button" id="reset">Show all lessons</button></p></div>`;
    if ($('reset')) $('reset').onclick = () => { S = { q: '', subject: '', level: 0 }; $('q').value = ''; write(true); draw(); $('q').focus(); };
    $('more').hidden = r.length <= limit;
  }
  $('filters').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    S[b.dataset.k] = b.dataset.k === 'level' ? +b.dataset.v : b.dataset.v; limit = PAGE; write(true); draw();
    if (wide.matches && $('n').getBoundingClientRect().top < 0) $('title').scrollIntoView();
  });
  $('q').addEventListener('input', () => { S.q = $('q').value; limit = PAGE; write(false); draw(); });
  $('form').addEventListener('submit', e => { e.preventDefault(); write(false); });
  $('more').onclick = () => { const at = limit; limit += PAGE; draw(); document.querySelectorAll('.row')[at]?.focus(); };
  addEventListener('popstate', () => { read(); $('q').value = S.q; draw(); });
  addEventListener('pageshow', e => { if (e.persisted) draw(); });
  const fit = () => { side.open = wide.matches; }; wide.addEventListener('change', fit); fit();
  read(); $('q').value = S.q; draw();
})();
