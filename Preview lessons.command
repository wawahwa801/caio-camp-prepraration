#!/bin/zsh
set -eu
cd "$(dirname "$0")"
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
if [[ ! -d node_modules ]]; then npm ci --prefer-offline; fi
npm run build
url=http://127.0.0.1:4174
if curl -fs --max-time 2 "$url/" | cmp -s - dist/index.html; then
  open "$url"
  exit
fi
node preview.mjs &
preview=$!
trap 'kill "$preview" 2>/dev/null || true' EXIT
for attempt in {1..50}; do
  sleep 0.2
  kill -0 "$preview" || exit 1
  if curl -fs --max-time 2 "$url/" | cmp -s - dist/index.html; then
    open "$url"
    wait "$preview"
    exit
  fi
done
echo "Preview failed to start. Check port 4174."
exit 1
