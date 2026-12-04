import { Link } from "react-router";
import SessionIdentity from "../auth/SessionIdentity.jsx";
import { useAuth } from "../../contexts/AuthContext.jsx";
import SearchBar from "./SearchBar.jsx";
import styles from "../../styles/Storefront.module.css";

export default function StorefrontHeader({
  searchValue,
  onSearchChange,
  cartCount,
}) {
  const { user, logout } = useAuth();
  return (
    <>
      <div className={styles.topline}>
        <div className={`${styles.wrap} ${styles.toplineInner}`}>
          <span>Seu parceiro do começo ao acabamento</span>
          <nav className={styles.topLinks} aria-label="Navegação do catálogo">
            <a href="#produtos">Produtos</a>
            <Link to="/lojas">Lojas</Link>
          </nav>
        </div>
      </div>
      <header className={styles.header}>
        <div className={`${styles.wrap} ${styles.headMain}`}>
          <Link className={styles.brand} to="/" aria-label="Obraê, início">
            <span className={styles.brandMark}>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3 10.5 12 4l9 6.5V20H3z" />
                <path d="M8 20v-6h8v6M7 10h10M7 7.5h10" />
              </svg>
            </span>
            <span>obraê</span>
          </Link>
          <SearchBar value={searchValue} onChange={onSearchChange} />
          <div className={styles.headerActions}>
            <div className={styles.location}>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <path d="M19 10.2c0 5-7 10.3-7 10.3S5 15.2 5 10.2a7 7 0 1 1 14 0Z" />
                <circle cx="12" cy="10" r="2.2" />
              </svg>
              <span>
                <small>Entregar em</small>
                <strong>Selecione uma loja</strong>
              </span>
            </div>
            <span className={styles.actionIcon} aria-label="Favoritos indisponíveis">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                aria-hidden="true"
              >
                <path d="M20.5 8.8c0 5-8.5 10-8.5 10s-8.5-5-8.5-10a4.6 4.6 0 0 1 8.5-2.4 4.6 4.6 0 0 1 8.5 2.4Z" />
              </svg>
            </span>
            <Link
              className={styles.actionIcon}
              to="/carrinho"
              aria-label={`Carrinho, ${cartCount} ${
                cartCount === 1 ? "item" : "itens"
              }`}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3 4h2l2.1 11.2a2 2 0 0 0 2 1.6h8.3a2 2 0 0 0 1.9-1.4L21 8H6" />
                <circle cx="10" cy="20" r="1" />
                <circle cx="18" cy="20" r="1" />
              </svg>
              <span className={styles.cartCount}>{cartCount}</span>
            </Link>
            <Link className={styles.storesLink} to="/lojas">
              Lojas
            </Link>
            {user ? (
              <SessionIdentity
                session={{
                  name: user.nome,
                  profile: user.id_tipo === 1 ? "Cliente" : user.id_tipo === 2 ? "Lojista" : "Administrador",
                }}
                onLogout={logout}
              />
            ) : (
              <Link className={styles.login} to="/login">Entrar</Link>
            )}
          </div>
        </div>
        <div className={styles.deliveryBar}>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M19 10c0 5-7 10-7 10S5 15 5 10a7 7 0 1 1 14 0Z" />
            <circle cx="12" cy="10" r="2" />
          </svg>
          Consulte os produtos disponíveis nas lojas cadastradas.
          <svg
            className={styles.down}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="m7 10 5 5 5-5" />
          </svg>
        </div>
      </header>
    </>
  );
}
