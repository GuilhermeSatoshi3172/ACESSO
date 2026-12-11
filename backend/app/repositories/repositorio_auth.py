from psycopg2.extras import RealDictCursor

from backend.app.database import conectar


def _buscar_usuario(consulta, parametros):
    connection = conectar()
    cursor = None
    try:
        cursor = connection.cursor(cursor_factory=RealDictCursor)
        cursor.execute(consulta, parametros)
        usuario = cursor.fetchone()
        return dict(usuario) if usuario else None
    except Exception:
        connection.rollback()
        raise
    finally:
        if cursor:
            cursor.close()
        connection.close()


def obter_usuario_por_email(email):
    return _buscar_usuario(
        """
        SELECT u.id_usuario, u.nome, u.senha_hash, u.id_tipo, u.status_conta,
               d.email, d.telefone, l.id_loja,
               (
                   SELECT c.id_carrinho
                   FROM carrinho AS c
                   WHERE c.id_usuario = u.id_usuario
                     AND c.status_carrinho = 'ATIVO'
                   ORDER BY c.id_carrinho DESC
                   LIMIT 1
               ) AS id_carrinho
        FROM usuarios AS u
        JOIN dados_usuario AS d ON d.id_usuario = u.id_usuario
        LEFT JOIN loja AS l ON l.id_usuario = u.id_usuario
        WHERE LOWER(d.email) = LOWER(%s)
        LIMIT 1;
        """,
        (email,),
    )


def obter_usuario_por_id(id_usuario):
    return _buscar_usuario(
        """
        SELECT u.id_usuario, u.nome, u.id_tipo, u.status_conta,
               d.email, d.telefone, l.id_loja,
               (
                   SELECT c.id_carrinho
                   FROM carrinho AS c
                   WHERE c.id_usuario = u.id_usuario
                     AND c.status_carrinho = 'ATIVO'
                   ORDER BY c.id_carrinho DESC
                   LIMIT 1
               ) AS id_carrinho
        FROM usuarios AS u
        JOIN dados_usuario AS d ON d.id_usuario = u.id_usuario
        LEFT JOIN loja AS l ON l.id_usuario = u.id_usuario
        WHERE u.id_usuario = %s
        LIMIT 1;
        """,
        (id_usuario,),
    )


def cria_loja_completa(
    nome,
    senha_hash,
    email,
    telefone,
    nome_loja,
    cnpj,
    nome_rua,
    numero_casa,
    cidade,
    cep,
    estado,
    complementos=None,
):
    connection = conectar()
    cursor = None
    try:
        cursor = connection.cursor()
        cursor.execute(
            """
            INSERT INTO usuarios (nome, senha_hash, id_tipo)
            VALUES (%s, %s, 2)
            RETURNING id_usuario;
            """,
            (nome, senha_hash),
        )
        id_usuario = cursor.fetchone()[0]

        cursor.execute(
            """
            INSERT INTO dados_usuario (id_usuario, email, telefone)
            VALUES (%s, %s, %s);
            """,
            (id_usuario, email, telefone),
        )

        cursor.execute(
            """
            INSERT INTO endereco
                (id_usuario, nome_rua, numero_casa, cidade, cep, estado, complementos)
            VALUES (%s, %s, %s, %s, %s, %s, %s)
            RETURNING id_endereco;
            """,
            (id_usuario, nome_rua, numero_casa, cidade, cep, estado, complementos),
        )
        id_endereco = cursor.fetchone()[0]

        cursor.execute(
            """
            INSERT INTO loja
                (id_usuario, nome_loja, cnpj, id_endereco, email_loja, telefone_loja)
            VALUES (%s, %s, %s, %s, %s, %s)
            RETURNING id_loja;
            """,
            (id_usuario, nome_loja, cnpj, id_endereco, email, telefone),
        )
        id_loja = cursor.fetchone()[0]
        connection.commit()
        return {"id_usuario": id_usuario, "id_loja": id_loja}
    except Exception:
        connection.rollback()
        raise
    finally:
        if cursor:
            cursor.close()
        connection.close()