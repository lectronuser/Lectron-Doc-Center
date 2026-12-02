#!/usr/bin/env bash
# Run every quality check on the files tracked by git.
# Used by the pre-commit hook and by CI, so both enforce the same rules.
set -euo pipefail
# shellcheck source=lib.sh
source "$(dirname "${BASH_SOURCE[0]}")/lib.sh"

require_cmd git
require_cmd shellcheck
"$ROOT_DIR/tools/scripts/bootstrap.sh"
cd "$ROOT_DIR"

failed=0
run() {
  local name="$1"; shift
  log "$name"
  if ! "$@"; then
    warn "$name failed"
    failed=1
  fi
}

# Tracked files matching the given pathspecs, NUL-separated. Files deleted in
# the working tree but not yet committed are skipped.
tracked() {
  local file
  while IFS= read -r -d '' file; do
    [[ -e "$file" ]] && printf '%s\0' "$file"
  done < <(git ls-files -z -- "$@")
}

whitespace() {
  local rc=0 file
  # Trailing whitespace and CRLF line endings in text files (-I skips binaries)
  if git grep -I -n -E $'[ \t\r]+$' -- . ; then rc=1; fi
  # Missing newline at end of file
  while IFS= read -r -d '' file; do
    if [[ -s "$file" && -n "$(tail -c1 "$file")" ]]; then
      echo "$file: missing newline at end of file"
      rc=1
    fi
  done < <(git grep -I -z -l -e '' -- .)
  return "$rc"
}

yaml()     { tracked '*.yml' '*.yaml' '.yamllint' | xargs -0 -r "$VENV_DIR/bin/yamllint" --strict; }
markdown() { tracked '*.md' | xargs -0 -r "$VENV_DIR/bin/pymarkdown" --config .pymarkdown.yml scan; }
shell()    { { tracked '*.sh'; tracked 'tools/hooks/*'; } | xargs -0 -r shellcheck; }

run "Whitespace and line endings" whitespace
run "YAML (yamllint)" yaml
run "Markdown (pymarkdown)" markdown
run "Shell scripts (shellcheck)" shell

if (( failed )); then
  die "Some checks failed"
fi
log "All checks passed"
