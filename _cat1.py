import re, io
for f in ["chairs.html","cushions.html","pillows.html"]:
    h=io.open(f,encoding="utf-8").read()
    body=re.search(r"(?s)<main.*?</main>",h).group(0)
    print("="*20, f)
    for m in re.finditer(r"<(h1|h2|h3)[^>]*>(.*?)</\1>", body, re.S):
        print(" ", m.group(1).upper(), re.sub(r"<[^>]+>","",m.group(2)).strip()[:100])
    for m in re.finditer(r'<p class="[^"]*"[^>]*>(.*?)</p>', body, re.S):
        t=re.sub(r"<[^>]+>","",m.group(1)).strip()
        if len(t)>40: print("  P:", t[:220])
    for m in re.finditer(r'class="price"[^>]*>(.*?)</', body, re.S):
        print("  PRICE:", re.sub(r"<[^>]+>","",m.group(1)).strip())
    print("  prices:", set(re.findall(r"(US\$[\d.,]+(?:\s*[-–]\s*US\$[\d.,]+)?)", body)))
