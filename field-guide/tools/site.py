# Run from the site folder:  python3 tools/site.py add <lesson.html> <folder>    python3 tools/site.py check
import re, sys, pathlib
R = pathlib.Path('.')
def add(src, slug):
    assert re.fullmatch(r'[a-z0-9]+(-[a-z0-9]+)*', slug), 'folder must be lowercase words joined by hyphens'
    s = pathlib.Path(src).read_text(encoding='utf-8')
    bar = re.search(r'<nav class="fgbar".*?</nav>', (R/'reranking/index.html').read_text(encoding='utf-8'), re.S).group(0)
    if 'class="fgbar"' not in s:
        s, n = re.subn(r'<body[^>]*>', lambda m: m.group(0) + '\n' + bar, s, count=1); assert n, 'no <body> tag'
    if 'assets/guide.js' not in s:
        i = s.rindex('</body>')
        s = s[:i] + f'<script src="../topics.js"></script>\n<script src="../assets/site.js" data-root="../"></script>\n<script src="../assets/guide.js" data-guide="{slug}"></script>\n' + s[i:]
    (R/slug).mkdir(exist_ok=True); (R/slug/'index.html').write_text(s, encoding='utf-8'); print('wrote', f'{slug}/index.html')
def check():
    t = (R/'topics.js').read_text(encoding='utf-8'); bad = []
    a, b = t.index('window.GUIDES'), t.index('window.PATHS')
    known = set(re.findall(r"\bid: '([^']+)'", t[:a])); cur = None; ids = set(); lessons = 0; html = {}
    for f, at, subs in re.findall(r"folder: '([^']+)'|\bat: '([^']+)'|subjects: \[([^\]]*)\]", t[a:b]):
        if f:
            cur = f; ids.add(f); p = R/f/'index.html'
            if not p.exists(): bad.append(f'{f}/index.html is missing'); html[f] = ''
            else: html[f] = p.read_text(encoding='utf-8')
            if html[f] and not ('fgbar' in html[f] and f'data-guide="{f}"' in html[f]): bad.append(f'{f}: site bar or reading script missing, run add')
        elif at:
            ids.add(f'{cur}#{at}')
            if html.get(cur) and f'id="{at}"' not in html[cur]: bad.append(f'{cur} has no section with id {at}')
        else:
            lessons += 1; bad += [f'unknown subject {s} in {cur}' for s in re.findall(r"'([^']+)'", subs) if s not in known]
    bad += [f'path step {s} does not exist' for g in re.findall(r'steps: \[([^\]]*)\]', t[b:]) for s in re.findall(r"'([^']+)'", g) if s not in ids]
    bad += [f'{p.parent.name} is not in topics.js' for p in R.glob('*/index.html') if p.parent.name not in html]
    print(f'{lessons} lessons, {len(html)} folders'); print('\n'.join('FAIL ' + x for x in bad) or 'OK'); return bool(bad)
if sys.argv[1] == 'add': add(*sys.argv[2:4])
else: sys.exit(check())
