import { useState } from "react";
import { Button } from "flowbite-react";
import { Link } from "react-router";
import AuthField from "../components/auth/AuthField.jsx";
import PasswordField from "../components/auth/PasswordField.jsx";
import AuthLayout from "../components/layout/AuthLayout.jsx";
import { useAuth } from "../contexts/AuthContext.jsx";
import { useNavigate } from "react-router";

export default function ShopRegisterPage() {
  const { login, registerShop } = useAuth();
  const navigate = useNavigate();
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const values = Object.fromEntries(new FormData(form).entries());
    if (values.senha !== values.confirmar_senha) {
      setMessage("As senhas não correspondem.");
      return;
    }

    setIsSubmitting(true);
    setMessage("");
    try {
      await registerShop({
        nome: values.nome,
        senha: values.senha,
        email: values.email,
        telefone: values.telefone,
        nome_loja: values.nome_loja,
        cnpj: values.cnpj.replace(/\D/g, ""),
        nome_rua: values.nome_rua,
        numero_casa: values.numero_casa,
        cidade: values.cidade,
        cep: values.cep,
        estado: values.estado.toUpperCase(),
        complementos: values.complementos,
      });
      await login({ email: values.email, senha: values.senha, tipo: "lojista" });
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
      description="Cadastre a conta, o endereço e a loja em uma única operação."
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
      <form className="auth-form shop-register-form" noValidate onSubmit={handleSubmit}>
        <AuthField id="shop-owner-name" name="nome" label="Nome do responsável" type="text" autoComplete="name" required />
        <AuthField id="shop-name" name="nome_loja" label="Nome da loja" type="text" autoComplete="organization" required />
        <AuthField id="shop-email" name="email" label="E-mail" type="email" autoComplete="email" required />
        <div className="field-grid">
          <AuthField containerClassName="field-group" id="shop-phone" name="telefone" label="Telefone" type="tel" autoComplete="tel" required />
          <AuthField containerClassName="field-group" id="shop-cnpj" name="cnpj" label="CNPJ" type="text" inputMode="numeric" required />
        </div>
        <AuthField id="shop-street" name="nome_rua" label="Rua" type="text" autoComplete="address-line1" required />
        <div className="field-grid">
          <AuthField containerClassName="field-group" id="shop-number" name="numero_casa" label="Número" type="text" autoComplete="address-line2" required />
          <AuthField containerClassName="field-group" id="shop-postcode" name="cep" label="CEP" type="text" autoComplete="postal-code" required />
        </div>
        <div className="field-grid">
          <AuthField containerClassName="field-group" id="shop-city" name="cidade" label="Cidade" type="text" autoComplete="address-level2" required />
          <AuthField containerClassName="field-group" id="shop-state" name="estado" label="Estado (UF)" type="text" maxLength={2} autoComplete="address-level1" required />
        </div>
        <AuthField id="shop-complement" name="complementos" label="Complemento (opcional)" type="text" autoComplete="off" />
        <div className="password-grid">
          <PasswordField containerClassName="password-field" id="shop-password" name="senha" label="Senha" autoComplete="new-password" minLength={8} required />
          <PasswordField containerClassName="password-field" id="shop-password-confirm" name="confirmar_senha" label="Confirmar senha" autoComplete="new-password" minLength={8} required />
        </div>
        <Button className="submit-button" type="submit" disabled={isSubmitting}>Cadastrar loja</Button>
        <p className="form-message" role="alert" aria-live="polite">{message}</p>
      </form>
    </AuthLayout>
  );
}
