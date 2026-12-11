import { useState } from "react";
import { Button } from "flowbite-react";
import { Link, Navigate, useNavigate } from "react-router";
import AuthField from "../../components/auth/AuthField.jsx";
import PasswordField from "../../components/auth/PasswordField.jsx";
import AuthLayout from "../../components/layout/AuthLayout.jsx";
import { useAuth } from "../../contexts/AuthContext.jsx";

export default function AdminLoginPage() {
  const { login, user } = useAuth();
  const navigate = useNavigate();
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (user?.id_tipo === 3) return <Navigate to="/admin" replace />;

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const values = Object.fromEntries(new FormData(form).entries());
    setIsSubmitting(true);
    setMessage("");
    try {
      await login({ ...values, tipo: "admin" });
      navigate("/admin", { replace: true });
    } catch (error) {
      setMessage(error.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AuthLayout
      isShop
      isRegistration={false}
      accountType="Administração"
      brandEyebrow="Área administrativa"
      brandTitle="Gerencie a plataforma."
      brandDescription="Acesse com uma conta administrativa cadastrada no banco."
      artworkNote="Acesso protegido pelo backend"
      panelFooter="Obraê — administração"
      pageTitle="Acesso administrativo — Obraê"
      kicker="Autenticação segura"
      heading="Entrar como administrador"
      description="Use as credenciais de uma conta com perfil administrativo."
      links={<p className="switch-page"><Link to="/">Voltar à vitrine</Link></p>}
    >
      <form className="auth-form" noValidate onSubmit={handleSubmit}>
        <AuthField id="admin-email" name="email" label="E-mail" type="email" autoComplete="username" required />
        <PasswordField id="admin-password" name="senha" label="Senha" autoComplete="current-password" required />
        <Button className="submit-button" type="submit" disabled={isSubmitting}>Entrar</Button>
        <p className="form-message" role="alert" aria-live="polite">{message}</p>
      </form>
    </AuthLayout>
  );
}
