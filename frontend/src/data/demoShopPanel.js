export const demoShopName = "Materiais de Construção Silva";

export const initialShopStockProducts = [
  {
    id: "MAT-05",
    name: "Cimento Votoran 50kg",
    category: "Materiais",
    quantity: 150,
    price: 32.9,
    measure: "50 kg",
    description: "Cimento Votoran CP II-F-32",
    availableForSale: true,
    catalogMaterialId: "MAT-01",
  },
  {
    id: "MAT-12",
    name: "Tinta Acrílica Suvinil 18L",
    category: "Pintura",
    quantity: 24,
    price: 329.9,
    measure: "18 L",
    description: "Tinta acrílica Suvinil",
    availableForSale: true,
  },
  {
    id: "MAT-07",
    name: "Furadeira DeWalt 650W",
    category: "Ferramentas",
    quantity: 12,
    price: 279.9,
    measure: "650 W",
    description: "Furadeira de impacto com maleta",
    availableForSale: true,
  },
  {
    id: "MAT-09",
    name: "Torneira Docol Cozinha",
    category: "Hidráulica",
    quantity: 35,
    price: 119.9,
    measure: "½”",
    description: "Torneira cromada para cozinha",
    availableForSale: true,
  },
];

export const demoShopMaterials = [
  {
    id: "MAT-01",
    name: "Cimento Votoran CP II-F-32",
    category: "Materiais",
    measure: "Saco 50kg",
    price: 32.9,
    supplier: "Votorantim",
  },
  {
    id: "MAT-02",
    name: "Areia Média Lavada",
    category: "Materiais",
    measure: "Metro cúbico (m³)",
    price: 89,
    supplier: "Pedreira Local",
  },
  {
    id: "MAT-03",
    name: "Tijolo Baiano 8 furos",
    category: "Materiais",
    measure: "Milheiro",
    price: 750,
    supplier: "Cerâmica Santa Rita",
  },
  {
    id: "MAT-04",
    name: "Brita nº 1",
    category: "Materiais",
    measure: "Metro cúbico (m³)",
    price: 95,
    supplier: "Mineração Central",
  },
];

export const initialShopOrders = [
  {
    id: "#9482",
    customer: "Carlos Eduardo Silva",
    date: "11/11/2026 - 14:30",
    status: "Pendente",
    items: [
      { name: "Cimento Votoran 50kg", quantity: 5, unitPrice: 32.9 },
      { name: "Furadeira DeWalt 650W", quantity: 1, unitPrice: 279.9 },
    ],
  },
  {
    id: "#9481",
    customer: "Mariana Souza",
    date: "11/11/2026 - 11:15",
    status: "Em Separação",
    items: [
      { name: "Tinta Acrílica Suvinil 18L", quantity: 1, unitPrice: 329.9 },
    ],
  },
  {
    id: "#9480",
    customer: "Roberto Alves",
    date: "10/11/2026 - 18:40",
    status: "Entregue",
    items: [
      { name: "Torneira para cozinha Docol", quantity: 2, unitPrice: 119.9 },
    ],
  },
  {
    id: "#9479",
    customer: "Fernanda Lima",
    date: "10/11/2026 - 09:20",
    status: "Entregue",
    items: [
      { name: "Cimento Votoran 50kg", quantity: 10, unitPrice: 32.9 },
    ],
  },
];

export const shopOrderStatuses = ["Pendente", "Em Separação", "Entregue"];

export function getDemoShopOrderTotal(order) {
  const totalCents = order.items.reduce(
    (total, item) =>
      total + Math.round(item.unitPrice * 100) * item.quantity,
    0,
  );

  return totalCents / 100;
}
