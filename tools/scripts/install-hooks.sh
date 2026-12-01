#!/usr/bin/env bash
# Point git at the versioned hooks in tools/hooks/ (one-time, per clone).
set -euo pipefail
# shellcheck source=lib.sh
source "$(dirname "${BASH_SOURCE[0]}")/lib.sh"

git -C "$ROOT_DIR" config core.hooksPath tools/hooks
log "Git hooks enabled from tools/hooks/"
