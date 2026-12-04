import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import CartNavigationLink from "../../components/cart/CartNavigationLink.jsx";
import DemoLayout from "../../components/layout/DemoLayout.jsx";
import StoreProducts from "../../components/stores/StoreProducts.jsx";
import { useAuth } from "../../contexts/AuthContext.jsx";
import { useCart } from "../../contexts/CartContext.jsx";
import { api } from "../../services/api.js";
import { mapApiProduct, mapApiStore } from "../../utils/catalog.js";
import styles from "../../styles/Stores.module.css";

export default function StorePage() {
  const { lojaId } = useParams();
  const { user } = useAuth();
  const { addItem } = useCart();
  const [store, setStore] = useState(null);
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    let active = true;
    Promise.all([api.getStore(lojaId), api.getStoreProducts(lojaId)])
      .then(([storeResult, productResult]) => {
        if (active) {
          setStore(mapApiStore(storeResult.data));
          setProducts(productResult.data.map(mapApiProduct));
        }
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
  }, [lojaId]);

  async function addProductToCart(product, storeId) {
    await addItem({ storeId, productId: product.id });
  }

  if (isLoading) {
    return (
      <DemoLayout
        title="Carregando loja"
        description="Buscando os dados cadastrados no backend."
      >
      </DemoLayout>
    );
  }

  if (loadError || !store) {
    return (
      <DemoLayout
        title="Loja indisponível"
        description={loadError || "A loja não foi encontrada."}
      >
        <Link className={styles.backLink} to="/lojas">Voltar para as lojas</Link>
      </DemoLayout>
    );
  }

  return (
    <DemoLayout
      title={store.name}
      description={store.location || "Loja cadastrada na plataforma."}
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
        <p>{store.location || "Endereço não informado"}</p>
        <p>
          {store.productCount} {store.productCount === 1 ? "produto cadastrado" : "produtos cadastrados"}
        </p>
      </div>
      <StoreProducts
        store={store}
        products={products}
        onAdd={user?.id_tipo === 1 ? addProductToCart : undefined}
      />
      <Link className={styles.backLink} to="/lojas">
        Voltar para as lojas
      </Link>
    </DemoLayout>
  );
}
