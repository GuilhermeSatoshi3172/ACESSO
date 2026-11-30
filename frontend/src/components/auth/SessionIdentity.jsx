import styles from "./SessionIdentity.module.css";

export default function SessionIdentity({ session, onLogout }) {
  if (!session) {
    return null;
  }

  return (
    <div className={styles.identity}>
      <div className={styles.details}>
        <strong className={styles.name}>{session.name}</strong>
        <span className={styles.profile}>{session.profile}</span>
      </div>
      <span className={styles.active}>
        <span className={styles.indicator} aria-hidden="true" />
        Sessão ativa
      </span>
      <button className={styles.logout} onClick={onLogout} type="button">
        Sair
      </button>
    </div>
  );
}
