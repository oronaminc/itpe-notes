#!/usr/bin/env python3
"""공개 사이트 허브 빌더 (GitHub Actions 안에서 실행 — 볼트 원본은 바뀌지 않음).

  python3 .quartz/build_site.py data <볼트> <출력폴더>   노트에서 허브 데이터(js) 뽑기
  python3 .quartz/build_site.py pre  <볼트>              Quartz 가 읽기 좋게 노트 사본 손질
  python3 .quartz/build_site.py post <볼트> <Quartz출력> <허브출력>   허브를 사이트 첫 화면으로 얹기

허브 화면 원본: .quartz/site/ (index.html · app.css · app.js · data/gichul.js)
"""
import json
import os
import re
import shutil
import sys
import unicodedata

DOMAINS = ['프로젝트관리', 'IT경영', '소프트웨어공학', '디지털서비스', '네트워크', '보안',
           '데이터베이스', 'AI', '컴퓨터구조', '운영체제', '자료구조·알고리즘·통계']
PUBLISHED = ('1_공부/', '2_답안/', '3_기출/')
SITE_URL = 'https://oronaminc.github.io/itpe-notes/'


def nfc(s):
    return unicodedata.normalize('NFC', s)


def read(p):
    with open(p, encoding='utf-8', errors='replace') as f:
        return f.read()


def walk(root):
    """공개 대상 폴더의 모든 파일 (볼트 기준 상대 경로, NFC). git 저장소면 올라간 파일만."""
    try:
        import subprocess
        r = subprocess.run(['git', '-C', root, 'ls-files', '-z', '--', '1_공부', '2_답안', '3_기출'],
                           capture_output=True, check=True)
        got = sorted(nfc(x) for x in r.stdout.decode('utf-8').split('\0') if x)
        if got:
            return [f for f in got if os.path.exists(os.path.join(root, f))]
    except Exception:
        pass
    out = []
    for top in ('1_공부', '2_답안', '3_기출'):
        base = os.path.join(root, top)
        for d, dirs, files in os.walk(base):
            dirs[:] = [x for x in dirs if not x.startswith('.')]
            for f in files:
                if f.startswith('.'):
                    continue
                out.append(nfc(os.path.relpath(os.path.join(d, f), root)).replace(os.sep, '/'))
    return sorted(out)


def frontmatter(text):
    m = re.match(r'^---\r?\n(.*?)\r?\n---[ \t]*(\r?\n|$)', text, re.S)
    if not m:
        return {}, text
    fm = {}
    for line in m.group(1).splitlines():
        mm = re.match(r'^([^\s:#][^:]*):[ \t]*(.*)$', line)
        if not mm:
            continue
        k, v = mm.group(1).strip(), mm.group(2).strip()
        if v.startswith('[') and v.endswith(']'):
            v = [x.strip().strip('"\'') for x in v[1:-1].split(',') if x.strip()]
        else:
            v = v.strip('"\'')
        fm[k] = v
    return fm, text[m.end():]


def table_rows(lines):
    """마크다운 표 줄 → 칸 목록 (머리·구분선 제외는 호출하는 쪽에서)."""
    rows = []
    for ln in lines:
        ln = ln.strip()
        if not ln.startswith('|'):
            continue
        cells = [c.strip().replace('\\|', '|') for c in re.split(r'(?<!\\)\|', ln)[1:-1]]
        if cells and all(re.fullmatch(r':?-{2,}:?', c) for c in cells):
            continue
        rows.append(cells)
    return rows


def plain(s):
    """위키링크·강조 기호를 걷어낸 글자."""
    s = re.sub(r'!\[\[[^\]]*\]\]', '', s)
    s = re.sub(r'\[\[([^\]|]*)\|([^\]]*)\]\]', r'\2', s)
    s = re.sub(r'\[\[([^\]]*)\]\]', lambda m: m.group(1).split('/')[-1].split('#')[-1], s)
    s = re.sub(r'\[([^\]]*)\]\([^)]*\)', r'\1', s)
    s = s.replace('**', '').replace('`', '')
    s = re.sub(r'<br\s*/?>', ' · ', s)
    return s.strip()


