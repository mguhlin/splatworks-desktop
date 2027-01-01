"""Serve the two Playwright fixtures with consistent browser module types."""
import os
import sys
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer


class TestAssets(SimpleHTTPRequestHandler):
    # Windows file associations can otherwise serve .mjs as text/plain.
    extensions_map = {
        **SimpleHTTPRequestHandler.extensions_map,
        ".js": "text/javascript",
        ".mjs": "text/javascript",
        ".wasm": "application/wasm",
    }


if __name__ == "__main__":
    port = int(sys.argv[1])
    root = {
        4194: "frontend",
        4195: os.environ.get("SPLAT_BROWSER_SOURCE") or "../drawsplat_github",
    }[port]
    handler = partial(TestAssets, directory=root)
    with ThreadingHTTPServer(("127.0.0.1", port), handler) as server:
        server.serve_forever()
