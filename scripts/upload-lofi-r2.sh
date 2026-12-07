#!/usr/bin/env bash
set -euo pipefail

# Upload the lofi audio file to a Cloudflare R2 bucket with immutable caching headers.
# Usage: ./scripts/upload-lofi-r2.sh <bucket-name> [object-key] [source-file]

BUCKET="${1:-}"
KEY="${2:-audio/lofi-v1.m4a}"
SRC="${3:-public/audio/lofi.m4a}"

if [[ -z "$BUCKET" ]]; then
  echo "Usage: $0 <bucket-name> [object-key] [source-file]" >&2
  exit 1
fi

if [[ ! -f "$SRC" ]]; then
  echo "Source audio file not found: $SRC" >&2
  exit 1
fi

case "$SRC" in
  *.mp3) CONTENT_TYPE="audio/mpeg" ;;
  *.ogg) CONTENT_TYPE="audio/ogg" ;;
  *.webm) CONTENT_TYPE="audio/webm" ;;
  *) CONTENT_TYPE="audio/mp4" ;;
esac

echo "Uploading $SRC -> r2://$BUCKET/$KEY ($CONTENT_TYPE)..."
npx --yes wrangler r2 object put "$BUCKET/$KEY" \
  --file "$SRC" \
  --remote \
  --content-type "$CONTENT_TYPE" \
  --cache-control "public, max-age=31536000, immutable"

echo "Done. Set NUXT_PUBLIC_LOFI_URL to https://<your-r2-custom-domain>/$KEY"
