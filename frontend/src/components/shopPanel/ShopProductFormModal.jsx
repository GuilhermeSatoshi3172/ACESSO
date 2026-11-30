import { useState } from "react";
import {
  Button,
  Label,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
  Select,
  TextInput,
  Textarea,
} from "flowbite-react";
import styles from "../../styles/ShopPanel.module.css";

const categories = [
  "Materiais",
  "Pintura",
  "Ferramentas",
  "Hidráulica",
  "Elétrica",
  "Outros",
];

function getInitialValues(product, catalogMaterial) {
  const source = product || catalogMaterial;

  return {
    name: source?.name || "",
    category: source?.category || "Materiais",
    quantity: String(product?.quantity ?? 0),
    price:
      source?.price === undefined || source?.price === null
        ? ""
        : String(source.price),
    measure: product?.measure || catalogMaterial?.measure || "",
    description: product?.description || "",
  };
}

export default function ShopProductFormModal({
  product,
  catalogMaterial,
  onClose,
  onSave,
}) {
  const [values, setValues] = useState(() =>
    getInitialValues(product, catalogMaterial),
  );
  const [error, setError] = useState("");

  function updateField(event) {
    setValues((currentValues) => ({
      ...currentValues,
      [event.target.name]: event.target.value,
    }));
    setError("");
  }

  function handleSubmit(event) {
    event.preventDefault();
    const quantity = Number(values.quantity);
    const price = Number(values.price);

    if (!values.name.trim()) {
      setError("Informe o nome do produto.");
      return;
    }

    if (!values.category) {
      setError("Selecione uma categoria.");
      return;
    }

    if (
      values.quantity.trim() === "" ||
      !Number.isInteger(quantity) ||
      quantity < 0
    ) {
      setError("A quantidade deve ser um número inteiro igual ou maior que zero.");
      return;
    }

    if (values.price.trim() === "" || !Number.isFinite(price) || price < 0) {
      setError("Informe um preço válido igual ou maior que zero.");
      return;
    }

    onSave({
      name: values.name.trim(),
      category: values.category,
      quantity,
      price: Math.round(price * 100) / 100,
      measure: values.measure.trim(),
      description: values.description.trim(),
    });
  }

  const isEditing = Boolean(product);

  return (
    <Modal show size="lg" onClose={onClose}>
      <ModalHeader>
        {isEditing ? "Editar produto demonstrativo" : "Adicionar produto demonstrativo"}
      </ModalHeader>
      <ModalBody>
        <p className={styles.modalDescription}>
          Os valores informados alteram apenas esta demonstração e não são
          publicados na vitrine nem enviados ao backend.
        </p>
        <form
          className={styles.modalForm}
          id="shop-product-form"
          onSubmit={handleSubmit}
        >
          <div className={styles.formField}>
            <Label htmlFor="shop-product-name">Nome do produto</Label>
            <TextInput
              id="shop-product-name"
              name="name"
              value={values.name}
              onChange={updateField}
              maxLength={120}
              required
            />
          </div>
          <div className={styles.formGrid}>
            <div className={styles.formField}>
              <Label htmlFor="shop-product-category">Categoria</Label>
              <Select
                id="shop-product-category"
                name="category"
                value={values.category}
                onChange={updateField}
                required
              >
                {categories.map((category) => (
                  <option value={category} key={category}>
                    {category}
                  </option>
                ))}
              </Select>
            </div>
            <div className={styles.formField}>
              <Label htmlFor="shop-product-quantity">
                Quantidade disponível
              </Label>
              <TextInput
                id="shop-product-quantity"
                name="quantity"
                type="number"
                min="0"
                step="1"
                inputMode="numeric"
                value={values.quantity}
                onChange={updateField}
                required
              />
            </div>
          </div>
          <div className={styles.formGrid}>
            <div className={styles.formField}>
              <Label htmlFor="shop-product-price">Preço unitário (R$)</Label>
              <TextInput
                id="shop-product-price"
                name="price"
                type="number"
                min="0"
                step="0.01"
                inputMode="decimal"
                value={values.price}
                onChange={updateField}
                required
              />
            </div>
            <div className={styles.formField}>
              <Label htmlFor="shop-product-measure">Peso / medida / unidade</Label>
              <TextInput
                id="shop-product-measure"
                name="measure"
                value={values.measure}
                onChange={updateField}
                maxLength={60}
              />
            </div>
          </div>
          <div className={styles.formField}>
            <Label htmlFor="shop-product-description">Descrição</Label>
            <Textarea
              id="shop-product-description"
              name="description"
              rows={3}
              maxLength={500}
              value={values.description}
              onChange={updateField}
            />
          </div>
          {error && (
            <p className={styles.formError} role="alert">
              {error}
            </p>
          )}
        </form>
      </ModalBody>
      <ModalFooter>
        <Button
          className={styles.primaryButton}
          type="submit"
          form="shop-product-form"
        >
          {isEditing ? "Salvar alterações" : "Adicionar ao estoque"}
        </Button>
        <Button className={styles.secondaryButton} type="button" onClick={onClose}>
          Cancelar
        </Button>
      </ModalFooter>
    </Modal>
  );
}
