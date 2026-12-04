#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"

if ! command -v node >/dev/null 2>&1; then
  echo "[LOI] Chua cai dat Node.js. Vui long tai Node.js LTS tai https://nodejs.org"
  exit 1
fi

if [ ! -d "node_modules" ]; then
  echo "Dang cai dat thu vien lan dau..."
  npm install
fi

echo "Dang khoi dong ML Zero-to-Hero tai http://localhost:5173 ..."
if command -v open >/dev/null 2>&1; then
  (sleep 2 && open "http://localhost:5173") &
elif command -v xdg-open >/dev/null 2>&1; then
  (sleep 2 && xdg-open "http://localhost:5173") &
fi

npm run dev
