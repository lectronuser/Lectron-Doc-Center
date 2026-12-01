#!/usr/bin/env bash
# Create the project virtualenv (.venv) and install pinned dependencies,
# including the development tools from requirements-dev.txt.
# Re-installs only when the content of a requirements file has changed.
set -euo pipefail
# shellcheck source=lib.sh
source "$(dirname "${BASH_SOURCE[0]}")/lib.sh"

require_cmd "$PYTHON"
"$PYTHON" -m venv --help >/dev/null 2>&1 \
  || die "Python venv module missing (Debian/Ubuntu: sudo apt install python3-venv)"

requirements="$ROOT_DIR/requirements-dev.txt"
stamp="$VENV_DIR/.requirements.sha256"
wanted="$(cat "$ROOT_DIR/requirements.txt" "$requirements" | sha256sum | cut -d' ' -f1)"

if [[ -f "$stamp" && "$(<"$stamp")" == "$wanted" ]]; then
  log "Dependencies up to date"
  exit 0
fi

if [[ ! -x "$VENV_DIR/bin/python" ]]; then
  log "Creating virtualenv in .venv/"
  "$PYTHON" -m venv "$VENV_DIR"
fi

log "Installing dependencies from requirements-dev.txt"
"$VENV_DIR/bin/python" -m pip install --quiet --upgrade pip
"$VENV_DIR/bin/python" -m pip install --quiet --requirement "$requirements"

printf '%s\n' "$wanted" > "$stamp"
log "Dependencies installed"
