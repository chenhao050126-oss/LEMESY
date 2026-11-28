import re, io
for f in ["chairs.html","products.html"]:
    h=io.open(f,encoding="utf-8").read()
    print("="*15, f, "| pdp-detail occurrences:", h.count('<section class="pdp-detail'))
    for m in re.finditer(r'<section[^>]*>|</section>|<h2[^>]*>.*?</h2>', h):
        s=m.group(0)
        if s.startswith("<h2"):
            s="   H2: "+re.sub(r"<[^>]+>","",s)[:70]
        print(" ", s)
    print()
