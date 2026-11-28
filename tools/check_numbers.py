"""Check the numbers in the Marketplace report and the controls' "From the 2026 sweep" boxes.

1. Every percentage written with its two counts ("59% (3,961 of 6,753)", "3,961 of 6,753 (58.7%)"
   or "13.3% · 285 of 2,143") must match n / m, rounded the way it's written. Failures stop.
2. Every other number of 10 or more must appear somewhere in data/marketplace2026.json. The ones
   that don't are listed for a person to check (sums, dates, versions and numbers that aren't from
   the sweep show up here, which is expected). There's deliberately no rule that accepts sums of
   data values: with this many small values, nearly every number under 500 is such a sum, so the
   rule would hide mistakes.

Usage: python3 -I tools/check_numbers.py
"""
import json
import re
import sys
from pathlib import Path

SITE = Path(__file__).resolve().parent.parent
NUM = r"\d{1,3}(?:,\d{3})+|\d+(?:\.\d+)?"


def values(o):
    if isinstance(o, dict):
        for v in o.values():
            yield from values(v)
    elif isinstance(o, list):
        for v in o:
            yield from values(v)
    elif isinstance(o, (int, float)) and not isinstance(o, bool):
        yield float(o)


def num(s):
    return float(s.replace(",", ""))


def texts():
    for p in sorted((SITE / "content" / "marketplace").rglob("*.md")):
        yield p, p.read_text()
    yield SITE / "data" / "charts.yaml", (SITE / "data" / "charts.yaml").read_text()
    for p in sorted((SITE / "content" / "security").glob("*.html")):
        boxes = re.findall(r'<div class="seen">(.*?)</div>', p.read_text(), re.S)
        if boxes:
            yield p, "\n".join(boxes)
    for p in [SITE / "layouts" / "home.html"]:
        yield p, p.read_text()


def main():
    data = json.loads((SITE / "data" / "marketplace2026.json").read_text())
    known = set(values(data))
    bad, unknown = [], []
    pats = [
        rf"(?P<p>{NUM})% \((?P<n>{NUM}) of (?P<m>{NUM})\)",
        rf"(?P<n>{NUM}) of (?P<m>{NUM})[^.()]{{0,60}}?\((?P<p>{NUM})%\)",
        rf"(?P<p>{NUM})% · (?P<n>{NUM}) of (?P<m>{NUM})",
    ]
    for path, text in texts():
        rel = path.relative_to(SITE)
        text = re.sub(r"\{\{<.*?>\}\}", "", text)
        for pat in pats:
            for m in re.finditer(pat, text):
                p, n, d = num(m["p"]), num(m["n"]), num(m["m"])
                places = len(m["p"].split(".")[1]) if "." in m["p"] else 0
                if round(100 * n / d, places) != p:
                    bad.append(f"{rel}: {m.group(0)!r} works out to {100 * n / d:.2f}%")
        clean = re.sub(r"\b(19|20)\d\d\b|\bv?0\.\d+(\.\d+)?\b|\b\d+ (MB|GB|KB|px|days?|minutes?|hours?|months?|years?)\b", "", text)
        for m in re.finditer(rf"(?<![\w.#-])({NUM})(?![\w-])", clean):
            v = num(m.group(1))
            if v >= 10 and v not in known and m.group(1) + "%" not in clean[m.start():m.end() + 1]:
                unknown.append(f"{rel}: {m.group(1)}")
    for line in bad:
        print("WRONG", line)
    for line in sorted(set(unknown)):
        print("check", line)
    print(f"{len(bad)} wrong, {len(set(unknown))} to check by hand")
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
