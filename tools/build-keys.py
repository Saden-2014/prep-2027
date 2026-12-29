#!/usr/bin/env python3
"""Write src/exam-keys.ts: the correct option index (and the model answer text)
for every item of every exam paper, taken from the authored papers in
tools/exams_*.py (the same source tools/build-exams.py renders the sheets from).

Run from the project root:  python3 tools/build-keys.py
"""
import importlib.util
import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "src")


def load_builder():
    path = os.path.join(ROOT, "tools", "build-exams.py")
    spec = importlib.util.spec_from_file_location("build_exams", path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def option_index(answer, labels):
    m = re.match(r"\s*([^\s\)\.]{1,2})\s*\)", str(answer))
    if not m:
        return None
    tok = m.group(1)
    for i, ch in enumerate(labels):
        if ch == tok or ch.lower() == tok.lower():
            return i
    return None


def clean(answer):
    text = str(answer).strip()
    return re.sub(r"\s+", " ", text)


def main():
    be = load_builder()
    papers = be.PAPERS + be.make_variants()
    out = {}
    mcq = 0
    for p in papers:
        labels = p["body"].get("labels", "ABCD")
        idx = []
        exp = []
        for sec in p["body"]["sections"]:
            for it in sec["items"]:
                ans = it.get("a", "")
                if it.get("o"):
                    mcq += 1
                    idx.append(option_index(ans, labels))
                    exp.append(re.sub(r"^\s*[^\s\)]{1,2}\)\s*", "", clean(ans)))
                else:
                    idx.append(None)
                    exp.append(clean(ans))
        out[p["id"]] = {"a": idx, "e": exp}

    missing = sum(1 for v in out.values() for x in v["a"] if x is None) - sum(
        1 for v in out.values() for x in v["a"] if x is None and False
    )
    lines = [
        "/** Answer keys for the exam papers, generated from tools/exams_*.py by",
        " * tools/build-keys.py - edit the papers, not this file.",
        " *",
        " * a[i] is the index of the correct option for item i, or null for a written",
        " * item; e[i] is the model answer / explanation shown after submitting. */",
        "",
        "export type ExamKey = { a: (number | null)[]; e: string[] };",
        "",
        "export const EXAM_KEYS: Record<string, ExamKey> = {",
    ]
    for pid in sorted(out):
        lines.append("    " + json.dumps(pid) + ": " + json.dumps(out[pid], ensure_ascii=False) + ",")
    lines.append("};")
    lines.append("")
    with open(os.path.join(SRC, "exam-keys.ts"), "w") as fh:
        fh.write("\n".join(lines))
    written = sum(1 for v in out.values() for x in v["a"] if x is None)
    print("papers:", len(out), "| mcq items:", mcq, "| written items:", written)


if __name__ == "__main__":
    main()
