# data.js badalne ke baad chalao: python build.py
import re, pathlib
data = pathlib.Path("assets/data.js").read_text()
slug = lambda s: re.sub("[^a-z]+", "-", s.lower())
rooms = "living-room bedroom bathroom balcony kitchen dining-room study-room kids-room entrance office".split()
cats = re.findall(r'"([^"]+)"', re.search(r"const CATS=\[(.*?)\];", data).group(1))
ids = re.findall(r'^\["([a-z0-9-]+)",', data, re.M)
pages = [("", "home", "")] + [(p, p, "") for p in "shop explore about contact wishlist cart account".split()]
pages += [(f"rooms/{r}", "room", r) for r in rooms] + [(f"categories/{slug(c)}", "category", slug(c)) for c in cats]
pages += [(f"products/{i}", "product", i) for i in ids]
for path, page, arg in pages:
    d = pathlib.Path(path or "."); d.mkdir(parents=True, exist_ok=True)
    title = (arg or page).replace("-", " ").title()
    (d / "index.html").write_text(f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{title} | HomeMuse</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:wght@300;500&family=Jost:wght@300;500&display=swap"><link rel="stylesheet" href="/assets/style.css"></head>
<body data-page="{page}" data-arg="{arg}"><nav id="nav"></nav><main></main><footer>HomeMuse · +91 6386362227 · ajmal4444umair@gmail.com</footer><script src="/assets/data.js"></script><script src="/assets/app.js"></script></body></html>''', encoding="utf-8")
print(len(pages), "pages")
