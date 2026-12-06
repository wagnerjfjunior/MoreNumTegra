#!/bin/bash
# Uso: run_validators.sh <repo> <saida.tsv>   — executa todos scripts/validate-*.mjs e scripts/test-*.mjs; grava "arquivo<TAB>exit".
cd "$1" || exit 2
: > "$2"
for f in scripts/validate-*.mjs scripts/test-*.mjs; do
  timeout 120 node "$f" >/tmp/val_out.txt 2>&1; rc=$?
  printf "%s\t%s\n" "$f" "$rc" >> "$2"
done
echo FIM >> "$2"
