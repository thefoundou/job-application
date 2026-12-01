#!/usr/bin/env bash
# Calls the Job Radar app API with the Cloudflare Access service token.
# Credentials live in ~/.config/job-radar/credentials (chmod 600), never in this folder:
#   CF_ACCESS_CLIENT_ID=xxxx.access
#   CF_ACCESS_CLIENT_SECRET=yyyy
# Usage:
#   tools/radar-api.sh GET  '/api/jobs?status=flagged&open=all&limit=50'
#   tools/radar-api.sh GET  '/api/jobs/ashby:hex:9fdd...'
#   tools/radar-api.sh PATCH '/api/jobs/ashby:hex:9fdd...' '{"status":"ready_to_submit","resume_file":"..."}'
#   tools/radar-api.sh GET  '/api/companies/Cockroach Labs'
#   tools/radar-api.sh PATCH '/api/companies/Hex' '{"office_address":"...","contacts":[...]}'
#   tools/radar-api.sh GET  '/api/prep/queue?limit=5'     (flagged jobs + form checks + company info, one call)
#   tools/radar-api.sh POST '/api/jobs/gh:affirm:123/form' (recheck the application form)
#   tools/radar-api.sh GET  '/api/study/due?limit=2'
#   tools/radar-api.sh PUT  '/api/study/Cockroach Labs' "$(cat interview-prep/cockroach-labs/study.json)"
set -euo pipefail
BASE="https://job-radar.ryanfoundoulis.workers.dev"
# In a cloud routine the token comes from environment variables instead of the file.
if [[ -z "${CF_ACCESS_CLIENT_ID:-}" || -z "${CF_ACCESS_CLIENT_SECRET:-}" ]]; then
  CRED="${JOB_RADAR_CREDENTIALS:-$HOME/.config/job-radar/credentials}"
  if [[ ! -r "$CRED" ]]; then
    echo "radar-api: no CF_ACCESS_CLIENT_ID/SECRET env vars and no $CRED (see tools/radar-api.sh header)" >&2
    exit 2
  fi
  CF_ACCESS_CLIENT_ID="$(grep -E '^CF_ACCESS_CLIENT_ID=' "$CRED" | head -1 | cut -d= -f2-)"
  CF_ACCESS_CLIENT_SECRET="$(grep -E '^CF_ACCESS_CLIENT_SECRET=' "$CRED" | head -1 | cut -d= -f2-)"
fi
METHOD="${1:?method}"; PATH_Q="${2:?path}"; BODY="${3:-}"
# Job ids contain ':' — encode them in /api/jobs/<id> paths.
if [[ "$PATH_Q" == /api/jobs/* ]]; then
  ID="${PATH_Q#/api/jobs/}"; SUFFIX=""
  [[ "$ID" == */form ]] && { ID="${ID%/form}"; SUFFIX="/form"; }
  PATH_Q="/api/jobs/$(python3 -c 'import sys,urllib.parse;print(urllib.parse.quote(sys.argv[1], safe=""))' "$ID")$SUFFIX"
fi
# Company names contain spaces — encode them in /api/companies/<name> paths.
if [[ "$PATH_Q" == /api/companies/* ]]; then
  NAME="${PATH_Q#/api/companies/}"
  PATH_Q="/api/companies/$(python3 -c 'import sys,urllib.parse;print(urllib.parse.quote(sys.argv[1], safe=""))' "$NAME")"
fi
# Study plans are per company: encode /api/study/<name>[/...] too.
if [[ "$PATH_Q" == /api/study/* && "$PATH_Q" != /api/study/due* ]]; then
  REST="${PATH_Q#/api/study/}"; NAME="${REST%%/*}"; TAIL="${REST#"$NAME"}"
  PATH_Q="/api/study/$(python3 -c 'import sys,urllib.parse;print(urllib.parse.quote(sys.argv[1], safe=""))' "$NAME")$TAIL"
fi
args=(-sS --fail-with-body -X "$METHOD" "$BASE$PATH_Q" -H "Accept: application/json")
[[ -n "$BODY" ]] && args+=(-H "Content-Type: application/json" --data "$BODY")
# The service token reaches curl as a config file on stdin, not as arguments, so it never
# shows up in `ps` or other process listings while the request runs.
cfg_quote() { local v="${1//\\/\\\\}"; printf '"%s"' "${v//\"/\\\"}"; }
printf 'header = %s\nheader = %s\n' \
  "$(cfg_quote "CF-Access-Client-Id: $CF_ACCESS_CLIENT_ID")" \
  "$(cfg_quote "CF-Access-Client-Secret: $CF_ACCESS_CLIENT_SECRET")" | curl -K - "${args[@]}"
echo
