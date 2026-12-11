
from backend.app.database import conectar
from psycopg2.extras import RealDictCursor


def cria_admin(nome, senha_hash, email, telefone):
    connection = conectar()

    if connection is None:
        return None

    cursor = None
    id_tipo = 3
    try:
        cursor = connection.cursor()
        cursor.execute("""
            INSERT INTO usuarios (nome, senha_hash, id_tipo)
            VALUES (%s, %s, %s)
            RETURNING id_usuario;
        """, (nome, senha_hash, id_tipo))

        id_usuario = cursor.fetchone()[0]

        cursor.execute("""
            INSERT INTO dados_usuario (id_usuario, email, telefone)
            VALUES (%s, %s, %s);
        """, (id_usuario, email, telefone))
        connection.commit()

        resposta = "admin cadastrado com sucesso"
        return resposta

    except Exception:
        connection.rollback()
        raise

    finally:
        if cursor:
            cursor.close()
        connection.close()


def lista_usuarios():
    connection = conectar()

    if connection is None:
        return None

    cursor = None
    try:
        cursor = connection.cursor(cursor_factory=RealDictCursor)
        cursor.execute("""
            SELECT u.id_usuario, u.nome, u.id_tipo, d.email, d.telefone
            FROM usuarios u
            JOIN dados_usuario d ON u.id_usuario = d.id_usuario;
        """)
        return [dict(row) for row in cursor.fetchall()]

    except Exception:
        connection.rollback()
        raise

    finally:
        if cursor:
            cursor.close()
        connection.close()


def lista_lojas():
    connection = conectar()

    if connection is None:
        return None

    cursor = None
    try:
        cursor = connection.cursor(cursor_factory=RealDictCursor)
        cursor.execute("""
            SELECT l.id_loja, l.nome_loja, l.cnpj, u.nome AS nome_responsavel,
                   d.email, l.telefone_loja, e.cidade, e.estado
            FROM loja l
            JOIN usuarios u ON l.id_usuario = u.id_usuario
            JOIN dados_usuario d ON u.id_usuario = d.id_usuario
            JOIN endereco e ON e.id_endereco = l.id_endereco
            ORDER BY l.nome_loja;
        """)
        return [dict(row) for row in cursor.fetchall()]

    except Exception:
        connection.rollback()
        raise

    finally:
        if cursor:
            cursor.close()
        connection.close()


def lista_produtos():
    connection = conectar()

    if connection is None:
        return None

    cursor = None
    try:
        cursor = connection.cursor(cursor_factory=RealDictCursor)
        cursor.execute("""
            SELECT p.id_produto, p.id_loja, l.nome_loja, p.nome_produto,
                   p.id_categoria, c.categoria, p.preco_produto,
                   p.quantidade_estoque, p.unidade_medida, p.peso_produto
            FROM produtos AS p
            JOIN loja AS l ON l.id_loja = p.id_loja
            JOIN categoria AS c ON c.id_categoria = p.id_categoria
            ORDER BY l.nome_loja, p.nome_produto;
        """)
        return [dict(row) for row in cursor.fetchall()]
    except Exception:
        connection.rollback()
        raise
    finally:
        if cursor:
            cursor.close()
        connection.close()


def remove_usuario(id_usuario):
    connection = conectar()

    if connection is None:
        return None

    cursor = None

    try:
        cursor = connection.cursor()
        cursor.execute("""
            DELETE FROM dados_usuario WHERE id_usuario = %s;
        """, (id_usuario,))
        cursor.execute("""
            DELETE FROM usuarios WHERE id_usuario = %s;
        """, (id_usuario,))
        if cursor.rowcount == 0:
            return None
        connection.commit()
        return True

    except Exception:
        connection.rollback()
        raise

    finally:
        if cursor:
            cursor.close()
        connection.close()


def remove_loja(id_loja):
    connection = conectar()

    if connection is None:
        return None

    cursor = None

    try:
        cursor = connection.cursor()
        cursor.execute("""
            DELETE FROM loja WHERE id_loja = %s;
        """, (id_loja,))
        if cursor.rowcount == 0:
            return None
        connection.commit()
        return True

    except Exception:
        connection.rollback()
        raise

    finally:
        if cursor:
            cursor.close()
        connection.close()


def remove_produto(id_produto):
    connection = conectar()

    if connection is None:
        return None

    cursor = None

    try:
        cursor = connection.cursor()
        cursor.execute("""
            DELETE FROM produtos WHERE id_produto = %s;
        """, (id_produto,))
        if cursor.rowcount == 0:
            return None
        connection.commit()
        return True

    except Exception:
        connection.rollback()
        raise

    finally:
        if cursor:
            cursor.close()
        connection.close()

