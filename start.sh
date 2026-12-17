#!/usr/bin/env bash
# Start BioSwim Academy locally on http://localhost:8766 (runs alongside Keel math_webapp on :8765)
# Usage: bash start.sh   (or ./start.sh). Press Ctrl+C to stop.

PORT=8766
URL="http://localhost:$PORT"
cd "$(dirname "$(readlink -f "$0")")" || exit 1

open_browser() {
  [ -n "$NO_OPEN" ] && return
  if command -v xdg-open >/dev/null; then xdg-open "$URL" >/dev/null 2>&1 &
  else echo "Open $URL in your browser."; fi
}

if python3 -c "import socket,sys; s=socket.socket(); sys.exit(0 if s.connect_ex(('127.0.0.1', $PORT)) == 0 else 1)"; then
  echo "BioSwim Academy is already running at $URL"
  open_browser
  exit 0
fi

echo "Starting BioSwim Academy locally at $URL  (press Ctrl+C to stop)"
( sleep 1; open_browser ) &
exec python3 -c '
import http.server, mimetypes, sys
mimetypes.add_type("application/javascript", ".js")
mimetypes.add_type("text/css", ".css")
class H(http.server.SimpleHTTPRequestHandler):
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map, ".js": "application/javascript", ".mjs": "application/javascript"}
    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()
http.server.ThreadingHTTPServer(("127.0.0.1", int(sys.argv[1])), H).serve_forever()
' "$PORT"
