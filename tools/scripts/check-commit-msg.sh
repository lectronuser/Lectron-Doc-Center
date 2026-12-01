#!/usr/bin/env bash
# Validate a commit message against Conventional Commits:
#   <type>(<scope>)!: <subject>
# Usage: check-commit-msg.sh <file-with-message>
set -euo pipefail
# shellcheck source=lib.sh
source "$(dirname "${BASH_SOURCE[0]}")/lib.sh"

msg_file="${1:?usage: check-commit-msg.sh <message-file>}"
types='feat|fix|docs|style|refactor|perf|test|build|ci|chore|revert'
max_subject=72

# First line that is not a git comment
subject="$(grep -v '^#' "$msg_file" | head -n1)"

# Messages created by git itself are accepted as-is
if [[ "$subject" =~ ^(Merge|Revert\ \"|fixup!|squash!|amend!) ]]; then
  exit 0
fi

usage() {
  die "$1
  got:      $subject
  expected: <type>(<scope>): <subject>   e.g. docs(jetson): fix UART pin table
  types:    ${types//|/, }
  scopes:   see tools/commit-scopes.txt"
}

re="^($types)(\(([a-z0-9-]+)\))?!?: (.+)$"
[[ "$subject" =~ $re ]] || usage "Commit subject does not follow Conventional Commits"

scope="${BASH_REMATCH[3]}"
text="${BASH_REMATCH[4]}"

if [[ -n "$scope" ]] \
  && ! grep -v '^#' "$ROOT_DIR/tools/commit-scopes.txt" | grep -qx -- "$scope"; then
  usage "Unknown scope '$scope'"
fi
(( ${#subject} <= max_subject )) || usage "Subject is ${#subject} characters (max $max_subject)"
[[ "$text" != *. ]] || usage "Subject must not end with a period"
[[ "$text" =~ ^[a-z0-9] ]] || usage "Subject must start with a lowercase letter or digit"

# A blank line must separate the subject from the body
second="$(grep -v '^#' "$msg_file" | sed -n 2p)"
[[ -z "$second" ]] || usage "Leave a blank line between subject and body"
