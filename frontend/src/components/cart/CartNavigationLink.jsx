import { Link } from "react-router";
import { useCart } from "../../contexts/CartContext.jsx";
import styles from "../../styles/Cart.module.css";

export default function CartNavigationLink() {
  const { itemCount } = useCart();

  return (
    <Link
      className={styles.cartNavigationLink}
      to="/carrinho"
      aria-label={`Carrinho, ${itemCount} ${itemCount === 1 ? "item" : "itens"}`}
    >
      Carrinho <span>{itemCount}</span>
    </Link>
  );
}