# ---------------------------------------------------------------- 마인드맵
def parse_outline(block):
    """```mindelixir 안의 들여쓰기 목록 → 트리."""
    root = None
    stack = []  # (depth, node)
    for raw in block.splitlines():
        m = re.match(r'^(\s*)- (.*)$', raw)
        if not m:
            continue
        depth = len(m.group(1)) // 2
        text = re.sub(r'\s*\{"[^{}]*\}\s*$', '', m.group(2)).strip()
        node = {'t': text}
        while stack and stack[-1][0] >= depth:
            stack.pop()
        if stack:
            stack[-1][1].setdefault('c', []).append(node)
        else:
            root = node
        stack.append((depth, node))
    return root


def mind_block(text):
    m = re.search(r'```mindelixir\n(.*?)\n```', text, re.S)
    return m.group(1) if m else ''


TOPIC_RE = re.compile(r'^(.*?)\s*\[([A-Z]{2}_[0-9A-Za-z\-]+) · 중요도 ([상중하])\]$')


def build_maps(root):
    trees, topic_group = {}, {}
    for d in DOMAINS:
        p = os.path.join(root, '1_공부/마인드맵', f'마인드맵_상세_{d}.md')
        if not os.path.exists(p):
            continue
        tree = parse_outline(mind_block(read(p)))
        if not tree:
            continue
        tree['t'] = d
        for grp in tree.get('c', []):
            for tp in grp.get('c', []):
                m = TOPIC_RE.match(tp['t'])
                if m:
                    tp['t'] = re.sub(r'\s{2,}', ' ', m.group(1))
                    tp['id'] = m.group(2)
                    tp['w'] = m.group(3)
                    topic_group[m.group(2)] = grp['t']
        trees[d] = tree
    return trees, topic_group


# ---------------------------------------------------------------- 토픽·관계
LINK_RE = re.compile(r'\[\[([^\]|]+)\|([^\]]*)\]\]')


def build_topics(root, topic_group, files):
    img_by_name = {os.path.basename(f): f for f in files if f.lower().endswith('.png')}
    topics = []
    for d in DOMAINS:
        p = os.path.join(root, '1_공부/마인드맵', f'마인드맵_1순위_{d}.md')
        if not os.path.exists(p):
            continue
        text = read(p)
        parts = re.split(r'^## ', text, flags=re.M)[1:]
        for part in parts:
            head, _, body = part.partition('\n')
            m = re.match(r'^([A-Z]{2}_[0-9A-Za-z\-]+)\s+(.*)$', head.strip())
            if not m:
                continue
            tid, name = m.group(1), re.sub(r'\s{2,}', ' ', m.group(2).strip())
            rel = []
            for ln in body.splitlines():
                if not ln.startswith('> 🔗'):
                    continue
                for grp in ln[len('> 🔗'):].split('／'):
                    label, _, items = grp.partition(':')
                    lst = []
                    for target, lab in LINK_RE.findall(items):
                        mm = re.search(r'#([A-Z]{2}_[0-9A-Za-z\-]+)\s', target + ' ')
                        if target.startswith('마인드맵_1순위_') and mm:
                            lst.append({'id': mm.group(1), 'n': lab.strip()})
                        else:
                            lst.append({'n': re.sub(r'\s*\(\d+\)\s*$', '', lab).strip()})
                    if lst:
                        rel.append({'k': label.strip(), 'v': lst})
                break
            img = None
            mi = re.search(r'!\[\[(mm_[^\]|]+\.png)', body)
            if mi and mi.group(1) in img_by_name:
                img = img_by_name[mi.group(1)]
            kw = []
            tree = parse_outline(mind_block('## ' + part))
            if tree:
                for ch in tree.get('c', []):
                    if ch['t'].startswith('키워드'):
                        kw = [x['t'] for x in ch.get('c', [])][:10]
            topics.append({'id': tid, 'n': name, 'd': d, 'g': topic_group.get(tid, ''),
                           'rel': rel, 'img': img, 'kw': kw,
                           'note': f'1_공부/마인드맵/마인드맵_1순위_{d}.md'})
    return topics


