#!/bin/bash
# Each skill has to work when someone copies only its folder, so the shared files are copied into every template.
# bash sync.sh copies them, bash sync.sh --check fails if a copy differs.
cd "$(dirname "$0")"; bad=0
page='launch story'                                                                              # films made of web page parts (kit.js)
silent='checklist word-swap light-lines hello mascot ui-reel'                                    # films painted on a canvas (canvas/paint.js)
voiced='match-cut gradient dark-set code-wall one-shape road numbers ink-line then-now specimen' # the same, with a voice
in3d=' dark-set road numbers then-now specimen '                                                 # these also use three.js (canvas/world.js)
one(){ [ -e "$1" ] || return; if [ "$check" ]; then cmp -s "$1" "$2" || { echo "different: $2"; bad=1; }; else mkdir -p "$(dirname "$2")"; cp "$1" "$2"; fi; }
[ "$1" = --check ] && check=1
base='studio.cjs sound.cjs load.js assets/Figtree.ttf assets/OFL-Figtree.txt assets/logo.svg'
for s in $page; do for f in $base kit.js ui.js base.css package.json; do one shared/$f skills/demo-video-$s/template/$f; done; done
for s in $silent $voiced; do t=skills/demo-video-$s/template; [ -d $t ] || continue
  for f in $base; do one shared/$f $t/$f; done
  for f in paint.js screens.js; do one shared/canvas/$f $t/$f; done
  one shared/canvas/GUIDE.md $t/../GUIDE.md
  if [[ "$in3d" = *" $s "* ]]; then one shared/canvas/world.js $t/world.js; one shared/canvas/package-3d.json $t/package.json; else one shared/package.json $t/package.json; fi
done
for s in $voiced; do [ -d skills/demo-video-$s ] && one skills/demo-video-story/template/voice.py skills/demo-video-$s/template/voice.py; done
# the example's own words, so studio.cjs can tell when they are still in somebody's real film
for s in $silent $voiced; do t=skills/demo-video-$s/template; [ -f $t/product.js ] || continue
  node -e 'global.window={};require(require("path").resolve(process.argv[1]));const o=new Set,go=v=>typeof v==="string"?/^\S+ \S+ \S/.test(v)&&o.add(v):v&&typeof v==="object"&&Object.values(v).forEach(go);go(window.PRODUCT);process.stdout.write([...o].join("\n")+"\n")' $t/product.js > /tmp/demo-video-example.txt
  one /tmp/demo-video-example.txt $t/example.txt; done
[ $bad = 0 ] && echo "shared files match" ; exit $bad
