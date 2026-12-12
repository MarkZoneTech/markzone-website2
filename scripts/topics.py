#!/usr/bin/env python3
"""List every blog post (newest first) so a new topic is never a repeat.

Usage: python3 scripts/topics.py [word ...]   # words filter title, slug, description
"""
import pathlib
import re
import sys

root = pathlib.Path(__file__).resolve().parent.parent / "src/content/blog/en"
words = [w.lower() for w in sys.argv[1:]]


def field(head, name):
    m = re.search(rf"^{name}:[ \t]*(.*)$", head, re.M)
    return m.group(1).strip().strip("\"'") if m else ""


rows = []
for path in root.glob("*.md"):
    head = path.read_text(encoding="utf-8").split("---", 2)[1]
    title, desc = field(head, "title"), field(head, "description")
    if words and not any(w in f"{title} {path.stem} {desc}".lower() for w in words):
        continue
    draft = " [draft]" if field(head, "draft") == "true" else ""
    rows.append((field(head, "date"), field(head, "category"), field(head, "product"), path.stem, title + draft))

for row in sorted(rows, reverse=True):
    print(" | ".join(row))
print(f"{len(rows)} posts")
