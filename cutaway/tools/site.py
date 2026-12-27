# Run from the site folder:  python3 tools/site.py add <lesson.html> <folder>    python3 tools/site.py check
import re, sys, pathlib
R = pathlib.Path('.')
BAR = '''<nav class="fgbar" aria-label="Site"><a class="fgname" href="../index.html"><svg viewBox="7 3 86 100" aria-hidden="true" class="mk"><path d="M50.0 5.0 91.6 29.0 79.5 36.0 50.0 18.9 20.5 36.0 8.4 29.0Z" fill="#f2f4f7"/><path d="M8.4 29.0 20.5 36.0 20.5 70.0 50.0 87.1 50.0 101.0 8.4 77.0Z" fill="#c3cad3"/><path d="M91.6 29.0 79.5 36.0 79.5 70.0 50.0 87.1 50.0 101.0 91.6 77.0Z" fill="#8b95a1"/><path d="M50.0 53.0 79.5 70.0 50.0 87.1 20.5 70.0Z" fill="#ffd66b"/><path d="M50.0 18.9 79.5 36.0 79.5 70.0 50.0 53.0Z" fill="#ff5c8a"/><path d="M50.0 18.9 20.5 36.0 20.5 70.0 50.0 53.0Z" fill="#8fd3ff"/></svg>Cutaway</a><a href="../lessons.html">All lessons</a></nav>'''
HEAD = '<link rel="icon" href="../assets/icon.svg" type="image/svg+xml">\n<link rel="stylesheet" href="../assets/guide.css">\n'
def add(src, slug):
    assert re.fullmatch(r'[a-z0-9]+(-[a-z0-9]+)*', slug), 'folder must be lowercase words joined by hyphens'
    s = pathlib.Path(src).read_text(encoding='utf-8')
    if 'class="fgbar"' in s: s = re.sub(r'<nav class="fgbar".*?</nav>', lambda m: BAR, s, count=1, flags=re.S)
    else:
        s, n = re.subn(r'<body[^>]*>', lambda m: m.group(0) + '\n' + BAR, s, count=1); assert n, 'no <body> tag'
    if 'assets/guide.css' not in s:
        s, n = re.subn(r'</head>', lambda m: HEAD + '</head>', s, count=1); assert n, 'no </head> tag'
    s = re.sub(r'(>)Systems field guide(<|\. )', r'\1Cutaway\2', s, flags=re.I)
    s = re.sub(r'<title>([^<|]+?)</title>', r'<title>\1 | Cutaway</title>', s, count=1)
    s = re.sub(r'<script src="\.\./(topics|assets/site|assets/guide)\.js"[^>]*></script>\n?', '', s)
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