# ---------------------------------------------------------------- 스토리
def build_stories(root):
    out = {}
    for d in DOMAINS:
        p = os.path.join(root, '1_공부/마인드맵', f'스토리_{d}.md')
        if not os.path.exists(p):
            continue
        _, body = frontmatter(read(p))
        quote = ''
        m = re.search(r'^> \*\*"?(.*?)"?\*\*\s*$', body, re.M)
        if m:
            quote = m.group(1).strip('"')
        secs = {}
        for part in re.split(r'^## ', body, flags=re.M)[1:]:
            h, _, b = part.partition('\n')
            secs[h.strip()] = b
        one = plain(next((v for k, v in secs.items() if k.startswith('한 문장')), '').strip())
        steps = []
        for r in table_rows(next((v for k, v in secs.items() if k.startswith('이야기 줄기')), '').splitlines())[1:]:
            if len(r) >= 4:
                steps.append({'no': r[0], 's': plain(r[1]), 'q': plain(r[2]),
                              'k': [x.strip() for x in plain(r[3]).split(' · ') if x.strip()],
                              'nx': plain(r[4]) if len(r) > 4 else ''})
        must = []
        for r in table_rows(next((v for k, v in secs.items() if k.startswith('꼭 나올 것')), '').splitlines())[1:]:
            if len(r) >= 2:
                must.append({'t': plain(r[0]), 'w': plain(r[1])})
        out[d] = {'quote': quote, 'one': one, 'steps': steps, 'must': must,
                  'note': f'1_공부/마인드맵/스토리_{d}.md'}
    return out


# ---------------------------------------------------------------- 단어
def build_words(root):
    base = os.path.join(root, '2_답안/기준')
    abbr, dueum, terms = [], [], []
    p = os.path.join(base, '기준_약어사전.md')
    if os.path.exists(p):
        sec = ''
        for ln in read(p).splitlines():
            if ln.startswith('## '):
                sec = ln[3:].strip()
            elif ln.startswith('|') and sec and sec != '분야 바로가기':
                r = table_rows([ln])
                if r and len(r[0]) >= 3 and r[0][0] not in ('약어', '번호'):
                    c = r[0]
                    abbr.append({'a': plain(c[0]), 'f': plain(c[1]), 'm': plain(c[2]), 'd': sec})
    p = os.path.join(base, '기준_두음암기.md')
    if os.path.exists(p):
        sec = ''
        for ln in read(p).splitlines():
            if ln.startswith('## '):
                sec = ln[3:].strip()
            elif ln.startswith('|'):
                r = table_rows([ln])
                if r and len(r[0]) >= 3 and r[0][0] != '토픽':
                    c = r[0]
                    dueum.append({'t': plain(c[0]), 'a': plain(c[1]), 'm': plain(c[2]),
                                  'd': '보충' if '보충' in sec else '원문'})
    p = os.path.join(base, '기준_답안용어.md')
    if os.path.exists(p):
        sec = ''
        for ln in read(p).splitlines():
            if ln.startswith('## '):
                sec = ln[3:].strip()
            elif ln.startswith('|') and sec and sec != '분야 바로가기':
                r = table_rows([ln])
                if r and len(r[0]) >= 5 and r[0][0] != '용어':
                    c = r[0]
                    name = re.split(r'<br\s*/?>', c[0])
                    terms.append({'a': plain(name[0]), 'ko': plain(name[1]) if len(name) > 1 else '',
                                  'm': plain(c[1]), 'p': plain(c[2]), 's': plain(c[3]),
                                  'e': plain(c[4]), 'd': sec})
    return {'abbr': abbr, 'dueum': dueum, 'terms': terms}


