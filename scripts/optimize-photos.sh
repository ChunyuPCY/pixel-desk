#!/usr/bin/env bash
# Generate web (1280x720) and 8-bit dithered (192px -> 1536px nearest) photos from originals.
# Requirements: ImageMagick (`magick`).
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

mkdir -p public/images/photos
for file in assets-src/photos/originals/*.jpg; do
  base="$(basename "$file" .jpg)"
  magick "$file" -resize 1280x720 -strip -quality 82 "public/images/photos/${base}-real.webp"
  magick "$file" -resize 192x108! -dither FloydSteinberg -colors 20 \
    -filter point -resize 1536x864! -strip "public/images/photos/${base}-pixel.webp"
  echo "processed ${base}"
done
