import re, io
h=io.open("cushions.html",encoding="utf-8").read()
i=h.find("Questions buyers ask us")
seg=h[max(0,i-200):i+1400]
print(re.sub(r">\s*<", ">\n<", seg))
