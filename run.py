import os
from werkzeug.serving import WSGIRequestHandler
from secureshop import create_app

app = create_app()


class SecureRequestHandler(WSGIRequestHandler):
    """Lab 4.5 Data-Leak hardening: suppress the default
    `Server: Werkzeug/<ver> Python/<ver>` banner that the WSGI server writes at
    the socket layer (below Flask's after_request hook, so response.headers.pop
    cannot reach it). Replaces it with a generic, non-version-disclosing token."""

    def version_string(self) -> str:
        return "SecureShop"


if __name__ == "__main__":
    host = os.environ.get("HOST", "0.0.0.0")
    port = int(os.environ.get("PORT", "5000"))
    debug = os.environ.get("FLASK_ENV", "development") == "development"
    app.run(host=host, port=port, debug=debug, request_handler=SecureRequestHandler)
