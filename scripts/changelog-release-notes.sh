#!/usr/bin/env bash
# Print the CHANGELOG.md section for one version, without its heading.
#
# Usage: scripts/changelog-release-notes.sh <version> [changelog]
# Fails when the section is missing or empty, so the release workflow refuses
# a tag that has no notes.
set -euo pipefail

version="${1:-}"
changelog="${2:-CHANGELOG.md}"
if [ -z "$version" ]; then
  echo "changelog-release-notes: missing version argument" >&2
  exit 2
fi
if [ ! -f "$changelog" ]; then
  echo "changelog-release-notes: $changelog not found" >&2
  exit 2
fi

notes="$(awk -v version="$version" '
  $0 ~ "^## \\[" version "\\]" { inside = 1; next }
  inside && /^## \[/ { exit }
  inside { print }
' "$changelog" | sed -e '/./,$!d')"

if [ -z "$(printf '%s' "$notes" | tr -d '[:space:]')" ]; then
  echo "changelog-release-notes: no notes for $version in $changelog" >&2
  exit 1
fi
printf '%s\n' "$notes"
