#!/usr/bin/env python3
"""
Builds manba/tashqi/wordlists.json — the headwords of the Cambridge word lists that docs/daraja-mezoni.md §2 uses
for the level of practice sentences (npm run validate:practice reads the JSON; without it the vocabulary check is skipped).

Sources (manba/tashqi/, git-ignored: copyrighted, the lists stay on this machine):
  yle-wordlists-2018.pdf            Pre A1 Starters, A1 Movers, A2 Flyers
  a2-key-vocabulary-2020.pdf        A2 Key / Key for Schools (2025 update)
  b1-preliminary-vocabulary.pdf     B1 Preliminary / for Schools (2025 update)

Run: python3 -I scripts/build-wordlists.py
"""
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "manba" / "tashqi"

YLE_POS = {"adj", "adv", "conj", "det", "dis", "excl", "int", "n", "poss", "prep", "pron", "v", "+"}
POS_RE = re.compile(r"^(n|v|adj|adv|prep|det|pron|conj|exclam|mv|av|phr v|prep phr|n pl|pl n)([ ,&]+(n|v|adj|adv|prep|det|pron|conj|exclam|mv|av|phr v|pl))*$")
WORD = re.compile(r"[a-z][a-z'’\-]*")


def text(pdf: str) -> list[str]:
    path = SRC / pdf
    if not path.exists():
        sys.exit(f"missing {path}")
    out = subprocess.run(["pdftotext", "-layout", str(path), "-"], capture_output=True, text=True, check=True).stdout
    return out.splitlines()


def words_of(head: str) -> set[str]:
    head = head.lower().replace("’", "'")
    # (UK flat) / (US color) give a second spelling; any other bracket is a note
    head = re.sub(r"\((?:uk|us|br eng|am eng)[:\s]*([^)]*)\)", r" \1 ", head)
    head = re.sub(r"\([^)]*\)", " ", head)
    return {w.strip("-'") for w in WORD.findall(head.replace("/", " ")) if len(w.strip("-'")) > 0}


def yle() -> dict[str, set[str]]:
    lines = text("yle-wordlists-2018.pdf")
    parts: dict[str, set[str]] = {"starters": set(), "movers": set(), "flyers": set()}
    current = None
    for line in lines:
        if re.match(r"^Pre A1 Starters A–Z wordlist\s*$", line):
            current = "starters"
            continue
        if re.match(r"^A1 Movers A–Z wordlist\s*$", line):
            current = "movers"
            continue
        if re.match(r"^A2 Flyers A–Z wordlist\s*$", line):
            current = "flyers"
            continue
        if "alphabetic vocabulary list" in line and current == "flyers" and not line.startswith(" "):
            current = None
        if current is None or "wordlist" in line:
            continue
        for seg in re.split(r"\s{2,}", line.strip()):
            toks = seg.split()
            head = []
            for t in toks:
                if t in YLE_POS:
                    break
                head.append(t)
            else:
                continue  # no part of speech: a wrapped line or a heading
            if head:
                parts[current] |= words_of(" ".join(head))
    return parts


def cambridge(pdf: str) -> set[str]:
    out: set[str] = set()
    for line in text(pdf):
        for seg in re.split(r"\s{2,}", line.strip()):
            if seg.startswith("•") or "UCLES" in seg:
                continue
            m = re.match(r"^([A-Za-z][A-Za-z'’ /\-.]*?)\s*\((.*)$", seg)
            if not m:
                continue
            brackets = re.findall(r"\(([^)]*)\)", "(" + m.group(2))
            if not any(POS_RE.match(b.strip()) for b in brackets):
                continue
            out |= words_of(m.group(1))
            for alt in re.findall(r"\((?:Am Eng|Br Eng):\s*([^)]+)\)", seg):
                out |= words_of(alt)
    return out


def main() -> None:
    lists = yle()
    lists["a2"] = cambridge("a2-key-vocabulary-2020.pdf")
    lists["b1"] = cambridge("b1-preliminary-vocabulary.pdf")
    data = {k: sorted(v) for k, v in lists.items()}
    (SRC / "wordlists.json").write_text(json.dumps(data, ensure_ascii=False, indent=0))
    for k, v in data.items():
        print(f"{k}: {len(v)} words")


if __name__ == "__main__":
    main()
