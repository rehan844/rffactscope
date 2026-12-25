#!/usr/bin/env python3
"""Generate static per-article pages a/<id>.html (+ a/img/<id>.jpg) and
sitemap.xml from articles-data.json (lightweight index, 26 Dec 2026).
Fallbacks: old index.html archive-row parsing + photos-*.js chunks.
Article images: existing a/img/<id>.jpg is kept as-is (generator writes it
locally; parent uploads the single new jpg with each new article).

Why: articles on the homepage are hash fragments (#p-<id>), so Google can
only index 1 page. These static pages give every article its own crawlable
URL: https://rehan844.github.io/rffactscope/a/<id>.html

Run from repo root (GitHub Actions does this) or from the deploy folder:
    python3 tools/make-article-pages.py
Stdlib only. Output is deterministic (no timestamps), so re-running with
unchanged inputs produces byte-identical files and no commit.
Old #p-<id> deep links keep working via the homepage hash handler.
"""
import base64
import glob
import html as htmlmod
import json
import os
import re
import sys
from urllib.parse import quote

SITE = 'https://rehan844.github.io/rffactscope'

# Repo root = folder containing index.html. Prefer cwd, else parent of tools/.
_here = os.path.dirname(os.path.abspath(__file__))
ROOT = None
for cand in (os.getcwd(), os.path.dirname(_here), _here):
    if os.path.isfile(os.path.join(cand, 'index.html')):
        ROOT = cand
        break
if ROOT is None:
    sys.exit('index.html not found (cwd=%s, script=%s)' % (os.getcwd(), _here))

URDU_MONTHS = {
    'جنوری': 1, 'فروری': 2, 'مارچ': 3, 'اپریل': 4, 'مئی': 5, 'جون': 6,
    'جولائی': 7, 'اگست': 8, 'ستمبر': 9, 'اکتوبر': 10, 'نومبر': 11, 'دسمبر': 12,
}
URDU_DIGITS = str.maketrans('۰۱۲۳۴۵۶۷۸۹', '0123456789')


def esc(s):
    return htmlmod.escape(s or '', quote=True)


def parse_date_ur(text):
    """'25 دسمبر 2026' -> '2026-12-25'; 'دسمبر 2026' -> '2026-12-01'."""
    t = (text or '').translate(URDU_DIGITS)
    month = None
    for name, num in URDU_MONTHS.items():
        if name in t:
            month = num
            break
    nums = [int(n) for n in re.findall(r'\d+', t)]
    year = next((n for n in nums if n > 31), 2026)
    day = next((n for n in nums if 1 <= n <= 31), 1)
    if month is None:
        return '%04d-01-01' % year
    return '%04d-%02d-%02d' % (year, month, day)


def parse_articles(index_html):
    """Archive rows carry everything: cat, id, headline, cat label, date,
    hidden full body (.afull, starts with headline, ends 'Source: X'),
    figure caption (.afig), Facebook URL (.afb)."""
    pat = re.compile(
        r'<li class="arow" data-cat="([^"]+)" id="p-(\d+)">.*?'
        r'<a class="ahead" href="(?:#p-\d+|a/\d+\.html)">([^<]*)</a>'
        r'<span class="ameta"><span class="acat">([^<]*)</span>'
        r'<time>([^<]*)</time></span></span>'
        r'<span class="afull" hidden>(.*?)</span>'
        r'<span class="afig" hidden>(.*?)</span>'
        r'<span class="afb" hidden>(.*?)</span></li>',
        re.S)
    arts = []
    for cat, pid, head, cat_label, date, body, fig, fb in pat.findall(index_html):
        head = htmlmod.unescape(head).strip()
        body = htmlmod.unescape(body).strip()
        if body.startswith(head):
            body = body[len(head):].strip()
        source = ''
        m = re.search(r'\s*Source:\s*([^\n]+)\s*$', body)
        if m:
            source = m.group(1).strip()
            body = body[:m.start()].strip()
        paras = [p.strip() for p in re.split(r'\n+', body) if p.strip()]
        arts.append({
            'pid': pid, 'cat': cat, 'cat_label': htmlmod.unescape(cat_label).strip(),
            'headline': head, 'date': htmlmod.unescape(date).strip(),
            'iso': parse_date_ur(date), 'paras': paras, 'source': source,
            'fig': htmlmod.unescape(fig).strip(),
            'fb': htmlmod.unescape(fb).strip(),
            'url': '%s/a/%s.html' % (SITE, pid),
        })
    return arts


