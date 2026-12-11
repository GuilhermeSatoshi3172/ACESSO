from flask import Blueprint, g, jsonify

from backend.app.Services import lojas
from ._auth import requer_autenticacao
from ._http import executar, obter_json


lojas_bp = Blueprint("lojas", __name__)


def _verificar_acesso_loja(id_loja):
    if g.usuario["id_tipo"] == 3:
        return None
    if str(g.usuario.get("id_loja")) != str(id_loja):
        return jsonify({"error": "Acesso não permitido para esta loja."}), 403
    return None


@lojas_bp.get("")
def listar_lojas_publicas():
    return executar(lojas.listar_lojas_publicas)


@lojas_bp.get("/<id_loja>")
def obter_loja_publica(id_loja):
    return executar(lambda: lojas.obter_loja_publica(id_loja))


@lojas_bp.post("/usuarios")
@requer_autenticacao(3)
def cadastrar_usuario_loja():
    dados = obter_json()
    return executar(
        lambda: lojas.cadastrar_usuario_loja(
            dados.get("nome"),
            dados.get("senha"),
            dados.get("email"),
            dados.get("telefone"),
        ),
        status_sucesso=201,
    )


@lojas_bp.delete("/usuarios/<id_usuario>")
@requer_autenticacao(3)
def remover_usuario_loja(id_usuario):
    return executar(
        lambda: lojas.remover_usuario_loja(id_usuario),
        mensagem="Usuário da loja removido.",
    )


@lojas_bp.post("/usuarios/<id_usuario>/enderecos")
@requer_autenticacao(3)
def cadastrar_endereco_loja(id_usuario):
    dados = obter_json()
    return executar(
        lambda: lojas.cadastrar_endereco_loja(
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


@lojas_bp.put("/enderecos/<id_endereco>")
@requer_autenticacao(3)
def atualizar_endereco_loja(id_endereco):
    dados = obter_json()
    return executar(
        lambda: lojas.atualizar_endereco_loja(
            id_endereco,
            dados.get("nome_rua"),
            dados.get("numero_rua"),
            dados.get("cidade"),
            dados.get("cep"),
            dados.get("estado"),
            dados.get("complemento"),
        ),
        mensagem="Endereço da loja atualizado.",
    )


@lojas_bp.post("")
@requer_autenticacao(3)
def cadastrar_loja():
    dados = obter_json()
    return executar(
        lambda: lojas.cadastrar_loja(
            dados.get("id_usuario"),
            dados.get("nome_loja"),
            dados.get("cnpj"),
            dados.get("email_loja"),
            dados.get("telefone_loja"),
            dados.get("id_endereco"),
        ),
        status_sucesso=201,
    )


@lojas_bp.put("/<id_loja>")
@requer_autenticacao(2, 3)
def atualizar_dados_loja(id_loja):
    acesso = _verificar_acesso_loja(id_loja)
    if acesso:
        return acesso
    dados = obter_json()
    return executar(
        lambda: lojas.atualizar_dados_loja(
            id_loja,
            dados.get("nome_loja"),
            dados.get("cnpj"),
            dados.get("email_loja"),
            dados.get("telefone_loja"),
        ),
        mensagem="Dados da loja atualizados.",
    )


@lojas_bp.delete("/<id_loja>")
@requer_autenticacao(2, 3)
def remover_loja(id_loja):
    acesso = _verificar_acesso_loja(id_loja)
    if acesso:
        return acesso
    return executar(
        lambda: lojas.remover_loja(id_loja),
        mensagem="Loja removida.",
    )


@lojas_bp.get("/<id_loja>/produtos")
def listar_produtos(id_loja):
    return executar(lambda: lojas.listar_produtos(id_loja))


@lojas_bp.post("/<id_loja>/produtos")
@requer_autenticacao(2, 3)
def adicionar_produto(id_loja):
    acesso = _verificar_acesso_loja(id_loja)
    if acesso:
        return acesso
    dados = obter_json()
    return executar(
        lambda: lojas.adicionar_produto(
            id_loja,
            dados.get("nome_produto"),
            dados.get("id_categoria"),
            dados.get("preco"),
            dados.get("quantidade_estoque"),
            dados.get("unidade_medida"),
            dados.get("peso"),
        ),
        status_sucesso=201,
    )


@lojas_bp.put("/produtos/<id_produto>")
@requer_autenticacao(2, 3)
def atualizar_produto(id_produto):
    id_loja = None if g.usuario["id_tipo"] == 3 else g.usuario["id_loja"]
    dados = obter_json()
    return executar(
        lambda: lojas.atualizar_produto(
            id_produto,
            dados.get("nome_produto"),
            dados.get("id_categoria"),
            dados.get("preco"),
            dados.get("quantidade_estoque"),
            dados.get("unidade_medida"),
            dados.get("peso"),
            id_loja,
        ),
        mensagem="Produto atualizado.",
    )


@lojas_bp.patch("/produtos/<id_produto>/estoque")
@requer_autenticacao(2, 3)
def atualizar_estoque(id_produto):
    id_loja = None if g.usuario["id_tipo"] == 3 else g.usuario["id_loja"]
    dados = obter_json()
    return executar(
        lambda: lojas.atualizar_estoque(
            id_produto, dados.get("quantidade_estoque"), id_loja
        ),
        mensagem="Estoque atualizado.",
    )


@lojas_bp.delete("/produtos/<id_produto>")
@requer_autenticacao(2, 3)
def remover_produto(id_produto):
    id_loja = None if g.usuario["id_tipo"] == 3 else g.usuario["id_loja"]
    return executar(
        lambda: lojas.remover_produto(id_produto, id_loja),
        mensagem="Produto removido.",
    )


@lojas_bp.get("/<id_loja>/pedidos")
@requer_autenticacao(2, 3)
def listar_pedidos(id_loja):
    acesso = _verificar_acesso_loja(id_loja)
    if acesso:
        return acesso
    return executar(lambda: lojas.listar_pedidos(id_loja))


@lojas_bp.get("/<id_loja>/pedidos/<id_pedido>")
@requer_autenticacao(2, 3)
def obter_pedido(id_loja, id_pedido):
    acesso = _verificar_acesso_loja(id_loja)
    if acesso:
        return acesso
    return executar(lambda: lojas.obter_pedido(id_loja, id_pedido))


@lojas_bp.patch("/pedidos/<id_pedido>/status")
@requer_autenticacao(2)
def atualizar_status_pedido(id_pedido):
    dados = obter_json()
    return executar(
        lambda: lojas.atualizar_status_pedido(
            id_pedido, dados.get("novo_status"), g.usuario["id_loja"]
        ),
        mensagem="Status do pedido atualizado.",
    )


@lojas_bp.patch("/<id_loja>/pedidos/<id_pedido>/cancelamento")
@requer_autenticacao(2, 3)
def cancelar_pedido_loja(id_loja, id_pedido):
    acesso = _verificar_acesso_loja(id_loja)
    if acesso:
        return acesso
    return executar(
        lambda: lojas.cancelar_pedido(id_loja, id_pedido),
        mensagem="Pedido cancelado.",
    )