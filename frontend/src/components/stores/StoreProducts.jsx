import ProductCard from "../products/ProductCard.jsx";
import styles from "../../styles/Stores.module.css";

export default function StoreProducts({ store, products, onAdd }) {
  return (
    <section className={styles.productsSection} aria-labelledby="store-products">
      <div className={styles.productsHeading}>
        <div>
          <h2 id="store-products">Produtos da loja</h2>
          <p>Produtos cadastrados nesta loja.</p>
        </div>
        <span>{products.length} itens</span>
      </div>
      <div className={styles.productGrid}>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            storeId={String(store.id)}
            storeName={store.name}
            onAdd={onAdd}
          />
        ))}
      </div>
    </section>
  );
}
