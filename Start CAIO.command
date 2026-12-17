#!/bin/zsh
set -eu
cd "$(dirname "$0")"
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
if ! node -e 'for (const [name,entry] of Object.entries(require("./package-lock.json").packages)) {
  if (name && !entry.optional && require("./"+name+"/package.json").version !== entry.version) process.exit(1)
}' 2>/dev/null; then
  npm ci --prefer-offline
fi
npm run build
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
