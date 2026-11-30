import { getDemoStore, getDemoStoreProduct } from "../data/demoStores.js";

export function getCartLineId(storeId, productId) {
  return `${storeId}::${productId}`;
}

export function getCartSummary(items) {
  const groupsByStore = new Map();
  let itemCount = 0;
  let totalCents = 0;

  for (const item of items) {
    if (!Number.isInteger(item.quantity) || item.quantity <= 0) {
      throw new Error("A quantidade de um item do carrinho é inválida.");
    }

    const store = getDemoStore(item.storeId);
    const product = getDemoStoreProduct(item.storeId, item.productId);
    if (!store || !product) {
      throw new Error("O carrinho contém um produto ou uma loja inválidos.");
    }

    const lineSubtotalCents = Math.round(product.price * 100) * item.quantity;
    let group = groupsByStore.get(store.id);

    if (!group) {
      group = { store, items: [], subtotalCents: 0 };
      groupsByStore.set(store.id, group);
    }

    group.items.push({
      id: getCartLineId(store.id, product.id),
      storeId: store.id,
      productId: product.id,
      product,
      quantity: item.quantity,
      unitPrice: product.price,
      subtotal: lineSubtotalCents / 100,
    });
    group.subtotalCents += lineSubtotalCents;
    totalCents += lineSubtotalCents;
    itemCount += item.quantity;
  }

  const groups = Array.from(groupsByStore.values(), (group) => ({
    store: group.store,
    items: group.items,
    subtotal: group.subtotalCents / 100,
  }));
  const total = totalCents / 100;

  return {
    groups,
    itemCount,
    subtotal: total,
    total,
  };
}
