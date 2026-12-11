import { useEffect, useMemo, useRef, useState } from "react";
import CategoryNav from "../components/storefront/CategoryNav.jsx";
import MobileNav from "../components/storefront/MobileNav.jsx";
import ProductGrid from "../components/products/ProductGrid.jsx";
import StorefrontHeader from "../components/storefront/StorefrontHeader.jsx";
import { useAuth } from "../contexts/AuthContext.jsx";
import { useCart } from "../contexts/CartContext.jsx";
import { presentationProducts } from "../data/presentationProducts.js";
import { api } from "../services/api.js";
import { mapApiProduct } from "../utils/catalog.js";
import styles from "../styles/Storefront.module.css";

export default function StorefrontPage() {
  const presentationMode = new URLSearchParams(window.location.search).get("apresentacao") === "1";
  const { user } = useAuth();
  const { addItem, itemCount, error: cartError } = useCart();
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [searchValue, setSearchValue] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [toastMessage, setToastMessage] = useState("");
  const toastTimer = useRef(null);

  useEffect(() => {
    if (presentationMode) {
      setProducts(presentationProducts);
      setIsLoading(false);
      return undefined;
    }
    let active = true;
    api
      .listProducts()
      .then(({ data }) => {
        if (active) setProducts(data.map(mapApiProduct));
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
  }, [presentationMode]);

  useEffect(
    () => () => {
      window.clearTimeout(toastTimer.current);
    },
    [],
  );

  const filteredProducts = useMemo(() => {
    const query = searchValue.trim().toLocaleLowerCase("pt-BR");

    return products.filter((product) => {
      const searchableText = [
        product.name,
        product.brand,
        product.searchTerms,
      ]
        .join(" ")
        .toLocaleLowerCase("pt-BR");
      const matchesText = searchableText.includes(query);
      const matchesCategory =
        selectedCategory === "Todos" || product.category === selectedCategory;

      return matchesText && matchesCategory;
    });
  }, [products, searchValue, selectedCategory]);

  const categories = useMemo(
    () => ["Todos", ...new Set(products.map((product) => product.category).filter(Boolean))],
    [products],
  );

  useEffect(() => {
    if (cartError) showToast(cartError);
  }, [cartError]);

  function showToast(message) {
    window.clearTimeout(toastTimer.current);
    setToastMessage(message);
    toastTimer.current = window.setTimeout(() => setToastMessage(""), 2600);
  }

  function resetFilters(event) {
    event?.preventDefault();
    setSearchValue("");
    setSelectedCategory("Todos");
  }

  function showAllProducts() {
    resetFilters();
    showToast("Você está vendo todos os produtos disponíveis.");
  }

  async function addProductToCart(product, storeId) {
    const success = await addItem({ storeId, productId: product.id });
    if (success) showToast(`${product.name} adicionado ao carrinho.`);
  }

  function selectCategory(category) {
    setSelectedCategory(category);
    document
      .getElementById("produtos")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className={styles.root}>
      <StorefrontHeader
        searchValue={searchValue}
        onSearchChange={(event) => setSearchValue(event.target.value)}
        cartCount={itemCount}
      />
      <main className={`${styles.layout} ${styles.wrap}`} id="inicio">
        <div className={styles.crumb}>
          Início <span aria-hidden="true">›</span>{" "}
          <b>Catálogo de materiais</b>
        </div>
        <div className={styles.intro}>
          <div>
            <h1>Do alicerce ao acabamento</h1>
            <p>Encontre tudo para construir, reformar e transformar.</p>
          </div>
          <a className={styles.textLink} href="#produtos">
            Ver catálogo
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
        {presentationMode && (
          <p role="note">
            Modo de apresentação: catálogo e valores ilustrativos; nenhuma operação é enviada ao banco.
          </p>
        )}
        <CategoryNav
          categories={categories.length > 1 ? categories : []}
          selectedCategory={selectedCategory}
          onSelect={selectCategory}
        />
        <ProductGrid
          products={filteredProducts}
          isLoading={isLoading}
          loadError={loadError}
          searchValue={searchValue}
          selectedCategory={selectedCategory}
          onReset={resetFilters}
          onShowAll={showAllProducts}
          onAdd={user?.id_tipo === 1 ? addProductToCart : undefined}
          presentationMode={presentationMode}
        />
      </main>
      <MobileNav onToast={showToast} />
      <div
        className={`${styles.toast} ${toastMessage ? styles.toastShow : ""}`}
        role="status"
        aria-live="polite"
      >
        {toastMessage}
      </div>
    </div>
  );
}
