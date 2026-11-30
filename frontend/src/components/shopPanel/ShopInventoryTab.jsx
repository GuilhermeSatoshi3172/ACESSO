import { Button } from "flowbite-react";
import { formatCurrency } from "../../utils/money.js";
import styles from "../../styles/ShopPanel.module.css";

function ProductStatus({ product }) {
  return (
    <span
      className={`${styles.statusBadge} ${
        product.availableForSale ? "" : styles.statusUnavailable
      }`}
    >
      {product.availableForSale ? "Disponível para venda" : "Fora de venda"}
    </span>
  );
}

export default function ShopInventoryTab({
  products,
  onAddProduct,
  onEditProduct,
  onRemoveProduct,
  onToggleAvailability,
}) {
  return (
    <section
      className={styles.tabPanel}
      id="shop-panel-stock"
      role="tabpanel"
      aria-labelledby="shop-tab-stock"
    >
      <div className={styles.sectionHeader}>
        <div>
          <h2>Controle de estoque</h2>
          <p>
            Quantidades, preços e disponibilidade desta loja demonstrativa.
          </p>
        </div>
        <Button
          className={styles.primaryButton}
          type="button"
          onClick={onAddProduct}
        >
          Adicionar produto
        </Button>
      </div>
      {products.length === 0 ? (
        <div className={styles.emptyState}>
          <strong>Nenhum produto no estoque demonstrativo</strong>
          Adicione um produto para começar a organizar seu estoque.
        </div>
      ) : (
        <div className={styles.productGrid}>
          {products.map((product) => (
            <article className={styles.productCard} key={product.id}>
              <div className={styles.cardTop}>
                <span className={styles.identifier}>#{product.id}</span>
                <ProductStatus product={product} />
              </div>
              <h3>{product.name}</h3>
              <p className={styles.category}>{product.category}</p>
              <p className={styles.productDescription}>
                {product.description || "Sem descrição cadastrada."}
              </p>
              <div className={styles.productMetrics}>
                <div className={styles.metric}>
                  <span>Quantidade</span>
                  <strong>
                    {product.quantity} {product.quantity === 1 ? "unidade" : "unidades"}
                  </strong>
                </div>
                <div className={styles.metric}>
                  <span>Preço unitário</span>
                  <strong>{formatCurrency(product.price)}</strong>
                </div>
                <div className={styles.metric}>
                  <span>Peso / medida</span>
                  <strong>{product.measure || "Não informado"}</strong>
                </div>
                <div className={styles.metric}>
                  <span>Disponível em estoque</span>
                  <strong>{product.quantity > 0 ? "Sim" : "Não"}</strong>
                </div>
              </div>
              <div className={styles.productActions}>
                <Button
                  className={styles.secondaryButton}
                  type="button"
                  onClick={() => onEditProduct(product)}
                >
                  Editar produto e estoque
                </Button>
                <Button
                  className={styles.quietButton}
                  type="button"
                  disabled={!product.availableForSale && product.quantity === 0}
                  title={
                    !product.availableForSale && product.quantity === 0
                      ? "Informe uma quantidade positiva antes de disponibilizar."
                      : undefined
                  }
                  onClick={() => onToggleAvailability(product)}
                >
                  {product.availableForSale
                    ? "Retirar de venda"
                    : "Disponibilizar para venda"}
                </Button>
                {!product.availableForSale && product.quantity === 0 && (
                  <p className={styles.disabledHint}>
                    Adicione unidades ao estoque antes de publicar este produto.
                  </p>
                )}
                <Button
                  className={styles.dangerButton}
                  type="button"
                  onClick={() => onRemoveProduct(product)}
                >
                  Remover do estoque
                </Button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
