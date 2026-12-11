from flask import Blueprint, g, jsonify

from backend.app.Services import autenticacao
from ._http import executar, obter_json
from ._auth import requer_autenticacao


auth_bp = Blueprint("autenticacao", __name__)


@auth_bp.post("/login")
def login():
    dados = obter_json()
    try:
        resultado = autenticacao.autenticar(
            dados.get("email"), dados.get("senha"), dados.get("tipo")
        )
    except LookupError:
        return jsonify({"error": "E-mail ou senha inválidos."}), 401
    except ValueError as erro:
        return jsonify({"error": str(erro)}), 400
    except Exception:
        return jsonify({"error": "Não foi possível concluir o login."}), 500
    return jsonify({"data": resultado})


@auth_bp.post("/cadastro/lojista")
def cadastrar_loja():
    dados = obter_json()
    return executar(lambda: autenticacao.cadastrar_loja(dados), status_sucesso=201)


@auth_bp.get("/me")
@requer_autenticacao()
def obter_sessao():
    return jsonify({"data": g.usuario})