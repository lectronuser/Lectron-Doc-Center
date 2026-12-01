#!/usr/bin/env bash
# Start the live-reload preview server on http://127.0.0.1:8000.
# Extra arguments are passed to `mkdocs serve` (e.g. --dev-addr 0.0.0.0:8000).
set -euo pipefail
# shellcheck source=lib.sh
source "$(dirname "${BASH_SOURCE[0]}")/lib.sh"

"$ROOT_DIR/tools/scripts/bootstrap.sh"

cd "$ROOT_DIR"
log "Serving site (Ctrl+C to stop)"
exec "$VENV_DIR/bin/mkdocs" serve "$@"
