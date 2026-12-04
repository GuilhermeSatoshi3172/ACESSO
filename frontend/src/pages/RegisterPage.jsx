import { useState } from "react";
import { Button } from "flowbite-react";
import { Link, useNavigate } from "react-router";
import AuthField from "../components/auth/AuthField.jsx";
import PasswordField from "../components/auth/PasswordField.jsx";
import AuthLayout from "../components/layout/AuthLayout.jsx";
import { useAuth } from "../contexts/AuthContext.jsx";

export default function RegisterPage() {
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login, registerCustomer } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const password = form.elements.namedItem("senha");
    const confirmation = form.elements.namedItem("confirmar_senha");
    if (password.value !== confirmation.value) {
      setMessage("As senhas não correspondem.");
      return;
    }

    const values = Object.fromEntries(new FormData(form).entries());
    setIsSubmitting(true);
    setMessage("");
    try {
      await registerCustomer({
        nome: values.nome,
        senha: values.senha,
        email: values.email,
        telefone: values.telefone,
      });
      await login({ email: values.email, senha: values.senha, tipo: "cliente" });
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
      isRegistration
      accountType="Conta de cliente"
      brandEyebrow="Sua obra começa aqui"
      brandTitle={
        <>
          Um bom projeto
          <br />
          começa com boas escolhas.
        </>
      }
      brandDescription="Crie sua conta para descobrir materiais, acompanhar pedidos e deixar sua obra do seu jeito."
      artworkNote="Sua próxima etapa começa agora"
      panelFooter="Do alicerce ao acabamento, conte com a Obraê."
      pageTitle="Criar conta — Obraê"
      kicker="Vamos começar"
      heading="Crie sua conta"
      description="Preencha seus dados para fazer parte da Obraê."
      links={
        <>
          <p className="switch-page">
            Já tem uma conta? <Link to="/login">Entrar</Link>
          </p>
          <p className="switch-page">
            É lojista? <Link to="/loja-cadastro">Cadastrar loja</Link>
          </p>
        </>
      }
    >
      <form
        className="auth-form"
        id="register-form"
        noValidate
        onSubmit={handleSubmit}
      >
        <AuthField
          id="register-name"
          name="nome"
          label="Nome completo"
          type="text"
          placeholder="Como podemos te chamar?"
          autoComplete="name"
          icon="person"
          required
        />
        <AuthField
          id="register-email"
          name="email"
          label="E-mail"
          type="email"
          placeholder="voce@email.com"
          autoComplete="email"
          icon="email"
          required
        />
        <AuthField
          id="register-phone"
          name="telefone"
          label="Telefone"
          type="tel"
          placeholder="(11) 99999-9999"
          autoComplete="tel"
          icon="phone"
          required
        />

        <div className="password-grid">
          <PasswordField
            containerClassName="password-field"
            id="register-password"
            name="senha"
            label="Senha"
            placeholder="Mínimo de 8 caracteres"
            autoComplete="new-password"
            minLength={8}
            required
          />
          <PasswordField
            containerClassName="password-field"
            id="register-confirm-password"
            name="confirmar_senha"
            label="Confirmar senha"
            placeholder="Repita sua senha"
            autoComplete="new-password"
            minLength={8}
            showToggle={false}
            required
          />
        </div>

        <label className="check-option terms-option" htmlFor="accept-terms">
          <input
            id="accept-terms"
            name="aceita_termos"
            type="checkbox"
            required
          />
          <span className="custom-check" aria-hidden="true" />
          <span>Li e aceito os termos de uso e a política de privacidade.</span>
        </label>

        <Button
          className="submit-button"
          type="submit"
          disabled={isSubmitting}
        >
          Criar minha conta <span aria-hidden="true">→</span>
        </Button>
        <p className="form-message" role="status" aria-live="polite">
          {message}
        </p>
      </form>
    </AuthLayout>
  );
}
