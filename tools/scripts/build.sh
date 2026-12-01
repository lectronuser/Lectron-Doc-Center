#!/usr/bin/env bash
# Build the site into site/. Strict mode: any warning fails the build.
# Extra arguments are passed to `mkdocs build`.
set -euo pipefail
# shellcheck source=lib.sh
source "$(dirname "${BASH_SOURCE[0]}")/lib.sh"

"$ROOT_DIR/tools/scripts/bootstrap.sh"

cd "$ROOT_DIR"
log "Building site into site/"
"$VENV_DIR/bin/mkdocs" build --strict "$@"
