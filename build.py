#!/usr/bin/env python3
"""Build the single-file invitation page from the sources in src/.

    python3 build.py                      # writes dist/index.html
    python3 build.py --out site.html      # custom output path
    python3 build.py --check other.html   # exit 1 if the build differs from other.html

How it works:
  * src/index.html is the page shell. Any line that consists only of an include
    directive is replaced by the contents of that file (paths are relative to the
    file containing the directive, and included files may include others):
        <!-- @include pages/home.html -->     (HTML)
        /* @include styles/base.css */        (CSS, inside <style>)
        // @include scripts/music.js          (JS, inside <script>)
  * Local assets are embedded as base64 data URIs so the result is one
    self-contained file: url(...) in .css files, and src="..." / poster="..." in
    .html files. Paths are relative to the file that references them. Remote
    URLs, data: URIs and #fragments are left alone.
  * Order of the include lines is the order of the output, so CSS cascade and
    JS execution order follow src/index.html.

Only the Python standard library is used.
"""

import argparse
import base64
import mimetypes
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SRC = ROOT / "src"
ENTRY = SRC / "index.html"

INCLUDE = re.compile(r"^[ \t]*(?:<!--|/\*|//)[ \t]*@include[ \t]+(\S+?)[ \t]*(?:-->|\*/)?[ \t]*$", re.M)
CSS_URL = re.compile(r"""url\(\s*(['"]?)([^'")]+)\1\s*\)""")
HTML_SRC = re.compile(r"""\b(src|poster)=(['"])([^'"]+)\2""")

MIME_FALLBACK = {".woff2": "font/woff2", ".woff": "font/woff", ".webp": "image/webp", ".svg": "image/svg+xml"}
LARGE_ASSET = 2 * 1024 * 1024


class BuildError(Exception):
    pass


def is_local(ref):
    return not re.match(r"^(?:[a-z][a-z0-9+.-]*:|//|#)", ref, re.I)


def data_uri(path, embedded):
    path = path.resolve()
    if not path.is_file():
        raise BuildError(f"asset not found: {path.relative_to(ROOT)}")
    mime = mimetypes.guess_type(path.name)[0] or MIME_FALLBACK.get(path.suffix.lower())
    if not mime:
        raise BuildError(f"unknown file type for asset: {path.relative_to(ROOT)}")
    data = path.read_bytes()
    embedded[path] = len(data)
    return f"data:{mime};base64,{base64.b64encode(data).decode('ascii')}"


def inline_assets(text, path, embedded):
    base = path.parent
    if path.suffix == ".css":
        def css(m):
            quote, ref = m.group(1), m.group(2).strip()
            return f"url({quote}{data_uri(base / ref, embedded)}{quote})" if is_local(ref) else m.group(0)
        return CSS_URL.sub(css, text)
    if path.suffix == ".html":
        def html(m):
            attr, quote, ref = m.groups()
            return f"{attr}={quote}{data_uri(base / ref, embedded)}{quote}" if is_local(ref) else m.group(0)
        return HTML_SRC.sub(html, text)
    return text


def render(path, embedded, stack=()):
    path = path.resolve()
    if path in stack:
        chain = " -> ".join(str(p.relative_to(ROOT)) for p in (*stack, path))
        raise BuildError(f"include cycle: {chain}")
    if not path.is_file():
        where = f" (included from {stack[-1].relative_to(ROOT)})" if stack else ""
        raise BuildError(f"file not found: {path.relative_to(ROOT)}{where}")

    text = inline_assets(path.read_text(encoding="utf-8"), path, embedded)

    def include(m):
        body = render(path.parent / m.group(1), embedded, (*stack, path))
        return body[:-1] if body.endswith("\n") else body  # the directive's own newline follows

    return INCLUDE.sub(include, text)


def build():
    embedded = {}
    html = render(ENTRY, embedded)
    return html, embedded


def main():
    ap = argparse.ArgumentParser(description="Build the single-file invitation page from src/.")
    ap.add_argument("--out", type=Path, default=ROOT / "dist" / "index.html", help="output file (default: dist/index.html)")
    ap.add_argument("--check", type=Path, metavar="FILE", help="compare the build with FILE instead of writing it")
    args = ap.parse_args()

    try:
        html, embedded = build()
    except BuildError as e:
        sys.exit(f"build failed: {e}")

    data = html.encode("utf-8")
    if args.check:
        same = args.check.read_bytes() == data
        print(f"{args.check}: {'identical' if same else 'DIFFERENT'} ({len(data):,} bytes built)")
        sys.exit(0 if same else 1)

    args.out.parent.mkdir(parents=True, exist_ok=True)
    args.out.write_bytes(data)
    for path, size in embedded.items():
        note = "  (large: consider compressing)" if size > LARGE_ASSET else ""
        print(f"  embedded {path.relative_to(ROOT)} ({size:,} bytes){note}")
    print(f"wrote {args.out} ({len(data):,} bytes)")


if __name__ == "__main__":
    main()
