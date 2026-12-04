import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router";
import AdminCollection from "../../components/admin/AdminCollection.jsx";
import AdminConfirmDeleteModal from "../../components/admin/AdminConfirmDeleteModal.jsx";
import AdminNavigation from "../../components/admin/AdminNavigation.jsx";
import SessionIdentity from "../../components/auth/SessionIdentity.jsx";
import DemoLayout from "../../components/layout/DemoLayout.jsx";
import { useAuth } from "../../contexts/AuthContext.jsx";
import { api } from "../../services/api.js";
import { formatCurrency } from "../../utils/money.js";
import styles from "../../styles/AdminPanel.module.css";

const sections = {
  users: {
    title: "Usuários",
    description: "Contas cadastradas na plataforma.",
    emptyTitle: "Nenhum usuário cadastrado",
    emptyMessage: "",
  },
  stores: {
    title: "Lojas",
    description: "Lojas cadastradas na plataforma.",
    emptyTitle: "Nenhuma loja cadastrada",
    emptyMessage: "",
  },
  products: {
    title: "Produtos",
    description: "Produtos associados às lojas cadastradas.",
    emptyTitle: "Nenhum produto cadastrado",
    emptyMessage: "",
  },
};

function mapUsers(rows) {
  return rows.map((row) => ({
    id: String(row.id_usuario),
    reference: `#${row.id_usuario}`,
    title: row.nome,
    badge: ({ 1: "Cliente", 2: "Lojista", 3: "Administrador" })[row.id_tipo] || "Usuário",
    description: row.email,
    metadata: row.telefone ? [{ label: "Telefone", value: row.telefone }] : [],
    actionLabel: "Excluir usuário",
    actionData: { type: "user", id: row.id_usuario, name: row.nome },
  }));
}

function mapStores(rows) {
  return rows.map((row) => ({
    id: String(row.id_loja),
    reference: `#${row.id_loja}`,
    title: row.nome_loja,
    badge: "Loja",
    description: row.nome_responsavel,
    metadata: [
      { label: "E-mail", value: row.email },
      { label: "CNPJ", value: row.cnpj },
      { label: "Localização", value: [row.cidade, row.estado].filter(Boolean).join(", ") },
    ],
    actionLabel: "Excluir loja",
    actionData: { type: "store", id: row.id_loja, name: row.nome_loja },
  }));
}

function mapProducts(rows) {
  return rows.map((row) => ({
    id: String(row.id_produto),
    reference: `#${row.id_produto}`,
    title: row.nome_produto,
    badge: row.categoria,
    description: row.nome_loja,
    metadata: [
      { label: "Preço", value: formatCurrency(Number(row.preco_produto)) },
      { label: "Estoque", value: String(row.quantidade_estoque) },
    ],
    actionLabel: "Excluir produto",
    actionData: { type: "product", id: row.id_produto, name: row.nome_produto },
  }));
}

export default function AdminDashboardPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [records, setRecords] = useState({ users: [], stores: [], products: [] });
  const [activeSection, setActiveSection] = useState("users");
  const [confirmation, setConfirmation] = useState(null);
  const [feedback, setFeedback] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  async function loadRecords() {
    const [usersResult, storesResult, productsResult] = await Promise.all([
      api.listAdminUsers(),
      api.listAdminStores(),
      api.listAdminProducts(),
    ]);
    setRecords({
      users: mapUsers(usersResult.data),
      stores: mapStores(storesResult.data),
      products: mapProducts(productsResult.data),
    });
  }

  useEffect(() => {
    let active = true;
    Promise.all([api.listAdminUsers(), api.listAdminStores(), api.listAdminProducts()])
      .then(([usersResult, storesResult, productsResult]) => {
        if (!active) return;
        setRecords({
          users: mapUsers(usersResult.data),
          stores: mapStores(storesResult.data),
          products: mapProducts(productsResult.data),
        });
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
  }, []);

  const content = sections[activeSection];
  const activeRecords = useMemo(() => records[activeSection], [records, activeSection]);

  function requestDelete(record) {
    setConfirmation({
      title: "Confirmar exclusão",
      message: `O registro ${record.actionData.name} será removido permanentemente.`,
      actionData: record.actionData,
      confirmLabel: record.actionLabel,
    });
  }

  async function confirmDelete() {
    if (!confirmation) return;
    const action = confirmation.actionData;
    try {
      if (action.type === "user") await api.deleteAdminUser(action.id);
      if (action.type === "store") await api.deleteAdminStore(action.id);
      if (action.type === "product") await api.deleteAdminProduct(action.id);
      await loadRecords();
      setFeedback(`${action.name} foi removido.`);
      setConfirmation(null);
    } catch (error) {
      setFeedback(error.message);
    }
  }

  function handleLogout() {
    logout();
    navigate("/admin/login", { replace: true });
  }

  return (
    <DemoLayout pageTitle="Painel administrativo">
      <div className={styles.panel}>
        <header className={styles.adminHeader}>
          <Link className={styles.brand} to="/">Obraê</Link>
          <SessionIdentity
            session={{ name: user.nome, email: user.email, profile: "Administrador" }}
            onLogout={handleLogout}
          />
        </header>
        <div className={styles.intro}>
          <div className={styles.breadcrumb}><Link to="/">Início</Link><span>/</span><span>Administração</span></div>
          <h1>Gerenciar cadastros</h1>
          <p>Consulte e remova usuários, lojas e produtos.</p>
        </div>
        <AdminNavigation
          activeSection={activeSection}
          counts={{ users: records.users.length, stores: records.stores.length, products: records.products.length }}
          onSelect={setActiveSection}
        />
        {isLoading ? <p role="status">Carregando registros…</p> : (
          <AdminCollection
            title={content.title}
            description={content.description}
            records={activeRecords}
            emptyTitle={content.emptyTitle}
            emptyMessage={content.emptyMessage}
            onDelete={requestDelete}
          />
        )}
        <p className={styles.feedback} role="status" aria-live="polite">{feedback}</p>
      </div>
      <AdminConfirmDeleteModal
        confirmation={confirmation}
        onCancel={() => setConfirmation(null)}
        onConfirm={confirmDelete}
      />
    </DemoLayout>
  );
}