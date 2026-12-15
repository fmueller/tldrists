#!/usr/bin/env bash
set -euo pipefail

script_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
extractor="$script_dir/changelog-release-notes.sh"
tmp_dir="$(mktemp -d)"
trap 'rm -rf "$tmp_dir"' EXIT

fail() {
  printf 'FAIL: %s\n' "$*" >&2
  exit 1
}

cat >"$tmp_dir/CHANGELOG.md" <<'EOF'
# Changelog

## [Unreleased]

## [0.11.0]

### Added

- Share links name the type.

## [0.10.0]

## [0.9.0]

### Fixed

- Something.
EOF

output="$(bash "$extractor" 0.11.0 "$tmp_dir/CHANGELOG.md")" || fail "0.11.0 was refused"
[[ "$output" == *"Share links name the type."* ]] || fail "0.11.0 notes missing: $output"
[[ "$output" != *"0.10.0"* ]] || fail "0.11.0 notes ran into the next section"
[[ "$output" != "### Added"*"Something."* ]] || fail "0.11.0 notes include a later section"

if bash "$extractor" 0.10.0 "$tmp_dir/CHANGELOG.md" >/dev/null 2>&1; then
  fail "an empty section was accepted"
fi
if bash "$extractor" 1.0.0 "$tmp_dir/CHANGELOG.md" >/dev/null 2>&1; then
  fail "a missing section was accepted"
fi

echo "changelog checks passed"
