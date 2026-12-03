#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

echo "Starting PathSathi BD Backend on http://127.0.0.1:8000 ..."
(cd "$ROOT_DIR/backend" && python3 -m uvicorn app.main:app --host 127.0.0.1 --port 8000) &
BACKEND_PID=$!

echo "Starting PathSathi BD Frontend on http://127.0.0.1:3000 ..."
(cd "$ROOT_DIR/frontend" && python3 server.py) &
FRONTEND_PID=$!

trap 'kill $BACKEND_PID $FRONTEND_PID 2>/dev/null || true' EXIT INT TERM
wait
