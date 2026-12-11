
from decimal import Decimal

from backend.app.database import conectar
from psycopg2.extras import RealDictCursor

# Relacionado a criação de usuário e endereço do cliente, junto a funçõoes de atualização e remoção de usuário, endereço e cliente.
def cria_cliente(nome, senha_hash, email, telefone):
    connection = conectar()

    if connection is None:
        return None

    cursor = None
    id_tipo = 1
    try:
        cursor = connection.cursor()
        cursor.execute("""
            INSERT INTO usuarios (nome, senha_hash, id_tipo)
            VALUES (%s, %s, %s)
            RETURNING id_usuario;
        """, (nome, senha_hash, id_tipo))

        id_usuario = cursor.fetchone()[0]

        cursor.execute("""
        INSERT INTO carrinho(id_usuario, data, status_carrinho)
        VALUES (%s, CURRENT_TIMESTAMP, 'ATIVO')
        RETURNING id_carrinho;
        """, (id_usuario,))
        id_carrinho = cursor.fetchone()[0]

        cursor.execute("""
            INSERT INTO dados_usuario (id_usuario, email, telefone)
            VALUES (%s, %s, %s);
        """, (id_usuario, email, telefone))
        connection.commit()

        return id_usuario, id_carrinho

    except Exception:
        connection.rollback()
        raise

    finally:
        if cursor:
            cursor.close()
        connection.close()


def endereco_cliente(id_usuario, nome_rua, numero_rua, cidade, cep, estado, complemento):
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


def carrinho_cliente(id_carrinho):
    connection = conectar()

    if connection is None:
        return None

    cursor = None

    try:
        cursor = connection.cursor(cursor_factory=RealDictCursor)

        cursor.execute("""
            SELECT ic.id_ic, ic.id_carrinho, ic.id_prod AS id_produto,
                   ic.quantidade, ic.preco_unitario,
                   p.id_loja, p.nome_produto, p.id_categoria, c.categoria,
                   p.unidade_medida, p.peso_produto, l.nome_loja
            FROM item_carrinho AS ic
            JOIN produtos AS p ON p.id_produto = ic.id_prod
            JOIN categoria AS c ON c.id_categoria = p.id_categoria
            JOIN loja AS l ON l.id_loja = p.id_loja
            WHERE ic.id_carrinho = %s
            ORDER BY ic.id_ic;
        """, (id_carrinho,))

        return [dict(item) for item in cursor.fetchall()]

    except Exception:
        connection.rollback()
        raise

    finally:
        if cursor:
            cursor.close()
        connection.close()


def atualiza_quantidade_ic(id_carrinho, id_produto, quantidade):
    connection = conectar()
    cursor = None
    try:
        cursor = connection.cursor()
        cursor.execute("""
            SELECT preco_produto, quantidade_estoque
            FROM produtos
            WHERE id_produto = %s
            FOR UPDATE;
        """, (id_produto,))
        produto = cursor.fetchone()
        if produto is None:
            raise ValueError("Produto não encontrado.")
        preco_produto, estoque = produto
        if quantidade > estoque:
            raise ValueError("Estoque insuficiente para essa quantidade.")

        if quantidade == 0:
            cursor.execute("""
                DELETE FROM item_carrinho
                WHERE id_carrinho = %s AND id_prod = %s;
            """, (id_carrinho, id_produto))
            if cursor.rowcount == 0:
                return None
        else:
            cursor.execute("""
                UPDATE item_carrinho
                SET quantidade = %s, preco_unitario = %s
                WHERE id_carrinho = %s AND id_prod = %s;
            """, (quantidade, preco_produto, id_carrinho, id_produto))
            if cursor.rowcount == 0:
                cursor.execute("""
                    INSERT INTO item_carrinho
                        (id_carrinho, id_prod, quantidade, preco_unitario)
                    VALUES (%s, %s, %s, %s);
                """, (id_carrinho, id_produto, quantidade, preco_produto))
        connection.commit()
        return True
    except Exception:
        connection.rollback()
        raise
    finally:
        if cursor:
            cursor.close()
        connection.close()


def lista_enderecos_cliente(id_usuario):
    connection = conectar()
    cursor = None
    try:
        cursor = connection.cursor(cursor_factory=RealDictCursor)
        cursor.execute("""
            SELECT id_endereco, nome_rua, numero_casa, cidade, cep,
                   estado, complementos
            FROM endereco
            WHERE id_usuario = %s
            ORDER BY id_endereco;
        """, (id_usuario,))
        return [dict(endereco) for endereco in cursor.fetchall()]
    except Exception:
        connection.rollback()
        raise
    finally:
        if cursor:
            cursor.close()
        connection.close()


def adiciona_ic(id_carrinho, id_produto, quantidade_produto):
    connection = conectar()

    if connection is None:
        return None

    cursor = None

    try:
        cursor = connection.cursor()
        cursor.execute("""
            SELECT quantidade
            FROM item_carrinho
            WHERE id_carrinho = %s AND id_prod = %s
            FOR UPDATE;
        """, (id_carrinho, id_produto))
        item_existente = cursor.fetchone()
        quantidade_total = quantidade_produto + (item_existente[0] if item_existente else 0)

        cursor.execute("""
            SELECT preco_produto, quantidade_estoque
            FROM produtos
            WHERE id_produto = %s
            FOR UPDATE;
        """, (id_produto,))
        produto = cursor.fetchone()
        if produto is None:
            raise ValueError("Produto não encontrado.")

        preco_produto, estoque = produto
        if quantidade_total > estoque:
            raise ValueError("Estoque insuficiente para essa quantidade.")

        if item_existente:
            cursor.execute("""
                UPDATE item_carrinho
                SET quantidade = %s, preco_unitario = %s
                WHERE id_carrinho = %s AND id_prod = %s
                RETURNING id_ic;
            """, (quantidade_total, preco_produto, id_carrinho, id_produto))
        else:
            cursor.execute("""
                INSERT INTO item_carrinho(id_carrinho, id_prod, quantidade, preco_unitario)
                VALUES (%s, %s, %s, %s)
                RETURNING id_ic;
            """, (id_carrinho, id_produto, quantidade_produto, preco_produto))

        id_ic = cursor.fetchone()[0]
        connection.commit()
        return id_ic

    except Exception:
        connection.rollback()
        raise

    finally:
        if cursor:
            cursor.close()
        connection.close()


