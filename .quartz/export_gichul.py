#!/usr/bin/env python3
"""로컬 허브 데이터(9_시스템/허브/data/)에서 공개 가능한 것만 뽑아 .quartz/site/data/ 에 저장한다.
- 기출.js → gichul.js : 기출문제만 (학원 모의·FR 문제와 자료 경로는 넣지 않음)
- 단권화.js → dk.js : 690토픽의 이름·분야·엑셀 중요도·기출 회차만 (암기법·암기장·자료 경로는 넣지 않음)
새 회차 기출이 허브에 들어온 뒤 한 번 실행: python3 .quartz/export_gichul.py
"""
import json
import os

here = os.path.dirname(os.path.abspath(__file__))
vault = os.path.dirname(here)
s = open(os.path.join(vault, '9_시스템/허브/data/기출.js'), encoding='utf-8').read()
rows = json.loads(s[s.index('=') + 1:].strip().rstrip(';'))
def num(v):
    v = str(v).strip()
    return int(v) if v.isdigit() else 0


out = [{'r': num(x['r']), 'j': x['j'], 'g': num(x['g']), 'n': num(x['n']), 'q': x['q'],
        'tp': x.get('tp', ''), 'd': x.get('d', ''), 'dt': x.get('dt', '')}
       for x in rows if x.get('t') == '기출']
out.sort(key=lambda x: (-x['r'], x['j'], x['g'], x['n']))
p = os.path.join(here, 'site/data/gichul.js')
open(p, 'w', encoding='utf-8').write(
    'window.HUB_GICHUL=' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n')
print(f'기출 {len(out)}문제 → {os.path.relpath(p, vault)} ({os.path.getsize(p)//1024}KB)')

# ---- 단권화 690토픽 (이름·분야·중요도·기출 회차만)
s = open(os.path.join(vault, '9_시스템/허브/data/단권화.js'), encoding='utf-8').read()
rows = json.loads(s[s.index('=') + 1:].strip().rstrip(';'))
dk = []
for x in rows:
    if not x.get('d'):
        continue
    dk.append({'d': x['d'], 'tp': x.get('tp', ''), 'm': x['m'], 'x': x.get('x', ''),
               'g': [g.split()[0] for g in x.get('g', []) if g.endswith('정관')],
               'c': [g.split()[0] for g in x.get('g', []) if g.endswith('컴시응')],
               'id': [r['n'].split()[0] for r in x.get('r', []) if r.get('k') == '4기'],
               'f': x['f'] if x['f'].startswith(('1_공부/', '2_답안/', '3_기출/')) else ''})
p = os.path.join(here, 'site/data/dk.js')
open(p, 'w', encoding='utf-8').write(
    'window.HUB_DK=' + json.dumps(dk, ensure_ascii=False, separators=(',', ':')) + ';\n')
print(f'단권화 {len(dk)}토픽 → {os.path.relpath(p, vault)} ({os.path.getsize(p)//1024}KB)')
