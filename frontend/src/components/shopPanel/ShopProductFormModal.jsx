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
} from "flowbite-react";
import styles from "../../styles/ShopPanel.module.css";

function getInitialValues(product, catalogMaterial, categories) {
  const source = product || catalogMaterial;

  return {
    name: source?.name || "",
    category: String(
      source?.id_categoria ?? categories[0]?.id_categoria ?? "",
    ),
    quantity: String(product?.quantity ?? 0),
    price:
      source?.price === undefined || source?.price === null
        ? ""
        : String(source.price),
    measure: product?.measure || catalogMaterial?.measure || "",
    weight: product?.weight == null ? "" : String(product.weight),
  };
}

export default function ShopProductFormModal({
  product,
  catalogMaterial,
  categories,
  onClose,
  onSave,
}) {
  const [values, setValues] = useState(() =>
    getInitialValues(product, catalogMaterial, categories),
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
    const weight = values.weight.trim() === "" ? null : Number(values.weight);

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

    if (weight !== null && (!Number.isFinite(weight) || weight < 0)) {
      setError("Informe um peso válido igual ou maior que zero.");
      return;
    }

    onSave({
      name: values.name.trim(),
      id_categoria: Number(values.category),
      quantity,
      price: Math.round(price * 100) / 100,
      measure: values.measure.trim(),
      weight,
    });
  }

  const isEditing = Boolean(product);

  return (
    <Modal show size="lg" onClose={onClose}>
      <ModalHeader>
        {isEditing ? "Editar produto" : "Adicionar produto"}
      </ModalHeader>
      <ModalBody>
        <p className={styles.modalDescription}>
          As alterações serão salvas no cadastro desta loja.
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
                  <option value={category.id_categoria} key={category.id_categoria}>
                    {category.categoria}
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
              <Label htmlFor="shop-product-measure">Unidade de medida</Label>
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
            <Label htmlFor="shop-product-weight">Peso em kg (opcional)</Label>
            <TextInput
              id="shop-product-weight"
              name="weight"
              type="number"
              min="0"
              step="0.001"
              value={values.weight}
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
