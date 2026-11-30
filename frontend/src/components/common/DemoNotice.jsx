import styles from "./DemoNotice.module.css";

export default function DemoNotice({
  children = "Modo demonstrativo: dados fictícios e ações locais. Nenhum dado é gravado no banco ou enviado à API.",
}) {
  return (
    <aside className={styles.notice} role="note">
      <span className={styles.label}>Demonstração</span>
      <p>{children}</p>
    </aside>
  );
}
