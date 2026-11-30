import { useMemo, useState } from "react";
import { Link } from "react-router";
import { Modal, ModalBody, ModalHeader } from "flowbite-react";
import CheckoutSummary from "../../components/checkout/CheckoutSummary.jsx";
import DemoLayout from "../../components/layout/DemoLayout.jsx";
import { useCart } from "../../contexts/CartContext.jsx";
import {
  demoDeliveryOptions,
  demoInstallmentCounts,
  demoPaymentOptions,
  getDemoCheckoutTotals,
} from "../../utils/checkout.js";
import { formatCurrency } from "../../utils/money.js";
import styles from "../../styles/Checkout.module.css";

const initialAddress = {
  region: "Vila Mariana",
  city: "São Paulo, SP",
  postalCode: "04101-000",
};

function CheckoutProgress({ step }) {
  const steps = ["Entrega", "Pagamento", "Revisão"];

  return (
    <ol className={styles.progress} aria-label="Etapas do checkout">
      {steps.map((label, index) => {
        const stepNumber = index + 1;
        const isCurrent = step === stepNumber;
        const isComplete = step > stepNumber;

        return (
          <li
            className={[
              styles.progressStep,
              isCurrent && styles.currentStep,
              isComplete && styles.completeStep,
            ]
              .filter(Boolean)
              .join(" ")}
            aria-current={isCurrent ? "step" : undefined}
            key={label}
          >
            <span>{isComplete ? "✓" : stepNumber}</span>
            {label}
          </li>
        );
      })}
    </ol>
  );
}

function AddressAndDeliveryStep({
  address,
  onEditAddress,
  deliveryMethod,
  onDeliveryChange,
  onContinue,
}) {
  return (
    <section className={styles.checkoutPanel} aria-labelledby="delivery-title">
      <h2 id="delivery-title">Endereço e entrega</h2>
      <p className={styles.panelDescription}>
        Escolha uma opção demonstrativa para sua compra.
      </p>
      <div className={styles.addressCard}>
        <span className={styles.addressIcon} aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M19 10c0 5-7 10-7 10S5 15 5 10a7 7 0 1 1 14 0Z" />
            <circle cx="12" cy="10" r="2" />
          </svg>
        </span>
        <div>
          <strong>Endereço demonstrativo da obra</strong>
          <span>
            {address.region} • {address.city}
          </span>
          <span>CEP {address.postalCode}</span>
        </div>
        <button
          className={styles.inlineButton}
          type="button"
          onClick={onEditAddress}
        >
          Editar CEP
        </button>
      </div>
      <div className={styles.choiceList}>
        {demoDeliveryOptions.map((option) => (
          <label
            className={`${styles.deliveryChoice} ${
              deliveryMethod === option.id ? styles.selectedChoice : ""
            }`}
            key={option.id}
          >
            <input
              type="radio"
              name="delivery"
              value={option.id}
              checked={deliveryMethod === option.id}
              onChange={() => onDeliveryChange(option.id)}
            />
            <span className={styles.choiceCopy}>
              <strong>{option.title}</strong>
              <small>{option.detail}</small>
            </span>
            <strong className={styles.choicePrice}>
              {option.fee === 0 ? "Grátis" : formatCurrency(option.fee)}
            </strong>
          </label>
        ))}
      </div>
      <button
        className={styles.primaryAction}
        type="button"
        onClick={onContinue}
      >
        Ir para pagamento
      </button>
    </section>
  );
}

