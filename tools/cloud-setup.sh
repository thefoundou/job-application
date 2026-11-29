#!/usr/bin/env bash
# Setup for the cloud routines' environment, so runs don't spend turns on it.
# Environment setup script (claude.ai → Code → environment "job-radar-prep"): either
#   bash tools/cloud-setup.sh || true
# or paste this whole file. It never fails the session: anything it can't do is left for the run
# (the routine runs `npm ci` / this script itself when a builder complains). Safe to rerun.

# 1. Find the repo's tools/ folder: next to this file, the current git checkout, or a search.
TOOLS=""
src="${BASH_SOURCE[0]:-}"
if [[ -n "$src" && -f "$(dirname "$src")/package-lock.json" ]]; then TOOLS="$(cd "$(dirname "$src")" && pwd)"; fi
if [[ -z "$TOOLS" ]]; then
  top="$(git rev-parse --show-toplevel 2>/dev/null || true)"
  [[ -n "$top" && -f "$top/tools/package-lock.json" ]] && TOOLS="$top/tools"
fi
if [[ -z "$TOOLS" ]]; then
  hit="$(find "$PWD" "$HOME" /workspace /workspaces /repo /code /home -maxdepth 5 -path '*/tools/build-resume.js' -not -path '*/node_modules/*' 2>/dev/null | head -1)"
  [[ -n "$hit" ]] && TOOLS="$(dirname "$hit")"
fi

# 2. npm packages for the builders (docx).
if [[ -n "$TOOLS" && -f "$TOOLS/package-lock.json" ]]; then
  if [[ -d "$TOOLS/node_modules/docx" ]]; then echo "cloud-setup: npm packages already installed"
  else (cd "$TOOLS" && npm ci --no-audit --no-fund) || echo "cloud-setup: npm ci failed; the run will retry"
  fi
else
  echo "cloud-setup: repo not checked out yet (no tools/package-lock.json found); the run will install npm packages"
fi

# 3. Headless Chrome for the PDF builders, recorded where tools/build-*.js look for it.
CACHE="$HOME/.cache/job-radar-chrome"
have=""
for f in /tmp/chrome/.chrome-path "$CACHE/.chrome-path"; do
  [[ -s "$f" && -x "$(cat "$f")" ]] && have="$(cat "$f")"
done
[[ -z "$have" && -x "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" ]] && have="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
if [[ -z "$have" ]] && ! command -v google-chrome >/dev/null 2>&1 && ! command -v chromium >/dev/null 2>&1; then
  mkdir -p "$CACHE"
  out="$(npx -y @puppeteer/browsers install chrome-headless-shell@stable --path "$CACHE" 2>&1 || true)"
  bin="$(echo "$out" | awk '{print $NF}' | grep chrome-headless-shell | tail -1)"
  if [[ -x "$bin" ]]; then have="$bin"; else echo "cloud-setup: Chrome install failed: $(echo "$out" | tail -2)"; fi
fi
if [[ -n "$have" && "$have" != /Applications/* ]]; then
  echo "$have" > "$CACHE/.chrome-path" 2>/dev/null || { mkdir -p "$CACHE" && echo "$have" > "$CACHE/.chrome-path"; }
  mkdir -p /tmp/chrome && echo "$have" > /tmp/chrome/.chrome-path
fi
echo "cloud-setup: tools=${TOOLS:-not found}; chrome=${have:-$(command -v google-chrome || command -v chromium || echo none)}"
exit 0
