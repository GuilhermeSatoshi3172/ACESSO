import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import DemoLayout from "../../components/layout/DemoLayout.jsx";
import SessionIdentity from "../../components/auth/SessionIdentity.jsx";
import ShopConfirmationModal from "../../components/shopPanel/ShopConfirmationModal.jsx";
import ShopInventoryTab from "../../components/shopPanel/ShopInventoryTab.jsx";
import ShopOrderDetailsModal from "../../components/shopPanel/ShopOrderDetailsModal.jsx";
import ShopOrdersTab from "../../components/shopPanel/ShopOrdersTab.jsx";
import ShopPanelTabs from "../../components/shopPanel/ShopPanelTabs.jsx";
import ShopProductFormModal from "../../components/shopPanel/ShopProductFormModal.jsx";
import { useAuth } from "../../contexts/AuthContext.jsx";
import { api } from "../../services/api.js";
import styles from "../../styles/ShopPanel.module.css";

const statuses = ["Pendente", "Em Separação", "Entregue", "Cancelado"];

function mapProduct(row) {
  return {
    id: String(row.id_produto),
    id_categoria: row.id_categoria,
    name: row.nome_produto,
    category: row.categoria,
    quantity: Number(row.quantidade_estoque),
    price: Number(row.preco_produto),
    measure: row.unidade_medida || "",
    weight: row.peso_produto,
    availableForSale: Number(row.quantidade_estoque) > 0,
  };
}

function mapOrder(row) {
  const date = new Date(row.data);
  return {
    id: String(row.id_pedido),
    customer: row.nome_cliente,
    date: Number.isNaN(date.getTime()) ? String(row.data) : date.toLocaleString("pt-BR"),
    status: String(row.status_pedido).toUpperCase() === "CANCELADO"
      ? "Cancelado"
      : row.status_pedido,
    total: Number(row.valor_total),
    items: (row.itens || []).map((item) => ({
      name: item.nome_produto,
      quantity: Number(item.quantidade),
      unitPrice: Number(item.preco_unitario),
    })),
  };
}

