#!/bin/zsh
# Prepares the pictures and films (Leen's finished ones first), then rebuilds the page. Works without internet.
# ./build.sh fast  skips the pictures and films
cd "${0:A:h}"; export PATH="/opt/homebrew/bin:$PATH"
[[ "$1" == fast ]] || node tools/cut.mjs || exit 1
NODE_PATH="$HOME/.claude/skills/teardown/node_modules" "$HOME/.claude/skills/teardown/node_modules/.bin/esbuild" src/main.js --bundle --format=iife --minify --target=safari15 \
  --loader:.webp=dataurl --loader:.jpg=dataurl --outfile=assets/app.js --log-level=warning && echo "Done. Open index.html."
