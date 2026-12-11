import { useState } from "react";
import { Link } from "react-router";
import { Navigate, useNavigate } from "react-router";
import { Button } from "flowbite-react";
import AuthField from "../components/auth/AuthField.jsx";
import PasswordField from "../components/auth/PasswordField.jsx";
import AuthLayout from "../components/layout/AuthLayout.jsx";
import { useAuth } from "../contexts/AuthContext.jsx";

export default function ShopLoginPage() {
  const { login, user } = useAuth();
  const navigate = useNavigate();
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (user?.id_tipo === 2) return <Navigate to="/lojista" replace />;

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const values = Object.fromEntries(new FormData(form).entries());
    setIsSubmitting(true);
    setMessage("");
    try {
      await login({ ...values, tipo: "lojista" });
      navigate("/lojista", { replace: true });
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
      accountType="Área do lojista"
      brandEyebrow="Área exclusiva para lojistas"
      brandTitle="Sua loja mais perto de quem constrói."
      brandDescription="Entre para acompanhar pedidos, organizar seu estoque e fazer sua loja crescer com a Obraê."
      artworkNote="Sua loja, pronta para avançar"
      panelFooter="Obraê — do alicerce ao acabamento."
      pageTitle="Login do lojista — Obraê"
      kicker="Bem-vindo de volta"
      heading="Login para lojistas"
      description="Entre com a conta de lojista cadastrada."
      links={
        <>
          <p className="switch-page">
            Ainda não tem loja cadastrada?{" "}
            <Link to="/loja-cadastro">Cadastrar loja</Link>
          </p>
          <p className="switch-page">
            <Link to="/login">Acesso para clientes</Link>
          </p>
        </>
      }
    >
      <form className="auth-form" noValidate onSubmit={handleSubmit}>
        <AuthField id="shop-login-email" name="email" label="E-mail do lojista" type="email" autoComplete="username" required />
        <PasswordField id="shop-login-password" name="senha" label="Senha" autoComplete="current-password" required />
        <Button className="submit-button" type="submit" disabled={isSubmitting}>Entrar na área do lojista</Button>
        <p className="form-message" role="alert" aria-live="polite">{message}</p>
      </form>
    </AuthLayout>
  );
}
