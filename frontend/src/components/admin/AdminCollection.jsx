import AdminRecordList from "./AdminRecordList.jsx";
import styles from "../../styles/AdminPanel.module.css";

export default function AdminCollection({
  title,
  description,
  records,
  emptyTitle,
  emptyMessage,
  onDelete,
}) {
  return (
    <section className={styles.collection} aria-live="polite">
      <header className={styles.collectionHeader}>
        <div>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
        <span className={styles.countLabel}>
          {records.length} {records.length === 1 ? "registro" : "registros"}
        </span>
      </header>
      <AdminRecordList
        records={records}
        emptyTitle={emptyTitle}
        emptyMessage={emptyMessage}
        onDelete={onDelete}
      />
    </section>
  );
}
