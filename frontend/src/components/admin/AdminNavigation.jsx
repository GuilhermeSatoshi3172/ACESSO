import styles from "../../styles/AdminPanel.module.css";

const navigationItems = [
  { id: "users", label: "Usuários" },
  { id: "stores", label: "Lojas" },
  { id: "products", label: "Produtos" },
];

export default function AdminNavigation({ activeSection, counts, onSelect }) {
  return (
    <nav className={styles.tabs} aria-label="Seções administrativas">
      {navigationItems.map((item) => (
        <button
          key={item.id}
          aria-pressed={activeSection === item.id}
          className={`${styles.tab} ${
            activeSection === item.id ? styles.tabActive : ""
          }`}
          type="button"
          onClick={() => onSelect(item.id)}
        >
          <span>{item.label}</span>
          <span className={styles.tabCount}>{counts[item.id]}</span>
        </button>
      ))}
    </nav>
  );
}
