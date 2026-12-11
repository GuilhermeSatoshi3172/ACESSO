import os
import secrets

from flask import Flask, jsonify, request

from backend.app.Routes.routes_admin import admin_bp
from backend.app.Routes.routes_auth import auth_bp
from backend.app.Routes.routes_catalogo import categorias_bp, catalogo_bp
from backend.app.Routes.routes_clientes import clientes_bp
from backend.app.Routes.routes_lojas import lojas_bp


def create_app():
	app = Flask(__name__)
	secret_key = os.getenv("APP_SECRET_KEY")
	if not secret_key and os.getenv("APP_ENV", "development").lower() == "production":
		raise RuntimeError("APP_SECRET_KEY deve estar configurada em produção.")
	app.config["SECRET_KEY"] = secret_key or secrets.token_urlsafe(32)
	app.config["MAX_CONTENT_LENGTH"] = 1024 * 1024
	app.register_blueprint(clientes_bp, url_prefix="/api/v1/clientes")
	app.register_blueprint(lojas_bp, url_prefix="/api/v1/lojas")
	app.register_blueprint(admin_bp, url_prefix="/api/v1/admin")
	app.register_blueprint(auth_bp, url_prefix="/api/v1/auth")
	app.register_blueprint(catalogo_bp, url_prefix="/api/v1/produtos")
	app.register_blueprint(categorias_bp, url_prefix="/api/v1/categorias")

	@app.after_request
	def add_cors_headers(response):
		origin = request.headers.get("Origin")
		raw_frontend_origins = os.getenv(
			"FRONTEND_ORIGINS",
			"http://localhost:5173,http://127.0.0.1:5173",
		)
		allowed_origins = {
			value.strip()
			for value in raw_frontend_origins.split(",")
			if value.strip()
		}
		print("CORS DEBUG Origin:", repr(origin), flush=True)
		print("CORS DEBUG FRONTEND_ORIGINS raw:", repr(raw_frontend_origins), flush=True)
		print("CORS DEBUG allowed_origins:", repr(sorted(allowed_origins)), flush=True)
		print("CORS DEBUG origin_authorized:", repr(origin in allowed_origins), flush=True)
		if origin in allowed_origins:
			response.headers["Access-Control-Allow-Origin"] = origin
			response.headers["Access-Control-Allow-Methods"] = "GET, POST, PUT, PATCH, DELETE, OPTIONS"
			response.headers["Access-Control-Allow-Headers"] = "Content-Type, Authorization"
			response.headers.add("Vary", "Origin")
		print(
			"CORS DEBUG header_added:",
			repr("Access-Control-Allow-Origin" in response.headers),
			flush=True,
		)
		return response

	@app.get("/api/v1/health")
	def health_check():
		return jsonify({"status": "ok"})

	@app.errorhandler(ValueError)
	def handle_validation_error(erro):
		return jsonify({"error": str(erro)}), 400

	return app


app = create_app()


if __name__ == "__main__":
	app.run(
		host="0.0.0.0",
		port=int(os.environ.get("PORT", 5000)),
		debug=False,
	)
