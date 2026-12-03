#!/usr/bin/env python3
"""Generate product landing pages + port legacy legal/support subpages (URL-preserving) into Astro."""
import os, re, glob, json

SITE = "/Users/nickwhite/Projects/whiteforge-site"
PAGES = os.path.join(SITE, "src/pages")
LEGACY_DIRS = ["caliber","chessshorts","cleared","docsanitizer","horocalc","imagesanitizer",
               "mailsearch","mailsearchmac","opening-research-studio","pdfredaction","pdfsanitizer",
               "tg","tgtimer"]
SKIP_LANDING = {"opening-research-studio"}  # has a dedicated hand-built page

def esc(s):  # for JS template literal
    return s.replace("\\","\\\\").replace("`","\\`").replace("${","\\${")

def extract(path):
    html = open(path, encoding="utf-8", errors="ignore").read()
    t = re.search(r"<title>(.*?)</title>", html, re.S)
    title = (t.group(1) if t else "").replace("&mdash;","—").strip()
    title = re.sub(r"\s*—\s*Whiteforge.*$","",title).strip()
    d = re.search(r'name="description"\s+content="(.*?)"', html, re.S)
    desc = (d.group(1) if d else "").strip()
    m = re.search(r"<main[^>]*>(.*?)</main>", html, re.S)
    if m: content = m.group(1)
    else:
        m = re.search(r"</header>(.*?)<footer", html, re.S)
        content = m.group(1) if m else ""
    return title, desc, content.strip()

# ---- find legacy subpages ----
legal = {}   # slug -> set of subpages present
subpages = []  # (route, title, desc, content, depth)
for sub in ["privacy","support","terms"]:
    for f in glob.glob(f"{SITE}/*/{sub}/index.html"):
        slug = f.split("/")[-3]
        legal.setdefault(slug, set()).add(sub)
        title, desc, content = extract(f)
        subpages.append((f"{slug}/{sub}", title, desc, content, 2))
# top-level privacy + terms
for sub in ["privacy","terms"]:
    f = f"{SITE}/{sub}/index.html"
    if os.path.exists(f):
        title, desc, content = extract(f)
        subpages.append((sub, title, desc, content, 1))

# ---- write ported legal/support pages ----
for route, title, desc, content, depth in subpages:
    up = "../" * depth
    out = os.path.join(PAGES, route + ".astro")
    os.makedirs(os.path.dirname(out), exist_ok=True)
    body = (f"---\nimport BaseLayout from '{up}layouts/BaseLayout.astro';\n"
            f"const html = `{esc(content)}`;\n---\n"
            f'<BaseLayout title={json.dumps(title)} description={json.dumps(desc)} path="/{route}/">\n'
            f'  <section class="legal"><div class="wrap wrap--narrow prose" set:html={{html}}></div></section>\n'
            f'</BaseLayout>\n')
    open(out,"w").write(body)

# ---- write product landing pages ----
prods = re.findall(r"slug:\s*'([^']+)'", open(f"{SITE}/src/data/products.js").read())
landing_count = 0
for slug in prods:
    if slug in SKIP_LANDING: continue
    legal_arr = sorted(legal.get(slug, []))
    out = os.path.join(PAGES, slug, "index.astro")
    os.makedirs(os.path.dirname(out), exist_ok=True)
    body = ("---\n"
            "import ProductPage from '../../layouts/ProductPage.astro';\n"
            "import { products } from '../../data/products.js';\n"
            f"const product = products.find((p) => p.slug === {json.dumps(slug)});\n"
            f"const legal = {json.dumps(legal_arr)};\n---\n"
            "<ProductPage product={product} legal={legal} />\n")
    open(out,"w").write(body)
    landing_count += 1

print(f"ported {len(subpages)} legal/support pages; generated {landing_count} product landings")
print("legal map:", {k: sorted(v) for k,v in sorted(legal.items())})
