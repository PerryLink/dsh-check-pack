#!/usr/bin/env sh
# Install one domain pack, or all 53 checkers, as real DSH bundles.
# Each member is installed with `dsh plugin add name@version`, so the profile's
# bundle selection and cordis patch are handled by DSH itself. The old
# `pnpm add` path never selected the bundle and therefore did not insert rows.
set -eu

ROOT=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
PACK=
LIST=0
DRY_RUN=0
PROFILE=${DSH_PROFILE:-web}

usage() {
  cat <<'EOF'
Usage: ./install-pack.sh [options]

  --pack <name>      install only one domain pack
  --list             list domain packs and their members
  --dry-run          print dsh plugin add commands without executing or requiring dsh
  --profile <name>   DSH profile to install into (default: $DSH_PROFILE or web)
  -h, --help         show this help

Without --pack, installs all 53 checkers at the versions pinned in checkers.json.
EOF
}

while [ $# -gt 0 ]; do
  case "$1" in
    --pack)
      [ $# -ge 2 ] || { echo "install-pack: --pack needs a value" >&2; exit 2; }
      PACK=$2
      shift 2
      ;;
    --pack=*)
      PACK=${1#*=}
      shift
      ;;
    --profile)
      [ $# -ge 2 ] || { echo "install-pack: --profile needs a value" >&2; exit 2; }
      PROFILE=$2
      shift 2
      ;;
    --profile=*)
      PROFILE=${1#*=}
      shift
      ;;
    --list)
      LIST=1
      shift
      ;;
    --dry-run)
      DRY_RUN=1
      shift
      ;;
    -h|--help)
      usage
      exit 0
      ;;
    *)
      echo "install-pack: unknown option: $1" >&2
      usage >&2
      exit 2
      ;;
  esac
done

[ -n "$PROFILE" ] || { echo "install-pack: empty profile" >&2; exit 2; }
command -v node >/dev/null 2>&1 || { echo "install-pack: node is required" >&2; exit 2; }

SPECS=$(node --input-type=module - "$ROOT" "$PACK" "$LIST" <<'NODE'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

const [root, pack, list] = process.argv.slice(2)
const doc = JSON.parse(readFileSync(join(root, 'packs/packs.json'), 'utf8'))
const checkers = JSON.parse(readFileSync(join(root, 'checkers.json'), 'utf8'))
const versions = new Map(checkers.map((c) => [c.name, c.version]))
const ids = Object.keys(doc.packs)

if (list === '1') {
  for (const id of ids) {
    const entry = doc.packs[id]
    console.log(`${id}\t${entry.title}\t${entry.members.join(', ')}`)
  }
  process.exit(0)
}

if (pack && !ids.includes(pack)) {
  console.error(`install-pack: unknown pack "${pack}" (choose: ${ids.join(', ')})`)
  process.exit(2)
}

const names = pack ? doc.packs[pack].members : checkers.map((c) => c.name)
for (const name of names) {
  const version = versions.get(name)
  if (!version) {
    console.error(`install-pack: ${name} is not in checkers.json`)
    process.exit(2)
  }
  console.log(`${name}@${version}`)
}
NODE
)

if [ "$LIST" -eq 1 ]; then
  printf '%s\n' "$SPECS"
  exit 0
fi

if [ "$DRY_RUN" -eq 1 ]; then
  while IFS= read -r spec; do
    [ -n "$spec" ] || continue
    echo "dsh plugin --profile $PROFILE add $spec"
  done <<EOF
$SPECS
EOF
  exit 0
fi

command -v dsh >/dev/null 2>&1 || { echo "install-pack: dsh is required (install DeepSeek Harness first)" >&2; exit 2; }

if [ -z "$PACK" ]; then
  echo "install-pack: no --pack given; installing all 53 checkers into profile $PROFILE"
else
  echo "install-pack: installing pack $PACK into profile $PROFILE"
fi

failed=
count=0
while IFS= read -r spec; do
  [ -n "$spec" ] || continue
  count=$((count + 1))
  echo "== dsh plugin --profile $PROFILE add $spec"
  if ! dsh plugin --profile "$PROFILE" add "$spec"; then
    failed="$failed $spec"
  fi
done <<EOF
$SPECS
EOF

if [ -n "$failed" ]; then
  echo "install-pack: these failed, install them manually:$failed" >&2
  exit 1
fi
echo "install-pack: installed $count packages into profile $PROFILE"
