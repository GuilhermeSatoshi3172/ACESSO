import { Button } from "flowbite-react";
import { Link, Navigate } from "react-router";
import AuthField from "../components/auth/AuthField.jsx";
import PasswordField from "../components/auth/PasswordField.jsx";
import AuthLayout from "../components/layout/AuthLayout.jsx";
import useDemoAuthForm from "../hooks/useDemoAuthForm.js";
import { isDemoAccountAuthenticated } from "../services/demoAuth.js";

export default function ShopLoginPage() {
  const { handleSubmit, message, isSubmitting } = useDemoAuthForm({
    isShop: true,
    isRegistration: false,
  });

  if (isDemoAccountAuthenticated(true)) {
    return <Navigate to="/lojista" replace />;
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
      description="Entre com o e-mail e a senha da sua loja."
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
      <form
        className="auth-form"
        id="shop-login-form"
        noValidate
        onSubmit={handleSubmit}
      >
        <AuthField
          id="shop-login-email"
          name="email"
          label="E-mail do lojista"
          type="email"
          placeholder="loja@email.com"
          autoComplete="username"
          icon="email"
          required
        />
        <PasswordField
          id="shop-login-password"
          name="senha"
          label="Senha"
          placeholder="Digite sua senha"
          autoComplete="current-password"
          labelWrapperClassName="label-row"
          required
        />
        <Button
          className="submit-button"
          type="submit"
          disabled={isSubmitting}
        >
          Entrar na área do lojista <span aria-hidden="true">→</span>
        </Button>
        <p className="form-message" role="status" aria-live="polite">
          {message}
        </p>
      </form>
    </AuthLayout>
  );
}
