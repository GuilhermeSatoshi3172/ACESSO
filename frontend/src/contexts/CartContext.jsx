import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useAuth } from "./AuthContext.jsx";
import { api } from "../services/api.js";
import { getCartSummary } from "../utils/cart.js";

const CartContext = createContext(undefined);

function mapCartItem(row) {
  const storeId = String(row.id_loja);
  const productId = String(row.id_produto);
  const unit = row.unidade_medida || "unidade";
  const weight = row.peso_produto ? `${row.peso_produto} kg` : "";

  return {
    storeId,
    productId,
    quantity: Number(row.quantidade),
    unitPrice: Number(row.preco_unitario),
    store: { id: storeId, name: row.nome_loja },
    product: {
      id: productId,
      name: row.nome_produto,
      category: row.categoria,
      unit,
      displayUnit: unit,
      detail: [weight, unit].filter(Boolean).join(" · "),
      price: Number(row.preco_unitario),
    },
  };
}

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");
  const { user } = useAuth();
  const cartId = user?.id_tipo === 1 ? user.id_carrinho : null;

  const refresh = useCallback(async () => {
    if (!cartId) {
      setItems([]);
      return;
    }
    const { data } = await api.listCartItems(cartId);
    setItems(data.map(mapCartItem));
  }, [cartId]);

  useEffect(() => {
    let active = true;
    if (!cartId) {
      setItems([]);
      setError("");
      return () => {
        active = false;
      };
    }
    api.listCartItems(cartId)
      .then(({ data }) => {
        if (active) {
          setItems(data.map(mapCartItem));
          setError("");
        }
      })
      .catch((requestError) => {
        if (active) setError(requestError.message);
      });
    return () => {
      active = false;
    };
  }, [cartId]);

  const addItem = useCallback(async ({ storeId, productId }) => {
    if (!cartId) {
      setError("Entre em uma conta de cliente para usar o carrinho.");
      return;
    }
    try {
      await api.addCartItem(cartId, productId, 1);
      await refresh();
      setError("");
      return true;
    } catch (requestError) {
      setError(requestError.message);
      return false;
    }
  }, [cartId, refresh]);

  const setQuantity = useCallback(async (storeId, productId, quantity) => {
    if (!Number.isInteger(quantity) || quantity < 0) {
      throw new Error("A quantidade deve ser um número inteiro não negativo.");
    }
    if (!cartId) return;
    try {
      await api.setCartItemQuantity(cartId, productId, quantity);
      await refresh();
      setError("");
    } catch (requestError) {
      setError(requestError.message);
    }
  }, [cartId, refresh]);

  const removeItem = useCallback(async (storeId, productId) => {
    if (!cartId) return;
    try {
      await api.removeCartItem(cartId, productId);
      await refresh();
      setError("");
    } catch (requestError) {
      setError(requestError.message);
    }
  }, [cartId, refresh]);

  const summary = useMemo(() => getCartSummary(items), [items]);
  const value = useMemo(
    () => ({ ...summary, addItem, setQuantity, removeItem, refresh, error }),
    [summary, addItem, setQuantity, removeItem, refresh, error],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart deve ser utilizado dentro de CartProvider.");
  }

  return context;
}