def parse_photos():
    """photos-*.js: window.__RF_PHOTOS assign {"p-<id>": "data:image/jpeg;base64,..."}"""
    photos = {}
    for path in sorted(glob.glob(os.path.join(ROOT, 'photos-*.js'))):
        text = open(path, encoding='utf-8').read()
        for pid, mime, b64 in re.findall(
                r'"p-(\d+)":\s*"data:image/(\w+);base64,([A-Za-z0-9+/=]+)"', text):
            photos[pid] = (mime, b64)
    return photos


def load_articles():
    """Primary: articles-data.json emitted by build-rf-site.py.
    Fallback: parse old heavy index.html archive rows."""
    data_path = os.path.join(ROOT, 'articles-data.json')
    if os.path.isfile(data_path):
        raw = json.load(open(data_path, encoding='utf-8'))
        arts = []
        for a in raw:
            body = (a.get('body') or '').strip()
            head = (a.get('headline') or '').strip()
            if body.startswith(head):
                body = body[len(head):].strip()
            source = (a.get('source') or '').strip()
            m = re.search(r'\s*Source:\s*([^\n]+)\s*$', body)
            if m:
                if not source:
                    source = m.group(1).strip()
                body = body[:m.start()].strip()
            arts.append({
                'pid': str(a['pid']), 'cat': a.get('cat', ''),
                'cat_label': a.get('cat_label', ''), 'headline': head,
                'date': a.get('date', ''), 'iso': parse_date_ur(a.get('date', '')),
                'paras': [p.strip() for p in re.split(r'\n+', body) if p.strip()],
                'source': source, 'fig': a.get('figcaption', ''),
                'fb': a.get('fb', ''),
                'url': '%s/a/%s.html' % (SITE, a['pid']),
            })
        if arts:
            return arts
    index_html = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    return parse_articles(index_html)


CSS = """
*{box-sizing:border-box}body{margin:0;background:#fff;color:#111;font-family:"Noto Naskh Arabic",system-ui,sans-serif}
a{color:inherit;text-decoration:none}img{max-width:100%;display:block}
.wrap{max-width:820px;margin:0 auto;padding:0 16px}
.masthead{border-bottom:3px solid #bb1919;text-align:center;padding:14px 16px 10px}
.masthead img{width:64px;height:64px;border-radius:50%;margin:0 auto 4px}
.masthead .name{font-family:Arial,sans-serif;font-weight:900;letter-spacing:2px;color:#bb1919;font-size:24px;direction:ltr}
.masthead .tag{color:#555;font-size:14px}
nav{background:#000;color:#fff;text-align:center;padding:9px 8px;font-size:15.5px;position:sticky;top:0;z-index:5}
nav a{margin:0 10px;white-space:nowrap}nav a:hover{color:#ff6b6b}
.cat{display:inline-block;background:#bb1919;color:#fff;padding:2px 12px;border-radius:3px;font-size:14.5px;margin:22px 0 6px}
h1{font-family:"Noto Nastaliq Urdu","Noto Naskh Arabic",serif;font-size:clamp(25px,5.4vw,36px);line-height:2.05;margin:4px 0 6px}
.meta{color:#666;font-size:15px;border-bottom:1px solid #e3e3e3;padding-bottom:12px;margin-bottom:14px}
figure{margin:0 0 6px}figure img{width:100%;aspect-ratio:16/9;object-fit:cover;background:#e8e8e8}
figcaption{color:#666;font-size:14px;padding:7px 2px 0;line-height:1.9}
.share{display:flex;gap:6px;margin:14px 0 4px;direction:ltr}
.share a{flex:1;text-align:center;color:#fff;font-family:Arial,sans-serif;font-weight:700;font-size:14.5px;padding:10px 4px;border-radius:3px}
.sh-wa{background:#25d366}.sh-fb{background:#1877f2}.sh-x{background:#000}.sh-in{background:#0a66c2}
.body{font-family:"Noto Nastaliq Urdu","Noto Naskh Arabic",serif;font-size:20px;line-height:2.1;text-align:justify}
.body p{margin:0 0 14px}.body a{color:#bb1919;word-break:break-all}
.actions{margin:22px 0;display:flex;gap:10px;flex-wrap:wrap}
.actions a{border:1.5px solid #bb1919;color:#bb1919;font-weight:700;padding:8px 16px;border-radius:3px}
.rel h2{font-family:"Noto Nastaliq Urdu",serif;font-size:23px;border-bottom:3px solid #bb1919;padding-bottom:4px}
.rel-card{display:block;margin:0 0 26px}.rel-card img{width:100%;aspect-ratio:16/9;object-fit:cover;background:#e8e8e8}
.rel-card .d{color:#666;font-size:14px;margin-top:8px}
.rel-card .t{font-family:"Noto Nastaliq Urdu",serif;font-size:clamp(19px,4.4vw,25px);line-height:2;color:#bb1919}
footer{background:#111;color:#ddd;text-align:center;padding:26px 16px;margin-top:34px;font-size:15px;line-height:2}
footer a{color:#fff;font-weight:700}
""".strip()


