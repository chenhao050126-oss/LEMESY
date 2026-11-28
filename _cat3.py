import re, io
for f in ["chairs.html","pillows.html","compression.html","foot.html","mats.html","products.html"]:
    h=io.open(f,encoding="utf-8").read()
    print("="*18, f)
    for key in ["MOQ, pricing and lead time","Wholesale and OEM supply"]:
        m=re.search(r"(?s)<h2[^>]*>[^<]*%s.*?</h2>(.*?)(?=<h2|<section)" % re.escape(key), h)
        if m:
            t=re.sub(r"<[^>]+>"," ",m.group(1))
            print("  [%s]" % key, re.sub(r"\s+"," ",t).strip()[:520])
    print("  has Q&A section:", "Questions buyers ask" in h)
