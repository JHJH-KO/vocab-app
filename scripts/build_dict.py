"""공개 사전 -> www/dict.js (영어 -> 한국어 뜻 목록)
출처: 국립국어원 한국어기초사전(CC BY-SA 2.0 KR), kengdic(MPL 2.0)
사용: python3 scripts/build_dict.py <krdict xml 폴더> <kengdic.tsv>"""
import sys, glob, re, json, os, csv
from lxml import etree as ET
from collections import defaultdict
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LV = {'초급': 0, '중급': 1, '고급': 2}
cand = defaultdict(dict)  # en -> {ko: score}
def add(en, ko, sc):
    en = en.strip().lower()
    en = re.sub(r'^(to|a|an|the) ', '', en)
    en = re.sub(r'\s*\(.*?\)\s*', ' ', en).strip()
    if not re.fullmatch(r"[a-z][a-z' -]{0,30}", en) or len(en.split()) > 3: return
    ko = ko.strip()
    if not ko or len(ko) > 12: return
    if sc < cand[en].get(ko, 99): cand[en][ko] = sc
for f in sorted(glob.glob(sys.argv[1] + '/*.xml')):
    for _, e in ET.iterparse(f, tag="LexicalEntry", recover=True):
        if e.tag != 'LexicalEntry': continue
        g = {x.get('att'): x.get('val') for x in e.findall('feat')}
        lem = e.find('Lemma/feat[@att="writtenForm"]')
        if lem is None or g.get('lexicalUnit') not in ('단어', None): e.clear(); continue
        ko = re.sub(r'\d+$', '', lem.get('val')); base = LV.get(g.get('vocabularyLevel'), 3)
        for si, s in enumerate(e.findall('Sense')):
            for q in s.findall('Equivalent'):
                d = {x.get('att'): x.get('val') for x in q.findall('feat')}
                if d.get('language') != '영어' or not d.get('lemma'): continue
                parts = re.split(r'[;,]', d['lemma'])
                for pi, p in enumerate(parts):
                    add(p, ko, base * 10 + si * 2 + pi + (0 if len(parts) == 1 else 1))
        e.clear()
nikl = set(cand)
for r in csv.DictReader(open(sys.argv[2], encoding='utf-8'), delimiter='\t'):
    for p in re.split(r'[;,/]', r['gloss'] or ''):
        e2 = re.sub(r'^(to|a|an|the) ', '', p.strip().lower())
        if e2 not in nikl: add(p, r['surface'] or '', 60)
out = {en: [k for k, _ in sorted(v.items(), key=lambda x: (x[1], len(x[0])))[:4]] for en, v in cand.items()}
common = sorted(en for en, v in cand.items() if min(v.values()) < 20 and ' ' not in en)
js = 'window.DICT=' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\nwindow.DICT_COMMON=' + json.dumps(' '.join(common)) + ';\n'
open(f'{root}/www/dict.js', 'w', encoding='utf-8').write(js)
print(len(out), 'entries', len(common), 'common', len(js) // 1024, 'KB')
for w in ['hot', 'heat', 'run', 'book', 'apple', 'rent', 'hospital', 'landlord', 'commute', 'figure out', 'lease']:
    print(w, out.get(w))
