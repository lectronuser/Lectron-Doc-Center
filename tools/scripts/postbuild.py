"""Post-process the built site in site/.

Zensical does not run MkDocs hooks and does not report missing images, so
this script covers both after `zensical build`:

1. Verify that every local href/src in the generated HTML points to a file
   that exists (images, CSS, JS, downloads, pages). Exit 1 otherwise.
2. Append a content hash (?v=<hash>) to the URLs of the project's own
   extra_css / extra_javascript files. GitHub Pages serves files with a
   10-minute cache and an unchanged name, so without this, browsers keep
   old styles after a deploy.

Usage: python postbuild.py <config.toml> <site_dir>
"""

import hashlib
import re
import sys
import tomllib
from pathlib import Path
from urllib.parse import unquote, urlsplit

ATTR = re.compile(r'\b(href|src)="([^"]*)"')
SKIP_PREFIXES = ("#", "mailto:", "tel:", "data:", "javascript:")


def local_target(html: Path, url: str, site: Path, base_path: str) -> Path | None:
    """Return the file a local URL points to, or None for external URLs."""
    if not url or url.startswith(SKIP_PREFIXES):
        return None
    parts = urlsplit(url)
    if parts.scheme or parts.netloc:
        return None
    path = unquote(parts.path)
    if not path:
        return None
    if path.startswith("/"):
        if not path.startswith(base_path):
            return None  # outside this site
        target = site / path[len(base_path):]
    else:
        target = html.parent / path
    if path.endswith("/") or target.is_dir():
        target = target / "index.html"
    return target


def main() -> int:
    config_file, site = Path(sys.argv[1]), Path(sys.argv[2])
    project = tomllib.loads(config_file.read_text(encoding="utf-8"))["project"]
    base_path = urlsplit(project.get("site_url", "/")).path or "/"
    docs = config_file.parent / project.get("docs_dir", "docs")

    versions = {}
    for asset in project.get("extra_css", []) + project.get("extra_javascript", []):
        digest = hashlib.sha256((docs / asset).read_bytes()).hexdigest()[:10]
        versions[asset] = digest

    missing = []
    for html in sorted(site.rglob("*.html")):
        text = html.read_text(encoding="utf-8")

        for _, url in ATTR.findall(text):
            target = local_target(html, url, site, base_path)
            if target is not None and not target.exists():
                missing.append(f"{html.relative_to(site)}: {url}")

        def add_version(match: re.Match) -> str:
            attr, url = match.groups()
            target = local_target(html, url, site, base_path)
            if target is not None and "?" not in url:
                rel = target.resolve().relative_to(site.resolve()).as_posix()
                if rel in versions:
                    return f'{attr}="{url}?v={versions[rel]}"'
            return match.group(0)

        new = ATTR.sub(add_version, text)
        if new != text:
            html.write_text(new, encoding="utf-8")

    if missing:
        print("error: links to files that do not exist:", file=sys.stderr)
        for line in missing:
            print(f"  {line}", file=sys.stderr)
        return 1
    print(f"Post-build: all local links resolve; versioned {len(versions)} asset(s)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
