import { useState } from "react";
import { Link, useNavigate } from "react-router";
import DemoLayout from "../../components/layout/DemoLayout.jsx";
import SessionIdentity from "../../components/auth/SessionIdentity.jsx";
import ShopConfirmationModal from "../../components/shopPanel/ShopConfirmationModal.jsx";
import ShopInventoryTab from "../../components/shopPanel/ShopInventoryTab.jsx";
import ShopMaterialsTab from "../../components/shopPanel/ShopMaterialsTab.jsx";
import ShopOrderDetailsModal from "../../components/shopPanel/ShopOrderDetailsModal.jsx";
import ShopOrdersTab from "../../components/shopPanel/ShopOrdersTab.jsx";
import ShopPanelTabs from "../../components/shopPanel/ShopPanelTabs.jsx";
import ShopProductFormModal from "../../components/shopPanel/ShopProductFormModal.jsx";
import {
  demoShopMaterials,
  initialShopOrders,
  initialShopStockProducts,
  shopOrderStatuses,
} from "../../data/demoShopPanel.js";
import {
  getDemoAccountSession,
  logoutDemoAccount,
} from "../../services/demoAuth.js";
import styles from "../../styles/ShopPanel.module.css";

function getNextProductId(products) {
  const maxId = products.reduce((largestId, product) => {
    const match = /^MAT-(\d+)$/.exec(product.id);
    return match ? Math.max(largestId, Number(match[1])) : largestId;
  }, 0);

  return `MAT-${String(maxId + 1).padStart(2, "0")}`;
}

function ShopPanelHeader({ session, onLogout }) {
  return (
    <div className={styles.topBar}>
      <Link className={styles.brand} to="/" aria-label="Obraê, voltar à vitrine">
        <svg
          className={styles.brandIcon}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M3 10.5 12 4l9 6.5V20H3z" />
          <path d="M8 20v-6h8v6" />
        </svg>
        <span>
          <strong>obraê</strong> Lojista
        </span>
      </Link>
      <SessionIdentity session={session} onLogout={onLogout} />
    </div>
  );
}

