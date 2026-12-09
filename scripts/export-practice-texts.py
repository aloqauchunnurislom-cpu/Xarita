#!/usr/bin/env python3
"""Collects every A1 practice text (and its exercises) from src/content/lessons/english/a1-practice.ts into
manba/amaliyot-matnlari.md. Run again after the texts change:  python3 -I scripts/export-practice-texts.py"""
import json, re
src = open("src/content/lessons/english/a1-practice.ts", encoding="utf-8").read()
titles = json.load(open("data/xarita_titles.uz.json", encoding="utf-8"))
topics = json.load(open("data/xarita_topics.json", encoding="utf-8"))
nodes = topics["levels"][0]["nodes"]
num = {n["id"]: i + 1 for i, n in enumerate(nodes)}
strip = lambda s: s.replace("[", "").replace("]", "")
def strs(s): return [json.loads('"%s"' % m) for m in re.findall(r'"((?:[^"\\]|\\.)*)"', s)]
out = ["# A1 amaliyot matnlari\n", "Bu fayl `scripts/export-practice-texts.py` bilan avtomatik yigʻiladi (manba: `src/content/lessons/english/a1-practice.ts`). Qoʻlda tahrirlamang.\n",
       "Raqamlar — xaritadagi joyi (umumiy takrorlashlar ham raqam oladi). A1-P01…P06 — foydalanuvchi matnlari va mashqlari; A1-P07…P18 — Claude yozgan hikoyalar, mashqlari keyin qoʻshiladi.\n"]
for m in re.finditer(r'  "(A1-P\d+)": lesson\(\{(.*?)\n  \}\),', src, re.S):
    pid, body = m.group(1), m.group(2)
    t = titles[pid]
    out.append(f"\n---\n\n## 1.{num[pid]}. {t['from']}\n*{t['uz']}*  ·  `{pid}`\n")
    ex = re.findall(r'ex\("((?:[^"\\]|\\.)*)", "((?:[^"\\]|\\.)*)"\)', body)
    out.append("\n**Matn**\n")
    for en, uz in ex: out.append(f"\n{strip(json.loads(chr(34)+en+chr(34)))}  \n*{json.loads(chr(34)+uz+chr(34))}*\n")
    qs = re.findall(r'(tf|q)\("((?:[^"\\]|\\.)*)", "((?:[^"\\]|\\.)*)", (.*?)\),\n', body)
    if qs:
        out.append("\n**Mashqlar (test)**\n\n")
        for k, (kind, prompt, uz, rest) in enumerate(qs, 1):
            if kind == "tf":
                ans = "True" if re.match(r"true", rest) else "False"
                out.append(f"{k}. {json.loads(chr(34)+prompt+chr(34))} — {ans}\n")
            else:
                opts = strs(re.search(r"\[(.*?)\]", rest).group(1)); idx = int(re.search(r"\],\s*(\d+)", rest).group(1))
                out.append(f"{k}. {json.loads(chr(34)+prompt+chr(34))} — {opts[idx]}  (variantlar: {' / '.join(opts)})\n")
    fx = re.findall(r'fix\("((?:[^"\\]|\\.)*)", \[?"((?:[^"\\]|\\.)*)"', body)
    if fx:
        out.append("\n**Gapni inkorga aylantiring**\n\n")
        for k, (a, b) in enumerate(fx, 1): out.append(f"{k}. {a} → {b}\n")
open("manba/amaliyot-matnlari.md", "w", encoding="utf-8").write("".join(out))
print("matnlar:", len(re.findall(r'^## 1\.', "".join(out), re.M)))
