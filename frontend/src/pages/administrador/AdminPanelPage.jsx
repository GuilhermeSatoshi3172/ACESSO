import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router";
import AdminCollection from "../../components/admin/AdminCollection.jsx";
import AdminConfirmDeleteModal from "../../components/admin/AdminConfirmDeleteModal.jsx";
import AdminNavigation from "../../components/admin/AdminNavigation.jsx";
import SessionIdentity from "../../components/auth/SessionIdentity.jsx";
import DemoLayout from "../../components/layout/DemoLayout.jsx";
import { demoAdminUsers, getDemoAdminProductListings } from "../../data/demoAdmin.js";
import { demoStores } from "../../data/demoStores.js";
import {
  getDemoAdminSession,
  logoutDemoAdmin,
} from "../../services/demoAuth.js";
import { formatCurrency } from "../../utils/money.js";
import styles from "../../styles/AdminPanel.module.css";

const sections = {
  users: {
    title: "Usuários",
    description:
      "Contas fictícias independentes. Esta demonstração não define vínculos entre usuários e lojas.",
    emptyTitle: "Nenhum usuário demonstrativo",
    emptyMessage: "Os registros removidos não são persistidos.",
  },
  stores: {
    title: "Lojas",
    description:
      "Lojas reaproveitadas do catálogo demonstrativo compartilhado com a área do cliente.",
    emptyTitle: "Nenhuma loja demonstrativa",
    emptyMessage: "As lojas removidas saem apenas desta tela.",
  },
  products: {
    title: "Produtos",
    description:
      "Anúncios derivados das relações loja-produto existentes. Um mesmo produto pode aparecer em lojas diferentes.",
    emptyTitle: "Nenhum anúncio demonstrativo",
    emptyMessage: "Os anúncios removidos saem apenas desta tela.",
  },
};

function createInitialStores() {
  return demoStores.map((store) => ({
    ...store,
    productIds: [...store.productIds],
  }));
}

function getUserRecords(users) {
  return users.map((user) => ({
    id: user.id,
    reference: user.id,
    title: user.name,
    badge: `${user.accountType} demonstrativo`,
    description: user.email,
    metadata: [],
    actionLabel: "Excluir usuário demonstrativo",
    actionData: { type: "user", id: user.id, name: user.name },
  }));
}

function getStoreRecords(stores) {
  return stores.map((store) => ({
    id: store.id,
    reference: store.id,
    title: store.name,
    badge: "Loja demonstrativa",
    description: store.specialty,
    metadata: [
      { label: "Localização", value: store.location },
      {
        label: "Anúncios vinculados",
        value: String(store.productIds.length),
      },
    ],
    actionLabel: "Excluir loja demonstrativa",
    actionData: { type: "store", id: store.id, name: store.name },
  }));
}

function getProductRecords(stores) {
  return getDemoAdminProductListings(stores).map(
    ({ id, store, product, storeId, productId }) => ({
      id,
      reference: `${storeId} / ${productId}`,
      title: product.name,
      badge: "Anúncio demonstrativo",
      description: `${store.name} · ${product.detail}`,
      metadata: [
        {
          label: "Preço demonstrativo",
          value: `${formatCurrency(product.price)} / ${
            product.displayUnit || product.unit
          }`,
        },
        ...(product.category
          ? [{ label: "Categoria", value: product.category }]
          : []),
      ],
      actionLabel: `Excluir anúncio de ${store.name}`,
      actionData: {
        type: "product",
        storeId,
        productId,
        name: product.name,
        storeName: store.name,
      },
    }),
  );
}

function getConfirmation(actionData) {
  if (actionData.type === "user") {
    return {
      title: "Confirmar exclusão demonstrativa",
      message: `O usuário “${actionData.name}” será removido somente desta listagem local.`,
      actionData,
    };
  }

  if (actionData.type === "store") {
    return {
      title: "Confirmar exclusão demonstrativa",
      message: `A loja “${actionData.name}” será removida desta listagem e seus anúncios associados também deixarão de aparecer nesta tela.`,
      actionData,
    };
  }

  return {
    title: "Confirmar exclusão demonstrativa",
    message: `O anúncio “${actionData.name}” da loja “${actionData.storeName}” será retirado desta listagem. O produto de catálogo e os anúncios de outras lojas permanecem.`,
    actionData,
  };
}

