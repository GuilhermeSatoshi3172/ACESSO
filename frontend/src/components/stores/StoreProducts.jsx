import ProductCard from "../products/ProductCard.jsx";
import { getStoreProducts } from "../../data/demoStores.js";
import styles from "../../styles/Stores.module.css";

export default function StoreProducts({ store, onAdd }) {
  const products = getStoreProducts(store);

  return (
    <section className={styles.productsSection} aria-labelledby="store-products">
      <div className={styles.productsHeading}>
        <div>
          <h2 id="store-products">Produtos da loja</h2>
          <p>Produtos demonstrativos compartilhados com a vitrine.</p>
        </div>
        <span>{products.length} itens</span>
      </div>
      <div className={styles.productGrid}>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            storeId={store.id}
            storeName={store.name}
            onAdd={onAdd}
          />
        ))}
      </div>
    </section>
  );
}
