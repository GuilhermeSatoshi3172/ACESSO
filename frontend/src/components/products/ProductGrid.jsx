import { Button } from "flowbite-react";
import ProductCard from "./ProductCard.jsx";
import styles from "../../styles/Storefront.module.css";

export default function ProductGrid({
  products,
  isLoading,
  loadError,
  searchValue,
  selectedCategory,
  onReset,
  onShowAll,
  onAdd,
  presentationMode,
}) {
  const title =
    selectedCategory !== "Todos"
      ? selectedCategory
      : searchValue.trim()
        ? "Resultados da busca"
        : "Produtos disponíveis";

  return (
    <section className={styles.productSection} id="produtos">
      <div className={styles.sectionHead}>
        <h2>{title}</h2>
        <a
          className={styles.textLink}
          href="#produtos"
          onClick={onReset}
        >
          Limpar filtros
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
        {isLoading && <div className={styles.empty}>Carregando produtos…</div>}
        {!isLoading && loadError && (
          <div className={styles.empty} role="alert">{loadError}</div>
        )}
        {products.map((product) => {
          return (
            <ProductCard
              key={product.id}
              product={product}
              storeId={product.storeId}
              storeName={product.storeName}
              onAdd={presentationMode ? undefined : onAdd}
              presentationMode={presentationMode}
            />
          );
        })}
        {!isLoading && !loadError && products.length === 0 && (
          <div className={styles.empty}>
            Não há produtos disponíveis para esses filtros.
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
