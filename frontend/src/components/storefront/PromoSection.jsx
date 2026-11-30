import styles from "../../styles/Storefront.module.css";

export default function PromoSection({ onToast }) {
  return (
    <section className={styles.promoGrid} id="ajuda">
      <div className={styles.promo}>
        <span className={styles.bubble}>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
          >
            <path d="M20 11.5a8 8 0 0 1-8 8 8.9 8.9 0 0 1-3.8-.9L4 20l1.3-3.8a8 8 0 1 1 14.7-4.7Z" />
          </svg>
        </span>
        <div>
          <h3>Vai construir ou reformar?</h3>
          <p>Envie sua lista. A gente faz a conta.</p>
          <button
            className={styles.promoAction}
            type="button"
            onClick={() =>
              onToast(
                "Em breve você poderá enviar sua lista para receber um orçamento.",
              )
            }
          >
            Pedir orçamento grátis
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M5 12h14m-6-6 6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>
      <div className={`${styles.promo} ${styles.dark}`}>
        <span className={styles.bubble}>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
          >
            <path d="M3 7h12v11H3zM15 11h4l3 3v4h-7z" />
            <circle cx="7.5" cy="19" r="1.8" />
            <circle cx="18.5" cy="19" r="1.8" />
          </svg>
        </span>
        <div>
          <h3>Receba sem sair da obra</h3>
          <p>Entrega rápida para você não perder o ritmo.</p>
          <button
            className={styles.promoAction}
            type="button"
            onClick={() =>
              onToast(
                "A consulta de região por CEP será migrada em uma etapa posterior.",
              )
            }
          >
            Confira sua região
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M5 12h14m-6-6 6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
