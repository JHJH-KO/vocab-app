"""data/*.txt -> www/words.js (검사 포함). 사용: python3 scripts/build_words.py"""
import glob, re, sys, os
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
lines, ids, err = [], set(), []
# 새 파일은 맨 뒤에 붙여야 코스 레슨 구성이 밀리지 않음
LAST = ['abroad', 'toeic']
key = lambda f: (LAST.index(os.path.basename(f)[:-4]) + 1 if os.path.basename(f)[:-4] in LAST else 0, f)
for f in sorted(glob.glob(f'{root}/data/*.txt'), key=key):
    for n, l in enumerate(open(f, encoding='utf-8'), 1):
        l = l.strip()
        if not l: continue
        p = l.split('|'); where = f'{os.path.basename(f)}:{n}'
        if len(p) not in (6, 7, 8): err.append(f'{where} 필드 {len(p)}개'); continue
        lv, word, ans, mean, ko, en = p[:6]
        if word in ids: err.append(f'{where} 중복 {word}')
        ids.add(word)
        if en.count('___') != 1: err.append(f'{where} 빈칸 {en.count("___")}개')
        if len(re.findall(r'\[[^\]]+\]', ko)) != 1: err.append(f'{where} 한국어 강조 오류')
        if re.search(r'___[a-z]', en): err.append(f'{where} 빈칸 뒤 글자 붙음')
        if re.match(r'^(["“]?)___', en) and ans[0].islower(): err.append(f'{where} 문장 시작인데 소문자')
        if '`' in l or '${' in l: err.append(f'{where} 금지 문자')
        lines.append(l)
if err: print('\n'.join(err)); sys.exit(1)
open(f'{root}/www/words.js', 'w', encoding='utf-8').write('window.WORDS_RAW = `\n' + '\n'.join(lines) + '\n`;\n')
from collections import Counter
print(len(lines), '개', dict(sorted(Counter(int(l.split('|')[0]) for l in lines).items())))
