export const demoDeliveryOptions = [
  {
    id: "standard",
    title: "Entrega padrão",
    detail: "2 a 4 dias úteis • ideal para planejar sua obra",
    fee: 19.9,
  },
  {
    id: "express",
    title: "Entrega expressa",
    detail: "Amanhã, até 18h • para sua obra não parar",
    fee: 39.9,
  },
  {
    id: "pickup",
    title: "Retirar na loja",
    detail: "Hoje, a partir das 16h • opção demonstrativa",
    fee: 0,
  },
];

export const demoPaymentOptions = [
  {
    id: "pix",
    title: "Pix",
    detail: "Desconto demonstrativo de 5%",
  },
  {
    id: "credit",
    title: "Cartão de crédito",
    detail: "Até 10x sem juros • sem informar dados do cartão",
  },
  {
    id: "delivery-card",
    title: "Cartão na entrega",
    detail: "Opção demonstrativa • nenhuma cobrança será agendada",
  },
];

export const demoInstallmentCounts = [1, 3, 6, 10];

export function getDemoCheckoutTotals({
  productsSubtotal,
  deliveryMethod,
  paymentMethod,
  applyPixDiscount,
}) {
  const deliveryOption = demoDeliveryOptions.find(
    (option) => option.id === deliveryMethod,
  );
  const paymentOption = demoPaymentOptions.find(
    (option) => option.id === paymentMethod,
  );

  if (!deliveryOption || !paymentOption) {
    throw new Error("A opção demonstrativa de entrega ou pagamento é inválida.");
  }

  const productsCents = Math.round(productsSubtotal * 100);
  const deliveryCents = Math.round(deliveryOption.fee * 100);
  const discountCents =
    applyPixDiscount && paymentMethod === "pix"
      ? Math.round(productsCents * 0.05)
      : 0;
  const totalCents = productsCents + deliveryCents - discountCents;

  return {
    products: productsCents / 100,
    delivery: deliveryCents / 100,
    discount: discountCents / 100,
    total: totalCents / 100,
  };
}
