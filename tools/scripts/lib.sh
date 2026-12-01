#!/usr/bin/env bash
# Shared helpers for tools/scripts/*.sh.
# Source this file, do not execute it:  source "$(dirname "$0")/lib.sh"

# Repository root, resolved from this file's location so scripts work
# no matter which directory they are called from.
ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
VENV_DIR="${VENV_DIR:-$ROOT_DIR/.venv}"
PYTHON="${PYTHON:-python3}"

# Colors only when writing to a terminal and NO_COLOR is not set.
if [[ -t 2 && -z "${NO_COLOR:-}" ]]; then
  _blue=$'\033[1;34m' _yellow=$'\033[1;33m' _red=$'\033[1;31m' _reset=$'\033[0m'
else
  _blue='' _yellow='' _red='' _reset=''
fi

log()  { printf '%s==>%s %s\n' "$_blue" "$_reset" "$*" >&2; }
warn() { printf '%swarning:%s %s\n' "$_yellow" "$_reset" "$*" >&2; }
die()  { printf '%serror:%s %s\n' "$_red" "$_reset" "$*" >&2; exit 1; }

require_cmd() {
  command -v "$1" >/dev/null 2>&1 || die "'$1' is required but not installed"
}
