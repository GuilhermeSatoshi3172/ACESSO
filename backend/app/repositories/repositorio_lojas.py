from backend.app.database import conectar
from psycopg2.extras import RealDictCursor


def lista_lojas_publicas():
    connection = conectar()

    if connection is None:
        return None

    cursor = None
    try:
        cursor = connection.cursor(cursor_factory=RealDictCursor)
        cursor.execute("""
            SELECT l.id_loja, l.nome_loja, e.cidade, e.estado,
                   COUNT(p.id_produto)::integer AS quantidade_produtos
            FROM loja AS l
            JOIN endereco AS e ON e.id_endereco = l.id_endereco
            LEFT JOIN produtos AS p ON p.id_loja = l.id_loja
            GROUP BY l.id_loja, l.nome_loja, e.cidade, e.estado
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


def obter_loja_publica(id_loja):
    connection = conectar()

    if connection is None:
        return None

    cursor = None
    try:
        cursor = connection.cursor(cursor_factory=RealDictCursor)
        cursor.execute("""
            SELECT l.id_loja, l.nome_loja, e.cidade, e.estado,
                   COUNT(p.id_produto)::integer AS quantidade_produtos
            FROM loja AS l
            JOIN endereco AS e ON e.id_endereco = l.id_endereco
            LEFT JOIN produtos AS p ON p.id_loja = l.id_loja
            WHERE l.id_loja = %s
            GROUP BY l.id_loja, l.nome_loja, e.cidade, e.estado;
        """, (id_loja,))
        row = cursor.fetchone()
        return dict(row) if row else None
    except Exception:
        connection.rollback()
        raise
    finally:
        if cursor:
            cursor.close()
        connection.close()


def lista_catalogo_publico():
    connection = conectar()

    if connection is None:
        return None

    cursor = None
    try:
        cursor = connection.cursor(cursor_factory=RealDictCursor)
        cursor.execute("""
            SELECT p.id_produto, p.id_loja, p.id_categoria, p.nome_produto,
                   p.preco_produto, p.quantidade_estoque, p.unidade_medida,
                   p.peso_produto, c.categoria, l.nome_loja
            FROM produtos AS p
            JOIN categoria AS c ON c.id_categoria = p.id_categoria
            JOIN loja AS l ON l.id_loja = p.id_loja
            WHERE p.quantidade_estoque > 0
            ORDER BY p.nome_produto;
        """)
        return [dict(row) for row in cursor.fetchall()]
    except Exception:
        connection.rollback()
        raise
    finally:
        if cursor:
            cursor.close()
        connection.close()


def lista_categorias_publicas():
    connection = conectar()
    cursor = None
    try:
        cursor = connection.cursor(cursor_factory=RealDictCursor)
        cursor.execute("""
            SELECT id_categoria, categoria
            FROM categoria
            ORDER BY categoria;
        """)
        return [dict(row) for row in cursor.fetchall()]
    except Exception:
        connection.rollback()
        raise
    finally:
        if cursor:
            cursor.close()
        connection.close()


# Relacionado a criação de usuário e endereço da loja, junto a funçõoes de atualização e remoção de usuário, endereço e loja.
def cria_usuario_loja(nome, senha_hash, email, telefone):
    connection = conectar()

    if connection is None:
        return None

    cursor = None
    id_tipo = 2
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

        return id_usuario

    except Exception:
        connection.rollback()
        raise

    finally:
        if cursor:
            cursor.close()
        connection.close()


def remove_usuario_loja(id_usuario):
    connection = conectar()

    if connection is None:
        return None

    cursor = None

    try:
        cursor = connection.cursor()
        cursor.execute("""
            DELETE FROM usuarios
            WHERE id_usuario = %s;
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


def endereco_loja(id_usuario, nome_rua, numero_rua, cidade, cep, estado, complemento):
    connection = conectar()

    if connection is None:
        return None

    cursor = None

    try:
        cursor = connection.cursor()
        cursor.execute("""
        INSERT INTO endereco(id_usuario, nome_rua, numero_casa, cidade, cep, estado, complementos)
        VALUES (%s, %s ,%s ,%s ,%s ,%s ,%s)
        RETURNING id_endereco;
        """, (id_usuario, nome_rua, numero_rua, cidade, cep, estado, complemento))
        id_endereco = cursor.fetchone()[0]
        connection.commit()

        return id_endereco

    except Exception:
        connection.rollback()
        raise

    finally:
        if cursor:
            cursor.close()
        connection.close()


def atualiza_endereco_loja(id_endereco, nome_rua, numero_rua, cidade, cep, estado, complemento):
    connection = conectar()

    if connection is None:
        return None

    cursor = None

    try:
        cursor = connection.cursor()
        cursor.execute("""
            UPDATE endereco
            SET nome_rua = %s,
                numero_casa = %s,
                cidade = %s,
                cep = %s,
                estado = %s,
                complementos = %s
            WHERE id_endereco = %s;
        """, (nome_rua, numero_rua, cidade, cep, estado, complemento, id_endereco))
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


def cria_loja(id_usuario, nome_loja, cnpj, email_loja, telefone_loja, id_endereco):
    connection = conectar()

    if connection is None:
        return None

    cursor = None

    try:
        cursor = connection.cursor()
        cursor.execute("""
            INSERT INTO loja (id_usuario, nome_loja, cnpj, email_loja, telefone_loja, id_endereco)
            VALUES (%s, %s, %s, %s, %s, %s)
            RETURNING id_loja;
        """, (id_usuario, nome_loja, cnpj, email_loja, telefone_loja, id_endereco))
        id_loja = cursor.fetchone()[0]
        connection.commit()

        return id_loja

    except Exception:
        connection.rollback()
        raise

    finally:
        if cursor:
            cursor.close()
        connection.close()


def atualiza_dados_loja(id_loja, nome_loja, cnpj, email_loja, telefone_loja):
    connection = conectar()

    if connection is None:
        return None

    cursor = None

    try:
        cursor = connection.cursor()
        cursor.execute("""
            UPDATE loja
            SET nome_loja = %s,
                cnpj = %s,
                email_loja = %s,
                telefone_loja = %s
            WHERE id_loja = %s;
        """, (nome_loja, cnpj, email_loja, telefone_loja, id_loja))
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
            DELETE FROM loja
            WHERE id_loja = %s;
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

#Relacionado a produtos, pedidos e estoque da loja, junto a funçõoes de atualização e remoção de produtos e pedidos.
def adiciona_produto(id_loja, nome_produto, id_categoria, preco, quantidade_estoque, unidade_medida, peso):
    connection = conectar()

    if connection is None:
        return None

    cursor = None

    try:
        cursor = connection.cursor()
        cursor.execute("""
            INSERT INTO produtos (id_loja, nome_produto, id_categoria, preco_produto, quantidade_estoque, unidade_medida, peso_produto)
            VALUES (%s, %s, %s, %s, %s, %s, %s)
            RETURNING id_produto;
        """, (id_loja, nome_produto, id_categoria, preco, quantidade_estoque, unidade_medida, peso))
        id_produto = cursor.fetchone()[0]
        connection.commit()

        return id_produto

    except Exception:
        connection.rollback()
        raise

    finally:
        if cursor:
            cursor.close()
        connection.close()


def lista_produtos_loja(id_loja):
    connection = conectar()

    if connection is None:
        return None

    cursor = None

    try:
        cursor = connection.cursor(cursor_factory=RealDictCursor)
        cursor.execute("""
            SELECT p.id_produto, p.id_loja, p.id_categoria, c.categoria,
                   p.nome_produto, p.preco_produto, p.quantidade_estoque,
                   p.unidade_medida, p.peso_produto
            FROM produtos AS p
            JOIN categoria AS c ON c.id_categoria = p.id_categoria
            WHERE p.id_loja = %s
            ORDER BY p.nome_produto;
        """, (id_loja,))
        return [dict(produto) for produto in cursor.fetchall()]

    except Exception:
        connection.rollback()
        raise

    finally:
        if cursor:
            cursor.close()
        connection.close()


def atualiza_produto(id_produto, nome_produto, id_categoria, preco, quantidade_estoque, unidade_medida, peso, id_loja=None):
    connection = conectar()

    if connection is None:
        return None

    cursor = None

    try:
        cursor = connection.cursor()
        if id_loja is None:
            cursor.execute("""
                UPDATE produtos
                SET nome_produto = %s,
                    id_categoria = %s,
                    preco_produto = %s,
                    quantidade_estoque = %s,
                    unidade_medida = %s,
                    peso_produto = %s
                WHERE id_produto = %s;
            """, (nome_produto, id_categoria, preco, quantidade_estoque, unidade_medida, peso, id_produto))
        else:
            cursor.execute("""
                UPDATE produtos
                SET nome_produto = %s,
                    id_categoria = %s,
                    preco_produto = %s,
                    quantidade_estoque = %s,
                    unidade_medida = %s,
                    peso_produto = %s
                WHERE id_produto = %s AND id_loja = %s;
            """, (nome_produto, id_categoria, preco, quantidade_estoque, unidade_medida, peso, id_produto, id_loja))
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


def atualiza_estoque_produto(id_produto, nova_quantidade, id_loja=None):
    
    connection = conectar()

    if connection is None:
        return None

    cursor = None

    try:
        cursor = connection.cursor()
        if id_loja is None:
            cursor.execute("""
                UPDATE produtos
                SET quantidade_estoque = %s
                WHERE id_produto = %s;
            """, (nova_quantidade, id_produto))
        else:
            cursor.execute("""
                UPDATE produtos
                SET quantidade_estoque = %s
                WHERE id_produto = %s AND id_loja = %s;
            """, (nova_quantidade, id_produto, id_loja))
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


def remove_produto(id_produto, id_loja=None):
    connection = conectar()

    if connection is None:
        return None

    cursor = None

    try:
        cursor = connection.cursor()
        if id_loja is None:
            cursor.execute("""
                DELETE FROM produtos
                WHERE id_produto = %s;
            """, (id_produto,))
        else:
            cursor.execute("""
                DELETE FROM produtos
                WHERE id_produto = %s AND id_loja = %s;
            """, (id_produto, id_loja))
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


def lista_pedidos_loja(id_loja):
    connection = conectar()

    if connection is None:
        return None

    cursor = None

    try:
        cursor = connection.cursor(cursor_factory=RealDictCursor)
        cursor.execute("""
            SELECT p.id_pedido, p.id_loja, p.id_usuario, u.nome AS nome_cliente,
                   p.data, p.status_pedido, p.valor_total,
                   COALESCE(
                       json_agg(json_build_object(
                           'id_produto', ip.id_produto,
                           'nome_produto', pr.nome_produto,
                           'quantidade', ip.quantidade,
                           'preco_unitario', ip.preco_unitario
                       )) FILTER (WHERE ip.id_item IS NOT NULL),
                       '[]'::json
                   ) AS itens
            FROM pedidos AS p
            JOIN usuarios AS u ON u.id_usuario = p.id_usuario
            LEFT JOIN item_pedido AS ip ON ip.id_pedido = p.id_pedido
            LEFT JOIN produtos AS pr ON pr.id_produto = ip.id_produto
            WHERE p.id_loja = %s
            GROUP BY p.id_pedido, p.id_loja, p.id_usuario, u.nome,
                     p.data, p.status_pedido, p.valor_total
            ORDER BY p.data DESC;
        """, (id_loja,))
        return [dict(row) for row in cursor.fetchall()]

    except Exception:
        connection.rollback()
        raise

    finally:
        if cursor:
            cursor.close()
        connection.close()


def checa_pedido(id_loja, id_pedido):
    connection = conectar()

    if connection is None:
        return None

    cursor = None

    try:
        cursor = connection.cursor(cursor_factory=RealDictCursor)
        cursor.execute("""
            SELECT p.id_pedido, p.id_loja, p.id_usuario, u.nome AS nome_cliente,
                   p.data, p.status_pedido, p.valor_total,
                   COALESCE(
                       json_agg(json_build_object(
                           'id_produto', ip.id_produto,
                           'nome_produto', pr.nome_produto,
                           'quantidade', ip.quantidade,
                           'preco_unitario', ip.preco_unitario
                       )) FILTER (WHERE ip.id_item IS NOT NULL),
                       '[]'::json
                   ) AS itens
            FROM pedidos AS p
            JOIN usuarios AS u ON u.id_usuario = p.id_usuario
            LEFT JOIN item_pedido AS ip ON ip.id_pedido = p.id_pedido
            LEFT JOIN produtos AS pr ON pr.id_produto = ip.id_produto
            WHERE p.id_loja = %s AND p.id_pedido = %s
            GROUP BY p.id_pedido, p.id_loja, p.id_usuario, u.nome,
                     p.data, p.status_pedido, p.valor_total;
        """, (id_loja, id_pedido))
        pedido = cursor.fetchone()

        return dict(pedido) if pedido else None

    except Exception:
        connection.rollback()
        raise

    finally:
        if cursor:
            cursor.close()
        connection.close()


def atualiza_status_pedido(id_pedido, novo_status, id_loja=None):
    connection = conectar()

    if connection is None:
        return None

    cursor = None

    try:
        cursor = connection.cursor()
        if id_loja is None:
            cursor.execute("""
                UPDATE pedidos
                SET status_pedido = %s
                WHERE id_pedido = %s;
            """, (novo_status, id_pedido))
        else:
            cursor.execute("""
                UPDATE pedidos
                SET status_pedido = %s
                WHERE id_pedido = %s AND id_loja = %s;
            """, (novo_status, id_pedido, id_loja))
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


def cancela_pedido(id_loja, id_pedido):
    connection = conectar()

    if connection is None:
        return None

    cursor = None

    try:
        cursor = connection.cursor()
        cursor.execute("""
            UPDATE pedidos
            SET status_pedido = 'CANCELADO'
            WHERE id_loja = %s AND id_pedido = %s;
        """, (id_loja, id_pedido))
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
