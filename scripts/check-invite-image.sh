#!/usr/bin/env bash
# Runs an image and checks both invitation pages: each must answer 200 with a page, and the Redeem button must be
# present exactly when FLAG is "true". A page that does not answer fails the check, flag on or off.
# usage: check-invite-image.sh <image> <flag>
set -euo pipefail
image="${1:?image}"; flag="${2:-}"; port="${CHECK_PORT:-18080}"; name="web-check-$$"
trap 'docker rm -f "$name" >/dev/null 2>&1 || true' EXIT
docker run -d --name "$name" -p "127.0.0.1:$port:8080" "$image" >/dev/null
for _ in $(seq 30); do curl -fs -o /dev/null "http://127.0.0.1:$port/" && break; sleep 1; done
for page in /invite/ /es/invitacion/; do
  response="$(curl -fsS --max-time 10 -w '\n%{http_code}' "http://127.0.0.1:$port$page")" &&
    [[ "${response##*$'\n'}" == 200 ]] || { echo "::error::$page did not answer 200" >&2; exit 1; }
  html="${response%$'\n'*}"
  grep -Eq '<div([[:space:]][^>]*)?[[:space:]]data-invite([[:space:]=]|>)' <<<"$html" || { echo "::error::$page is not the invitation page" >&2; exit 1; }
  n="$(grep -c '<button[^>]*data-invite-redeem' <<<"$html" || true)"
  if [[ "$flag" == true ]]; then
    [[ "$n" -gt 0 ]] || { echo "::error::$page lacks the Redeem button but the flag is on" >&2; exit 1; }
  else
    [[ "$n" = 0 ]] || { echo "::error::$page shows the Redeem button but the flag is off" >&2; exit 1; }
  fi
done
echo "invitation pages OK (redeem button: ${flag:-off})"
