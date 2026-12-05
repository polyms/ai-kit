#!/usr/bin/env bash
set -euo pipefail

REPO="$(cd "$(dirname "$0")" && pwd -P)"
CURSOR="$HOME/.cursor"
CLAUDE="$HOME/.claude"

TARGET="${1:-all}"
case "$TARGET" in
  all|codex|copilot|cursor|claude) ;;
  *) echo "Usage: bash bootstrap.sh [all|codex|copilot|cursor|claude]" >&2; exit 1 ;;
esac

# Configuration and backup parents must not redirect installer writes.
check_plain_directory() {
  local directory="$1"
  if [ -L "$directory" ] || { [ -e "$directory" ] && [ ! -d "$directory" ]; }; then
    echo "Refusing redirected or non-directory configuration/backup path: $directory. Inspect it before rerunning." >&2
    return 1
  fi
}

backup_entry() {
  local target="$1" directory="$2" base destination i=1
  [ -e "$target" ] || [ -L "$target" ] || return 0
  check_plain_directory "$(dirname "$directory")"
  check_plain_directory "$directory"
  mkdir -p "$directory"
  base="$directory/$(basename "$target").bak"
  destination="$base"
  while [ -e "$destination" ] || [ -L "$destination" ]; do
    destination="$base.$i"
    i=$((i+1))
  done
  mv "$target" "$destination"
  echo "Backup: $target -> $destination"
}

# Never follow a foreign discovery-root symlink into another checkout or user directory.
check_root() {
  local source="$1" target="$2" entry kind config physical found=false
  if [ ! -d "$source" ]; then
    echo "Missing AI Kit source directory: $source. Repair the checkout before rerunning." >&2
    return 1
  fi
  kind="$(basename "$target")"
  for entry in "$source"/*; do
    if valid_source "$kind" "$entry"; then found=true; break; fi
  done
  if [ "$found" = false ]; then
    echo "No installable AI Kit $kind in $source. Repair the checkout before rerunning." >&2
    return 1
  fi
  if [ -L "$target" ]; then
    if [ -e "$target" ] && ! [ "$target" -ef "$source" ]; then
      echo "Refusing to modify linked discovery directory: $target. Inspect it and migrate its entries first." >&2
      return 1
    fi
  elif [ -e "$target" ] && [ ! -d "$target" ]; then
    echo "Discovery path is not a directory: $target. Preserve it and repair the path before rerunning." >&2
    return 1
  elif [ -d "$target" ] && [ "$target" -ef "$source" ]; then
    echo "Discovery directory resolves to the kit source: $target. Inspect parent directory links." >&2
    return 1
  fi
  config="$(dirname "$target")"
  check_plain_directory "$config"
  physical="$(cd "$(dirname "$config")" && pwd -P)/$(basename "$config")"
  case "$physical" in
    "$REPO"|"$REPO"/*)
      echo "Configuration directory resolves inside the kit checkout: $config. Use a separate client directory." >&2
      return 1 ;;
  esac
  check_plain_directory "$config/ai-kit-backups"
  check_plain_directory "$config/ai-kit-backups/roots"
  check_plain_directory "$config/ai-kit-backups/$kind"
}

valid_source() {
  local kind="$1" source="$2"
  case "$kind" in
    skills) [ -d "$source" ] && [ -f "$source/SKILL.md" ] ;;
    agents) [ -f "$source" ] && [[ "$source" == *.md ]] ;;
    rules) [ -f "$source" ] && [[ "$source" == *.mdc ]] ;;
  esac
}

# Match links owned by this checkout, including relative and dangling entry links.
owned_link() {
  local source="$1" target="$2" link parent
  [ -L "$target" ] || return 1
  link="$(readlink "$target")"
  link="${link%/}"
  [ "$(basename "$link")" = "$(basename "$target")" ] || return 1
  case "$link" in /*) ;; *) link="$(dirname "$target")/$link" ;; esac
  parent="$(cd "$(dirname "$link")" 2>/dev/null && pwd -P)" || return 1
  [ "$parent" = "$source" ]
}

install_entries() {
  local client="$1" kind="$2" source="$3"
  local target="$client/$kind" entry destination backup="$client/ai-kit-backups/$kind"
  check_root "$source" "$target"
  # Migrate the legacy whole-directory Cursor link (or a broken root) without touching its source.
  if [ -L "$target" ]; then
    backup_entry "$target" "$client/ai-kit-backups/roots"
  fi
  mkdir -p "$target"

  for entry in "$target"/*; do
    if owned_link "$source" "$entry" && ! valid_source "$kind" "$source/$(basename "$entry")"; then
      backup_entry "$entry" "$backup"
    fi
  done

  for entry in "$source"/*; do
    valid_source "$kind" "$entry" || continue
    destination="$target/$(basename "$entry")"
    if [ -L "$destination" ] && [ "$destination" -ef "$entry" ]; then continue; fi
    backup_entry "$destination" "$backup"
    ln -s "$entry" "$destination"
    echo "Linked: $destination -> $entry"
  done
}

# Shared native guidance must exist before changing any selected client.
for reference in client-compatibility.md portable-skills.md; do
  if [ ! -s "$REPO/docs/agents/$reference" ]; then
    echo "Missing AI Kit reference: $REPO/docs/agents/$reference. Repair the checkout before rerunning." >&2
    exit 1
  fi
done

# Detect incompatible roots before installing any selected client.
if [ "$TARGET" = all ] || [ "$TARGET" = cursor ]; then
  check_root "$REPO/skills" "$CURSOR/skills"
  check_root "$REPO/agents" "$CURSOR/agents"
  check_root "$REPO/.cursor/rules" "$CURSOR/rules"
fi
if [ "$TARGET" = all ] || [ "$TARGET" = claude ]; then
  check_root "$REPO/skills" "$CLAUDE/skills"
  check_root "$REPO/agents" "$CLAUDE/agents"
fi

if [ "$TARGET" = all ] || [ "$TARGET" = codex ] || [ "$TARGET" = copilot ]; then
  node "$REPO/scripts/bootstrap-clients.mjs" "$TARGET"
fi

if [ "$TARGET" = all ] || [ "$TARGET" = cursor ]; then
  install_entries "$CURSOR" skills "$REPO/skills"
  install_entries "$CURSOR" agents "$REPO/agents"
  install_entries "$CURSOR" rules "$REPO/.cursor/rules"
fi

if [ "$TARGET" = all ] || [ "$TARGET" = claude ]; then
  install_entries "$CLAUDE" skills "$REPO/skills"
  install_entries "$CLAUDE" agents "$REPO/agents"
fi

echo ""
echo "Done. Restart your editor or start a new chat session."
