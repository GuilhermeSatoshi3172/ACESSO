import { useState } from "react";
import {
  loginDemoAccount,
  registerDemoAccount,
} from "../services/demoAuth.js";

function validateForm(form, isRegistration) {
  if (!form.reportValidity()) {
    return false;
  }

  if (isRegistration) {
    const password = form.elements.namedItem("senha");
    const confirmation = form.elements.namedItem("confirmar_senha");

    if (password.value !== confirmation.value) {
      confirmation.setCustomValidity("As senhas não correspondem.");
      confirmation.reportValidity();
      confirmation.setCustomValidity("");
      return false;
    }
  }

  return true;
}

export default function useDemoAuthForm({ isShop, isRegistration }) {
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    setMessage("");

    if (!validateForm(form, isRegistration)) {
      return;
    }

    const values = Object.fromEntries(new FormData(form).entries());
    setIsSubmitting(true);

    try {
      const result = isRegistration
        ? await registerDemoAccount(values, isShop)
        : await loginDemoAccount(values, isShop);

      if (result.message) {
        setMessage(result.message);
        return;
      }

      window.location.assign(result.redirectTo);
    } catch (error) {
      console.error(
        "Não foi possível concluir a autenticação de demonstração.",
        error,
      );
      setMessage(
        "Não foi possível concluir. Verifique o armazenamento local do navegador e tente novamente.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return { handleSubmit, message, isSubmitting };
}
