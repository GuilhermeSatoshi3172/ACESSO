from flask import Blueprint, g, jsonify

from backend.app.Services import clientes
from ._auth import requer_autenticacao
from ._http import executar, obter_json


clientes_bp = Blueprint("clientes", __name__)


@clientes_bp.post("")
def cadastrar_cliente():
    dados = obter_json()
    return executar(
        lambda: clientes.cadastrar_cliente(
            dados.get("nome"),
            dados.get("senha"),
            dados.get("email"),
            dados.get("telefone"),
        ),
        status_sucesso=201,
    )


@clientes_bp.post("/<id_usuario>/enderecos")
@requer_autenticacao(1)
def cadastrar_endereco(id_usuario):
    if str(g.usuario["id_usuario"]) != id_usuario:
        return jsonify({"error": "Acesso não permitido."}), 403
    dados = obter_json()
    return executar(
        lambda: clientes.cadastrar_endereco(
            id_usuario,
            dados.get("nome_rua"),
            dados.get("numero_rua"),
            dados.get("cidade"),
            dados.get("cep"),
            dados.get("estado"),
            dados.get("complemento"),
        ),
        status_sucesso=201,
    )


@clientes_bp.get("/enderecos")
@requer_autenticacao(1)
def listar_enderecos():
    return executar(lambda: clientes.listar_enderecos(g.usuario["id_usuario"]))


@clientes_bp.post("/pedidos")
@requer_autenticacao(1)
def finalizar_pedido():
    dados = obter_json()
    return executar(
        lambda: clientes.finalizar_pedido(
            g.usuario["id_usuario"],
            dados.get("id_endereco"),
            g.usuario.get("id_carrinho"),
            dados.get("id_loja"),
        ),
        status_sucesso=201,
    )


@clientes_bp.get("/carrinhos/<id_carrinho>/itens")
@requer_autenticacao(1)
def obter_itens_carrinho(id_carrinho):
    if str(g.usuario.get("id_carrinho")) != id_carrinho:
        return jsonify({"error": "Acesso não permitido."}), 403
    return executar(lambda: clientes.obter_itens_carrinho(id_carrinho))


@clientes_bp.post("/carrinhos/<id_carrinho>/itens")
@requer_autenticacao(1)
def adicionar_item_carrinho(id_carrinho):
    if str(g.usuario.get("id_carrinho")) != id_carrinho:
        return jsonify({"error": "Acesso não permitido."}), 403
    dados = obter_json()
    return executar(
        lambda: clientes.adicionar_item_carrinho(
            id_carrinho,
            dados.get("id_produto"),
            dados.get("quantidade"),
        ),
        status_sucesso=201,
    )


@clientes_bp.patch("/carrinhos/<id_carrinho>/itens/<id_produto>")
@requer_autenticacao(1)
def atualizar_item_carrinho(id_carrinho, id_produto):
    if str(g.usuario.get("id_carrinho")) != id_carrinho:
        return jsonify({"error": "Acesso não permitido."}), 403
    dados = obter_json()
    return executar(
        lambda: clientes.atualizar_item_carrinho(
            id_carrinho,
            id_produto,
            dados.get("quantidade"),
        ),
        mensagem="Carrinho atualizado.",
    )


@clientes_bp.delete("/carrinhos/<id_carrinho>/itens/<id_produto>")
@requer_autenticacao(1)
def remover_item_carrinho(id_carrinho, id_produto):
    if str(g.usuario.get("id_carrinho")) != id_carrinho:
        return jsonify({"error": "Acesso não permitido."}), 403
    return executar(
        lambda: clientes.remover_item_carrinho(id_carrinho, id_produto),
        mensagem="Item removido do carrinho.",
    )


@clientes_bp.patch("/pedidos/<id_pedido>/cancelamento")
@requer_autenticacao(1)
def cancelar_pedido(id_pedido):
    return executar(
        lambda: clientes.cancelar_pedido(g.usuario["id_usuario"], id_pedido),
        mensagem="Pedido cancelado.",
    )


@clientes_bp.put("/<id_usuario>/enderecos/<id_endereco>")
@requer_autenticacao(1)
def atualizar_endereco(id_usuario, id_endereco):
    if str(g.usuario["id_usuario"]) != id_usuario:
        return jsonify({"error": "Acesso não permitido."}), 403
    dados = obter_json()
    return executar(
        lambda: clientes.atualizar_endereco(
            id_endereco,
            id_usuario,
            dados.get("nome_rua"),
            dados.get("cidade"),
            dados.get("cep"),
            dados.get("estado"),
            dados.get("complemento"),
        ),
        mensagem="Endereço atualizado.",
    )


@clientes_bp.delete("/<id_usuario>")
@requer_autenticacao(1)
def desativar_conta(id_usuario):
    if str(g.usuario["id_usuario"]) != id_usuario:
        return jsonify({"error": "Acesso não permitido."}), 403
    return executar(
        lambda: clientes.desativar_conta(id_usuario),
        mensagem="Conta desativada.",
    )