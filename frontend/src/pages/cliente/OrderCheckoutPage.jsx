import { useEffect, useState } from "react";
import { Link } from "react-router";
import DemoLayout from "../../components/layout/DemoLayout.jsx";
import { useAuth } from "../../contexts/AuthContext.jsx";
import { useCart } from "../../contexts/CartContext.jsx";
import { api } from "../../services/api.js";
import { formatCurrency } from "../../utils/money.js";
import styles from "../../styles/Checkout.module.css";

export default function OrderCheckoutPage() {
  const { user, isLoading: isAuthLoading } = useAuth();
  const { groups, itemCount, total, refresh } = useCart();
  const [addresses, setAddresses] = useState([]);
  const [addressId, setAddressId] = useState("");
  const [isLoadingAddresses, setIsLoadingAddresses] = useState(false);
  const [isSavingAddress, setIsSavingAddress] = useState(false);
  const [submittingStore, setSubmittingStore] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (user?.id_tipo !== 1) return;
    let active = true;
    setIsLoadingAddresses(true);
    api.listCustomerAddresses()
      .then(({ data }) => {
        if (active) {
          setAddresses(data);
          if (data.length) setAddressId(String(data[0].id_endereco));
        }
      })
      .catch((requestError) => {
        if (active) setError(requestError.message);
      })
      .finally(() => {
        if (active) setIsLoadingAddresses(false);
      });
    return () => {
      active = false;
    };
  }, [user?.id_tipo]);

  async function addAddress(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const values = Object.fromEntries(new FormData(form).entries());
    setIsSavingAddress(true);
    setError("");
    try {
      const { data } = await api.createCustomerAddress(user.id_usuario, {
        nome_rua: values.nome_rua,
        numero_rua: values.numero_rua,
        cidade: values.cidade,
        cep: values.cep,
        estado: values.estado,
        complemento: values.complemento,
      });
      const { data: nextAddresses } = await api.listCustomerAddresses();
      setAddresses(nextAddresses);
      setAddressId(String(data));
      setMessage("Endereço salvo.");
      form.reset();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsSavingAddress(false);
    }
  }

  async function createOrder(storeId) {
    if (!addressId) {
      setError("Cadastre ou selecione um endereço antes de criar o pedido.");
      return;
    }
    setSubmittingStore(storeId);
    setError("");
    setMessage("");
    try {
      const { data } = await api.createOrder({
        id_endereco: Number(addressId),
        id_loja: Number(storeId),
      });
      await refresh();
      setMessage(`Pedido #${data} criado e aguardando pagamento.`);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSubmittingStore(null);
    }
  }

  if (isAuthLoading) {
    return <DemoLayout title="Finalizar pedido" description="Validando sessão…" />;
  }
  if (user?.id_tipo !== 1) {
    return (
      <DemoLayout title="Entre para continuar" description="Pedidos precisam estar vinculados a uma conta de cliente.">
        <Link className={styles.primaryAction} to="/login">Entrar</Link>
      </DemoLayout>
    );
  }

  return (
    <DemoLayout
      title="Finalizar pedido"
      description="O total e o estoque serão recalculados pelo backend. Nenhum pagamento será processado."
    >
      {error && <p className={styles.formError} role="alert">{error}</p>}
      {message && <p role="status">{message}</p>}

      <section className={styles.checkoutPanel}>
        <h2>Endereço de entrega</h2>
        {isLoadingAddresses ? <p>Carregando endereços…</p> : (
          <>
            {addresses.length > 0 && (
              <label>
                Endereço salvo
                <select value={addressId} onChange={(event) => setAddressId(event.target.value)}>
                  {addresses.map((address) => (
                    <option value={address.id_endereco} key={address.id_endereco}>
                      {address.nome_rua}, {address.numero_casa} · {address.cidade}, {address.estado} · {address.cep}
                    </option>
                  ))}
                </select>
              </label>
            )}
            <form className={styles.cepForm} onSubmit={addAddress}>
              <h3>{addresses.length ? "Adicionar outro endereço" : "Cadastre um endereço"}</h3>
              <label>Rua<input name="nome_rua" required /></label>
              <label>Número<input name="numero_rua" required /></label>
              <label>Cidade<input name="cidade" required /></label>
              <label>CEP<input name="cep" required /></label>
              <label>Estado (UF)<input name="estado" maxLength={2} required /></label>
              <label>Complemento (opcional)<input name="complemento" /></label>
              <button className={styles.secondaryAction} type="submit" disabled={isSavingAddress}>
                {isSavingAddress ? "Salvando…" : "Salvar endereço"}
              </button>
            </form>
          </>
        )}
      </section>

      {groups.length === 0 ? (
        <section className={styles.emptyCheckout}>
          <h2>Carrinho vazio</h2>
          <p>Adicione produtos antes de criar um pedido.</p>
          <Link className={styles.primaryAction} to="/">Voltar ao catálogo</Link>
        </section>
      ) : (
        <section className={styles.checkoutPanel}>
          <h2>Pedidos por loja</h2>
          <p>{itemCount} itens · subtotal exibido {formatCurrency(total)}. O servidor calculará o valor final.</p>
          {groups.map((group) => (
            <article key={group.store.id} className={styles.reviewCard}>
              <h3>{group.store.name}</h3>
              {group.items.map((item) => (
                <p key={item.id}>{item.quantity} × {item.product.name}</p>
              ))}
              <button
                className={styles.primaryAction}
                type="button"
                disabled={!addressId || submittingStore !== null}
                onClick={() => createOrder(group.store.id)}
              >
                {submittingStore === group.store.id ? "Criando pedido…" : "Criar pedido pendente"}
              </button>
            </article>
          ))}
        </section>
      )}
    </DemoLayout>
  );
}