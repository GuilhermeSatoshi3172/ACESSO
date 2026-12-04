from psycopg2 import IntegrityError
from flask import jsonify, request


def obter_json():
    dados = request.get_json(silent=True)
    if not isinstance(dados, dict):
        raise ValueError("O corpo da requisição deve ser um objeto JSON.")
    return dados


def executar(operacao, status_sucesso=200, mensagem=None):
    try:
        resultado = operacao()
    except ValueError as erro:
        return jsonify({"error": str(erro)}), 400
    except LookupError as erro:
        return jsonify({"error": str(erro)}), 404
    except IntegrityError:
        return jsonify({"error": "A operação conflita com registros relacionados."}), 409
    except Exception:
        return jsonify({"error": "Erro interno ao processar a requisição."}), 500

    if resultado is None:
        return jsonify({"error": "Registro não encontrado."}), 404

    if resultado is True and mensagem:
        return jsonify({"message": mensagem}), status_sucesso

    return jsonify({"data": resultado}), status_sucesso