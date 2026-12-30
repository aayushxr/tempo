#!/bin/bash
# Renders the kit film's frames in Chrome on a Mac (`ssh mac`), for its graphics chip. Run from an empty working folder.
# Usage: render.sh N FROM TO      N = frames in the whole film; renders FROM to TO, as 000.webp, 001.webp ...
set -e
here=$(cd "$(dirname "$0")" && pwd); out=$(mktemp -d); T=$(ssh mac 'mktemp -d')
trap 'rm -rf "$out"; ssh mac "rm -rf $T"' EXIT
npx --yes esbuild "$here/scene.js" --bundle --minify --outfile="$out/scene.bundle.js" --log-level=error
scp -q "$here/logo.js" "$here/render.html" "$out/scene.bundle.js" "mac:$T/"
ssh mac "'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' --headless=new --use-angle=metal --user-data-dir=$T/p --allow-file-access-from-files --timeout=90000 --dump-dom 'file://$T/render.html?n=$1&i=$(seq -s, "$2" "$3")' 2>/dev/null" > "$out/dom"
python3 -c '
import sys,re,base64
found=re.findall(r"@@(\d+)@([A-Za-z0-9+/=]+)",open(sys.argv[1]).read().split("<pre>")[1])
for i,d in found: open(f"{int(i):03d}.webp","wb").write(base64.b64decode(d))
print(len(found),"frames")' "$out/dom"
