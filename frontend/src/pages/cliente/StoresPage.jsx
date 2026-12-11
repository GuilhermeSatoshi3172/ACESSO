import { useEffect, useState } from "react";
import { Link } from "react-router";
import CartNavigationLink from "../../components/cart/CartNavigationLink.jsx";
import DemoLayout from "../../components/layout/DemoLayout.jsx";
import StoreCard from "../../components/stores/StoreCard.jsx";
import { api } from "../../services/api.js";
import { mapApiStore } from "../../utils/catalog.js";
import styles from "../../styles/Stores.module.css";

export default function StoresPage() {
  const [stores, setStores] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    let active = true;
    api
      .listStores()
      .then(({ data }) => {
        if (active) setStores(data.map(mapApiStore));
      })
      .catch((error) => {
        if (active) setLoadError(error.message);
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <DemoLayout
      title="Lojas parceiras"
      description="Conheça as lojas disponíveis no ConstruApp."
    >
      <div className={styles.pageNavigation}>
        <nav className={styles.breadcrumb} aria-label="Navegação estrutural">
          <Link to="/">Início</Link>
          <span aria-hidden="true">›</span>
          <span aria-current="page">Lojas</span>
        </nav>
        <CartNavigationLink />
      </div>
      <section aria-label="Lojas">
        <div className={styles.storeGrid}>
          {isLoading && <p>Carregando lojas…</p>}
          {loadError && <p role="alert">{loadError}</p>}
          {!isLoading && !loadError && stores.length === 0 && (
            <p>Nenhuma loja cadastrada ainda.</p>
          )}
          {stores.map((store) => (
            <StoreCard key={store.id} store={store} />
          ))}
        </div>
      </section>
    </DemoLayout>
  );
}
