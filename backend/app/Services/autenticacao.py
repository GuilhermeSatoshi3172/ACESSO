import bcrypt
from flask import current_app
from itsdangerous import BadSignature, SignatureExpired, URLSafeTimedSerializer

from backend.app.repositories import repositorio_auth
from ._validacao import texto_obrigatorio


TIPOS_USUARIO = {"cliente": 1, "lojista": 2, "admin": 3}
TEMPO_SESSAO_SEGUNDOS = 60 * 60 * 8


def _serializador():
    return URLSafeTimedSerializer(
        current_app.config["SECRET_KEY"],
        salt="sessao-acesso-v1",
    )


def _usuario_publico(usuario):
    return {
        "id_usuario": usuario["id_usuario"],
        "nome": usuario["nome"],
        "email": usuario["email"],
        "id_tipo": usuario["id_tipo"],
        "id_loja": usuario.get("id_loja"),
        "id_carrinho": usuario.get("id_carrinho"),
    }


def autenticar(email, senha, tipo):
    email = texto_obrigatorio(email, "E-mail").lower()
    senha = texto_obrigatorio(senha, "Senha")
    tipo = texto_obrigatorio(tipo, "Tipo de conta").lower()
    id_tipo_esperado = TIPOS_USUARIO.get(tipo)
    if id_tipo_esperado is None:
        raise ValueError("Tipo de conta inválido.")

    usuario = repositorio_auth.obter_usuario_por_email(email)
    if (
        not usuario
        or usuario["id_tipo"] != id_tipo_esperado
        or (usuario.get("status_conta") or "ATIVO").upper() == "INATIVO"
        or not bcrypt.checkpw(senha.encode("utf-8"), usuario["senha_hash"].encode("ascii"))
    ):
        raise LookupError("E-mail ou senha inválidos.")

    usuario_publico = _usuario_publico(usuario)
    token = _serializador().dumps({"id_usuario": usuario["id_usuario"]})
    return {
        "token": token,
        "expires_in": TEMPO_SESSAO_SEGUNDOS,
        "user": usuario_publico,
    }


def usuario_da_sessao(token):
    try:
        payload = _serializador().loads(token, max_age=TEMPO_SESSAO_SEGUNDOS)
    except SignatureExpired as erro:
        raise LookupError("Sessão expirada.") from erro
    except BadSignature as erro:
        raise LookupError("Sessão inválida.") from erro

    usuario = repositorio_auth.obter_usuario_por_id(payload.get("id_usuario"))
    if not usuario or (usuario.get("status_conta") or "ATIVO").upper() == "INATIVO":
        raise LookupError("Sessão inválida.")
    return _usuario_publico(usuario)


def cadastrar_loja(dados):
    nome = texto_obrigatorio(dados.get("nome"), "Nome do responsável")
    senha = texto_obrigatorio(dados.get("senha"), "Senha")
    if len(senha) < 8:
        raise ValueError("A senha deve ter pelo menos 8 caracteres.")
    email = texto_obrigatorio(dados.get("email"), "E-mail").lower()
    telefone = texto_obrigatorio(dados.get("telefone"), "Telefone")
    nome_loja = texto_obrigatorio(dados.get("nome_loja"), "Nome da loja")
    cnpj = texto_obrigatorio(dados.get("cnpj"), "CNPJ")
    nome_rua = texto_obrigatorio(dados.get("nome_rua"), "Rua")
    numero_casa = texto_obrigatorio(str(dados.get("numero_casa", "")), "Número")
    cidade = texto_obrigatorio(dados.get("cidade"), "Cidade")
    cep = texto_obrigatorio(dados.get("cep"), "CEP")
    estado = texto_obrigatorio(dados.get("estado"), "Estado")
    complementos = dados.get("complementos")

    resultado = repositorio_auth.cria_loja_completa(
        nome,
        bcrypt.hashpw(senha.encode("utf-8"), bcrypt.gensalt()).decode("ascii"),
        email,
        telefone,
        nome_loja,
        cnpj,
        nome_rua,
        numero_casa,
        cidade,
        cep,
        estado,
        complementos.strip() if isinstance(complementos, str) else None,
    )
    return resultado