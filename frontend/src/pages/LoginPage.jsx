import { Button } from "flowbite-react";
import { Link } from "react-router";
import AuthField from "../components/auth/AuthField.jsx";
import PasswordField from "../components/auth/PasswordField.jsx";
import AuthLayout from "../components/layout/AuthLayout.jsx";
import useDemoAuthForm from "../hooks/useDemoAuthForm.js";

export default function LoginPage() {
  const { handleSubmit, message, isSubmitting } = useDemoAuthForm({
    isShop: false,
    isRegistration: false,
  });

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
      description="Informe seus dados para continuar."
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
      <form
        className="auth-form"
        id="login-form"
        noValidate
        onSubmit={handleSubmit}
      >
        <AuthField
          id="login-email"
          name="email"
          label="E-mail"
          type="email"
          placeholder="voce@email.com"
          autoComplete="email"
          icon="email"
          required
        />
        <PasswordField
          id="login-password"
          name="senha"
          label="Senha"
          placeholder="Digite sua senha"
          autoComplete="current-password"
          labelWrapperClassName="label-row"
          required
        />
        <div className="form-options">
          <label className="check-option" htmlFor="remember-me">
            <input id="remember-me" name="lembrar" type="checkbox" />
            <span className="custom-check" aria-hidden="true" />
            <span>Manter conectado</span>
          </label>
        </div>
        <Button
          className="submit-button"
          type="submit"
          disabled={isSubmitting}
        >
          Entrar <span aria-hidden="true">→</span>
        </Button>
        <p className="form-message" role="status" aria-live="polite">
          {message}
        </p>
      </form>
    </AuthLayout>
  );
}
