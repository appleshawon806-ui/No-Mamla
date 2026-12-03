"""Lightweight Frontend Dev Server with /api proxy to PathSathi BD Backend."""

import http.server
import os
import socketserver
import urllib.error
import urllib.request
from pathlib import Path

FRONTEND_DIR = Path(__file__).resolve().parent
BACKEND_ORIGIN = os.environ.get("PATHSATHI_BACKEND_URL", "http://127.0.0.1:8000")
PORT = int(os.environ.get("PATHSATHI_FRONTEND_PORT", "3000"))


class ProxyStaticHandler(http.server.SimpleHTTPRequestHandler):
    """Serve frontend static assets and proxy /api/* requests to FastAPI backend."""

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(FRONTEND_DIR), **kwargs)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0")
        self.send_header("Pragma", "no-cache")
        super().end_headers()

    def _proxy_api(self):
        target = f"{BACKEND_ORIGIN}{self.path}"
        content_len = int(self.headers.get("Content-Length", 0))
        body = self.rfile.read(content_len) if content_len > 0 else None
        headers = {"Content-Type": self.headers.get("Content-Type", "application/json")}
        req = urllib.request.Request(target, data=body, headers=headers, method=self.command)
        try:
            with urllib.request.urlopen(req, timeout=10) as resp:
                data = resp.read()
                self.send_response(resp.status)
                for k, v in resp.getheaders():
                    if k.lower() in ("content-type",):
                        self.send_header(k, v)
                self.send_header("Content-Length", str(len(data)))
                self.end_headers()
                self.wfile.write(data)
        except urllib.error.HTTPError as err:
            data = err.read()
            self.send_response(err.code)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(data)))
            self.end_headers()
            self.wfile.write(data)
        except Exception as exc:
            msg = f'{{"detail":"Backend unavailable: {exc}"}}'.encode("utf-8")
            self.send_response(502)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(msg)))
            self.end_headers()
            self.wfile.write(msg)

    def do_GET(self):
        if self.path.startswith("/api"):
            return self._proxy_api()
        return super().do_GET()

    def do_POST(self):
        if self.path.startswith("/api"):
            return self._proxy_api()
        self.send_error(405)

    def do_PUT(self):
        if self.path.startswith("/api"):
            return self._proxy_api()
        self.send_error(405)

    def do_DELETE(self):
        if self.path.startswith("/api"):
            return self._proxy_api()
        self.send_error(405)

    def log_message(self, format, *args):
        pass


class ReusableTCPServer(socketserver.ThreadingMixIn, socketserver.TCPServer):
    allow_reuse_address = True


if __name__ == "__main__":
    with ReusableTCPServer(("127.0.0.1", PORT), ProxyStaticHandler) as httpd:
        print(f"PathSathi BD Frontend running at http://127.0.0.1:{PORT}")
        httpd.serve_forever()
