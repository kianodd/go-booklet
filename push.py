#!/usr/bin/env python3
"""انتشار سریالی go-booklet روی GitHub Pages با PAT helper + تأیید SHA.
الگو: ~/workspace/go-learn/push.py — آپلود سریالی، مقایسه SHA قبل از آپلود،
فعال‌سازی Pages، و پول کردن version.json لایو تا نسخه جدید دیده شود.
"""
import base64, hashlib, json, os, subprocess, sys, time, urllib.request

GH = os.path.expanduser('~/workspace/custom-connectors/custom.github-pat/bin/gh.py')
REPO = 'kianodd/go-booklet'
ROOT = os.path.dirname(os.path.abspath(__file__))
FILES = ['index.html', 'README.md', 'version.json', 'styles.css', 'app.js', 'impose.js',
         'booklet-data.js', 'manifest.webmanifest', 'sw.js',
         'tests/smoke.test.js', 'tests/overflow.html', 'tools/generate-data.js',
         'tools/generate-tips-data.js', 'tools/merge-tips.js',
         'tools/tips-source.js', 'push.py',
         'fonts/Vazirmatn-Regular.woff2', 'fonts/Vazirmatn-Medium.woff2', 'fonts/Vazirmatn-Bold.woff2',
         'icons/icon-192.png', 'icons/icon-512.png']


def gh(method, path, body=None):
    args = ['python3', GH, method, path]
    if body is not None:
        tmp = '/tmp/gb-body.json'
        with open(tmp, 'w', encoding='utf-8') as f:
            json.dump(body, f)
        args.append('@' + tmp)
    out = subprocess.run(args, capture_output=True, text=True, timeout=120)
    return json.loads(out.stdout)


def git_blob_sha(data: bytes) -> str:
    return hashlib.sha1(b'blob ' + str(len(data)).encode() + b'\0' + data).hexdigest()


# ۱) اگر ریپو نیست، بساز
repo = gh('GET', f'/repos/{REPO}')
if repo.get('status') == 404:
    print('Repo not found — creating kianodd/go-booklet ...')
    r = gh('POST', '/user/repos', {'name': 'go-booklet',
        'description': 'کتابچه آموزش گو — از ۴۸۰ درس گولنگ، کتابچه A6 دورو برای چاپ و برش',
        'public': True, 'has_issues': False, 'has_wiki': False})
    print('create repo:', r.get('status'), r.get('message'))
    if r.get('status') != 201:
        sys.exit(1)
    time.sleep(3)
elif repo.get('status') != 200:
    print('FAIL repo check:', repo); sys.exit(1)
else:
    print('Repo exists:', repo.get('result', {}).get('full_name'))

# ۲) لیست SHA لوکال
expected = {}
for rel in FILES:
    data = open(os.path.join(ROOT, rel), 'rb').read()
    expected[rel] = git_blob_sha(data)
with open(os.path.join(ROOT, 'expected-sha.json'), 'w', encoding='utf-8') as f:
    json.dump(expected, f, ensure_ascii=False, indent=1, sort_keys=True)
print(f'Local file list: {len(expected)} files')

# ۳) آپلود سریالی — SHA همه فایل‌ها با یک درخواست Trees API
tree = gh('GET', f'/repos/{REPO}/git/trees/main?recursive=1')
remote_shas = {}
if tree.get('status') == 200:
    for item in (tree.get('result') or {}).get('tree') or []:
        if item.get('type') == 'blob':
            remote_shas[item.get('path')] = item.get('sha')
    print(f'Remote tree: {len(remote_shas)} blobs (one Trees call)')
else:
    print('WARN: trees API failed, falling back to per-file checks')
for rel in FILES:
    path = os.path.join(ROOT, rel)
    data = open(path, 'rb').read()
    local_sha = expected[rel]
    remote_sha = remote_shas.get(rel)
    if remote_sha is None and not remote_shas:
        cur = gh('GET', f'/repos/{REPO}/contents/{rel}')
        remote_sha = (cur.get('result') or {}).get('sha') if cur.get('status') == 200 else None
    if remote_sha == local_sha:
        print(f'SKIP (same SHA) {rel}'); continue
    body = {'message': f'go-booklet: {rel}', 'content': base64.b64encode(data).decode()}
    if remote_sha:
        body['sha'] = remote_sha
    res = gh('PUT', f'/repos/{REPO}/contents/{rel}', body)
    new_sha = ((res.get('result') or {}).get('content') or {}).get('sha')
    ok = res.get('status') in (200, 201) and new_sha == local_sha
    print(('OK  ' if ok else 'FAIL') + f' {rel} status={res.get("status")} sha_match={new_sha == local_sha}')
    if not ok:
        print(res.get('message')); sys.exit(1)

# ۴) فعال‌سازی GitHub Pages
pages = gh('GET', f'/repos/{REPO}/pages')
if pages.get('status') != 200:
    r = gh('POST', f'/repos/{REPO}/pages', {'source': {'branch': 'main', 'path': '/'}})
    print('Pages enable:', r.get('status'), r.get('message'))
else:
    print('Pages already enabled:', (pages.get('result') or {}).get('html_url'))

# ۵) پول کردن version.json لایو
target = json.load(open(os.path.join(ROOT, 'version.json'), encoding='utf-8'))['version']
print('Polling live version.json ...')
ok_deploy = False
for attempt in range(18):
    try:
        live = json.load(urllib.request.urlopen('https://kianodd.github.io/go-booklet/version.json', timeout=15))
        print(f'  attempt {attempt+1}: live version={live.get("version")}')
        if str(live.get('version')) == str(target):
            ok_deploy = True; break
    except Exception as e:
        print(f'  attempt {attempt+1}: live not reachable yet ({e})')
    time.sleep(10)
print('Pages deploy success:', ok_deploy)
if not ok_deploy:
    print('WARN: deploy status not confirmed in time — run tools/verify-live.py later')
print('DONE')
