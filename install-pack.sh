#!/usr/bin/env sh
# Install one domain pack, or all checkers, at the versions pinned in checkers.json.
set -eu

ROOT=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
PACK=
LIST=0
TARGET=$PWD

usage() {
  cat <<'EOF'
Usage: ./install-pack.sh [options]

  --pack <name>   install only one domain pack
  --list          list domain packs and their members
  --cwd <dir>     run pnpm add in <dir> (default: current directory)
  -h, --help      show this help

Without --pack, installs all checkers at the versions pinned in checkers.json.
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
    --list)
      LIST=1
      shift
      ;;
    --cwd)
      [ $# -ge 2 ] || { echo "install-pack: --cwd needs a value" >&2; exit 2; }
      TARGET=$2
      shift 2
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

[ -d "$TARGET" ] || { echo "install-pack: not a directory: $TARGET" >&2; exit 2; }
command -v pnpm >/dev/null 2>&1 || { echo "install-pack: pnpm is required" >&2; exit 2; }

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
  console.error(`install-pack: unknown pack \"${pack}\" (choose: ${ids.join(', ')})`)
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

cd "$TARGET"
echo "install-pack: pnpm add in $TARGET"
pnpm add $SPECS