export default function ShopDashboardPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const storeId = user?.id_loja;
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("orders");
  const [productDialog, setProductDialog] = useState(null);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [confirmation, setConfirmation] = useState(null);
  const [feedback, setFeedback] = useState("");

  async function loadData() {
    const [productResult, orderResult, categoryResult] = await Promise.all([
      api.getStoreProducts(storeId),
      api.listStoreOrders(storeId),
      api.listCategories(),
    ]);
    setProducts(productResult.data.map(mapProduct));
    setOrders(orderResult.data.map(mapOrder));
    setCategories(categoryResult.data);
  }

  useEffect(() => {
    let active = true;
    Promise.all([
      api.getStoreProducts(storeId),
      api.listStoreOrders(storeId),
      api.listCategories(),
    ])
      .then(([productResult, orderResult, categoryResult]) => {
        if (!active) return;
        setProducts(productResult.data.map(mapProduct));
        setOrders(orderResult.data.map(mapOrder));
        setCategories(categoryResult.data);
      })
      .catch((error) => {
        if (active) setFeedback(error.message);
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [storeId]);

  async function refreshAfter(operation, successMessage) {
    try {
      await operation();
      await loadData();
      setFeedback(successMessage);
      return true;
    } catch (error) {
      setFeedback(error.message);
      return false;
    }
  }

  function handleLogout() {
    logout();
    navigate("/loja-login", { replace: true });
  }

  async function saveProduct(values) {
    const payload = {
      nome_produto: values.name,
      id_categoria: values.id_categoria,
      preco: values.price,
      quantidade_estoque: values.quantity,
      unidade_medida: values.measure,
      peso: values.weight,
    };
    const product = productDialog.product;
    const saved = await refreshAfter(
      () => product
        ? api.updateProduct(product.id, payload)
        : api.createProduct(storeId, payload),
      product ? "Produto atualizado." : "Produto cadastrado.",
    );
    if (saved) setProductDialog(null);
  }

  async function toggleAvailability(product) {
    if (!product.availableForSale) {
      setFeedback("Informe uma quantidade positiva em editar produto para disponibilizá-lo.");
      return;
    }
    await refreshAfter(
      () => api.updateProductStock(product.id, 0),
      "Produto retirado da venda por falta de estoque.",
    );
  }

  function requestProductRemoval(product) {
    setConfirmation({
      type: "remove-product",
      product,
      title: "Remover produto do estoque?",
      message: `O produto ${product.name} será removido permanentemente desta loja.`,
      confirmLabel: "Remover produto",
    });
  }

  function requestOrderCancellation(order) {
    if (order.status === "Entregue" || order.status === "Cancelado") return;
    setConfirmation({
      type: "cancel-order",
      order,
      title: `Cancelar pedido ${order.id}?`,
      message: "O status do pedido será atualizado no backend.",
      confirmLabel: "Cancelar pedido",
    });
  }

  async function confirmAction() {
    if (!confirmation) return;
    const current = confirmation;
    const saved = await refreshAfter(
      () => current.type === "remove-product"
        ? api.deleteProduct(current.product.id)
        : api.cancelStoreOrder(storeId, current.order.id),
      current.type === "remove-product" ? "Produto removido." : "Pedido cancelado.",
    );
    if (saved) setConfirmation(null);
  }

  async function updateOrderStatus(orderId, status) {
    if (!statuses.includes(status)) return;
    await refreshAfter(
      () => api.updateOrderStatus(orderId, status),
      "Status do pedido atualizado.",
    );
  }

  if (!storeId) {
    return (
      <DemoLayout title="Loja não vinculada" description="Esta conta ainda não está associada a uma loja." />
    );
  }

  return (
    <DemoLayout pageTitle="Painel do lojista">
      <div className={styles.panel}>
        <div className={styles.topBar}>
          <Link className={styles.brand} to="/">Obraê · Lojista</Link>
          <SessionIdentity
            session={{ name: user.nome, email: user.email, profile: "Lojista" }}
            onLogout={handleLogout}
          />
        </div>
        <header className={styles.intro}>
          <nav className={styles.breadcrumb} aria-label="Navegação estrutural">
            <Link to="/">Início</Link><span aria-hidden="true">›</span><span>Área do lojista</span>
          </nav>
          <h1>Gerenciamento da Loja</h1>
          <p>Gerencie produtos, estoque e pedidos da sua loja.</p>
        </header>
        <ShopPanelTabs
          activeTab={activeTab}
          productCount={products.length}
          orderCount={orders.length}
          onChange={setActiveTab}
        />
        {isLoading ? (
          <p role="status">Carregando dados da loja…</p>
        ) : (
          <>
            {activeTab === "stock" && (
              <ShopInventoryTab
                products={products}
                onAddProduct={() => setProductDialog({ product: null })}
                onEditProduct={(product) => setProductDialog({ product })}
                onRemoveProduct={requestProductRemoval}
                onToggleAvailability={toggleAvailability}
              />
            )}
            {activeTab === "orders" && (
              <ShopOrdersTab
                orders={orders}
                onViewOrder={setSelectedOrder}
                onStatusChange={updateOrderStatus}
                onCancelOrder={requestOrderCancellation}
              />
            )}
          </>
        )}
        <p className={styles.feedback} role="status" aria-live="polite">{feedback}</p>
      </div>
      {productDialog && (
        <ShopProductFormModal
          key={productDialog.product?.id || "new-product"}
          product={productDialog.product}
          categories={categories}
          onClose={() => setProductDialog(null)}
          onSave={saveProduct}
        />
      )}
      <ShopOrderDetailsModal order={selectedOrder} onClose={() => setSelectedOrder(null)} />
      <ShopConfirmationModal
        confirmation={confirmation}
        onClose={() => setConfirmation(null)}
        onConfirm={confirmAction}
      />
    </DemoLayout>
  );
}