function PaymentStep({
  paymentMethod,
  onPaymentChange,
  installmentCount,
  onInstallmentChange,
  totals,
  onContinue,
  onBack,
}) {
  return (
    <section className={styles.checkoutPanel} aria-labelledby="payment-title">
      <h2 id="payment-title">Como você prefere pagar?</h2>
      <p className={styles.panelDescription}>
        Escolha uma forma de pagamento para esta demonstração.
      </p>
      <div className={styles.choiceList}>
        {demoPaymentOptions.map((option) => (
          <label
            className={`${styles.paymentChoice} ${
              paymentMethod === option.id ? styles.selectedChoice : ""
            }`}
            key={option.id}
          >
            <input
              type="radio"
              name="payment"
              value={option.id}
              checked={paymentMethod === option.id}
              onChange={() => onPaymentChange(option.id)}
            />
            <span className={styles.choiceCopy}>
              <strong>{option.title}</strong>
              <small>{option.detail}</small>
            </span>
          </label>
        ))}
      </div>
      {paymentMethod === "pix" && (
        <div className={styles.paymentInfo}>
          <strong>Desconto Pix demonstrativo aplicado no resumo.</strong>
          <p>
            Nenhum QR Code será gerado e nenhum pagamento será processado.
          </p>
        </div>
      )}
      {paymentMethod === "credit" && (
        <div className={styles.paymentInfo}>
          <label htmlFor="installments">
            Parcelamento demonstrativo (sem juros)
          </label>
          <select
            id="installments"
            value={installmentCount}
            onChange={(event) => onInstallmentChange(Number(event.target.value))}
          >
            {demoInstallmentCounts.map((count) => (
              <option value={count} key={count}>
                {count}× de {formatCurrency(totals.total / count)}
              </option>
            ))}
          </select>
          <p>Nenhum dado de cartão é solicitado ou armazenado.</p>
        </div>
      )}
      {paymentMethod === "delivery-card" && (
        <div className={styles.paymentInfo}>
          <strong>Cartão na entrega</strong>
          <p>
            Opção apenas demonstrativa. Nenhuma cobrança será agendada.
          </p>
        </div>
      )}
      <p className={styles.paymentDisclaimer} role="note">
        Não informe dados bancários reais. Esta etapa é somente demonstrativa.
      </p>
      <div className={styles.stepActions}>
        <button
          className={styles.primaryAction}
          type="button"
          onClick={onContinue}
        >
          Revisar pedido
        </button>
        <button className={styles.secondaryAction} type="button" onClick={onBack}>
          Voltar para entrega
        </button>
      </div>
    </section>
  );
}

function ReviewStep({
  address,
  deliveryMethod,
  paymentMethod,
  installmentCount,
  onConfirm,
  onBack,
}) {
  const delivery = demoDeliveryOptions.find(
    (option) => option.id === deliveryMethod,
  );
  const payment = demoPaymentOptions.find(
    (option) => option.id === paymentMethod,
  );
  const paymentDescription =
    paymentMethod === "credit"
      ? `${payment.title} • ${installmentCount}× sem juros`
      : payment.title;

  return (
    <section className={styles.checkoutPanel} aria-labelledby="review-title">
      <h2 id="review-title">Revise antes de confirmar</h2>
      <p className={styles.panelDescription}>
        Confira as escolhas demonstrativas. Nada será enviado ou cobrado.
      </p>
      <div className={styles.reviewCard}>
        <span>Entrega demonstrativa</span>
        <strong>{delivery.title}</strong>
        <p>
          {delivery.detail}
          <br />
          {address.region} • {address.city} • CEP {address.postalCode}
        </p>
      </div>
      <div className={styles.reviewCard}>
        <span>Pagamento demonstrativo</span>
        <strong>{paymentDescription}</strong>
        {paymentMethod === "pix" && <p>Desconto demonstrativo de 5%.</p>}
      </div>
      <div className={styles.reviewWarning}>
        Nenhum pedido será criado. A confirmação abaixo não realiza uma
        transação financeira.
      </div>
      <div className={styles.stepActions}>
        <button
          className={styles.primaryAction}
          type="button"
          onClick={onConfirm}
        >
          Confirmar pagamento demonstrativo
        </button>
        <button className={styles.secondaryAction} type="button" onClick={onBack}>
          Voltar para pagamento
        </button>
      </div>
    </section>
  );
}

