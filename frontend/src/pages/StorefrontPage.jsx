import { useEffect, useMemo, useRef, useState } from "react";
import BenefitsBar from "../components/storefront/BenefitsBar.jsx";
import CategoryNav from "../components/storefront/CategoryNav.jsx";
import MobileNav from "../components/storefront/MobileNav.jsx";
import PromoSection from "../components/storefront/PromoSection.jsx";
import ProductGrid from "../components/products/ProductGrid.jsx";
import StorefrontHeader from "../components/storefront/StorefrontHeader.jsx";
import WeeklyOffer from "../components/storefront/WeeklyOffer.jsx";
import { useCart } from "../contexts/CartContext.jsx";
import {
  catalogProducts,
  demoCategories,
  featuredOffer,
} from "../data/demoProducts.js";
import { getStorefrontStoreForProduct } from "../data/demoStores.js";
import styles from "../styles/Storefront.module.css";

export default function StorefrontPage() {
  const { addItem, itemCount } = useCart();
  const [searchValue, setSearchValue] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [toastMessage, setToastMessage] = useState("");
  const toastTimer = useRef(null);

  useEffect(
    () => () => {
      window.clearTimeout(toastTimer.current);
    },
    [],
  );

  const filteredProducts = useMemo(() => {
    const query = searchValue.trim().toLocaleLowerCase("pt-BR");

    return catalogProducts.filter((product) => {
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
  }, [searchValue, selectedCategory]);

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

  function addProductToCart(product, storeId) {
    addItem({ storeId, productId: product.id });
    showToast(`${product.name} adicionado à sacola demonstrativa.`);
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
        onToast={showToast}
        cartCount={itemCount}
      />
      <main className={`${styles.layout} ${styles.wrap}`} id="inicio">
        <div className={styles.crumb}>
          Início <span aria-hidden="true">›</span>{" "}
          <b>Ofertas para sua obra</b>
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
        <CategoryNav
          categories={demoCategories}
          selectedCategory={selectedCategory}
          onSelect={selectCategory}
        />
        <WeeklyOffer
          product={featuredOffer}
          store={getStorefrontStoreForProduct(featuredOffer.id)}
          onAdd={addProductToCart}
        />
        <BenefitsBar />
        <ProductGrid
          products={filteredProducts}
          searchValue={searchValue}
          selectedCategory={selectedCategory}
          onReset={resetFilters}
          onShowAll={showAllProducts}
          onAdd={addProductToCart}
        />
        <PromoSection onToast={showToast} />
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
