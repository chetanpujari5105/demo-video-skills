#!/bin/bash
# Each skill has to work when someone copies only its folder, so the shared files are copied into every template.
# bash sync.sh copies them, bash sync.sh --check fails if a copy differs.
cd "$(dirname "$0")"; bad=0
for s in launch story; do t=skills/demo-video-$s/template; [ -d $t ] || continue; mkdir -p $t/assets
  for f in studio.cjs sound.cjs kit.js load.js ui.js base.css package.json assets/Figtree.ttf assets/OFL-Figtree.txt assets/logo.svg; do
    if [ "$1" = --check ]; then cmp -s shared/$f $t/$f || { echo "different: $t/$f"; bad=1; }; else cp shared/$f $t/$f; fi; done; done
[ $bad = 0 ] && echo "shared files match" ; exit $bad
