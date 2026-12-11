export function mapApiStore(store) {
  return {
    id: String(store.id_loja),
    name: store.nome_loja,
    location: [store.cidade, store.estado].filter(Boolean).join(", "),
    productCount: Number(store.quantidade_produtos || 0),
  };
}

export function mapApiProduct(product) {
  const weight = product.peso_produto ? `${product.peso_produto} kg` : "";
  const unit = product.unidade_medida || "unidade";

  return {
    id: String(product.id_produto),
    storeId: String(product.id_loja),
    storeName: product.nome_loja,
    name: product.nome_produto,
    category: product.categoria,
    price: Number(product.preco_produto),
    quantity: Number(product.quantidade_estoque),
    unit,
    displayUnit: unit,
    detail: [weight, unit].filter(Boolean).join(" · "),
  };
}