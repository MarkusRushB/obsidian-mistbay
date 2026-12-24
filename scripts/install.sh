#!/usr/bin/env bash
set -euo pipefail

if [ $# -lt 1 ]; then
  echo "Usage: ./scripts/install.sh \"/path/to/your/ObsidianVault\""
  exit 1
fi

VAULT_PATH="$1"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(dirname "$SCRIPT_DIR")"
OBS_DIR="$VAULT_PATH/.obsidian"

mkdir -p "$OBS_DIR/themes/Mistbay" "$OBS_DIR/plugins/mistbay-glass" "$OBS_DIR/snippets"

cp -R "$REPO_ROOT/theme/." "$OBS_DIR/themes/Mistbay/"
cp "$REPO_ROOT/plugin/manifest.json" "$REPO_ROOT/plugin/main.js" "$OBS_DIR/plugins/mistbay-glass/"
cp "$REPO_ROOT/snippets/Mistbay-motion.css" "$OBS_DIR/snippets/"

echo "[OK] Mistbay 2.0 installed into: $VAULT_PATH"
echo "Enable in Obsidian:"
echo "  1. Settings -> Appearance -> Theme -> Mistbay (Light or Dark)"
echo "  2. Settings -> Appearance -> CSS snippets -> Mistbay-motion"
echo "  3. Settings -> Community plugins -> Mistbay Glass"
