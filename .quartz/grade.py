# -*- coding: utf-8 -*-
"""등급(최상·상·중·하) 계산 — build_site.py 에서 불러 씀. 규칙은 RULES 한 곳."""
import re, collections

_N = re.compile(r'[\s·\-_/(),.]+')
def norm(s): return _N.sub('', str(s or '').lower())

def _tok(t):
    ascii_ = re.fullmatch(r'[\x21-\x7E]+', t) is not None
    if ascii_ and re.search(r'[A-Z]', t) and len(t) <= 6:
        return ('raw', re.compile(r'(?:^|[^A-Z])' + re.escape(t) + r'(?![A-Z])'))   # CI 가 CISC 에 걸리지 않게
    if re.fullmatch(r'[a-z0-9]{1,3}', t):
        return ('low', re.compile(r'(?:^|[^a-z0-9])' + re.escape(t)))
    return ('h', norm(t))

def terms(name):
    raw = []
    base = re.sub(r'\s+', ' ', re.sub(r'\([^)]*\)', ' ', name)).strip()
    # 'BCM / BCP', 'DoS, DDos' 는 각각 찾음. 'ISO/IEC', '디지털/컴퓨터 포렌식' 처럼 붙은 / 는 나누지 않음(흔한 말만 남아 아무 문제에나 걸림)
    parts = [x.strip() for x in re.split(r'\s*,\s*|\s+/\s+', base)]
    if len(parts) > 1:
        raw += [x for x in parts if len(norm(x)) >= 3]
    elif len(norm(base)) >= 2:
        raw.append(base)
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
        t['gr'] = _cut(s)
        why = [f'서브노트 {w}']
        if rounds: why.append(f'기출 {len(rounds)}회차(최근 {last}회)')
        if must: why.append('꼭 나올 것')
        t['why'] = ' · '.join(why)
    return topics

def _cut(s):
    return '최상' if s >= 9 else '상' if s >= 6 else '중' if s >= 3 else '하'


def grade_dk(dk, topics, stories, gichul=()):
    """단권화 690토픽. 점수 틀은 1순위 토픽과 같음:
    중요도(엑셀 상·출제예상 3 / 중 1, 이어진 1순위 토픽의 서브노트 중요도가 더 높으면 그쪽) + 기출 회차 수 + 최근 출제 + '꼭 나올 것'.
    기출 회차는 단권화에 적힌 정관 기출 목록을 그대로 씀. 이어진 1순위 토픽의 점수가 더 높으면 그 점수를 따름."""
    tid = {t['id']: t for t in topics}
    gq = {f"{g['r']}-{g['g']}-{g['n']}": g['q'] + ' ' + (g.get('tp') or '') for g in gichul if g['j'] == '정관'}
    wv = {'상': 3, '중': 1, '하': 0}
    for r in dk:
        linked = [tid[i] for i in r.get('id', []) if i in tid]
        imp = {'상': 3, '출제예상': 3, '중': 1}.get(r.get('x', ''), 0)
        why = [f"엑셀 {r['x']}"] if r.get('x') else []
        for t in linked:
            v = wv.get(t['why'].split(' · ')[0].replace('서브노트 ', ''), 0)
            if v > imp:
                imp, why = v, [t['why'].split(' · ')[0]]
        tk = terms(r['m'])
        nums = re.findall(r'\d{3,}', r['m'])       # 표준 번호(22301 등)가 이름에 있으면 문제에도 그 번호가 있어야 인정
        ok, bad = [], []
        for k in r.get('g', []):
            q = (gq or {}).get(k)
            if q is not None and nums and not any(n in q for n in nums) and not hit(q, tk):
                bad.append(k)
            else:
                ok.append(k)
        cq = {f"{g['r']}-{g['g']}-{g['n']}": g['q'] + ' ' + (g.get('tp') or '') for g in gichul if g['j'] == '컴시응'} if not hasattr(grade_dk, '_cq') else grade_dk._cq
        grade_dk._cq = cq
        cbad = [k for k in r.get('c', []) if k in cq and nums and not any(n in cq[k] for n in nums) and not hit(cq[k], tk)]
        r['gc'] = len(r.get('c', [])) - len(cbad)
        bad_all = bad + cbad
        r['gx'] = bad
        rounds = sorted({int(g.split('-')[0]) for g in ok})
        last = rounds[-1] if rounds else 0
        must = [m for m in stories.get(r['d'], {}).get('must', [])
                if (tk and hit(m['t'], tk)) or any(i in (m['t'] + ' ' + m['w']) for i in r.get('id', []))]
        s = imp + (3 if len(rounds) >= 4 else 2 if len(rounds) >= 2 else 1 if rounds else 0)
        s += (2 if last >= RECENT else 1 if last >= MID else 0) + (3 if must else 0)
        if rounds: why.append(f'기출 {len(rounds)}회차(최근 {last}회)')
        if r.get('gc'): why.append(f"컴시응 {r['gc']}")
        if must: why.append('꼭 나올 것')
        if bad_all: why.append(f'잘못 붙은 기출 {len(bad_all)}건 제외')
        best = max(linked, key=lambda t: t['sc']) if linked else None
        if best and best['sc'] > s:
            s, why = best['sc'], [best['why'], f"1순위 {best['n']} 기준"]
        r['sc'], r['gr'], r['why'] = s, _cut(s), ' · '.join(why) or '근거 없음'
        r['t1'] = [t['id'] for t in linked]
    return dk


def grade_gichul(gichul, topics, dk=()):
    """기출 점수 = 같은 토픽 반복(3회↑3·2회 2) + 최근(135↑ 2·130↑ 1) + 걸린 토픽 등급(최상3·상2·중1, 1순위·단권화 중 높은 쪽)"""
    grp = collections.Counter(norm(g.get('tp') or g['q']) for g in gichul)
    tks = [(t, terms(t['n'])) for t in topics]
    val = {'최상': 3, '상': 2, '중': 1, '하': 0}
    bykey = {}
    for r in dk:
        for k in r.get('g', []):
            bykey[k] = max(bykey.get(k, 0), val[r['gr']])
    out = []
    for g in gichul:
        c = grp[norm(g.get('tp') or g['q'])]
        x = g['q'] + ' ' + (g.get('tp') or '')
        best = max([val[t['gr']] for t, tk in tks if tk and hit(x, tk)] or [0])
        if g['j'] == '정관':
            best = max(best, bykey.get(f"{g['r']}-{g['g']}-{g['n']}", 0))
        s = (3 if c >= 3 else 2 if c == 2 else 0) + (2 if g['r'] >= RECENT else 1 if g['r'] >= MID else 0) + best
        out.append('최상' if s >= 6 else '상' if s >= 4 else '중' if s >= 2 else '하')
    return out