def linkify(escaped_text):
    return re.sub(r'(https?://[^\s<]+)',
                  r'<a href="\1" target="_blank" rel="noopener">\1</a>',
                  escaped_text)


def article_page(a, related, has_img):
    img_url = '%s/a/img/%s.jpg' % (SITE, a['pid']) if has_img else SITE + '/logo.png'
    desc_src = a['paras'][0] if a['paras'] else a['headline']
    desc = re.sub(r'\s+', ' ', desc_src)[:200].strip()
    share_txt = quote(a['headline'])
    share_url = quote(a['url'], safe='')
    ld = {
        '@context': 'https://schema.org',
        '@type': 'NewsArticle',
        'headline': a['headline'],
        'description': desc,
        'image': [img_url],
        'datePublished': a['iso'],
        'dateModified': a['iso'],
        'inLanguage': 'ur',
        'mainEntityOfPage': {'@type': 'WebPage', '@id': a['url']},
        'author': {'@type': 'Organization', 'name': 'RF Factscope',
                   'url': SITE + '/'},
        'publisher': {'@type': 'Organization', 'name': 'RF Factscope',
                      'logo': {'@type': 'ImageObject',
                               'url': SITE + '/logo.png'}},
    }
    body_html = '\n'.join('<p>%s</p>' % linkify(esc(p)) for p in a['paras'])
    rel_html = ''
    if related:
        cards = []
        for r in related:
            rimg = ('<img loading="lazy" src="img/%s.jpg" alt="%s">'
                    % (r['pid'], esc(r['headline']))) if r['has_img'] else ''
            cards.append(
                '<a class="rel-card" href="%s.html">%s'
                '<div class="d">%s — %s</div><div class="t">%s</div></a>'
                % (r['pid'], rimg, esc(r['cat_label']), esc(r['date']),
                   esc(r['headline'])))
        rel_html = ('<section class="rel"><h2>متعلقہ خبریں</h2>%s</section>'
                    % '\n'.join(cards))
    fig_html = ''
    if has_img:
        cap = ('<figcaption>%s</figcaption>' % esc(a['fig'])) if a['fig'] else ''
        fig_html = ('<figure><img src="img/%s.jpg" alt="%s">%s</figure>'
                    % (a['pid'], esc(a['headline']), cap))
    meta_bits = [esc(a['date'])]
    if a['source']:
        meta_bits.append('Source: ' + esc(a['source']))
    fb_btn = ('<a href="%s" target="_blank" rel="noopener">'
              'Facebook پر اصل پوسٹ دیکھیں</a>' % esc(a['fb'])) if a['fb'] else ''
    return """<!doctype html>
<html lang="ur" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{head} | RF Factscope</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="{url}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="RF Factscope">
<meta property="og:title" content="{head}">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{img_url}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{head}">
<meta name="twitter:description" content="{desc}">
<meta name="twitter:image" content="{img_url}">
<link rel="icon" type="image/png" sizes="512x512" href="../logo.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Noto+Naskh+Arabic:wght@400;600;700&amp;family=Noto+Nastaliq+Urdu:wght@400;700&amp;display=swap" rel="stylesheet">
<script type="application/ld+json">{ld}</script>
<style>{css}</style>
</head>
<body>
<header class="masthead">
<a href="../"><img src="../logo.png" alt="RF Factscope"><div class="name">RF FACTSCOPE</div></a>
<div class="tag">تاریخ، حقائق اور دنیا بھر کے واقعات — آسان اردو میں</div>
</header>
<nav>
<a href="../">تازہ ترین</a><a href="../archive.html">تمام خبریں</a><a href="https://www.facebook.com/Raufkipari" target="_blank" rel="noopener">Facebook</a>
</nav>
<main class="wrap">
<span class="cat">{cat_label}</span>
<h1>{head}</h1>
<div class="meta">{meta}</div>
{fig}
<div class="share" aria-label="خبر شیئر کریں">
<a class="sh-wa" target="_blank" rel="noopener" href="https://wa.me/?text={share_txt}%20{share_url}">WhatsApp</a>
<a class="sh-fb" target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u={share_url}">Facebook</a>
<a class="sh-x" target="_blank" rel="noopener" href="https://twitter.com/intent/tweet?text={share_txt}&amp;url={share_url}">X</a>
<a class="sh-in" target="_blank" rel="noopener" href="https://www.linkedin.com/sharing/share-offsite/?url={share_url}">LinkedIn</a>
</div>
<div class="body">
{body}
</div>
<p class="actions">{fb_btn}<a href="../archive.html">← تمام خبریں</a></p>
{related}
</main>
<footer>
<a href="../">RF Factscope</a> — تاریخ، حقائق اور دنیا بھر کے واقعات، آسان اردو میں<br>
<a href="https://www.facebook.com/Raufkipari" target="_blank" rel="noopener">Facebook پیج</a>
</footer>
</body>
</html>
""".format(head=esc(a['headline']), desc=esc(desc), url=a['url'],
           img_url=img_url, ld=json.dumps(ld, ensure_ascii=False),
           css=CSS, cat_label=esc(a['cat_label']),
           meta=' — '.join(meta_bits), fig=fig_html,
           share_txt=share_txt, share_url=share_url, body=body_html,
           fb_btn=fb_btn, related=rel_html)


