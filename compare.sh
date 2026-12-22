#!/bin/bash
# Runs each JavaScript file with Node and with the engine, and shows the lines that differ.
engine="$(dirname "$0")/build/chijs"
[ -f "$engine.exe" ] && engine="$engine.exe"
out="$(mktemp -d)"
failed=0
for file in "$@"
do
    node "$file" 2>&1 | tr -d '\r' > "$out/node.txt"
    "$engine" "$file" 2>&1 | tr -d '\r' > "$out/chijs.txt"
    if cmp -s "$out/node.txt" "$out/chijs.txt"
    then echo "$file: same as Node, $(wc -l < "$out/node.txt" | tr -d ' ') lines"
    else
        failed=1
        echo "$file: differs from Node"
        diff -a "$out/node.txt" "$out/chijs.txt" | cut -c1-300 | head -40
    fi
done
rm -r "$out"
exit $failed
