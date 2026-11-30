import { Link } from "react-router";
import CartNavigationLink from "../../components/cart/CartNavigationLink.jsx";
import DemoLayout from "../../components/layout/DemoLayout.jsx";
import StoreCard from "../../components/stores/StoreCard.jsx";
import { demoStores } from "../../data/demoStores.js";
import styles from "../../styles/Stores.module.css";

export default function StoresPage() {
  return (
    <DemoLayout
      title="Lojas parceiras"
      description="Conheça as lojas disponíveis no ConstruApp."
      notice="Listagem demonstrativa: lojas, informações e catálogos são fictícios."
      showCustomerSession
    >
      <div className={styles.pageNavigation}>
        <nav className={styles.breadcrumb} aria-label="Navegação estrutural">
          <Link to="/">Início</Link>
          <span aria-hidden="true">›</span>
          <span aria-current="page">Lojas</span>
        </nav>
        <CartNavigationLink />
      </div>
      <section aria-label="Lojas demonstrativas">
        <div className={styles.storeGrid}>
          {demoStores.map((store) => (
            <StoreCard key={store.id} store={store} />
          ))}
        </div>
      </section>
    </DemoLayout>
  );
}