# ---------------------------------------------------------------- 답안·노트 목록
def build_notes(root, files):
    by_name = {}
    for f in files:
        by_name.setdefault(os.path.basename(f), f)
    answers, notes = [], []
    for f in files:
        if not f.endswith('.md'):
            continue
        name = os.path.basename(f)[:-3]
        if name == 'index':
            continue
        fm, body = frontmatter(read(os.path.join(root, f)))
        tags = fm.get('tags') if isinstance(fm.get('tags'), list) else []
        desc = fm.get('description') if isinstance(fm.get('description'), str) else ''
        img = None
        mi = re.search(r'!\[\[([^\]|#]+\.(?:png|jpg|jpeg))', body, re.I)
        if mi:
            img = by_name.get(os.path.basename(nfc(mi.group(1))))
        if f.startswith('2_답안/') and re.match(r'^(답안|내답안|답지|손글씨)_', name):
            a = {'f': f, 'name': name, 'tags': tags, 'desc': desc, 'img': img}
            m = re.match(r'^답안_기출_(\d+)-(\d)-(\d+)_(.*)$', name)
            m2 = re.match(r'^답안_예상_(\d)교시_(.*)$', name)
            m3 = re.match(r'^답안_예상_(\d)-(\d)교시_(.*)$', name)
            m4 = re.match(r'^답안_([^_]+)_(\d)-(\d+)_(.*)$', name)
            if m:
                a.update(kind='기출', src=f'{m.group(1)}회', g=m.group(2),
                         key=f'{m.group(1)}-{m.group(2)}-{int(m.group(3))}', t=m.group(4))
            elif m2:
                a.update(kind='예상', src='예상', g=m2.group(1), t=m2.group(2))
            elif m3:
                a.update(kind='예상', src='예상', g=m3.group(1), t=m3.group(3))
            elif m4:
                a.update(kind='모의', src=m4.group(1), g=m4.group(2), t=m4.group(4))
            elif name.startswith('답안_예상_'):
                a.update(kind='예상', src='예상', g='', t=name[len('답안_예상_'):])
            else:
                a.update(kind='내 답안지', src='', g='', t=re.sub(r'^(내답안|답지|손글씨)_', '', name))
            a['t'] = a['t'].replace('_', ' ')
            answers.append(a)
        else:
            title = ''
            mh = re.search(r'^# (.+)$', body, re.M)
            if mh:
                title = plain(mh.group(1))
            notes.append({'f': f, 'name': name, 'title': title or name.replace('_', ' '),
                          'tags': tags, 'desc': desc})
    return answers, notes


def js(name, obj):
    return f'window.{name}=' + json.dumps(obj, ensure_ascii=False, separators=(',', ':')) + ';\n'


