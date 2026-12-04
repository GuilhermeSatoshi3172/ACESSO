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
          Esta ação será aplicada aos dados reais da plataforma.
        </p>
      </ModalBody>
      <ModalFooter>
        <Button
          className={styles.confirmButton}
          type="button"
          onClick={onConfirm}
        >
          Confirmar exclusão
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
