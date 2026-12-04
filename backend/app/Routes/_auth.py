from functools import wraps

from flask import g, jsonify, request

from backend.app.Services import autenticacao


def requer_autenticacao(*tipos_permitidos):
    def decorar(funcao):
        @wraps(funcao)
        def wrapper(*args, **kwargs):
            authorization = request.headers.get("Authorization", "")
            esquema, _, token = authorization.partition(" ")
            if esquema.lower() != "bearer" or not token:
                return jsonify({"error": "Autenticação necessária."}), 401

            try:
                usuario = autenticacao.usuario_da_sessao(token)
            except LookupError as erro:
                return jsonify({"error": str(erro)}), 401
            except Exception:
                return jsonify({"error": "Não foi possível validar a sessão."}), 503

            if tipos_permitidos and usuario["id_tipo"] not in tipos_permitidos:
                return jsonify({"error": "Acesso não permitido para este perfil."}), 403

            g.usuario = usuario
            return funcao(*args, **kwargs)

        return wrapper

    return decorar