# -*- coding: utf-8 -*-
"""등급(최상·상·중·하) 계산 — build_site.py 에서 불러 씀. 규칙은 RULES 한 곳."""
import re, collections

_N = re.compile(r'[\s·\-_/(),.]+')
def norm(s): return _N.sub('', str(s or '').lower())

def _tok(t):
    ascii_ = re.fullmatch(r'[\x21-\x7E]+', t) is not None
    if ascii_ and re.search(r'[A-Z]', t) and len(t) <= 6:
        return ('raw', re.compile(r'(?:^|[^A-Z])' + re.escape(t)))
    if re.fullmatch(r'[a-z0-9]{1,3}', t):
        return ('low', re.compile(r'(?:^|[^a-z0-9])' + re.escape(t)))
    return ('h', norm(t))

def terms(name):
    raw = []
    base = re.sub(r'\s+', ' ', re.sub(r'\([^)]*\)', ' ', name)).strip()
    if len(norm(base)) >= 2: raw.append(base)
    for p in re.findall(r'\(([^)]*)\)', name):
        for s in re.split(r'[,/]', p):
            if len(norm(s)) >= 3: raw.append(s.strip())
    out = []
    for t in dict.fromkeys(raw):
        out.append(('h', norm(t)) if re.search(r'\s', t) else _tok(t))
    return out

def hit(text, toks):
    raw = ' ' + text; low = raw.lower(); h = norm(text)
    for kind, v in toks:
        if kind == 'h':
            if v in h: return True
        elif v.search(raw if kind == 'raw' else low): return True
    return False

RECENT, MID = 135, 130          # 최근 = 135회 이후, 그다음 = 130~134회
GRADES = ['최상', '상', '중', '하']

def grade_topics(topics, weight, gichul, stories):
    """토픽 점수 = 서브노트 중요도(상3·중1) + 기출 회차 수(4회↑3·2~3회 2·1회 1) + 최근 출제(135↑ 2·130↑ 1) + 스토리 '꼭 나올 것'(3)"""
    jg = [g for g in gichul if g['j'] == '정관']
    gtext = [(g, g['q'] + ' ' + (g.get('tp') or '')) for g in jg]
    musts = [(d, m) for d, s in stories.items() for m in s.get('must', [])]
    for t in topics:
        tk = terms(t['n'])
        rounds = sorted({g['r'] for g, x in gtext if tk and hit(x, tk)})
        w = weight.get(t['id'], '중')
        must = [m['t'] for d, m in musts if t['id'] in (m['t'] + ' ' + m['w']) or (d == t['d'] and tk and hit(m['t'], tk))]
        s = {'상': 3, '중': 1, '하': 0}[w]
        s += 3 if len(rounds) >= 4 else 2 if len(rounds) >= 2 else 1 if rounds else 0
        last = rounds[-1] if rounds else 0
        s += 2 if last >= RECENT else 1 if last >= MID else 0
        s += 3 if must else 0
        t['sc'] = s
        t['gr'] = '최상' if s >= 9 else '상' if s >= 6 else '중' if s >= 3 else '하'
        why = [f'서브노트 {w}']
        if rounds: why.append(f'기출 {len(rounds)}회차(최근 {last}회)')
        if must: why.append('꼭 나올 것')
        t['why'] = ' · '.join(why)
    return topics

def grade_gichul(gichul, topics):
    """기출 점수 = 같은 토픽 반복(3회↑3·2회 2) + 최근(135↑ 2·130↑ 1) + 걸린 1순위 토픽 등급(최상3·상2·중1)"""
    grp = collections.Counter(norm(g.get('tp') or g['q']) for g in gichul)
    tks = [(t, terms(t['n'])) for t in topics]
    val = {'최상': 3, '상': 2, '중': 1, '하': 0}
    out = []
    for g in gichul:
        c = grp[norm(g.get('tp') or g['q'])]
        x = g['q'] + ' ' + (g.get('tp') or '')
        best = max([val[t['gr']] for t, tk in tks if tk and hit(x, tk)] or [0])
        s = (3 if c >= 3 else 2 if c == 2 else 0) + (2 if g['r'] >= RECENT else 1 if g['r'] >= MID else 0) + best
        out.append('최상' if s >= 6 else '상' if s >= 4 else '중' if s >= 2 else '하')
    return out
