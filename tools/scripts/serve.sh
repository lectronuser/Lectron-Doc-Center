#!/usr/bin/env bash
# Start the live-reload preview server on http://localhost:8000.
#   --lan   listen on every network interface so other computers on the
#           same network can open the preview (make serve-lan)
# PORT changes the port (default 8000). Other arguments are passed to
# `zensical serve`.
set -euo pipefail
# shellcheck source=lib.sh
source "$(dirname "${BASH_SOURCE[0]}")/lib.sh"

port="${PORT:-8000}"
args=()
lan=0
for arg in "$@"; do
  if [[ "$arg" == "--lan" ]]; then lan=1; else args+=("$arg"); fi
done

"$ROOT_DIR/tools/scripts/bootstrap.sh"

cd "$ROOT_DIR"
if (( lan )); then
  args=(-a "0.0.0.0:$port" "${args[@]}")
  log "Serving site on the local network (Ctrl+C to stop):"
  for ip in $(hostname -I 2>/dev/null); do
    # IPv4 addresses only; skip Docker bridges
    [[ "$ip" == *.* && "$ip" != 172.17.* ]] || continue
    log "  http://$ip:$port/Lectron-Doc-Center/"
  done
  warn "Anyone on this network can open the preview while it runs"
else
  args=(-a "localhost:$port" "${args[@]}")
  log "Serving site (Ctrl+C to stop)"
fi
exec "$VENV_DIR/bin/zensical" serve "${args[@]}"
