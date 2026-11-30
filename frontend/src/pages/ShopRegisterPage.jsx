import { Button } from "flowbite-react";
import { Link } from "react-router";
import AuthField from "../components/auth/AuthField.jsx";
import PasswordField from "../components/auth/PasswordField.jsx";
import AuthLayout from "../components/layout/AuthLayout.jsx";
import useDemoAuthForm from "../hooks/useDemoAuthForm.js";

export default function ShopRegisterPage() {
  const { handleSubmit, message, isSubmitting } = useDemoAuthForm({
    isShop: true,
    isRegistration: true,
  });

  return (
    <AuthLayout
      isShop
      isRegistration
      accountType="Cadastro de loja"
      brandEyebrow="Seja uma loja parceira"
      brandTitle="Mais oportunidades para a sua loja."
      brandDescription="Cadastre seus dados para começar a conectar seus produtos a quem está construindo."
      artworkNote="Sua loja, pronta para avançar"
      panelFooter="Obraê — do alicerce ao acabamento."
      pageTitle="Cadastro de lojista — Obraê"
      kicker="Vamos começar"
      heading="Cadastre sua loja"
      description="Informe os dados da loja e crie uma senha de acesso."
      links={
        <>
          <p className="switch-page">
            Já tem uma conta de lojista?{" "}
            <Link to="/loja-login">Entrar</Link>
          </p>
          <p className="switch-page">
            <Link to="/cadastro">Cadastro para clientes</Link>
          </p>
        </>
      }
    >
      <form
        className="auth-form shop-register-form"
        id="shop-register-form"
        noValidate
        onSubmit={handleSubmit}
      >
        <AuthField
          id="shop-register-name"
          name="nome_loja"
          label="Nome da loja"
          type="text"
          placeholder="Nome da sua loja"
          autoComplete="organization"
          icon="store"
          required
        />
        <AuthField
          id="shop-register-email"
          name="email"
          label="E-mail do lojista"
          type="email"
          placeholder="loja@email.com"
          autoComplete="email"
          icon="email"
          required
        />

        <div className="field-grid">
          <AuthField
            containerClassName="field-group"
            id="shop-register-phone"
            name="telefone"
            label="Telefone de contato"
            type="tel"
            placeholder="(11) 99999-9999"
            autoComplete="tel"
            required
          />
          <AuthField
            containerClassName="field-group"
            id="shop-register-cnpj"
            name="cnpj"
            label="CNPJ"
            type="text"
            inputMode="numeric"
            placeholder="00.000.000/0000-00"
            maxLength={18}
            pattern="([0-9]{14}|[0-9]{2}\.[0-9]{3}\.[0-9]{3}/[0-9]{4}-[0-9]{2})"
            autoComplete="off"
            required
          />
        </div>

        <AuthField
          id="shop-register-street"
          name="rua"
          label="Rua"
          type="text"
          placeholder="Nome da rua"
          autoComplete="address-line1"
          required
        />

        <div className="field-grid">
          <AuthField
            containerClassName="field-group"
            id="shop-register-address-number"
            name="numero_endereco"
            label="Número do endereço"
            type="text"
            placeholder="Número"
            autoComplete="address-line2"
            required
          />
          <AuthField
            containerClassName="field-group"
            id="shop-register-cep"
            name="cep"
            label="CEP"
            type="text"
            inputMode="numeric"
            placeholder="00000-000"
            maxLength={9}
            pattern="([0-9]{8}|[0-9]{5}-[0-9]{3})"
            autoComplete="postal-code"
            required
          />
        </div>

        <div className="field-grid">
          <AuthField
            containerClassName="field-group"
            id="shop-register-city"
            name="cidade"
            label="Cidade"
            type="text"
            placeholder="Sua cidade"
            autoComplete="address-level2"
            required
          />
          <AuthField
            containerClassName="field-group"
            id="shop-register-state"
            name="estado"
            label="Estado (UF)"
            type="text"
            placeholder="SP"
            maxLength={2}
            pattern="[A-Za-z]{2}"
            autoComplete="address-level1"
            required
          />
        </div>

        <div className="password-grid">
          <PasswordField
            containerClassName="password-field"
            id="shop-register-password"
            name="senha"
            label="Senha"
            placeholder="Mínimo de 8 caracteres"
            autoComplete="new-password"
            minLength={8}
            required
          />
          <PasswordField
            containerClassName="password-field"
            id="shop-register-confirm-password"
            name="confirmar_senha"
            label="Confirmar senha"
            placeholder="Repita sua senha"
            autoComplete="new-password"
            minLength={8}
            showToggle={false}
            required
          />
        </div>

        <Button
          className="submit-button"
          type="submit"
          disabled={isSubmitting}
        >
          Cadastrar loja <span aria-hidden="true">→</span>
        </Button>
        <p className="form-message" role="status" aria-live="polite">
          {message}
        </p>
      </form>
    </AuthLayout>
  );
}
