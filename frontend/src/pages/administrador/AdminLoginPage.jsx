import { useState } from "react";
import { Button, Label, TextInput } from "flowbite-react";
import { Link, Navigate, useNavigate } from "react-router";
import DemoLayout from "../../components/layout/DemoLayout.jsx";
import { demoAdminCredentials } from "../../data/demoAdmin.js";
import {
  isDemoAdminAuthenticated,
  loginDemoAdmin,
} from "../../services/demoAuth.js";
import styles from "../../styles/AdminPanel.module.css";

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const [message, setMessage] = useState("");

  if (isDemoAdminAuthenticated()) {
    return <Navigate to="/admin" replace />;
  }

  function handleSubmit(event) {
    event.preventDefault();
    setMessage("");

    const formData = new FormData(event.currentTarget);
    const result = loginDemoAdmin({
      email: formData.get("email"),
      password: formData.get("password"),
    });

    if (result.message) {
      setMessage(result.message);
      return;
    }

    navigate(result.redirectTo, { replace: true });
  }

  return (
    <DemoLayout
      title="Acesso administrativo demonstrativo"
      pageTitle="Acesso administrativo demonstrativo"
      description="Entre com as credenciais administrativas demonstrativas para acessar o painel."
      notice="A sessão administrativa é validada neste navegador e permanece ativa enquanto a aba estiver aberta. Este fluxo não oferece autenticação ou autorização real no servidor."
    >
      <div className={styles.loginWrap}>
        <section className={styles.loginCard}>
          <h2>Entrar na demonstração</h2>
          <p>Informe o e-mail e a senha demonstrativos para continuar.</p>
          <form className={styles.loginForm} onSubmit={handleSubmit}>
            <div className={styles.loginField}>
              <Label htmlFor="admin-demo-email">E-mail</Label>
              <TextInput
                autoComplete="username"
                id="admin-demo-email"
                name="email"
                placeholder={demoAdminCredentials.email}
                required
                type="email"
              />
            </div>
            <div className={styles.loginField}>
              <Label htmlFor="admin-demo-password">Senha</Label>
              <TextInput
                autoComplete="current-password"
                id="admin-demo-password"
                name="password"
                placeholder="Senha demonstrativa"
                required
                type="password"
              />
            </div>
            <Button className={styles.loginButton} type="submit">
              Acessar painel
            </Button>
            <p className={styles.loginError} role="alert" aria-live="polite">
              {message}
            </p>
          </form>
          <p className={styles.loginNote} role="note">
            Credenciais demonstrativas:{" "}
            <strong>{demoAdminCredentials.email}</strong> /{" "}
            <strong>{demoAdminCredentials.password}</strong>
          </p>
          <Link className={styles.backLink} to="/">
            Voltar à vitrine
          </Link>
        </section>
      </div>
    </DemoLayout>
  );
}
