import styles from "../../styles/Storefront.module.css";

function CategoryIcon({ category }) {
  if (category === "Materiais") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="3" y="4" width="18" height="16" rx="1" />
        <path d="M9 4v5H3m6 0v5H3m6 0v6m6-16v5h6m-6 0v5h6m-6 0v6" />
      </svg>
    );
  }
  if (category === "Ferramentas") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="m14 6 4-3 3 3-3 4h-5l-3 3 2 2-2 2-3-2-3 6-3-1 3-7 4-5V6z" />
        <path d="m13 9 2 2" />
      </svg>
    );
  }
  if (category === "Pintura") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M4 5h16v6H4zM7 11v9M7 17h5" />
        <path d="M18 11v2a2 2 0 0 1-2 2h-4" />
      </svg>
    );
  }
  if (category === "Elétrica") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="m14 2-9 11h6l-1 9 9-12h-6z" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M12 3s-6 7-6 11a6 6 0 0 0 12 0c0-4-6-11-6-11Z" />
      <path d="M9 15a3 3 0 0 0 3 3" />
    </svg>
  );
}

export default function CategoryNav({
  categories,
  selectedCategory,
  onSelect,
}) {
  return (
    <nav
      className={styles.categoryRow}
      id="categorias"
      aria-label="Categorias"
    >
      {categories.map((category) => (
        <button
          className={`${styles.category} ${
            selectedCategory === category ? styles.active : ""
          }`}
          type="button"
          key={category}
          aria-pressed={selectedCategory === category}
          onClick={() => onSelect(category)}
        >
          <span className={styles.catIcon}>
            <CategoryIcon category={category} />
          </span>
          <span>{category}</span>
        </button>
      ))}
    </nav>
  );
}
