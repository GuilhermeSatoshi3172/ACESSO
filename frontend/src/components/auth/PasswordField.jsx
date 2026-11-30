import { useState } from "react";
import { Button } from "flowbite-react";
import AuthField from "./AuthField.jsx";

export default function PasswordField({
  showToggle = true,
  ...fieldProps
}) {
  const [visible, setVisible] = useState(false);
  const trailing = showToggle ? (
    <Button
      type="button"
      color="light"
      size="xs"
      className="password-toggle"
      aria-label={visible ? "Ocultar senha" : "Mostrar senha"}
      aria-pressed={visible}
      onClick={() => setVisible((current) => !current)}
    >
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M2.5 12s3.4-6 9.5-6 9.5 6 9.5 6-3.4 6-9.5 6-9.5-6-9.5-6Z"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <circle
          cx="12"
          cy="12"
          r="2.5"
          stroke="currentColor"
          strokeWidth="1.7"
        />
      </svg>
    </Button>
  ) : null;

  return (
    <AuthField
      {...fieldProps}
      type={visible ? "text" : "password"}
      icon="lock"
      trailing={trailing}
    />
  );
}
