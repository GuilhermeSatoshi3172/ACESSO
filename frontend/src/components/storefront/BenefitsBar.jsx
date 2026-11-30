import styles from "../../styles/Storefront.module.css";

export default function BenefitsBar() {
  return (
    <div className={styles.benefits}>
      <span>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <path d="M3 7h12v11H3zM15 11h4l3 3v4h-7z" />
          <circle cx="7.5" cy="19" r="1.8" />
          <circle cx="18.5" cy="19" r="1.8" />
        </svg>
        Entrega rápida na sua região
      </span>
      <span>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M3 10h18" />
        </svg>
        Até 10x sem juros
      </span>
    </div>
  );
}
