import { useState } from "react";
import { Link, useNavigate } from "react-router";
import SessionIdentity from "../auth/SessionIdentity.jsx";
import {
  getDemoAccountSession,
  logoutDemoAccount,
} from "../../services/demoAuth.js";
import SearchBar from "./SearchBar.jsx";
import styles from "../../styles/Storefront.module.css";

export default function StorefrontHeader({
  searchValue,
  onSearchChange,
  onToast,
  cartCount,
}) {
  const navigate = useNavigate();
  const [session, setSession] = useState(() => getDemoAccountSession(false));

  function handleLogout() {
    logoutDemoAccount(false);
    setSession(null);
    navigate("/", { replace: true });
  }

  return (
    <>
      <div className={styles.topline}>
        <div className={`${styles.wrap} ${styles.toplineInner}`}>
          <span>Seu parceiro do começo ao acabamento</span>
          <nav className={styles.topLinks} aria-label="Links de atendimento">
            <a href="#promos">Ofertas</a>
            <a href="#ajuda">Ajuda e atendimento</a>
            <a
              href="#entrega"
              onClick={(event) => {
                event.preventDefault();
                onToast("O acompanhamento de pedidos será conectado em uma etapa futura.");
              }}
            >
              Acompanhe seu pedido
            </a>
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
                <strong>Vila Mariana • 04101-000</strong>
              </span>
            </div>
            <span className={styles.actionIcon} aria-label="Favoritos — demonstração">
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
              aria-label={`Carrinho demonstrativo, ${cartCount} ${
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
            {session ? (
              <SessionIdentity session={session} onLogout={handleLogout} />
            ) : (
              <Link className={styles.login} to="/login">
                Entrar / Cadastrar
              </Link>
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
          Entregar em <strong>Vila Mariana • 04101-000</strong>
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
