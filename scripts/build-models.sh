#!/usr/bin/env bash
# Rebuild Blender models, static posters and web-ready assets.
# Requirements: Blender 5.x, ImageMagick (`magick`), `unzip`.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

BLENDER_BIN="${BLENDER_BIN:-blender}"

echo "==> Building Adept (Blender)"
"$BLENDER_BIN" --background --python assets-src/blender/scripts/build_adept.py

echo "==> Building KEYPOINT (Blender)"
"$BLENDER_BIN" --background --python assets-src/blender/scripts/build_keypoint.py

echo "==> Pixelating posters (ImageMagick)"
for name in adept keypoint; do
  for kind in exploded assembled; do
    magick "assets-src/blender/renders/${name}-${kind}.png" \
      -resize 320x200! -dither FloydSteinberg -colors 24 \
      -filter point -resize 1280x800! \
      -quality 90 "public/images/renders/${name}-${kind}.webp"
  done
done

echo "Done. Models in public/models, posters in public/images/renders."