def cmd_data(root, out):
    files = walk(root)
    os.makedirs(os.path.join(out, 'data'), exist_ok=True)
    trees, topic_group = build_maps(root)
    topics = build_topics(root, topic_group, files)
    stories = build_stories(root)
    words = build_words(root)
    answers, notes = build_notes(root, files)
    # 등급(최상·상·중·하): 규칙은 .quartz/grade.py 한 곳
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    import grade
    gtxt = read(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'site', 'data', 'gichul.js'))
    gichul = json.loads(gtxt[gtxt.index('=') + 1:].rstrip().rstrip(';'))
    weight = {}
    def _w(n):
        if n.get('id'):
            weight[n['id']] = n.get('w', '중')
        for c in n.get('c', []):
            _w(c)
    for t in trees.values():
        _w(t)
    grade.grade_topics(topics, weight, gichul, stories)
    dtxt = read(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'site', 'data', 'dk.js'))
    dk = grade.grade_dk(json.loads(dtxt[dtxt.index('=') + 1:].rstrip().rstrip(';')), topics, stories, gichul)
    ggrade = grade.grade_gichul(gichul, topics, dk)
    w = lambda n, s: open(os.path.join(out, 'data', n), 'w', encoding='utf-8').write(s)
    w('dk.js', js('HUB_DK', [{k: v for k, v in r.items() if k not in ('id', 'c')} for r in dk]))
    w('grades.js', js('HUB_GGRADE', ''.join(str(grade.GRADES.index(x)) for x in ggrade)))
    w('maps.js', js('HUB_MAPS', {'order': [d for d in DOMAINS if d in trees], 'trees': trees}))
    w('topics.js', js('HUB_TOPICS', topics))
    w('stories.js', js('HUB_STORIES', stories))
    w('words.js', js('HUB_WORDS', words))
    w('notes.js', js('HUB_ANSWERS', answers) + js('HUB_NOTES', notes))
    refs = sorted({x['img'] for x in topics + answers if x.get('img')})
    json.dump({'assets': refs}, open(os.path.join(out, 'data', '_refs.json'), 'w', encoding='utf-8'),
              ensure_ascii=False)
    print(f'허브 데이터: 지도 {len(trees)}분야 · 토픽 {len(topics)} · 스토리 {len(stories)} · '
          f'약어 {len(words["abbr"])} · 두음 {len(words["dueum"])} · 용어 {len(words["terms"])} · '
          f'답안 {len(answers)} · 노트 {len(notes)}')
    cnt = lambda xs: ' '.join(f'{g} {xs.count(g)}' for g in grade.GRADES)
    print('등급: 1순위 토픽 ' + cnt([t['gr'] for t in topics]) + ' / 단권화 ' + cnt([r['gr'] for r in dk]) + ' / 기출 ' + cnt(ggrade))
    return topics, stories, gichul, ggrade, dk


def cmd_gradenote(root):
    """옵시디언에서 보는 등급표 노트 (자동 생성 — 직접 고치지 않음)."""
    import tempfile
    topics, stories, gichul, ggrade, dk = cmd_data(root, tempfile.mkdtemp())
    linked = {i for r in dk for i in r['t1']}
    # 한 목록으로: 단권화 690토픽 + 단권화에 이어지지 않은 1순위 토픽
    allt = [{'n': r['m'], 'd': r['d'], 'sc': r['sc'], 'gr': r['gr'], 'why': r['why'], 'src': '단권화'} for r in dk] + \
           [{'n': t['n'], 'd': t['d'], 'sc': t['sc'], 'gr': t['gr'], 'why': t['why'], 'src': '1순위'} for t in topics if t['id'] not in linked]
    L = ['---', 'tags: [우선순위, 등급]', 'description: "토픽·기출 등급표(최상·상·중·하) — 자동 생성, 직접 고치지 않음"', '---',
         '# 우선순위 — 등급표 (최상·상·중·하)', '',
         f'> 자동 생성: `python3 .quartz/build_site.py gradenote .` · 사이트에서 보기: {SITE_URL}#/top',
         '> **토픽 점수** = 서브노트 중요도(상 3·중 1) + 기출 회차 수(4회↑ 3 · 2~3회 2 · 1회 1) + 최근 출제(135회↑ 2 · 130~134회 1) + 분야 흐름 "꼭 나올 것"(3)',
         '> **등급** = 최상 9점↑ · 상 6~8 · 중 3~5 · 하 0~2 (최상은 "꼭 나올 것"에 올라 있어야만 나옴)',
         f'> **대상** = 단권화 {len(dk)}토픽(중요도 = ITPE 엑셀 상·출제예상 3 / 중 1, 기출 = 단권화에 적힌 정관 회차) + 단권화에 이어지지 않은 1순위 토픽 {len(allt) - len(dk)}개. 1순위와 이어진 토픽은 둘 중 높은 점수',
         '> 등급 수: ' + ' · '.join(f"{g} {sum(1 for t in allt if t['gr'] == g)}" for g in ('최상', '상', '중', '하')),
         '> **기출 점수** = 같은 토픽 반복(3회↑ 3 · 2회 2) + 최근(135회↑ 2 · 130~134회 1) + 걸린 토픽 등급(최상 3·상 2·중 1) → 최상 6↑ · 상 4~5 · 중 2~3 · 하', '']
    for g in ('최상', '상'):
        rows = [t for t in allt if t['gr'] == g]
        L += [f'## {g} 토픽 ({len(rows)})', '', '| 분야 | 토픽 | 점수 | 근거 |', '|---|---|---|---|']
        for d in DOMAINS:
            for t in sorted([t for t in rows if t['d'] == d], key=lambda t: -t['sc']):
                name = t['n'].replace('|', '/')
                L.append(f"| [[마인드맵_1순위_{d}\\|{d}]] | {name} | {t['sc']} | {t['why']} |")
        L.append('')
    L += ['## 꼭 나올 것 (분야 흐름 지도에서)', '', '| 분야 | 주제 | 근거 |', '|---|---|---|']
    for d in DOMAINS:
        for m in stories.get(d, {}).get('must', []):
            L.append(f"| {d} | {m['t'].replace('|', '/')} | {m['w'].replace('|', '/')} |")
    rows = [(g, x) for g, x in zip(gichul, ggrade) if x == '최상' and g['j'] == '정관']
    L += ['', f'## 최상 기출 — 정관 ({len(rows)})', '', '| 회-교시-번호 | 분야 | 문제 |', '|---|---|---|']
    for g, _ in rows:
        L.append(f"| {g['r']}-{g['g']}-{g['n']} | {g['d']} | {g['q'][:90].replace('|', '/')} |")
    dst = os.path.join(root, '3_기출', '분석', '우선순위_등급.md')
    open(dst, 'w', encoding='utf-8').write('\n'.join(L) + '\n')
    print('등급표 노트:', dst)


