#!/usr/bin/env bash
# The repo's own checks, run by the pre-push gate (it prefers this file) and by hand: typecheck, lint, build, then every
# Playwright spec against the built site on a server this script starts and stops itself.
# Why its own server: Playwright's webServer, under the pre-push hook, lost its python server half a second after start
# (20 Dec 2026), so most specs failed with nothing listening. Here the server runs in the background, is waited for, and is
# killed on exit, whatever happens.
set -euo pipefail
cd "$(dirname "$0")/.."

# CI uses Node 20 (.github/workflows); pin the same here when fnm is installed.
if [[ -f .node-version ]] && command -v fnm >/dev/null; then
  eval "$(fnm env --shell bash)"
  fnm use --install-if-missing --silent-if-unchanged >/dev/null
fi

PORT="${VERIFY_PORT:-3418}"
if lsof -nP -iTCP:"$PORT" -sTCP:LISTEN >/dev/null 2>&1; then
  echo "verify: port $PORT is already in use; set VERIFY_PORT to a free port" >&2
  exit 1
fi

npm ci --silent
npm run -s typecheck
npm run -s lint
NEXT_PUBLIC_N8N_RESUME_WEBHOOK=https://example.com/webhook/ci-placeholder npm run -s build

python3 -m http.server "$PORT" --bind 127.0.0.1 -d out >/dev/null 2>&1 &
server=$!
trap 'kill "$server" 2>/dev/null || true' EXIT
for _ in $(seq 1 50); do
  curl -fsS -o /dev/null "http://127.0.0.1:$PORT/" && break
  sleep 0.2
done
curl -fsS -o /dev/null "http://127.0.0.1:$PORT/" || { echo "verify: the test server did not start on port $PORT" >&2; exit 1; }

# The browser build this repo's Playwright pins (a no-op when it is already installed).
npx playwright install chromium --only-shell >/dev/null
PLAYWRIGHT_BASE_URL="http://127.0.0.1:$PORT" npx playwright test