export default function ShopPanelPage() {
  const navigate = useNavigate();
  const session = getDemoAccountSession(true);
  const [products, setProducts] = useState(() =>
    initialShopStockProducts.map((product) => ({ ...product })),
  );
  const [orders, setOrders] = useState(() =>
    initialShopOrders.map((order) => ({
      ...order,
      items: order.items.map((item) => ({ ...item })),
    })),
  );
  const [activeTab, setActiveTab] = useState("orders");
  const [productDialog, setProductDialog] = useState(null);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [confirmation, setConfirmation] = useState(null);
  const [feedback, setFeedback] = useState("");

  function handleLogout() {
    logoutDemoAccount(true);
    navigate("/loja-login", { replace: true });
  }

  function openCreateProduct(catalogMaterial = null) {
    setProductDialog({ product: null, catalogMaterial });
  }

  function saveProduct(values) {
    const sourceProduct = productDialog.product;

    if (sourceProduct) {
      const nextProduct = {
        ...sourceProduct,
        ...values,
        availableForSale:
          values.quantity === 0 ? false : sourceProduct.availableForSale,
      };

      setProducts((currentProducts) =>
        currentProducts.map((product) =>
          product.id === sourceProduct.id ? nextProduct : product,
        ),
      );
      setFeedback(
        values.quantity === 0 && sourceProduct.availableForSale
          ? `${nextProduct.name} atualizado e retirado da venda por estar sem estoque.`
          : `${nextProduct.name} atualizado no estoque demonstrativo.`,
      );
    } else {
      const catalogMaterial = productDialog.catalogMaterial;
      const newProduct = {
        id: getNextProductId(products),
        ...values,
        availableForSale: false,
        ...(catalogMaterial && { catalogMaterialId: catalogMaterial.id }),
      };

      setProducts((currentProducts) => [...currentProducts, newProduct]);
      setFeedback(`${newProduct.name} adicionado ao estoque demonstrativo.`);
    }

    setProductDialog(null);
  }

  function toggleAvailability(product) {
    if (!product.availableForSale && product.quantity === 0) {
      setFeedback("Informe uma quantidade positiva antes de disponibilizar o produto.");
      return;
    }

    const nextAvailability = !product.availableForSale;
    setProducts((currentProducts) =>
      currentProducts.map((currentProduct) =>
        currentProduct.id === product.id
          ? { ...currentProduct, availableForSale: nextAvailability }
          : currentProduct,
      ),
    );
    setFeedback(
      `${product.name} marcado como ${
        nextAvailability ? "disponível" : "fora"
      } de venda somente nesta demonstração. A vitrine não foi alterada.`,
    );
  }

  function requestProductRemoval(product) {
    setConfirmation({
      type: "remove-product",
      productId: product.id,
      title: "Remover produto do estoque?",
      message: `O produto "${product.name}" será removido apenas do estoque demonstrativo desta tela.`,
      confirmLabel: "Remover produto",
    });
  }

  function updateOrderStatus(orderId, status) {
    if (!shopOrderStatuses.includes(status)) {
      setFeedback("Selecione um status válido para o pedido demonstrativo.");
      return;
    }

    const order = orders.find((item) => item.id === orderId);
    if (!order || order.status === "Cancelado") {
      return;
    }

    setOrders((currentOrders) =>
      currentOrders.map((item) =>
        item.id === orderId ? { ...item, status } : item,
      ),
    );
    setFeedback(`Status demonstrativo do pedido ${orderId} atualizado para "${status}".`);
  }

  function requestOrderCancellation(order) {
    if (order.status === "Entregue" || order.status === "Cancelado") {
      return;
    }

    setConfirmation({
      type: "cancel-order",
      orderId: order.id,
      title: `Cancelar pedido ${order.id}?`,
      message: `O cancelamento de ${order.id} será simulado localmente. O pedido real, se existir, não será alterado.`,
      confirmLabel: "Confirmar cancelamento",
    });
  }

  function confirmAction() {
    if (confirmation?.type === "remove-product") {
      const product = products.find(
        (item) => item.id === confirmation.productId,
      );
      setProducts((currentProducts) =>
        currentProducts.filter(
          (item) => item.id !== confirmation.productId,
        ),
      );
      if (product) {
        setFeedback(`${product.name} removido do estoque demonstrativo.`);
      }
    } else if (confirmation?.type === "cancel-order") {
      setOrders((currentOrders) =>
        currentOrders.map((order) =>
          order.id === confirmation.orderId
            ? { ...order, status: "Cancelado" }
            : order,
        ),
      );
      setFeedback(`Cancelamento demonstrativo de ${confirmation.orderId} confirmado.`);
    }

    setConfirmation(null);
  }

  return (
    <DemoLayout
      pageTitle="Painel do lojista"
      notice="Painel demonstrativo: não há autorização real. Produtos, estoque e pedidos são fictícios; as alterações ficam apenas em memória e não são enviadas à API."
    >
      <div className={styles.panel}>
        <ShopPanelHeader session={session} onLogout={handleLogout} />
        <header className={styles.intro}>
          <nav className={styles.breadcrumb} aria-label="Navegação estrutural">
            <Link to="/">Início</Link>
            <span aria-hidden="true">›</span>
            <span>Área do lojista</span>
          </nav>
          <h1>Gerenciamento da Loja</h1>
          <p>
            Acompanhe estoque, produtos e pedidos recebidos da loja
            demonstrativa.
          </p>
        </header>

        <ShopPanelTabs
          activeTab={activeTab}
          productCount={products.length}
          orderCount={orders.length}
          materialCount={demoShopMaterials.length}
          onChange={(tab) => {
            setActiveTab(tab);
            setFeedback("");
          }}
        />

        {activeTab === "stock" && (
          <ShopInventoryTab
            products={products}
            onAddProduct={() => openCreateProduct()}
            onEditProduct={(product) =>
              setProductDialog({ product, catalogMaterial: null })
            }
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
        {activeTab === "materials" && (
          <ShopMaterialsTab
            materials={demoShopMaterials}
            products={products}
            onAddProduct={() => openCreateProduct()}
            onAddMaterialToStock={(material) => openCreateProduct(material)}
          />
        )}

        <p className={styles.feedback} role="status" aria-live="polite">
          {feedback}
        </p>
      </div>
      {productDialog && (
        <ShopProductFormModal
          key={productDialog.product?.id || productDialog.catalogMaterial?.id || "new"}
          product={productDialog.product}
          catalogMaterial={productDialog.catalogMaterial}
          onClose={() => setProductDialog(null)}
          onSave={saveProduct}
        />
      )}
      <ShopOrderDetailsModal
        order={selectedOrder}
        onClose={() => setSelectedOrder(null)}
      />
      <ShopConfirmationModal
        confirmation={confirmation}
        onClose={() => setConfirmation(null)}
        onConfirm={confirmAction}
      />
    </DemoLayout>
  );
}
