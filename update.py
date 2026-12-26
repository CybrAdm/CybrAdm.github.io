"""Reads Adam's public GitHub profile page and rewrites activity.js. Run it once a day: python update.py"""
import datetime as dt, html, json, pathlib, re, urllib.request

DART = {'Simple-Quiz-Flutter', 'Coffee-Shop-Flutter'}  # GitHub counts Flutter's Windows files and says C++
USER, OUT = 'CybrAdm', pathlib.Path(__file__).with_name('activity.js')
MONTHS = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split()


def get(url):
    head = {'User-Agent': 'Mozilla/5.0', 'X-Requested-With': 'XMLHttpRequest'}
    with urllib.request.urlopen(urllib.request.Request(url, headers=head), timeout=30) as r:
        return r.read().decode()


def days():
    page = get(f'https://github.com/users/{USER}/contributions')
    date = {i: d for d, i in re.findall(r'data-date="([\d-]+)" id="([\w-]+)"', page)}
    out = {date[i]: int(n.replace(',', '')) if n != 'No' else 0
           for i, n in re.findall(r'for="(contribution-day[\w-]+)"[^>]*>\s*(No|[\d,]+) contribution', page)}
    if len(out) < 360:
        raise SystemExit('GitHub changed its page, activity.js was left as it was')
    return [out[d] for d in sorted(out)], min(out)


def month(y, m):
    last = (dt.date(y + m // 12, m % 12 + 1, 1) - dt.timedelta(1)).isoformat()
    page = get(f'https://github.com/{USER}?action=show&controller=profiles&tab=contributions&user_id={USER}&from={y}-{m:02}-01&to={last}')
    item = {'y': y, 'm': m}
    for block in page.split('class="TimelineItem-body">')[1:]:
        text = ' '.join(html.unescape(re.sub(r'<svg.*?</svg>|<[^>]+>', ' ', block, flags=re.S)).split())
        if re.match(r'Created \d+ commits? in', text):
            item['commits'] = {n: int(k) for n, k in re.findall(rf'href="/{USER}/([^/"]+)/commits\?[^>]*>\s*(\d+) commit', block)}
        elif re.match(r'Created \d+ repositor', text):
            item['repos'] = [[n, 'Dart' if n in DART else (re.search(r'programmingLanguage">([^<]+)', rest) or ['', ''])[1], int(re.search(rf'{MONTHS[m - 1]} (\d+)', rest)[1])]
                             for n, rest in re.findall(rf'<a[^>]*href="/{USER}/([^/"]+)"(.*?)</li>', block, re.S)]
        elif re.match(r'Opened \d+ pull request', text):
            item['prs'] = [[n, int(k)] for n, k in re.findall(rf'{USER}/([\w.-]+) (\d+) merged', text)]
        elif first := re.match(rf'Opened their first pull request on GitHub in {USER}/([\w.-]+)', text):
            item['prs'] = [[first[1], 0]]  # GitHub does not say here whether it was merged
    return item


contrib, first = days()
now, feed = dt.date.today(), []
for back in range(12):
    y, m = divmod(now.year * 12 + now.month - 1 - back, 12)
    item = month(y, m + 1)
    if len(item) == 2 and feed and feed[-1].get('quiet') and feed[-1]['y'] == y:
        feed[-1]['to'] = m + 1  # quiet months in a row share one line
    else:
        feed.append(item | ({'quiet': 1} if len(item) == 2 else {}))
while feed and feed[-1].get('quiet'):
    feed.pop()

rows = ',\n'.join('  ' + json.dumps(x, ensure_ascii=False) for x in feed)
OUT.write_text(f'''// Written by update.py from github.com/{USER}. Do not edit by hand.
const UPDATED = '{now}', CONTRIB_FROM = '{first}';
const CONTRIB = {json.dumps(contrib, separators=(',', ':'))};
const ACTIVITY = [
{rows}
];
''', encoding='utf-8', newline='\n')
print(sum(contrib), 'contributions since', first)
