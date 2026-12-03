#!/usr/bin/env bash
set -euo pipefail
# usage: check-seo-image.sh <image>
image="${1:?image}"
port="${CHECK_PORT:-18081}"
name="seo-check-$$"
trap 'docker rm -f "$name" >/dev/null 2>&1 || true' EXIT
docker run -d --name "$name" -p "127.0.0.1:$port:8080" "$image" >/dev/null
for _ in $(seq 30); do
  curl -fsS -o /dev/null "http://127.0.0.1:$port/" && break
  sleep 1
done

check_redirect() {
  local path="$1" expected="$2" headers status location
  headers="$(curl -sS --max-time 10 -D - -o /dev/null "http://127.0.0.1:$port$path")"
  status="$(sed -n '1{s/.* \([0-9][0-9][0-9]\) .*/\1/p;}' <<<"$headers")"
  location="$(sed -n 's/^[Ll]ocation: *\([^\r]*\).*/\1/p' <<<"$headers" | tr -d '\r')"
  [[ "$status" == 301 && "$location" == "$expected" ]] || {
    echo "::error::$path returned $status with Location '$location', expected 301 to '$expected'" >&2
    exit 1
  }
  [[ "$location" != http://* && "$location" != *:8080* ]] || {
    echo "::error::$path exposes the container origin in its redirect" >&2
    exit 1
  }
}

check_redirect /es /es/
check_redirect /thanks /thanks/
check_redirect /es/gracias /es/gracias/
check_redirect /invite /invite/
check_redirect /es/invitacion /es/invitacion/
check_redirect /index.html /
check_redirect '/es/index.html?source=test' '/es/?source=test'

for path in / /es/ /thanks/ /es/gracias/ /invite/ /es/invitacion/ /robots.txt /sitemap.xml; do
  response="$(curl -fsS --max-time 10 -w '\n%{http_code}' "http://127.0.0.1:$port$path")" &&
    [[ "${response##*$'\n'}" == 200 ]] || { echo "::error::$path did not answer 200" >&2; exit 1; }
  body="${response%$'\n'*}"
  if grep -Eiq 'static\.cloudflareinsights\.com/beacon|/cdn-cgi/rum' <<<"$body"; then
    echo "::error::$path contains a Cloudflare analytics beacon" >&2
    exit 1
  fi
done
robots="$(curl -fsS --max-time 10 "http://127.0.0.1:$port/robots.txt")"
sitemap="$(curl -fsS --max-time 10 "http://127.0.0.1:$port/sitemap.xml")"
grep -Fq 'Sitemap: https://blobi.dev/sitemap.xml' <<<"$robots"
grep -Fq '<loc>https://blobi.dev/</loc>' <<<"$sitemap"
grep -Fq '<loc>https://blobi.dev/es/</loc>' <<<"$sitemap"
if grep -Eiq '<loc>[^<]*(/invite/|/es/invitacion/)' <<<"$sitemap"; then
  echo '::error::transactional invitation routes must not be listed in the sitemap' >&2
  exit 1
fi
echo 'SEO image redirects and pages OK; no Cloudflare analytics beacon in origin output'
