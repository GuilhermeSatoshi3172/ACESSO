import {
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
  Button,
} from "flowbite-react";
import { formatCurrency } from "../../utils/money.js";
import { getDemoShopOrderTotal } from "../../data/demoShopPanel.js";
import styles from "../../styles/ShopPanel.module.css";

export default function ShopOrderDetailsModal({ order, onClose }) {
  if (!order) {
    return null;
  }

  return (
    <Modal show size="md" onClose={onClose}>
      <ModalHeader>Detalhes do pedido {order.id}</ModalHeader>
      <ModalBody>
        <div className={styles.detailList}>
          <div className={styles.detailHeading}>
            Cliente <strong>{order.customer}</strong>
          </div>
          <div className={styles.detailHeading}>
            Recebido em <strong>{order.date}</strong>
          </div>
          <div className={styles.detailHeading}>
            Status <strong>{order.status}</strong>
          </div>
          <ul className={styles.detailItems}>
            {order.items.map((item, index) => {
              const lineTotalCents =
                Math.round(item.unitPrice * 100) * item.quantity;

              return (
                <li className={styles.detailItem} key={`${item.name}-${index}`}>
                  <span>
                    {item.name} × {item.quantity} (
                    {formatCurrency(item.unitPrice)} cada)
                  </span>
                  <strong>{formatCurrency(lineTotalCents / 100)}</strong>
                </li>
              );
            })}
          </ul>
          <div className={styles.detailTotal}>
            <span>Total demonstrativo</span>
            <strong>{formatCurrency(getDemoShopOrderTotal(order))}</strong>
          </div>
          <p className={styles.confirmationNote}>
            Este pedido e seus detalhes são fictícios. Nenhuma operação real foi
            consultada ou alterada.
          </p>
        </div>
      </ModalBody>
      <ModalFooter>
        <Button className={styles.secondaryButton} type="button" onClick={onClose}>
          Fechar
        </Button>
      </ModalFooter>
    </Modal>
  );
}
