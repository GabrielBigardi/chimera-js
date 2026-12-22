#!/bin/bash
# Builds the engine, or passes other arguments on to chi: ./build.sh, ./build.sh check.
# CHI is the compiler to use. The warnings left out (CHI0304) are about other tasks changing
# top-level variables in between two statements; the engine has only one task.
cd "$(dirname "$0")" || exit 1
[ $# = 0 ] && set -- build --release -o "build/chijs$([ "$OS" = Windows_NT ] && echo .exe)"
${CHI:-chi} "$@" 2>&1 | awk '/warning CHI0304/ { skip = 1; next } skip && /^( |  help)/ { next } { skip = 0; print }'
exit "${PIPESTATUS[0]}"
