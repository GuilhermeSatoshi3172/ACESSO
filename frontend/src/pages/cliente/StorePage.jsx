import { useState } from "react";
import { Link, useParams } from "react-router";
import CartNavigationLink from "../../components/cart/CartNavigationLink.jsx";
import DemoLayout from "../../components/layout/DemoLayout.jsx";
import StoreProducts from "../../components/stores/StoreProducts.jsx";
import { useCart } from "../../contexts/CartContext.jsx";
import { getDemoStore } from "../../data/demoStores.js";
import styles from "../../styles/Stores.module.css";

export default function StorePage() {
  const { lojaId } = useParams();
  const store = getDemoStore(lojaId);
  const { addItem } = useCart();
  const [message, setMessage] = useState("");

  function addProductToCart(product, storeId) {
    addItem({ storeId, productId: product.id });
    setMessage(`${product.name} adicionado à sacola demonstrativa.`);
  }

  if (!store) {
    return (
      <DemoLayout
        title="Loja não encontrada"
        description="A loja solicitada não está disponível nesta demonstração."
        showCustomerSession
      >
        <Link className={styles.backLink} to="/lojas">
          Voltar para as lojas
        </Link>
      </DemoLayout>
    );
  }

  return (
    <DemoLayout
      title={store.name}
      description={store.description}
      notice="Loja demonstrativa: informações e produtos são fictícios. Nenhuma operação real é realizada."
      showCustomerSession
    >
      <div className={styles.pageNavigation}>
        <nav className={styles.breadcrumb} aria-label="Navegação estrutural">
          <Link to="/">Início</Link>
          <span aria-hidden="true">›</span>
          <Link to="/lojas">Lojas</Link>
          <span aria-hidden="true">›</span>
          <span aria-current="page">{store.name}</span>
        </nav>
        <CartNavigationLink />
      </div>
      <div className={styles.storeSummary}>
        <span className={styles.demoBadge}>Demonstração</span>
        <p>{store.specialty}</p>
        <p>{store.location}</p>
      </div>
      <StoreProducts store={store} onAdd={addProductToCart} />
      <p className={styles.storeStatus} role="status" aria-live="polite">
        {message}
      </p>
      <Link className={styles.backLink} to="/lojas">
        Voltar para as lojas
      </Link>
    </DemoLayout>
  );
}
