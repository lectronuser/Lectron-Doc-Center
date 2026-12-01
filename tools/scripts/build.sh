#!/usr/bin/env bash
# Build the site into site/. Strict mode: broken links or anchors fail the
# build; postbuild.py then checks images/assets and versions CSS/JS URLs.
# Extra arguments are passed to `zensical build`.
set -euo pipefail
# shellcheck source=lib.sh
source "$(dirname "${BASH_SOURCE[0]}")/lib.sh"

"$ROOT_DIR/tools/scripts/bootstrap.sh"

cd "$ROOT_DIR"
log "Building site into site/"
"$VENV_DIR/bin/zensical" build --clean --strict "$@"
"$VENV_DIR/bin/python" "$ROOT_DIR/tools/scripts/postbuild.py" "$ROOT_DIR/zensical.toml" "$ROOT_DIR/site"
