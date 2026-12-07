#!/usr/bin/env bash
# Runs every smoke test in scripts/smoke against one Mongoose version.
# Usage: scripts/run-smoke.sh <mongoose version or dist-tag, e.g. latest, next, 9>
# File names are npm package names, with "__" instead of "/" for scoped packages.
set -euo pipefail
version="${1:?usage: run-smoke.sh <mongoose version>}"
root="$(cd "$(dirname "$0")/.." && pwd)"
work="$(mktemp -d)"
trap 'rm -rf -- "${work:?}"' EXIT

# Every stable exception must have a smoke test.
for pkg in $(node -e 'console.log(Object.keys(require(process.argv[1])).join("\n"))' "$root/scripts/stable.json"); do
  test -f "$root/scripts/smoke/${pkg//\//__}.cjs" || { echo "Missing smoke test for $pkg"; exit 1; }
done

failed=0
for test_file in "$root"/scripts/smoke/*.cjs; do
  name="$(basename "$test_file" .cjs)"
  pkg="${name//__//}"
  dir="$work/$name"
  mkdir -p "$dir"
  # --ignore-scripts: never run third-party install scripts
  (cd "$dir" && npm init -y >/dev/null && npm install --silent --ignore-scripts "mongoose@$version" "$pkg" >/dev/null)
  installed="$(node -p "require('$dir/node_modules/mongoose/package.json').version")"
  if SMOKE_DIR="$dir" node "$test_file"; then
    echo "PASS $pkg with Mongoose $installed"
  else
    echo "FAIL $pkg with Mongoose $installed"
    failed=1
  fi
done
exit "$failed"