# ---------------------------------------------------------------- Quartz 용 노트 손질
FOLDER_TITLES = {
    '1_공부': ('공부 노트', '토픽 노트 · 마인드맵 · 백지 쓰기 · 계획'),
    '2_답안': ('답안', '기출 · 모의 · 예상 답안과 답안 규칙(기준)'),
    '3_기출': ('기출', '기출 색인 · 분석 · 키워드별 기출찾기'),
}


def outline_to_callout(block, title):
    lines = [f'> [!abstract]- {title}']
    for raw in block.splitlines():
        m = re.match(r'^(\s*)- (.*)$', raw)
        if m:
            text = re.sub(r'\s*\{"[^{}]*\}\s*$', '', m.group(2))
            lines.append(f'> {m.group(1)}- {text}')
    return '\n'.join(lines)


def cmd_pre(root):
    files = walk(root)
    published_md = {os.path.basename(f)[:-3] for f in files if f.endswith('.md')}
    n_map = n_link = 0
    for f in files:
        if not f.endswith('.md'):
            continue
        p = os.path.join(root, f)
        src = read(p)
        text = src

        def dead(m):
            target = m.group(1).split('|')[0].split('#')[0].strip()
            label = m.group(1).split('|')[-1].strip() if '|' in m.group(1) else os.path.basename(target)
            if target.startswith(('4_자료실/', '9_시스템/')) or \
               (target.startswith('00_') and target not in published_md):
                return label.replace('\\', '')
            return m.group(0)
        text2 = re.sub(r'(?<!!)\[\[([^\]]+)\]\]', dead, text)
        n_link += text2 != text
        text = text2
        text = re.sub(r'\]\(file:///[^)]*\)', '](#)', text)

        dom = None
        md = re.match(r'^마인드맵_(?:상세|1순위)_(.+)$', os.path.basename(f)[:-3])
        if md:
            dom = md.group(1)

        def mind(m):
            link = SITE_URL + '#/map' + (f'/{dom}' if dom else '')
            return (f'[🗺 큰 마인드맵에서 펼쳐 보기]({link})\n\n'
                    + outline_to_callout(m.group(1), '글로 보기 (눌러서 펼치기)'))
        text2 = re.sub(r'```mindelixir\n(.*?)\n```', mind, text, flags=re.S)
        n_map += text2 != text
        text = text2
        if text != src:
            open(p, 'w', encoding='utf-8').write(text)
    for folder, (title, desc) in FOLDER_TITLES.items():
        p = os.path.join(root, folder, 'index.md')
        if os.path.isdir(os.path.join(root, folder)) and not os.path.exists(p):
            open(p, 'w', encoding='utf-8').write(
                f'---\ntitle: {title}\n---\n\n{desc}\n\n[← 허브 첫 화면으로]({SITE_URL})\n')
    print(f'노트 손질: 마인드맵 블록 {n_map}개 · 죽은 링크 정리 {n_link}개 파일')


