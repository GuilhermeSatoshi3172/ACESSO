import { useEffect } from "react";
import styles from "./DemoLayout.module.css";

export default function DemoLayout({
  title,
  pageTitle,
  description,
  children,
}) {
  const documentTitle = pageTitle || title;

  useEffect(() => {
    const previousTitle = document.title;

    if (documentTitle) {
      document.title = `${documentTitle} — Obraê`;
    }

    return () => {
      document.title = previousTitle;
    };
  }, [documentTitle]);

  return (
    <main className={styles.page}>
      <div className={styles.content}>
        {(title || description) && (
          <header className={styles.header}>
            {title && <h1>{title}</h1>}
            {description && <p>{description}</p>}
          </header>
        )}
        {children}
      </div>
    </main>
  );
}
