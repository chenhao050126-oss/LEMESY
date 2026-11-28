import re, io
h=io.open("cushions.html",encoding="utf-8").read()
i=h.find("<main>")
seg=h[i:i+3000]
seg=re.sub(r">\s*<", ">\n<", seg)
print(seg[:2600])
