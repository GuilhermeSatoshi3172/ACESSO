import ProductArtwork from "../products/ProductArtwork.jsx";
import { formatCurrency } from "../../utils/money.js";
import styles from "../../styles/Cart.module.css";

export default function CartItem({ item, store, onQuantityChange, onRemove }) {
  const { product, quantity, storeId, productId, subtotal } = item;

  return (
    <article className={styles.cartItem}>
      <div className={styles.cartArtwork}>
        <ProductArtwork product={product} />
      </div>
      <div className={styles.cartItemDetails}>
        {product.brand && <span className={styles.cartBrand}>{product.brand}</span>}
        <h3>{product.name}</h3>
        <p>{product.detail}</p>
        <span className={styles.unitPrice}>
          {formatCurrency(item.unitPrice)} / {product.displayUnit || product.unit}
        </span>
        <div className={styles.cartItemActions}>
          <div
            className={styles.quantityControl}
            role="group"
            aria-label={`Quantidade de ${product.name}`}
          >
            <button
              type="button"
              aria-label={`Diminuir ${product.name} da loja ${store.name}`}
              onClick={() => onQuantityChange(storeId, productId, quantity - 1)}
            >
              −
            </button>
            <span aria-live="polite">{quantity}</span>
            <button
              type="button"
              aria-label={`Aumentar ${product.name} da loja ${store.name}`}
              onClick={() => onQuantityChange(storeId, productId, quantity + 1)}
            >
              +
            </button>
          </div>
          <button
            className={styles.removeItem}
            type="button"
            aria-label={`Remover ${product.name} da loja ${store.name}`}
            onClick={() => onRemove(storeId, productId)}
          >
            Remover
          </button>
        </div>
      </div>
      <strong className={styles.lineSubtotal}>{formatCurrency(subtotal)}</strong>
    </article>
  );
}
