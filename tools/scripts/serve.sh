#!/usr/bin/env bash
# Start the live-reload preview server on http://localhost:8000.
# Extra arguments are passed to `zensical serve`.
set -euo pipefail
# shellcheck source=lib.sh
source "$(dirname "${BASH_SOURCE[0]}")/lib.sh"

"$ROOT_DIR/tools/scripts/bootstrap.sh"

cd "$ROOT_DIR"
log "Serving site (Ctrl+C to stop)"
exec "$VENV_DIR/bin/zensical" serve "$@"
