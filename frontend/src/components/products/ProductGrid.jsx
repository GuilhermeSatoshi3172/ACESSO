import { Button } from "flowbite-react";
import ProductCard from "./ProductCard.jsx";
import { getStorefrontStoreForProduct } from "../../data/demoStores.js";
import styles from "../../styles/Storefront.module.css";

export default function ProductGrid({
  products,
  searchValue,
  selectedCategory,
  onReset,
  onShowAll,
  onAdd,
}) {
  const title =
    selectedCategory !== "Todos"
      ? selectedCategory
      : searchValue.trim()
        ? "Resultados da busca"
        : "Preço baixo, obra em dia";

  return (
    <section className={styles.productSection} id="produtos">
      <div className={styles.sectionHead}>
        <h2>{title}</h2>
        <a
          className={styles.textLink}
          href="#produtos"
          onClick={onReset}
        >
          Ver ofertas
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M5 12h14m-6-6 6 6-6 6" />
          </svg>
        </a>
      </div>
      <div className={styles.productGrid}>
        {products.map((product) => {
          const store = getStorefrontStoreForProduct(product.id);

          return (
            <ProductCard
              key={product.id}
              product={product}
              storeId={store.id}
              storeName={store.name}
              onAdd={onAdd}
            />
          );
        })}
        {products.length === 0 && (
          <div className={styles.empty}>
            Não encontramos produtos com esse nome. Tente outra busca.
          </div>
        )}
      </div>
      <div className={styles.moreProducts}>
        <Button className={styles.outline} type="button" onClick={onShowAll}>
          Ver todos os produtos
        </Button>
      </div>
    </section>
  );
}