export default function CheckoutPage() {
  const { groups, itemCount, subtotal } = useCart();
  const [step, setStep] = useState(1);
  const [deliveryMethod, setDeliveryMethod] = useState("standard");
  const [paymentMethod, setPaymentMethod] = useState("pix");
  const [installmentCount, setInstallmentCount] = useState(1);
  const [address, setAddress] = useState(initialAddress);
  const [draftPostalCode, setDraftPostalCode] = useState(initialAddress.postalCode);
  const [postalCodeError, setPostalCodeError] = useState("");
  const [isAddressDialogOpen, setIsAddressDialogOpen] = useState(false);
  const [isConfirmationOpen, setIsConfirmationOpen] = useState(false);

  const totals = useMemo(
    () =>
      getDemoCheckoutTotals({
        productsSubtotal: subtotal,
        deliveryMethod,
        paymentMethod,
        applyPixDiscount: step >= 2,
      }),
    [subtotal, deliveryMethod, paymentMethod, step],
  );

  function openAddressDialog() {
    setDraftPostalCode(address.postalCode);
    setPostalCodeError("");
    setIsAddressDialogOpen(true);
  }

  function handlePostalCodeChange(event) {
    const digits = event.target.value.replace(/\D/g, "").slice(0, 8);
    setDraftPostalCode(
      digits.length > 5 ? `${digits.slice(0, 5)}-${digits.slice(5)}` : digits,
    );
    setPostalCodeError("");
  }

  function savePostalCode(event) {
    event.preventDefault();
    const digits = draftPostalCode.replace(/\D/g, "");

    if (digits.length !== 8) {
      setPostalCodeError("Digite um CEP demonstrativo com 8 números.");
      return;
    }

    const formattedPostalCode = `${digits.slice(0, 5)}-${digits.slice(5)}`;
    setAddress((currentAddress) => ({
      ...currentAddress,
      region: "Região informada",
      postalCode: formattedPostalCode,
    }));
    setIsAddressDialogOpen(false);
  }

  if (groups.length === 0) {
    return (
      <DemoLayout
        title="Finalizar compra"
        description="O checkout é demonstrativo e não processa pagamentos."
        showCustomerSession
      >
        <section className={styles.emptyCheckout}>
          <h2>Adicione produtos antes de continuar</h2>
          <p>O carrinho está vazio.</p>
          <Link className={styles.primaryAction} to="/carrinho">
            Voltar ao carrinho
          </Link>
        </section>
      </DemoLayout>
    );
  }

  return (
    <DemoLayout
      title="Finalizar compra"
      description="Revise os itens de cada loja e escolha as opções demonstrativas."
      notice="Checkout demonstrativo: não informe dados reais. Nenhum pagamento ou pedido será processado."
      showCustomerSession
    >
      <div className={styles.checkoutTopBar}>
        <Link to="/carrinho">← Voltar ao carrinho</Link>
        <span>Finalização demonstrativa</span>
      </div>
      <CheckoutProgress step={step} />
      <div className={styles.checkoutLayout}>
        <div className={styles.checkoutMain}>
          {step === 1 && (
            <AddressAndDeliveryStep
              address={address}
              onEditAddress={openAddressDialog}
              deliveryMethod={deliveryMethod}
              onDeliveryChange={setDeliveryMethod}
              onContinue={() => setStep(2)}
            />
          )}
          {step === 2 && (
            <PaymentStep
              paymentMethod={paymentMethod}
              onPaymentChange={setPaymentMethod}
              installmentCount={installmentCount}
              onInstallmentChange={setInstallmentCount}
              totals={totals}
              onContinue={() => setStep(3)}
              onBack={() => setStep(1)}
            />
          )}
          {step === 3 && (
            <ReviewStep
              address={address}
              deliveryMethod={deliveryMethod}
              paymentMethod={paymentMethod}
              installmentCount={installmentCount}
              onConfirm={() => setIsConfirmationOpen(true)}
              onBack={() => setStep(2)}
            />
          )}
        </div>
        <CheckoutSummary groups={groups} itemCount={itemCount} totals={totals} />
      </div>
      <Modal
        show={isAddressDialogOpen}
        size="md"
        onClose={() => setIsAddressDialogOpen(false)}
      >
        <ModalHeader>Editar CEP demonstrativo</ModalHeader>
        <ModalBody>
          <form className={styles.cepForm} onSubmit={savePostalCode}>
            <label htmlFor="demo-postal-code">CEP (8 números)</label>
            <input
              id="demo-postal-code"
              autoComplete="postal-code"
              inputMode="numeric"
              maxLength={9}
              value={draftPostalCode}
              onChange={handlePostalCodeChange}
              placeholder="00000-000"
            />
            {postalCodeError && (
              <p className={styles.formError} role="alert">
                {postalCodeError}
              </p>
            )}
            <p>
              O CEP é atualizado apenas nesta tela. Não é feita consulta externa.
            </p>
            <button className={styles.primaryAction} type="submit">
              Atualizar endereço
            </button>
          </form>
        </ModalBody>
      </Modal>
      <Modal
        show={isConfirmationOpen}
        size="md"
        onClose={() => setIsConfirmationOpen(false)}
      >
        <ModalHeader>Confirmação demonstrativa</ModalHeader>
        <ModalBody>
          <div className={styles.confirmation}>
            <span aria-hidden="true">✓</span>
            <h2>Nenhum pagamento ou pedido real foi realizado.</h2>
            <p>
              Esta confirmação é apenas demonstrativa. Os produtos continuam
              no carrinho e nenhuma informação foi enviada.
            </p>
            <button
              className={styles.primaryAction}
              type="button"
              onClick={() => setIsConfirmationOpen(false)}
            >
              Entendi
            </button>
          </div>
        </ModalBody>
      </Modal>
    </DemoLayout>
  );
}
