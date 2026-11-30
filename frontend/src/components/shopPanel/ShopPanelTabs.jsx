import styles from "../../styles/ShopPanel.module.css";

const tabDefinitions = [
  { id: "stock", label: "Estoque", icon: "▦" },
  { id: "orders", label: "Pedidos", icon: "▤" },
  { id: "materials", label: "Materiais", icon: "▧" },
];

export default function ShopPanelTabs({
  activeTab,
  productCount,
  orderCount,
  materialCount,
  onChange,
}) {
  const counts = {
    stock: `${productCount} produtos`,
    orders: `${orderCount} pedidos`,
    materials: `${materialCount} materiais`,
  };

  return (
    <div className={styles.tabs} role="tablist" aria-label="Seções do painel">
      {tabDefinitions.map((tab) => (
        <button
          key={tab.id}
          id={`shop-tab-${tab.id}`}
          className={`${styles.tab} ${
            activeTab === tab.id ? styles.tabActive : ""
          }`}
          type="button"
          role="tab"
          aria-selected={activeTab === tab.id}
          aria-controls={`shop-panel-${tab.id}`}
          onClick={() => onChange(tab.id)}
        >
          <span className={styles.tabIcon} aria-hidden="true">
            {tab.icon}
          </span>
          <span className={styles.tabText}>
            {tab.label}
            <small>{counts[tab.id]}</small>
          </span>
        </button>
      ))}
    </div>
  );
}