def remover_ic(id_carrinho, id_produto):
    connection = conectar()

    if connection is None:
        return None

    cursor = None

    try: 
        cursor = connection.cursor()
        cursor.execute("""
        DELETE FROM item_carrinho
        WHERE id_carrinho = %s 
        AND id_prod = %s;
        """,(id_carrinho, id_produto))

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


def realiza_pedido(id_usuario, id_endereco, id_carrinho, id_loja):
    connection = conectar()

    if connection is None:
        return None

    cursor = None

    try: 
        cursor = connection.cursor()

        cursor.execute("""
            SELECT 1
            FROM carrinho
            WHERE id_carrinho = %s AND id_usuario = %s
            FOR UPDATE;
        """, (id_carrinho, id_usuario))
        if cursor.fetchone() is None:
            raise LookupError("Carrinho não encontrado para esse cliente.")

        cursor.execute("""
            SELECT 1
            FROM endereco
            WHERE id_endereco = %s AND id_usuario = %s;
        """, (id_endereco, id_usuario))
        if cursor.fetchone() is None:
            raise LookupError("Endereço não encontrado para esse cliente.")

        cursor.execute("""
            SELECT ic.id_prod, ic.quantidade, p.preco_produto, p.quantidade_estoque
            FROM item_carrinho AS ic
            JOIN produtos AS p ON p.id_produto = ic.id_prod
            WHERE ic.id_carrinho = %s AND p.id_loja = %s
            FOR UPDATE OF ic, p;
        """, (id_carrinho, id_loja))
        itens = cursor.fetchall()
        if not itens:
            raise ValueError("O carrinho não contém itens dessa loja.")

        valor_total = Decimal("0")
        for id_produto, quantidade, preco_produto, estoque in itens:
            if quantidade > estoque:
                raise ValueError(
                    f"Estoque insuficiente para o produto {id_produto}."
                )
            valor_total += preco_produto * quantidade

        cursor.execute("""
            INSERT INTO pedidos
                (id_usuario, id_endereco, id_carrinho, data, status_pedido, valor_total, id_loja)
            VALUES (%s, %s, %s, CURRENT_TIMESTAMP, 'Pendente', %s, %s)
            RETURNING id_pedido;
        """, (id_usuario, id_endereco, id_carrinho, valor_total, id_loja))
        id_pedido = cursor.fetchone()[0]

        for id_produto, quantidade, preco_produto, _ in itens:
            cursor.execute("""
                INSERT INTO item_pedido
                (id_pedido, id_produto, quantidade, preco_unitario)
                VALUES (%s, %s, %s, %s)
            """, (id_pedido, id_produto, quantidade, preco_produto))

            cursor.execute("""
                UPDATE produtos
                SET quantidade_estoque = quantidade_estoque - %s
                WHERE id_produto = %s;
            """, (quantidade, id_produto))

        cursor.execute("""
            DELETE FROM item_carrinho AS ic
            USING produtos AS p
            WHERE ic.id_carrinho = %s
              AND p.id_produto = ic.id_prod
              AND p.id_loja = %s;
        """, (id_carrinho, id_loja))

        connection.commit()
        return id_pedido

    except Exception:
        connection.rollback()
        raise

    finally:
        if cursor:
            cursor.close()
        connection.close()


def cancela_pedido(id_usuario, id_pedido):
    connection = conectar()

    if connection is None:
        return None

    cursor = None

    try: 
        cursor = connection.cursor()
        cursor.execute("""
        UPDATE pedidos
        SET status_pedido = 'CANCELADO'
        WHERE id_pedido = %s AND id_usuario = %s;
        """, (id_pedido, id_usuario))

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


def atualiza_endereco(id_endereco, id_usuario, nome_rua, cidade, cep, estado, complemento):
    connection = conectar()

    if connection is None:
        return None

    cursor = None

    try: 
        cursor = connection.cursor()

        cursor.execute("""
        UPDATE endereco
        SET nome_rua = %s,
        cidade = %s,
        cep = %s,
        estado = %s,
        complementos = %s
        WHERE id_endereco = %s AND id_usuario = %s;
        """, (nome_rua, cidade, cep, estado, complemento, id_endereco, id_usuario))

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


def desativar_conta(id_usuario):
    connection = conectar()

    if connection is None:
        return None

    cursor = None

    try: 
        cursor = connection.cursor()
        cursor.execute("""
        UPDATE usuarios
        SET status_conta = 'INATIVO' 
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



#função de teste de conexão com o banco de dados

# def mostra_cliente():
#     connection = conectar()

#     print(connection)
#     if connection is None:
#         return None

#     cursor = None

#     try:
#         cursor = connection.cursor()
#         cursor.execute("""SELECT * FROM usuarios""")

#         lista = cursor.fetchall()

#         return lista

#     except Exception as erro:
#         connection.rollback()
#         print(f"Erro ai: {erro}")
#         return None
    
# resultado = mostra_cliente()

# print(resultado)