export default function AdminPanelPage() {
  const navigate = useNavigate();
  const session = getDemoAdminSession();
  const [users, setUsers] = useState(() => demoAdminUsers.map((user) => ({ ...user })));
  const [stores, setStores] = useState(createInitialStores);
  const [activeSection, setActiveSection] = useState("users");
  const [confirmation, setConfirmation] = useState(null);
  const [feedback, setFeedback] = useState("");

  const records = useMemo(
    () => ({
      users: getUserRecords(users),
      stores: getStoreRecords(stores),
      products: getProductRecords(stores),
    }),
    [stores, users],
  );
  const activeSectionContent = sections[activeSection];
  const activeRecords = records[activeSection];

  function requestDelete(record) {
    setFeedback("");
    setConfirmation(getConfirmation(record.actionData));
  }

  function confirmDelete() {
    const actionData = confirmation.actionData;

    if (actionData.type === "user") {
      setUsers((currentUsers) =>
        currentUsers.filter((user) => user.id !== actionData.id),
      );
      setFeedback(`${actionData.name} foi removido da lista demonstrativa.`);
    } else if (actionData.type === "store") {
      setStores((currentStores) =>
        currentStores.filter((store) => store.id !== actionData.id),
      );
      setFeedback(
        `${actionData.name} e seus anúncios associados foram removidos somente desta tela.`,
      );
    } else {
      setStores((currentStores) =>
        currentStores.map((store) =>
          store.id === actionData.storeId
            ? {
                ...store,
                productIds: store.productIds.filter(
                  (productId) => productId !== actionData.productId,
                ),
              }
            : store,
        ),
      );
      setFeedback(
        `O anúncio de ${actionData.name} foi removido da lista de ${actionData.storeName}; outros anúncios permanecem.`,
      );
    }

    setConfirmation(null);
  }

  function handleLogout() {
    logoutDemoAdmin();
    navigate("/admin/login", { replace: true });
  }

  return (
    <DemoLayout
      pageTitle="Painel administrativo demonstrativo"
      notice="Painel demonstrativo: os dados e as exclusões usam dados fictícios em memória. A sessão é validada somente neste navegador; não há autenticação nem autorização no backend."
    >
      <div className={styles.panel}>
        <header className={styles.adminHeader}>
          <Link className={styles.brand} to="/" aria-label="Obraê — vitrine">
            <span aria-hidden="true">⌂</span>
            Obraê
          </Link>
          <SessionIdentity session={session} onLogout={handleLogout} />
        </header>

        <div className={styles.intro}>
          <div className={styles.breadcrumb}>
            <Link to="/">Início</Link>
            <span aria-hidden="true">/</span>
            <span>Administração</span>
          </div>
          <h1>Gerenciar cadastros demonstrativos</h1>
          <p>
            Consulte os registros de exemplo e simule exclusões locais. O estado
            é reiniciado ao recarregar a página.
          </p>
        </div>

        <AdminNavigation
          activeSection={activeSection}
          counts={{
            users: records.users.length,
            stores: records.stores.length,
            products: records.products.length,
          }}
          onSelect={(section) => {
            setActiveSection(section);
            setFeedback("");
          }}
        />

        <AdminCollection
          title={activeSectionContent.title}
          description={activeSectionContent.description}
          records={activeRecords}
          emptyTitle={activeSectionContent.emptyTitle}
          emptyMessage={activeSectionContent.emptyMessage}
          onDelete={requestDelete}
        />
        <p className={styles.feedback} role="status" aria-live="polite">
          {feedback}
        </p>
      </div>

      <AdminConfirmDeleteModal
        confirmation={confirmation}
        onCancel={() => setConfirmation(null)}
        onConfirm={confirmDelete}
      />
    </DemoLayout>
  );
}
