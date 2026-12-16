import { request } from "./http.js";

function jsonRequest(method, payload) {
  return {
    method,
    body: JSON.stringify(payload),
  };
}

export const api = {
  login: (payload) =>
    request("/api/v1/auth/login", jsonRequest("POST", payload)),
  getCurrentUser: () => request("/api/v1/auth/me"),
  listCustomerAddresses: () => request("/api/v1/clientes/enderecos"),
  createCustomerAddress: (userId, payload) =>
    request(
      `/api/v1/clientes/${encodeURIComponent(userId)}/enderecos`,
      jsonRequest("POST", payload),
    ),
  listCartItems: (cartId) =>
    request(`/api/v1/clientes/carrinhos/${encodeURIComponent(cartId)}/itens`),
  addCartItem: (cartId, productId, quantity = 1) =>
    request(
      `/api/v1/clientes/carrinhos/${encodeURIComponent(cartId)}/itens`,
      jsonRequest("POST", { id_produto: productId, quantidade: quantity }),
    ),
  setCartItemQuantity: (cartId, productId, quantity) =>
    request(
      `/api/v1/clientes/carrinhos/${encodeURIComponent(cartId)}/itens/${encodeURIComponent(productId)}`,
      jsonRequest("PATCH", { quantidade: quantity }),
    ),
  removeCartItem: (cartId, productId) =>
    request(
      `/api/v1/clientes/carrinhos/${encodeURIComponent(cartId)}/itens/${encodeURIComponent(productId)}`,
      { method: "DELETE" },
    ),
  createOrder: (payload) =>
    request("/api/v1/clientes/pedidos", jsonRequest("POST", payload)),
  registerShop: (payload) =>
    request("/api/v1/auth/cadastro/lojista", jsonRequest("POST", payload)),
  registerCustomer: (payload) =>
    request("/api/v1/clientes", jsonRequest("POST", payload)),
  listStores: () => request("/api/v1/lojas"),
  getStore: (storeId) =>
    request(`/api/v1/lojas/${encodeURIComponent(storeId)}`),
  listProducts: () => request("/api/v1/produtos"),
  listCategories: () => request("/api/v1/categorias"),
  getStoreProducts: (storeId) =>
    request(`/api/v1/lojas/${encodeURIComponent(storeId)}/produtos`),
  listStoreOrders: (storeId) =>
    request(`/api/v1/lojas/${encodeURIComponent(storeId)}/pedidos`),
  registerShopUser: (payload) =>
    request("/api/v1/lojas/usuarios", jsonRequest("POST", payload)),
  registerShopAddress: (userId, payload) =>
    request(
      `/api/v1/lojas/usuarios/${encodeURIComponent(userId)}/enderecos`,
      jsonRequest("POST", payload),
    ),
  registerStore: (payload) =>
    request("/api/v1/lojas", jsonRequest("POST", payload)),
  createProduct: (storeId, payload) =>
    request(
      `/api/v1/lojas/${encodeURIComponent(storeId)}/produtos`,
      jsonRequest("POST", payload),
    ),
  updateProduct: (productId, payload) =>
    request(
      `/api/v1/lojas/produtos/${encodeURIComponent(productId)}`,
      jsonRequest("PUT", payload),
    ),
  updateProductStock: (productId, quantity) =>
    request(
      `/api/v1/lojas/produtos/${encodeURIComponent(productId)}/estoque`,
      jsonRequest("PATCH", { quantidade_estoque: quantity }),
    ),
  deleteProduct: (productId) =>
    request(`/api/v1/lojas/produtos/${encodeURIComponent(productId)}`, {
      method: "DELETE",
    }),
  updateOrderStatus: (orderId, status) =>
    request(
      `/api/v1/lojas/pedidos/${encodeURIComponent(orderId)}/status`,
      jsonRequest("PATCH", { novo_status: status }),
    ),
  cancelStoreOrder: (storeId, orderId) =>
    request(
      `/api/v1/lojas/${encodeURIComponent(storeId)}/pedidos/${encodeURIComponent(orderId)}/cancelamento`,
      { method: "PATCH" },
    ),
  listAdminUsers: () => request("/api/v1/admin/usuarios"),
  listAdminStores: () => request("/api/v1/admin/lojas"),
  listAdminProducts: () => request("/api/v1/admin/produtos"),
  deleteAdminUser: (userId) =>
    request(`/api/v1/admin/usuarios/${encodeURIComponent(userId)}`, { method: "DELETE" }),
  deleteAdminStore: (storeId) =>
    request(`/api/v1/admin/lojas/${encodeURIComponent(storeId)}`, { method: "DELETE" }),
  deleteAdminProduct: (productId) =>
    request(`/api/v1/admin/produtos/${encodeURIComponent(productId)}`, { method: "DELETE" }),
};