def write_if_changed(path, data_bytes):
    if os.path.isfile(path):
        with open(path, 'rb') as f:
            if f.read() == data_bytes:
                return False
    with open(path, 'wb') as f:
        f.write(data_bytes)
    return True


def main():
    arts = load_articles()
    if not arts:
        sys.exit('no articles loaded — articles-data.json/index structure changed?')
    photos = parse_photos()

    a_dir = os.path.join(ROOT, 'a')
    img_dir = os.path.join(a_dir, 'img')
    os.makedirs(img_dir, exist_ok=True)

    for a in arts:
        a['has_img'] = (os.path.isfile(os.path.join(img_dir, a['pid'] + '.jpg'))
                        or a['pid'] in photos)

    changed = 0
    for i, a in enumerate(arts):
        img_path = os.path.join(img_dir, a['pid'] + '.jpg')
        if a['pid'] in photos and not os.path.isfile(img_path):
            mime, b64 = photos[a['pid']]
            if write_if_changed(img_path, base64.b64decode(b64)):
                changed += 1
        same_cat = [r for r in arts[i + 1:] + arts[:i]
                    if r['cat'] == a['cat'] and r['pid'] != a['pid']]
        related = same_cat[:3]
        page = article_page(a, related, a['has_img'])
        if write_if_changed(os.path.join(a_dir, a['pid'] + '.html'),
                            page.encode('utf-8')):
            changed += 1

    # Remove stale pages/images for articles no longer on the homepage.
    keep_pages = {a['pid'] + '.html' for a in arts}
    keep_imgs = {a['pid'] + '.jpg' for a in arts if a['has_img']}
    for name in os.listdir(a_dir):
        if name.endswith('.html') and name not in keep_pages:
            os.remove(os.path.join(a_dir, name)); changed += 1
    for name in os.listdir(img_dir):
        if name not in keep_imgs:
            os.remove(os.path.join(img_dir, name)); changed += 1

    # Sitemap: homepage + every article page (hash URLs dropped — Google
    # ignores fragments; a/ pages are the indexable URLs now).
    latest = max(a['iso'] for a in arts)
    lines = ['<?xml version="1.0" encoding="UTF-8"?>',
             '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
             '  <url><loc>%s/</loc><lastmod>%s</lastmod>'
             '<changefreq>daily</changefreq><priority>1.0</priority></url>'
             % (SITE, latest),
             '  <url><loc>%s/archive.html</loc><lastmod>%s</lastmod>'
             '<changefreq>daily</changefreq><priority>0.9</priority></url>'
             % (SITE, latest)]
    for a in arts:
        lines.append('  <url><loc>%s</loc><lastmod>%s</lastmod>'
                     '<changefreq>monthly</changefreq><priority>0.8</priority></url>'
                     % (a['url'], a['iso']))
    lines.append('</urlset>')
    if write_if_changed(os.path.join(ROOT, 'sitemap.xml'),
                        ('\n'.join(lines) + '\n').encode('utf-8')):
        changed += 1

    print('articles:', len(arts),
          '| with image:', sum(1 for a in arts if a['has_img']),
          '| sitemap urls:', len(arts) + 2,
          '| files changed:', changed)


if __name__ == '__main__':
    main()
