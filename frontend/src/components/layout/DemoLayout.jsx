import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import DemoNotice from "../common/DemoNotice.jsx";
import SessionIdentity from "../auth/SessionIdentity.jsx";
import {
  getDemoAccountSession,
  logoutDemoAccount,
} from "../../services/demoAuth.js";
import styles from "./DemoLayout.module.css";

export default function DemoLayout({
  title,
  pageTitle,
  description,
  notice,
  showCustomerSession = false,
  children,
}) {
  const navigate = useNavigate();
  const [customerSession, setCustomerSession] = useState(() =>
    showCustomerSession ? getDemoAccountSession(false) : null,
  );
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

  function handleCustomerLogout() {
    logoutDemoAccount(false);
    setCustomerSession(null);
    navigate("/", { replace: true });
  }

  return (
    <main className={styles.page}>
      <div className={styles.content}>
        <DemoNotice>{notice}</DemoNotice>
        {customerSession && (
          <div className={styles.sessionBar}>
            <SessionIdentity
              session={customerSession}
              onLogout={handleCustomerLogout}
            />
          </div>
        )}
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
