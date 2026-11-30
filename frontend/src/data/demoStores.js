import { demoProducts } from "./demoProducts.js";

export const demoStores = [
  {
    id: "materiais-silva",
    name: "Materiais de Construção Silva",
    specialty: "Materiais, ferramentas e acabamento",
    location: "São Paulo, SP",
    description:
      "Loja demonstrativa com produtos do catálogo compartilhado da vitrine.",
    productIds: [
      "parafusadeira",
      "cimento",
      "tinta",
      "furadeira",
      "torneira",
    ],
  },
  {
    id: "ferragens-demo",
    name: "Ferragens Demonstrativas",
    specialty: "Ferramentas e hidráulica",
    location: "São Paulo, SP",
    description:
      "Loja fictícia para demonstração da navegação entre lojas.",
    productIds: ["furadeira", "torneira"],
  },
  {
    id: "acabamentos-demo",
    name: "Acabamentos Demonstrativos",
    specialty: "Pintura e materiais",
    location: "São Paulo, SP",
    description:
      "Loja fictícia para demonstração da navegação entre lojas.",
    productIds: ["tinta", "cimento"],
  },
];

const demoProductsById = new Map(
  demoProducts.map((product) => [product.id, product]),
);

export function getDemoStore(storeId) {
  return demoStores.find((store) => store.id === storeId);
}

export function getStoreProducts(store) {
  return store.productIds.map((productId) => {
    const product = demoProductsById.get(productId);

    if (!product) {
      throw new Error(
        `O produto demonstrativo "${productId}" não existe no catálogo.`,
      );
    }

    return product;
  });
}

export function getDemoStoreProduct(storeId, productId) {
  const store = getDemoStore(storeId);

  if (!store || !store.productIds.includes(productId)) {
    return undefined;
  }

  const product = demoProductsById.get(productId);
  if (!product) {
    throw new Error(
      `O produto demonstrativo "${productId}" não existe no catálogo.`,
    );
  }

  return product;
}

export function getStorefrontStoreForProduct(productId) {
  const store = demoStores.find(
    (candidate) =>
      candidate.id === "materiais-silva" &&
      candidate.productIds.includes(productId),
  );

  if (!store) {
    throw new Error(
      `O produto demonstrativo "${productId}" não tem uma loja de vitrine.`,
    );
  }

  return store;
}
