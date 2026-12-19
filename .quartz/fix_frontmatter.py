#!/usr/bin/env python3
"""사이트 빌드 전에만 도는 보정 스크립트 (GitHub Actions 안에서 실행, 볼트 원본은 안 바뀜).

옵시디언은 읽지만 YAML 문법으로는 틀린 머리말(frontmatter) 값
 - 값 안에 ': ' 나 ' #' 이 있는 경우   예) 출처: 예상 (근거: 판서)
 - 템플릿 문법으로 시작하는 경우        예) 날짜: {{date:YYYY-MM-DD}}
을 큰따옴표로 감싸서 Quartz 가 읽을 수 있게 한다.
사용: python3 .quartz/fix_frontmatter.py <폴더>
"""
import os
import re
import sys

LINE = re.compile(r'^([^\s#\-:"\'][^:]*):[ \t]+(.+?)[ \t]*$')
SAFE_START = ('"', "'", '[', '|', '>')


def needs_quote(v: str) -> bool:
    if v.startswith('{{'):
        return True
    if v.startswith(SAFE_START) or (v.startswith('{') and v.endswith('}')):
        return False
    return (': ' in v or ' #' in v or v.endswith(':')
            or v[0] in '@`%&*!?{}' or v.startswith('- '))


def fix(text: str):
    m = re.match(r'^---\r?\n(.*?\r?\n)---[ \t]*(\r?\n|$)', text, re.S)
    if not m:
        return None
    out, changed = [], False
    for line in m.group(1).splitlines(keepends=True):
        body = line.rstrip('\r\n')
        mm = LINE.match(body)
        if mm and needs_quote(mm.group(2)):
            val = mm.group(2).replace('\\', '\\\\').replace('"', '\\"')
            out.append(f'{mm.group(1)}: "{val}"' + line[len(body):])
            changed = True
        else:
            out.append(line)
    if not changed:
        return None
    return text[:m.start(1)] + ''.join(out) + text[m.end(1):]


def main(root: str) -> None:
    n = 0
    for d, dirs, files in os.walk(root):
        dirs[:] = [x for x in dirs if x not in ('.git', 'node_modules')]
        for f in files:
            if not f.endswith('.md'):
                continue
            p = os.path.join(d, f)
            with open(p, encoding='utf-8', errors='replace') as fh:
                src = fh.read()
            new = fix(src)
            if new is not None:
                with open(p, 'w', encoding='utf-8') as fh:
                    fh.write(new)
                n += 1
                print('보정:', os.path.relpath(p, root))
    print(f'머리말 보정 {n}개')


if __name__ == '__main__':
    main(sys.argv[1] if len(sys.argv) > 1 else '.')
