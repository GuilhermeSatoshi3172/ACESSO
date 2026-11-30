import { getStoreProducts } from "./demoStores.js";

export const demoAdminCredentials = {
  email: "admin@example.test",
  name: "Administrador Demonstrativo",
  password: "admin123",
  profile: "Administrador",
};

export const demoAdminUsers = [
  {
    id: "USR-001",
    name: "Cliente Demonstrativo 01",
    email: "cliente01@example.test",
    accountType: "Cliente",
  },
  {
    id: "USR-002",
    name: "Lojista Demonstrativo 01",
    email: "lojista01@example.test",
    accountType: "Lojista",
  },
  {
    id: "USR-003",
    name: "Cliente Demonstrativo 02",
    email: "cliente02@example.test",
    accountType: "Cliente",
  },
];

export function getDemoAdminProductListings(stores) {
  const listings = stores.flatMap((store) =>
    getStoreProducts(store).map((product) => ({
      id: `${store.id}::${product.id}`,
      storeId: store.id,
      productId: product.id,
      store,
      product,
    })),
  );
  const listingIds = new Set(listings.map((listing) => listing.id));

  if (listingIds.size !== listings.length) {
    throw new Error("Os anúncios administrativos demonstrativos não são únicos.");
  }

  return listings;
}
