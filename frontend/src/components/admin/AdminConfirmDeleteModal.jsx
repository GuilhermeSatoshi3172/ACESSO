import {
  Button,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
} from "flowbite-react";
import styles from "../../styles/AdminPanel.module.css";

export default function AdminConfirmDeleteModal({
  confirmation,
  onCancel,
  onConfirm,
}) {
  if (!confirmation) {
    return null;
  }

  return (
    <Modal show size="md" onClose={onCancel}>
      <ModalHeader>{confirmation.title}</ModalHeader>
      <ModalBody>
        <p className={styles.modalDescription}>{confirmation.message}</p>
        <p className={styles.confirmationNote}>
          A exclusão altera somente os dados demonstrativos em memória nesta
          tela. Nada é enviado ao backend ou gravado no banco.
        </p>
      </ModalBody>
      <ModalFooter>
        <Button
          className={styles.confirmButton}
          type="button"
          onClick={onConfirm}
        >
          Confirmar exclusão demonstrativa
        </Button>
        <Button
          className={styles.cancelButton}
          type="button"
          onClick={onCancel}
        >
          Cancelar
        </Button>
      </ModalFooter>
    </Modal>
  );
}
