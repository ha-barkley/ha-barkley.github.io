"""Import Barkley's docs (docs/*.md in the Barkley repo) into content/docs/ at a git ref.

The site's /docs/ is built from Barkley's docs folder at the latest release tag, so the docs
match the version people run. docs/README.md becomes the /docs/ page, and its "## Pages" list
gives the order and the groups (the bold lines in that list) for the sidebar. Each page's own
"# " heading is its title. The Barkley repo is only read (git show), never changed.

Rewrites, so the pages work both on GitHub and on the site:
- links between pages, (Page-Name.md#anchor) and (README.md), become /docs/page-name/#anchor;
- links into the repo, (../path), become github.com links pinned to the same ref;
- <picture> tags with images/<name>-dark.png and -light.png become the `shot` shortcode, and
  both images are copied from the ref into assets/images/docs/ (the site loads nothing from
  other sites).

Usage: python3 -I tools/import_docs.py BARKLEY_REPO [REF] [--docs-dir DIR]
  REF defaults to the newest v* tag. --docs-dir reads the pages from a folder instead of the
  ref (for edits not committed yet); images still come from the ref.
"""
import re
import subprocess
import sys
from pathlib import Path

SITE = Path(__file__).resolve().parent.parent
DEST = SITE / "content" / "docs"
REPO_URL = "https://github.com/SeriesOfTubez/ha-barkley"

PICTURE = re.compile(
    r'<picture><source media="\(prefers-color-scheme: dark\)" srcset="images/([a-z0-9-]+)-dark\.png">'
    r'<img src="images/\1-light\.png" alt="([^"]*)"></picture>'
    r'(?:\s*<sub>(.*?)</sub>)?', re.S)


def git(repo, *args, text=True):
    return subprocess.run(["git", "-C", repo, *args], check=True, capture_output=True, text=text).stdout


def slug(stem):
    return stem.lower()


def pages_list(readme):
    """(group, label, stem) for each entry of README's "## Pages" list, in order."""
    section = readme.split("## Pages", 1)[1].split("\n## ", 1)[0]
    out, group = [], ""
    for line in section.splitlines():
        if m := re.match(r"^\*\*(.+?)\*\*\s*$", line):
            group = m.group(1)
        elif m := re.match(r"^- \[([^\]]+)\]\(([A-Za-z0-9-]+)\.md\)", line):
            out.append((group, m.group(1), m.group(2)))
    return out


def rewrite(text, stems, ref):
    def link(m):
        target, anchor = m.group(1), m.group(2) or ""
        if target == "README":
            return f"](/docs/{anchor})"
        if target in stems:
            return f"](/docs/{slug(target)}/{anchor})"
        return m.group(0)
    text = re.sub(r"\]\(([A-Za-z0-9-]+)\.md(#[^)]*)?\)", link, text)
    return re.sub(r"\]\(\.\./([^)]+)\)", lambda m: f"]({REPO_URL}/blob/{ref}/{m.group(1)})", text)


def pictures(repo, ref, text):
    def swap(m):
        name, alt, caption = m.group(1), m.group(2), (m.group(3) or "").strip()
        dest = SITE / "assets" / "images" / "docs"
        dest.mkdir(parents=True, exist_ok=True)
        for scheme in ("light", "dark"):
            (dest / f"{name}-{scheme}.png").write_bytes(git(repo, "show", f"{ref}:docs/images/{name}-{scheme}.png", text=False))
        q = lambda s: s.replace('"', "&quot;")
        return f'{{{{< shot name="{name}" alt="{q(alt)}" caption="{q(caption)}" >}}}}'
    return PICTURE.sub(swap, text)


def yaml_str(s):
    return '"' + s.replace("\\", "\\\\").replace('"', '\\"') + '"'


def main():
    args = sys.argv[1:]
    docs_dir = None
    if "--docs-dir" in args:
        i = args.index("--docs-dir"); docs_dir = Path(args[i + 1]); del args[i:i + 2]
    repo = args[0]
    ref = args[1] if len(args) > 1 else git(repo, "tag", "--sort=-v:refname", "--list", "v*").split()[0]
    sha = git(repo, "rev-parse", "--short", f"{ref}^{{commit}}").strip()
    read = (lambda stem: (docs_dir / f"{stem}.md").read_text()) if docs_dir else (lambda stem: git(repo, "show", f"{ref}:docs/{stem}.md"))
    readme = read("README")
    entries = pages_list(readme)
    stems = {stem for _g, _l, stem in entries}
    src = f"a local copy not committed yet (images from {ref}, {sha})" if docs_dir else f"{ref} ({sha})"
    note = f"Imported from docs/ in Barkley's repository at {src} by tools/import_docs.py. Edit Barkley's docs, not this file."
    for old in DEST.glob("*.md"):
        old.unlink()
    for weight, (group, label, stem) in enumerate([("", "Overview", "README"), *entries]):
        body = read(stem)
        h1 = re.match(r"\A# ([^\n]*)\n+", body)
        title = "Docs" if stem == "README" else (h1.group(1) if h1 else label)
        body = body[h1.end():] if h1 else body
        body = pictures(repo, ref, rewrite(body, stems, ref))
        left = re.findall(r"<[a-z][a-z0-9]*\b", body)
        if left:
            print(f"warning: {stem}.md still has raw HTML, which the site drops: {sorted(set(left))}")
        front = [f"title: {yaml_str(title)}", f"weight: {weight}", f"navLabel: {yaml_str(label)}", f"imported: {yaml_str(note)}"]
        if group:
            front.append(f"group: {yaml_str(group)}")
        if stem == "README":
            front.append('sideTitle: "Docs"')
        out = DEST / ("_index.md" if stem == "README" else f"{slug(stem)}.md")
        out.write_text("---\n" + "\n".join(front) + "\n---\n\n" + body)
    print(f"imported {len(entries) + 1} pages from {src}")


if __name__ == "__main__":
    main()
