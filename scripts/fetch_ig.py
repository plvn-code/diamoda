import json, sys, os, urllib.request, concurrent.futures as cf
root = sys.argv[1]
d = json.load(open(os.path.join(root, 'research/ig.json')))
out = os.path.join(root, 'research/raw'); os.makedirs(out, exist_ok=True)
jobs = []
for p in d:
    if p['car']:
        for i, m in enumerate(p['car']):
            if m['img']: jobs.append((m['img'], f"{p['code']}_{i}{'v' if m['video'] else ''}.jpg"))
    elif p['img']:
        jobs.append((p['img'], f"{p['code']}_c.jpg"))
hl = json.loads(open(os.path.join(root, 'research/hl_raw.json')).read())
if isinstance(hl, str): hl = json.loads(hl)
json.dump(hl, open(os.path.join(root, 'research/hl.json'), 'w'), ensure_ascii=False)
for h in hl:
    jobs.append((h['img'], f"hl_{h['hl'].replace(' ','')}_{h['t']}_{h['pk']}{'v' if h['video'] else ''}.jpg"))
def get(j):
    u, n = j; fp = os.path.join(out, n)
    if os.path.exists(fp): return 0
    try:
        b = urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0'}), timeout=30).read(); open(fp, 'wb').write(b); return 1
    except Exception as e:
        print('fail', n, e); return 0
with cf.ThreadPoolExecutor(10) as ex: print(sum(ex.map(get, jobs)), 'of', len(jobs))
