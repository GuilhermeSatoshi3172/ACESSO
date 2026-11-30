import { Button } from "flowbite-react";
import ProductArtwork from "./ProductArtwork.jsx";
import { formatCurrency } from "../../utils/money.js";
import styles from "../../styles/Storefront.module.css";

export default function ProductCard({
  product,
  storeId,
  storeName,
  onAdd,
}) {
  return (
    <article className={`${styles.productCard} ${styles.productTheme}`}>
      <div className={styles.productArt}>
        <span className={styles.saleTag}>{product.discount}</span>
        <button
          className={styles.favorite}
          type="button"
          disabled
          aria-label={`Favoritar ${product.name} — funcionalidade não migrada`}
          title="Favoritos serão migrados em uma etapa posterior."
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M20.5 8.8c0 5-8.5 10-8.5 10s-8.5-5-8.5-10a4.6 4.6 0 0 1 8.5-2.4 4.6 4.6 0 0 1 8.5 2.4Z" />
          </svg>
        </button>
        <ProductArtwork product={product} />
      </div>
      {product.brand && (
        <div className={styles.brandLabel}>{product.brand}</div>
      )}
      <div className={styles.productName}>{product.name}</div>
      {storeName && <div className={styles.storeLabel}>Vendido por {storeName}</div>}
      <div className={styles.meta}>{product.detail}</div>
      <div className={styles.was}>{formatCurrency(product.previousPrice)}</div>
      <div className={styles.price}>
        {formatCurrency(product.price)}{" "}
        <span className={styles.unit}>
          / {product.displayUnit || product.unit}
        </span>
      </div>
      <div className={styles.pix}>à vista no Pix</div>
      <Button
        className={styles.add}
        type="button"
        disabled={!storeId || !onAdd}
        onClick={() => onAdd?.(product, storeId)}
        aria-label={`Adicionar ${product.name} à sacola`}
        title={
          storeId && onAdd
            ? "Adicionar à sacola demonstrativa."
            : "Produto sem loja demonstrativa associada."
        }
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.7"
          aria-hidden="true"
        >
          <path d="M12 5v14M5 12h14" />
        </svg>
        Adicionar
      </Button>
    </article>
  );
}
