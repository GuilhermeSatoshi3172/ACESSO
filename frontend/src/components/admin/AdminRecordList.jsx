import { Button } from "flowbite-react";
import styles from "../../styles/AdminPanel.module.css";

export default function AdminRecordList({
  records,
  emptyTitle,
  emptyMessage,
  onDelete,
}) {
  if (records.length === 0) {
    return (
      <div className={styles.emptyState}>
        <strong>{emptyTitle}</strong>
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className={styles.recordGrid}>
      {records.map((record) => (
        <article className={styles.recordCard} key={record.id}>
          <div className={styles.recordTop}>
            <span className={styles.recordId}>{record.reference}</span>
            <span className={styles.demoBadge}>{record.badge}</span>
          </div>
          <h3>{record.title}</h3>
          <p className={styles.recordDescription}>{record.description}</p>
          {record.metadata.length > 0 && (
            <div className={styles.metadata}>
              {record.metadata.map((item) => (
                <span key={item.label}>
                  <strong>{item.label}:</strong> {item.value}
                </span>
              ))}
            </div>
          )}
          <Button
            className={styles.recordAction}
            color="light"
            type="button"
            onClick={() => onDelete(record)}
          >
            {record.actionLabel}
          </Button>
        </article>
      ))}
    </div>
  );
}
