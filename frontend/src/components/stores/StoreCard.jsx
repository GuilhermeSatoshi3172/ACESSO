import { Link } from "react-router";
import styles from "../../styles/Stores.module.css";

function StoreIcon() {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 20h34l-3.5-11h-27L7 20Z" />
      <path d="M10 20v20h28V20M18 40V28h12v12" />
      <path d="M7 20c0 2.2 1.8 4 4 4s4-1.8 4-4c0 2.2 1.8 4 4 4s4-1.8 4-4c0 2.2 1.8 4 4 4s4-1.8 4-4c0 2.2 1.8 4 4 4s4-1.8 4-4" />
    </svg>
  );
}

export default function StoreCard({ store }) {
  return (
    <article className={styles.storeCard}>
      <div className={styles.storeCardTop}>
        <span className={styles.storeIcon}>
          <StoreIcon />
        </span>
      </div>
      <h2>{store.name}</h2>
      <p className={styles.storeDescription}>{store.location || "Endereço não informado"}</p>
      <div className={styles.storeMeta}>
        <span>{store.location}</span>
        <span>
          {store.productCount} {store.productCount === 1 ? "produto" : "produtos"}
        </span>
      </div>
      <Link className={styles.storeAction} to={`/lojas/${store.id}`}>
        Ver loja
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M5 12h14m-6-6 6 6-6 6" />
        </svg>
      </Link>
    </article>
  );
}
