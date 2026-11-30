import { Link } from "react-router";
import styles from "../../styles/Storefront.module.css";

function NavIcon({ name }) {
  if (name === "home") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-6v-7h-4v7H4a1 1 0 0 1-1-1z" />
      </svg>
    );
  }
  if (name === "categories") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    );
  }
  if (name === "budget") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="5" y="4" width="14" height="17" rx="2" />
        <path d="M9 4V2h6v2m-6 6h6m-6 4h6m-6 4h3" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </svg>
  );
}

export default function MobileNav({ onToast }) {
  return (
    <nav className={styles.mobileNav} aria-label="Navegação principal">
      <a className={`${styles.navItem} ${styles.navActive}`} href="#inicio">
        <NavIcon name="home" />
        Início
      </a>
      <button
        className={styles.navItem}
        type="button"
        onClick={() => {
          document
            .getElementById("categorias")
            ?.scrollIntoView({ behavior: "smooth", block: "center" });
          onToast("Escolha uma categoria para filtrar os produtos.");
        }}
      >
        <NavIcon name="categories" />
        Categorias
      </button>
      <button
        className={styles.navItem}
        type="button"
        onClick={() =>
          onToast("Envie sua lista de materiais para receber um orçamento.")
        }
      >
        <NavIcon name="budget" />
        Orçamentos
      </button>
      <Link className={styles.navItem} to="/login">
        <NavIcon name="account" />
        Minha conta
      </Link>
    </nav>
  );
}
