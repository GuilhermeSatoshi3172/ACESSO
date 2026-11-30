import { Button } from "flowbite-react";
import { formatCurrency } from "../../utils/money.js";
import { getDemoShopOrderTotal, shopOrderStatuses } from "../../data/demoShopPanel.js";
import styles from "../../styles/ShopPanel.module.css";

function getStatusClass(status) {
  if (status === "Pendente") return styles.statusPending;
  if (status === "Em Separação") return styles.statusProcessing;
  if (status === "Entregue") return styles.statusDelivered;
  return styles.statusCancelled;
}

export default function ShopOrdersTab({
  orders,
  onViewOrder,
  onStatusChange,
  onCancelOrder,
}) {
  return (
    <section
      className={styles.tabPanel}
      id="shop-panel-orders"
      role="tabpanel"
      aria-labelledby="shop-tab-orders"
    >
      <div className={styles.sectionHeader}>
        <div>
          <h2>Pedidos recebidos</h2>
          <p>
            Consulte os pedidos fictícios e simule a atualização de seus
            status.
          </p>
        </div>
        <span className={styles.identifier}>
          {orders.length} {orders.length === 1 ? "pedido" : "pedidos"}
        </span>
      </div>
      {orders.length === 0 ? (
        <div className={styles.emptyState}>
          <strong>Nenhum pedido demonstrativo</strong>
          Os novos pedidos da loja apareceriam nesta seção.
        </div>
      ) : (
        <div className={styles.orderGrid}>
          {orders.map((order) => {
            const isFinal = order.status === "Entregue" || order.status === "Cancelado";

            return (
              <article className={styles.orderCard} key={order.id}>
                <div className={styles.orderTop}>
                  <span className={styles.identifier}>{order.id}</span>
                  <span
                    className={`${styles.statusBadge} ${getStatusClass(order.status)}`}
                  >
                    {order.status}
                  </span>
                </div>
                <h3>{order.customer}</h3>
                <span className={styles.orderDate}>{order.date}</span>
                <p className={styles.orderItems}>
                  {order.items
                    .map((item) => `${item.name} (x${item.quantity})`)
                    .join(", ")}
                </p>
                <div className={styles.orderTotal}>
                  <span>Valor total</span>
                  <strong>{formatCurrency(getDemoShopOrderTotal(order))}</strong>
                </div>
                <div className={styles.orderControls}>
                  <div className={styles.statusField}>
                    <label htmlFor={`status-${order.id}`}>
                      Atualizar status demonstrativo
                    </label>
                    <select
                      className={styles.statusSelect}
                      id={`status-${order.id}`}
                      value={order.status}
                      disabled={order.status === "Cancelado"}
                      onChange={(event) =>
                        onStatusChange(order.id, event.target.value)
                      }
                    >
                      {shopOrderStatuses.map((status) => (
                        <option value={status} key={status}>
                          {status}
                        </option>
                      ))}
                      {order.status === "Cancelado" && (
                        <option value="Cancelado">Cancelado</option>
                      )}
                    </select>
                  </div>
                  <Button
                    className={styles.secondaryButton}
                    type="button"
                    onClick={() => onViewOrder(order)}
                  >
                    Ver detalhes
                  </Button>
                  <Button
                    className={styles.quietButton}
                    type="button"
                    disabled={isFinal}
                    onClick={() => onCancelOrder(order)}
                  >
                    {order.status === "Cancelado"
                      ? "Pedido cancelado"
                      : order.status === "Entregue"
                        ? "Pedido entregue"
                        : "Cancelar pedido"}
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
