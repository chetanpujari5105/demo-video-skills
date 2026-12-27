#!/bin/bash
# glass, showreel and brand-film share one engine, and each skill folder must work on its own. Edit it in demo-video-glass, then run this.
# bash sync-films.sh copies the engine, bash sync-films.sh --check fails if a copy differs.
cd "$(dirname "$0")/skills" || exit 1; bad=0; from=demo-video-glass/template
for s in showreel brand-film; do for f in studio.cjs sound.cjs stage.js app.js shapes.js base.css index.html product.js logo.svg package.json .gitignore test.cjs sounds/README.md; do
  to=demo-video-$s/template/$f
  if [ "$1" = --check ]; then cmp -s "$from/$f" "$to" || { echo "different: $to"; bad=1; }; else cp "$from/$f" "$to"; fi
done; done
[ $bad = 0 ] && echo "film engines match"; exit $bad
