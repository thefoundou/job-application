#!/usr/bin/env bash
# One-time setup for the cloud routines' environment, so runs don't spend turns on it.
# Paste `bash tools/cloud-setup.sh` into the environment's setup script (claude.ai → Code →
# environment "job-radar-prep" → Setup script). Safe to rerun: it skips what's already there.
set -euo pipefail
cd "$(dirname "$0")"
[[ -d node_modules ]] || npm ci --no-audit --no-fund
if ! command -v google-chrome >/dev/null 2>&1 && ! command -v chromium >/dev/null 2>&1 && [[ ! -s /tmp/chrome/.chrome-path ]]; then
  out="$(npx -y @puppeteer/browsers install chrome-headless-shell@stable --path /tmp/chrome)"
  bin="$(echo "$out" | awk '{print $NF}' | tail -1)"
  [[ -x "$bin" ]] && echo "$bin" > /tmp/chrome/.chrome-path
fi
echo "cloud-setup: node_modules ok; chrome: $(cat /tmp/chrome/.chrome-path 2>/dev/null || command -v google-chrome || command -v chromium)"
