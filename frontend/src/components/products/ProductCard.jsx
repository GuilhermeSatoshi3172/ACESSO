import { Button } from "flowbite-react";
import { useNavigate } from "react-router";
import ProductArtwork from "./ProductArtwork.jsx";
import { formatCurrency } from "../../utils/money.js";
import styles from "../../styles/Storefront.module.css";

export default function ProductCard({ product, storeId, storeName, onAdd }) {
  const navigate = useNavigate();

  function handleClick() {
    if (!onAdd) {
      navigate("/login");
      return;
    }
    onAdd(product, storeId);
  }

  return (
    <article className={`${styles.productCard} ${styles.productTheme}`}>
      <div className={styles.productArt}>
        {product.discount && (
          <span className={styles.saleTag}>{product.discount}</span>
        )}
        {product.artwork && <ProductArtwork product={product} />}
      </div>
      {product.brand && (
        <div className={styles.brandLabel}>{product.brand}</div>
      )}
      <div className={styles.productName}>{product.name}</div>
      {storeName && <div className={styles.storeLabel}>Vendido por {storeName}</div>}
      <div className={styles.meta}>{product.detail}</div>
      {product.previousPrice && (
        <div className={styles.was}>{formatCurrency(product.previousPrice)}</div>
      )}
      <div className={styles.price}>
        {formatCurrency(product.price)}{" "}
        {product.displayUnit && (
          <span className={styles.unit}>/ {product.displayUnit}</span>
        )}
      </div>
      <Button
        className={styles.add}
        type="button"
        disabled={!!onAdd && !storeId}
        onClick={handleClick}
        aria-label={
          onAdd
            ? `Adicionar ${product.name} à sacola`
            : "Entrar para adicionar à sacola"
        }
        title={
          onAdd
            ? "Adicionar à sacola."
            : "Entre na sua conta de cliente para adicionar à sacola."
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
        {onAdd ? "Adicionar" : "Login necessário"}
      </Button>
    </article>
  );
}