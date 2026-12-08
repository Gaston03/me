#!/bin/sh
# Renders the PNG icons and social preview images into public/ with headless Chrome.
# Run with: npm run brand   (needs Google Chrome; set CHROME=/path/to/chrome to override)
set -e
cd "$(dirname "$0")"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
OUT="$(cd ../../public && pwd)"
HERE="$(pwd)"

shot() { # file size-w size-h output [query]
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
    --virtual-time-budget=6000 --window-size="$2,$3" --screenshot="$OUT/$4" \
    "file://$HERE/$1$5" >/dev/null 2>&1
  echo "wrote public/$4"
}

# Chrome won't open a window below ~500 px, so small icons are scaled down from the 512 one.
shot icon.html 512 512 icon-512.png
for pair in 192:icon-192.png 180:apple-touch-icon.png 32:favicon-32.png; do
  size="${pair%%:*}"; name="${pair#*:}"
  sips -z "$size" "$size" "$OUT/icon-512.png" --out "$OUT/$name" >/dev/null
  echo "wrote public/$name"
done
shot og.html 1200 630 og-en.png
shot og.html 1200 630 og-fr.png "?lang=fr"
