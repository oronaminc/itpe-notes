#!/usr/bin/env python3
"""로컬 허브 데이터(9_시스템/허브/data/기출.js)에서 공개 가능한 기출문제만 뽑아
.quartz/site/data/gichul.js 로 저장한다. (학원 모의·FR 문제와 자료 경로는 넣지 않음)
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
