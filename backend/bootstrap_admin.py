import getpass

from backend.app.database import conectar
from backend.app.Services._validacao import gerar_hash_senha, texto_obrigatorio


def criar_primeiro_admin():
    nome = texto_obrigatorio(input("Nome do administrador: "), "Nome")
    email = texto_obrigatorio(input("E-mail do administrador: "), "E-mail").lower()
    telefone = texto_obrigatorio(input("Telefone do administrador: "), "Telefone")
    senha = getpass.getpass("Senha (mínimo 8 caracteres): ")
    confirmacao = getpass.getpass("Confirme a senha: ")

    if len(senha) < 8:
        raise ValueError("A senha precisa ter pelo menos 8 caracteres.")
    if senha != confirmacao:
        raise ValueError("As senhas não correspondem.")

    connection = conectar()
    cursor = None
    try:
        cursor = connection.cursor()
        cursor.execute("SELECT EXISTS(SELECT 1 FROM usuarios WHERE id_tipo = 3);")
        if cursor.fetchone()[0]:
            raise RuntimeError("Já existe uma conta administrativa.")

        cursor.execute("""
            INSERT INTO usuarios (nome, senha_hash, id_tipo)
            VALUES (%s, %s, 3)
            RETURNING id_usuario;
        """, (nome, gerar_hash_senha(senha)))
        id_usuario = cursor.fetchone()[0]
        cursor.execute("""
            INSERT INTO dados_usuario (id_usuario, email, telefone)
            VALUES (%s, %s, %s);
        """, (id_usuario, email, telefone))
        connection.commit()
        print(f"Conta administrativa criada (ID {id_usuario}).")
    except Exception:
        connection.rollback()
        raise
    finally:
        if cursor:
            cursor.close()
        connection.close()


if __name__ == "__main__":
    try:
        criar_primeiro_admin()
    except Exception as erro:
        print(f"Não foi possível criar o administrador: {erro}")