# ---------------------------------------------------------------- 허브 얹기
def norm(p):
    return nfc(p).lower().replace(' ', '-')


def cmd_post(root, qout, hub):
    here = os.path.dirname(os.path.abspath(__file__))
    site = os.path.join(here, 'site')
    dst = os.path.join(qout, 'hub')
    os.makedirs(os.path.join(dst, 'data'), exist_ok=True)
    for f in ('app.css', 'app.js'):
        shutil.copy(os.path.join(site, f), os.path.join(dst, f))
    for f in os.listdir(os.path.join(site, 'data')):
        shutil.copy(os.path.join(site, 'data', f), os.path.join(dst, 'data', f))
    for f in os.listdir(os.path.join(hub, 'data')):
        if not f.startswith('_'):
            shutil.copy(os.path.join(hub, 'data', f), os.path.join(dst, 'data', f))
    # 노트 주소: Quartz 색인에서 (원본 경로 → 사이트 주소)
    notes = {}
    ci = os.path.join(qout, 'static', 'contentIndex.json')
    if os.path.exists(ci):
        for slug, v in json.load(open(ci, encoding='utf-8')).items():
            if v.get('filePath'):
                notes[nfc(v['filePath'])] = slug
    # 그림 주소: 실제로 만들어진 파일에서 찾기
    built = {}
    for d, _, fs in os.walk(qout):
        for f in fs:
            rel = os.path.relpath(os.path.join(d, f), qout).replace(os.sep, '/')
            built[norm(rel)] = nfc(rel)
    refs = json.load(open(os.path.join(hub, 'data', '_refs.json'), encoding='utf-8'))['assets']
    assets, miss = {}, 0
    for a in refs:
        if norm(a) in built:
            assets[a] = built[norm(a)]
        else:
            miss += 1
    open(os.path.join(dst, 'data', 'paths.js'), 'w', encoding='utf-8').write(
        js('HUB_PATHS', {'base': '', 'notes': notes, 'assets': assets}))
    # Quartz 첫 화면은 notes.html 로 남기고, 허브를 첫 화면으로
    qi = os.path.join(qout, 'index.html')
    if os.path.exists(qi):
        shutil.move(qi, os.path.join(qout, 'notes.html'))
    # 브라우저가 옛 스크립트를 붙잡지 않게 주소에 빌드 시각을 붙임
    import time
    stamp = str(int(time.time()))
    html = read(os.path.join(site, 'index.html'))
    html = re.sub(r'"(hub/[^"?]+\.(?:js|css))"', lambda m: f'"{m.group(1)}?v={stamp}"', html)
    open(qi, 'w', encoding='utf-8').write(html)
    print(f'허브 얹기: 노트 주소 {len(notes)}개 · 그림 {len(assets)}개 (못 찾음 {miss})')


if __name__ == '__main__':
    cmd = sys.argv[1]
    if cmd == 'gradenote':
        cmd_gradenote(sys.argv[2])
    elif cmd == 'data':
        cmd_data(sys.argv[2], sys.argv[3])
    elif cmd == 'pre':
        cmd_pre(sys.argv[2])
    elif cmd == 'post':
        cmd_post(sys.argv[2], sys.argv[3], sys.argv[4])
    else:
        sys.exit(__doc__)
