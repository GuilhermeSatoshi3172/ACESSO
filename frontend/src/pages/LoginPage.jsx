import { useState } from "react";
import { Link } from "react-router";
import { Navigate, useNavigate } from "react-router";
import { Button } from "flowbite-react";
import AuthField from "../components/auth/AuthField.jsx";
import PasswordField from "../components/auth/PasswordField.jsx";
import AuthLayout from "../components/layout/AuthLayout.jsx";
import { useAuth } from "../contexts/AuthContext.jsx";

export default function LoginPage() {
  const { login, user } = useAuth();
  const navigate = useNavigate();
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (user) return <Navigate to="/" replace />;

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const values = Object.fromEntries(new FormData(form).entries());
    setIsSubmitting(true);
    setMessage("");
    try {
      await login({ ...values, tipo: "cliente" });
      navigate("/", { replace: true });
    } catch (error) {
      setMessage(error.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AuthLayout
      isShop={false}
      isRegistration={false}
      accountType="Conta de cliente"
      brandEyebrow="Sua obra começa aqui"
      brandTitle={
        <>
          Tudo para construir.
          <br />
          Mais fácil para você.
        </>
      }
      brandDescription="Acesse sua conta e acompanhe seus pedidos, ofertas e tudo o que a sua obra precisa."
      artworkNote="Sua próxima etapa começa agora"
      panelFooter="Do alicerce ao acabamento, conte com a Obraê."
      pageTitle="Entrar — Obraê"
      kicker="Que bom ter você de volta"
      heading="Entre na sua conta"
      description="Entre com a conta de cliente cadastrada."
      links={
        <>
          <p className="switch-page">
            Ainda não tem uma conta? <Link to="/cadastro">Criar conta</Link>
          </p>
          <p className="switch-page">
            É lojista?{" "}
            <Link to="/loja-login">Acessar área do lojista</Link>
          </p>
        </>
      }
    >
      <form className="auth-form" noValidate onSubmit={handleSubmit}>
        <AuthField id="login-email" name="email" label="E-mail" type="email" autoComplete="email" required />
        <PasswordField id="login-password" name="senha" label="Senha" autoComplete="current-password" required />
        <Button className="submit-button" type="submit" disabled={isSubmitting}>Entrar</Button>
        <p className="form-message" role="alert" aria-live="polite">{message}</p>
      </form>
    </AuthLayout>
  );
}
