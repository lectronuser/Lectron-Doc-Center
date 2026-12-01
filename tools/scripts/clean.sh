#!/usr/bin/env bash
# Remove build output. Pass --all to also remove the virtualenv.
set -euo pipefail
# shellcheck source=lib.sh
source "$(dirname "${BASH_SOURCE[0]}")/lib.sh"

log "Removing site/"
rm -rf "$ROOT_DIR/site"

if [[ "${1:-}" == "--all" ]]; then
  log "Removing .venv/"
  rm -rf "$VENV_DIR"
fi
