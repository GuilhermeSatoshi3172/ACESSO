import { Link } from "react-router";
import CartItem from "../../components/cart/CartItem.jsx";
import DemoLayout from "../../components/layout/DemoLayout.jsx";
import { useAuth } from "../../contexts/AuthContext.jsx";
import { useCart } from "../../contexts/CartContext.jsx";
import { formatCurrency } from "../../utils/money.js";
import styles from "../../styles/Cart.module.css";

export default function CartPage() {
  const { user, isLoading: isAuthLoading } = useAuth();
  const { groups, itemCount, total, setQuantity, removeItem, error } = useCart();

  return (
    <DemoLayout
      title="Seu carrinho"
      description="Itens sincronizados com o carrinho da sua conta."
    >
      {error && <p role="alert">{error}</p>}
      {isAuthLoading ? (
        <p role="status">Validando sessão…</p>
      ) : !user || user.id_tipo !== 1 ? (
        <section className={styles.emptyCart} aria-labelledby="login-required-title">
          <h2 id="login-required-title">Entre para acessar seu carrinho</h2>
          <p>Seu carrinho é associado à sua conta de cliente.</p>
          <Link className={styles.primaryAction} to="/login">Entrar na conta</Link>
        </section>
      ) : groups.length === 0 ? (
        <section className={styles.emptyCart} aria-labelledby="empty-cart-title">
          <span className={styles.emptyCartIcon} aria-hidden="true">
            <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 8h5l4 24h22l5-17H12" />
              <circle cx="18" cy="39" r="2" />
              <circle cx="34" cy="39" r="2" />
            </svg>
          </span>
          <h2 id="empty-cart-title">Seu carrinho está vazio</h2>
          <p>Adicione produtos do catálogo para começar.</p>
          <div className={styles.emptyActions}>
            <Link className={styles.primaryAction} to="/">
              Ver vitrine
            </Link>
            <Link className={styles.secondaryAction} to="/lojas">
              Explorar lojas
            </Link>
          </div>
        </section>
      ) : (
        <div className={styles.cartLayout}>
          <div className={styles.cartGroups}>
            {groups.map((group) => (
              <section className={styles.storeGroup} key={group.store.id}>
                <header className={styles.storeGroupHeader}>
                  <div>
                    <h2>{group.store.name}</h2>
                  </div>
                  <Link to={`/lojas/${group.store.id}`}>Ver loja</Link>
                </header>
                <div className={styles.cartItems}>
                  {group.items.map((item) => (
                    <CartItem
                      key={item.id}
                      item={item}
                      store={group.store}
                      onQuantityChange={setQuantity}
                      onRemove={removeItem}
                    />
                  ))}
                </div>
                <div className={styles.storeSubtotal}>
                  <span>Subtotal desta loja</span>
                  <strong>{formatCurrency(group.subtotal)}</strong>
                </div>
              </section>
            ))}
          </div>
          <aside className={styles.cartSummary} aria-labelledby="cart-summary-title">
            <h2 id="cart-summary-title">Resumo do carrinho</h2>
            <div className={styles.summaryRow}>
              <span>
                Produtos ({itemCount} {itemCount === 1 ? "item" : "itens"})
              </span>
              <strong>{formatCurrency(total)}</strong>
            </div>
            <div className={styles.summaryRow}>
              <span>Lojas</span>
              <strong>{groups.length}</strong>
            </div>
            <div className={`${styles.summaryRow} ${styles.totalRow}`}>
              <span>Total dos produtos</span>
              <strong>{formatCurrency(total)}</strong>
            </div>
            <p>Entrega e pagamento serão habilitados junto ao checkout do backend.</p>
            <Link className={styles.primaryAction} to="/checkout">
              Continuar para entrega
            </Link>
            <Link className={styles.continueShopping} to="/lojas">
              Continuar comprando
            </Link>
          </aside>
        </div>
      )}
    </DemoLayout>
  );
}
