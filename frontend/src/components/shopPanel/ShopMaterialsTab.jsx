import { Button } from "flowbite-react";
import { formatCurrency } from "../../utils/money.js";
import styles from "../../styles/ShopPanel.module.css";

export default function ShopMaterialsTab({
  materials,
  products,
  onAddProduct,
  onAddMaterialToStock,
}) {
  return (
    <section
      className={styles.tabPanel}
      id="shop-panel-materials"
      role="tabpanel"
      aria-labelledby="shop-tab-materials"
    >
      <div className={styles.sectionHeader}>
        <div>
          <h2>Catálogo de materiais</h2>
          <p>
            Cadastre produtos próprios ou leve um material demonstrativo para o
            estoque.
          </p>
        </div>
        <Button
          className={styles.primaryButton}
          type="button"
          onClick={onAddProduct}
        >
          Cadastrar produto
        </Button>
      </div>
      <div className={styles.materialGrid}>
        {materials.map((material) => {
          const existingProduct = products.find(
            (product) => product.catalogMaterialId === material.id,
          );

          return (
            <article className={styles.materialCard} key={material.id}>
              <div>
                <div className={styles.cardTop}>
                  <span className={styles.identifier}>#{material.id}</span>
                  <span className={styles.statusBadge}>Catálogo demonstrativo</span>
                </div>
                <h3>{material.name}</h3>
                <p className={styles.category}>{material.category}</p>
                <div className={styles.materialMeta}>
                  <span>
                    Unidade / tipo: <strong>{material.measure}</strong>
                  </span>
                  <span>
                    Preço base: <strong>{formatCurrency(material.price)}</strong>
                  </span>
                  <span className={styles.materialSupplier}>
                    Fornecedor demonstrativo: {material.supplier}
                  </span>
                </div>
              </div>
              <Button
                className={
                  existingProduct
                    ? styles.quietButton
                    : styles.secondaryButton
                }
                type="button"
                disabled={Boolean(existingProduct)}
                onClick={() => onAddMaterialToStock(material)}
              >
                {existingProduct
                  ? `Já no estoque (#${existingProduct.id})`
                  : "Adicionar ao estoque"}
              </Button>
            </article>
          );
        })}
      </div>
    </section>
  );
}
