#!/bin/sh
# Run Hugo from its official container image, pinned by version and digest (in
# tools/hugo/Dockerfile), so nothing is installed on the host. Usage:
#   tools/hugo.sh serve    live preview at http://localhost:1313/ (this machine only)
#   tools/hugo.sh build    build into public/
#   tools/hugo.sh <args>   any other hugo command
#
# The image's entrypoint runs `npm i` when the project has a package.json and runs a
# hugo-docker-entrypoint.sh when one exists. This site has neither; keep it that way.
# It runs as your own user, so the files it writes in public/ are yours (and on a CI runner,
# the runner's), not the image's hugo user's.
set -eu
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"
# The image, pinned by version and digest, is named in tools/hugo/Dockerfile so Dependabot can update it.
IMAGE="$(sed -n 's/^FROM //p' tools/hugo/Dockerfile)"
case "$IMAGE" in ghcr.io/gohugoio/hugo:*@sha256:*) ;; *) echo "tools/hugo/Dockerfile must name ghcr.io/gohugoio/hugo pinned by digest" >&2; exit 1 ;; esac

run() {
  docker run --rm --init \
    --user "$(id -u):$(id -g)" \
    --cap-drop ALL --security-opt no-new-privileges \
    --read-only --tmpfs /tmp -e HUGO_CACHEDIR=/tmp/hugo_cache \
    -v "$ROOT":/project \
    "$@"
}

case "${1:-serve}" in
  serve)
    run --name barkley-site -p 127.0.0.1:1313:1313 "$IMAGE" \
      server --bind 0.0.0.0 --port 1313 --baseURL http://localhost:1313/ \
      --renderToMemory --buildDrafts --disableFastRender
    ;;
  build)
    run "$IMAGE" --gc --minify --cleanDestinationDir
    ;;
  *)
    run "$IMAGE" "$@"
    ;;
esac
