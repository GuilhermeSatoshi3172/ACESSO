import {
  Button,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
} from "flowbite-react";
import styles from "../../styles/ShopPanel.module.css";

export default function ShopConfirmationModal({
  confirmation,
  onClose,
  onConfirm,
}) {
  if (!confirmation) {
    return null;
  }

  return (
    <Modal show size="md" onClose={onClose}>
      <ModalHeader>{confirmation.title}</ModalHeader>
      <ModalBody>
        <p className={styles.modalDescription}>{confirmation.message}</p>
        <p className={styles.confirmationNote}>
          A ação é somente demonstrativa. Nenhum dado será gravado no banco ou
          enviado à API.
        </p>
      </ModalBody>
      <ModalFooter>
        <Button
          className={styles.dangerButton}
          type="button"
          onClick={onConfirm}
        >
          {confirmation.confirmLabel}
        </Button>
        <Button className={styles.secondaryButton} type="button" onClick={onClose}>
          Voltar
        </Button>
      </ModalFooter>
    </Modal>
  );
}
