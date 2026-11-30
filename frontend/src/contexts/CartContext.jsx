import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { getDemoStoreProduct } from "../data/demoStores.js";
import { getCartSummary } from "../utils/cart.js";

const CartContext = createContext(undefined);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const addItem = useCallback(({ storeId, productId }) => {
    if (!getDemoStoreProduct(storeId, productId)) {
      throw new Error("O produto não está disponível na loja demonstrativa.");
    }

    setItems((currentItems) => {
      const existingItem = currentItems.find(
        (item) => item.storeId === storeId && item.productId === productId,
      );

      if (existingItem) {
        return currentItems.map((item) =>
          item === existingItem
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [...currentItems, { storeId, productId, quantity: 1 }];
    });
  }, []);

  const setQuantity = useCallback((storeId, productId, quantity) => {
    if (!Number.isInteger(quantity) || quantity < 0) {
      throw new Error("A quantidade deve ser um número inteiro não negativo.");
    }

    if (!getDemoStoreProduct(storeId, productId)) {
      throw new Error("O produto não está disponível na loja demonstrativa.");
    }

    setItems((currentItems) => {
      if (quantity === 0) {
        return currentItems.filter(
          (item) =>
            item.storeId !== storeId || item.productId !== productId,
        );
      }

      return currentItems.map((item) =>
        item.storeId === storeId && item.productId === productId
          ? { ...item, quantity }
          : item,
      );
    });
  }, []);

  const removeItem = useCallback((storeId, productId) => {
    setItems((currentItems) =>
      currentItems.filter(
        (item) => item.storeId !== storeId || item.productId !== productId,
      ),
    );
  }, []);

  const summary = useMemo(() => getCartSummary(items), [items]);
  const value = useMemo(
    () => ({ ...summary, addItem, setQuantity, removeItem }),
    [summary, addItem, setQuantity, removeItem],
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
