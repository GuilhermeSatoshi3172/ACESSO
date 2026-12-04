from flask import Blueprint

from backend.app.Services import admin
from ._auth import requer_autenticacao
from ._http import executar, obter_json


admin_bp = Blueprint("admin", __name__)


@admin_bp.post("/usuarios")
@requer_autenticacao(3)
def cadastrar_admin():
	dados = obter_json()
	return executar(
		lambda: admin.cadastrar_admin(
			dados.get("id_usuario"),
			dados.get("nome"),
			dados.get("senha"),
			dados.get("email"),
			dados.get("telefone"),
		),
		status_sucesso=201,
	)


@admin_bp.get("/usuarios")
@requer_autenticacao(3)
def listar_usuarios():
	return executar(admin.listar_usuarios)


@admin_bp.get("/lojas")
@requer_autenticacao(3)
def listar_lojas():
	return executar(admin.listar_lojas)


@admin_bp.get("/produtos")
@requer_autenticacao(3)
def listar_produtos():
	return executar(admin.listar_produtos)


@admin_bp.delete("/usuarios/<id_usuario>")
@requer_autenticacao(3)
def remover_usuario(id_usuario):
	return executar(
		lambda: admin.remover_usuario(id_usuario),
		mensagem="Usuário removido.",
	)


@admin_bp.delete("/lojas/<id_loja>")
@requer_autenticacao(3)
def remover_loja(id_loja):
	return executar(
		lambda: admin.remover_loja(id_loja),
		mensagem="Loja removida.",
	)


@admin_bp.delete("/produtos/<id_produto>")
@requer_autenticacao(3)
def remover_produto(id_produto):
	return executar(
		lambda: admin.remover_produto(id_produto),
		mensagem="Produto removido.",
	)




