#!/bin/zsh
# Updates the LKL data from this Mac instead of GitHub Actions: since 2026-12-07 lkl.lt answers
# GitHub's servers with "403 Forbidden", but it still answers a home connection.
#
# Runs from launchd in a separate clone of the repository (~/Library/Application Support/EUROLEAGUE-HUB-LKL),
# so it never touches the working copy you edit. Each run: reset the clone to origin/main, download, commit and
# push js/data.js only if the real data changed (same rules as .github/workflows/lkl.yml).
#
#   local_update.sh           quick check in the evening, full update before noon (what launchd runs)
#   local_update.sh quick     only update if a game has finished since the last update
#   local_update.sh full      full update: rosters, schedule changes
#   local_update.sh install   clone the repository and install the launchd job: every half hour
#                             17:13-00:43 (when LKL games end) and a full update at 07:23
#   local_update.sh uninstall remove the launchd job
# Log: ~/Library/Logs/krepsinis-lkl-update.log
#
# Everything is inside main() so zsh reads the whole file before running it: "git reset" below may
# replace this very file with a newer version mid-run.

main() {
  set -u
  export PATH="/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin"
  local mode="${1:-auto}"
  local repo="$HOME/Library/Application Support/EUROLEAGUE-HUB-LKL/repo"
  local label="com.krepsinis.lkl-update"
  local plist="$HOME/Library/LaunchAgents/$label.plist"
  if [ "$mode" = "auto" ]; then
    if [ "$(date +%H)" -ge 5 ] && [ "$(date +%H)" -lt 12 ]; then mode=full; else mode=quick; fi
  fi
  if [ "$mode" = "uninstall" ]; then
    launchctl bootout "gui/$(id -u)/$label" 2>/dev/null; rm -f "$plist"; echo "Removed $label."; return 0
  fi
  echo "=== $(date '+%Y-%m-%d %H:%M:%S') $mode"

  if [ ! -d "$repo/.git" ]; then
    mkdir -p "${repo:h}"
    git clone -q https://github.com/tomlebedev-cloud/krepsinis.git "$repo" || return 1
  fi
  if [ "$mode" = "install" ]; then
    install_job "$repo/lkl/local_update.sh" "$label" "$plist"; return
  fi
  cd "$repo" || return 1
  git fetch -q origin && git reset -q --hard origin/main || return 1

  cd lkl || return 1
  if [ "$mode" = "full" ]; then
    python3 -u update_data.py || return 1
  else
    python3 -u update_data.py --if-new || return 1
  fi

  # data.js always contains a new "updated" time; only commit when the real data changed
  if git diff --quiet -I '^const UPDATED' -- js/data.js; then
    echo "No new data."
    git checkout -q -- js/data.js
    return 0
  fi
  git add js/data.js
  git commit -q -m "Update LKL data ($(date -u +%Y-%m-%d), from the Mac)"
  # Four leagues update the same repository; if another one pushed first, rebase and try again.
  local i
  for i in 1 2 3 4 5; do
    git pull --rebase -q && git push -q && echo "Pushed." && return 0
    sleep $((i * 10))
  done
  return 1
}

install_job() {
  local script="$1" label="$2" plist="$3" times="" h m
  for h in 17 18 19 20 21 22 23 0; do
    for m in 13 43; do times+="<dict><key>Hour</key><integer>$h</integer><key>Minute</key><integer>$m</integer></dict>"; done
  done
  times+="<dict><key>Hour</key><integer>7</integer><key>Minute</key><integer>23</integer></dict>"
  mkdir -p "${plist:h}" "$HOME/Library/Logs"
  cat > "$plist" <<PLIST
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
  <key>Label</key><string>$label</string>
  <key>ProgramArguments</key><array><string>/bin/zsh</string><string>$script</string></array>
  <key>StartCalendarInterval</key><array>$times</array>
  <key>StandardOutPath</key><string>$HOME/Library/Logs/krepsinis-lkl-update.log</string>
  <key>StandardErrorPath</key><string>$HOME/Library/Logs/krepsinis-lkl-update.log</string>
</dict></plist>
PLIST
  launchctl bootout "gui/$(id -u)/$label" 2>/dev/null
  launchctl bootstrap "gui/$(id -u)" "$plist" && echo "Installed $label ($plist)."
}

main "$@"
