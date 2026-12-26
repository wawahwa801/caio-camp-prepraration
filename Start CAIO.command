#!/bin/zsh
set -eu
cd "$(dirname "$0")"
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
# Never replace assets underneath a running guide from another revision.
if curl -fs --max-time 2 http://127.0.0.1:4173/ >/dev/null; then
  expected=$(node build-id.mjs)
  if ! curl -fs --max-time 2 http://127.0.0.1:4173/api/session | grep -Fq "\"buildId\":\"$expected\""; then
    echo "Save your work, stop the older guide in its Terminal window and reopen Start CAIO.command."
    exit 1
  fi
fi
if ! node -e 'for (const [name,entry] of Object.entries(require("./package-lock.json").packages)) {
  if (name && !entry.optional && require("./"+name+"/package.json").version !== entry.version) process.exit(1)
}' 2>/dev/null; then
  npm ci --prefer-offline
fi
npm run build
# Reuse the guide if it is already serving this build at the saved study origin.
if curl -fs --max-time 2 http://127.0.0.1:4173/ | cmp -s - dist/index.html; then
  if ! curl -fs --max-time 2 http://127.0.0.1:4173/api/session | grep -Fq "\"buildId\":\"$(node build-id.mjs)\""; then
    echo "An older guide is running. Save your work, stop its server and reopen Start CAIO.command."
    exit 1
  fi
  open -a 'Google Chrome' http://127.0.0.1:4173/
  exit 0
fi
node server.mjs &
pid=$!
trap 'kill "$pid" 2>/dev/null || true' EXIT
for n in {1..50}; do
  sleep 0.1
  kill -0 "$pid" || exit 1
  if curl -fsS http://127.0.0.1:4173/ >/dev/null 2>&1; then
    open -a 'Google Chrome' http://127.0.0.1:4173/
    wait "$pid"
    exit
  fi
done
echo "Local server did not start."
exit 1
