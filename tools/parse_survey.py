"""Regenerate data/survey.js from the survey markdown.

Usage (from beadweb/):
    python3 tools/parse_survey.py [path/to/bead_survey.md] [data/survey.js]

Abstracts live separately in data/abstracts.js and are not touched by this script.
"""
import re, json, sys
SRC = sys.argv[1] if len(sys.argv) > 1 else '../startup/survey/bead_survey.md'
OUT = sys.argv[2] if len(sys.argv) > 2 else 'data/survey.js'
src = open(SRC, encoding='utf-8').read()
src = src.replace('\\.', '.').replace('\\#','#').replace('\\=','=').replace('\\&','&').replace('\\_','_')
# tools
tools = []
for m in re.finditer(r'^\**(\d+)\.\s*([^:\[]+?):?\s*\[([^\]]+)\]\(([^)]+)\)\s*[(（]([^)）]*)[)）]', src, re.M):
    tools.append(dict(n=int(m[1]), name=m[2].strip(' *'), url=m[4], kind=m[5].strip()))
# extra beadmachine git link
lines = src.split('\n')
head_re = re.compile(r'^(?:###\s*)?\*\*(\d+)\.\s*(.+?)（([SAB])）\*\*\s*$')
starts = [(i, head_re.match(l)) for i, l in enumerate(lines) if head_re.match(l)]
papers = []
for k, (i, m) in enumerate(starts):
    end = starts[k+1][0] if k+1 < len(starts) else len(lines)
    block = lines[i+1:end]
    f = {}
    for l in block:
        c = re.match(r'^\|\s*([^|]+?)\s*\|\s*(.+?)\s*\|\s*$', l)
        if c and c[1] not in ('字段', ':----'):
            f[c[1]] = c[2]
    links = [dict(label=a, url=b) for a, b in re.findall(r'\[([^\]]+)\]\(([^)]+)\)', f.get('链接', ''))]
    val = f.get('参考价值与区别', '')
    vm = re.search(r'\*\*参考价值\*\*[:：]\s*(.*?)\s*\*\*区别\*\*[:：]\s*(.*)', val)
    value, diff = (vm[1], vm[2]) if vm else (val, '')
    name = f.get('名称', m[2])
    nm = re.match(r'(.+?)（(.+)）$', name)
    title, authors = (nm[1], nm[2]) if nm else (name, '')
    text = ' '.join(f.values())
    stages = sorted(set(re.findall(r'Stage\s*([0-3])', text)))
    if re.search(r'准备阶段|preparation', text, re.I) and '0' not in stages: stages = ['0'] + stages
    yr = re.findall(r'(19|20)\d\d', f.get('年份',''))
    years = [int(y) for y in re.findall(r'(?:19|20)\d\d', f.get('年份',''))]
    papers.append(dict(id=int(m[1]), short=m[2].strip(), tier=m[3], title=title.strip(), authors=authors.strip(),
        links=links, year=max(years) if years else None, yearText=f.get('年份',''), venue=f.get('期刊/会议',''),
        input=f.get('Input',''), task=f.get('Task',''), value=value.strip(), diff=diff.strip(), stages=stages))
# overview table: short relation
for m in re.finditer(r'^\|\s*(\d+)\s*\|\s*(.+?)\s*\|\s*(.+?)\s*\|\s*(.+?)\s*\|\s*([SAB])\s*\|\s*(.+?)\s*\|', src, re.M):
    for p in papers:
        if p['id'] == int(m[1]): p['venueShort'] = m[4]; p['gist'] = m[6]; p['short'] = m[2]
cats = {'gen': [1,3,15,16,17,18,19,20,21], 'design': [2,4,6,8,9,10,11,12,13,24,26],
        'process': [5,7,14,27,28,29,30], 'algo': [22,23,25], 'calib': [31,32,33,34,35,36,37,38]}
dflt={'gen':'1','design':'2','algo':'2','process':'3','calib':'3'}
for p in papers:
    p['cats'] = [c for c, ids in cats.items() if p['id'] in ids]
    if not p['stages']: p['stages']=sorted({dflt[c] for c in p['cats']}); p['stageGuess']=True
summ = re.search(r'\*\*小结 / Summary\*\*\s*\n+(.+)', src)
out = dict(tools=tools, papers=papers, summary=summ[1].strip() if summ else '')
print(len(tools), len(papers), [ (p['id'], p['stages'], p['cats']) for p in papers if not p['cats'] or not p.get('gist')], file=sys.stderr)
open(OUT, 'w', encoding='utf-8').write('window.SURVEY = ' + json.dumps(out, ensure_ascii=False, indent=1) + ';\n')
