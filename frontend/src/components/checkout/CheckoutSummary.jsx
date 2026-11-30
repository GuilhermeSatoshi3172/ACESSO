import { formatCurrency } from "../../utils/money.js";
import styles from "../../styles/Checkout.module.css";

export default function CheckoutSummary({ groups, itemCount, totals }) {
  return (
    <aside className={styles.orderSummary} aria-labelledby="order-summary-title">
      <h2 id="order-summary-title">Resumo demonstrativo</h2>
      <div className={styles.summaryGroups}>
        {groups.map((group) => (
          <section className={styles.summaryGroup} key={group.store.id}>
            <h3>{group.store.name}</h3>
            {group.items.map((item) => (
              <div className={styles.summaryProduct} key={item.id}>
                <span>
                  {item.quantity}× {item.product.name}
                </span>
                <strong>{formatCurrency(item.subtotal)}</strong>
              </div>
            ))}
            <div className={styles.summaryStoreSubtotal}>
              <span>Subtotal da loja</span>
              <strong>{formatCurrency(group.subtotal)}</strong>
            </div>
          </section>
        ))}
      </div>
      <div className={styles.summaryTotals}>
        <div className={styles.summaryRow}>
          <span>
            Produtos ({itemCount} {itemCount === 1 ? "item" : "itens"})
          </span>
          <strong>{formatCurrency(totals.products)}</strong>
        </div>
        <div className={styles.summaryRow}>
          <span>Entrega</span>
          <strong>
            {totals.delivery === 0
              ? "Grátis"
              : formatCurrency(totals.delivery)}
          </strong>
        </div>
        {totals.discount > 0 && (
          <div className={`${styles.summaryRow} ${styles.discountRow}`}>
            <span>Desconto Pix (5%)</span>
            <strong>− {formatCurrency(totals.discount)}</strong>
          </div>
        )}
        <div className={`${styles.summaryRow} ${styles.totalRow}`}>
          <span>Total demonstrativo</span>
          <strong>{formatCurrency(totals.total)}</strong>
        </div>
      </div>
      <p className={styles.summaryNote}>
        Valores fictícios. Nenhum pagamento ou pedido será processado.
      </p>
    </aside>
  );
}
