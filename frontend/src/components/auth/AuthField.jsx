import { Label, TextInput } from "flowbite-react";

function FieldIcon({ name }) {
  const icons = {
    person: (
      <>
        <circle cx="12" cy="8" r="3.5" />
        <path d="M4.5 20a7.5 7.5 0 0 1 15 0" />
      </>
    ),
    email: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="3" />
        <path d="m4 7 8 6 8-6" />
      </>
    ),
    phone: (
      <path d="M7.2 3.5h3l1.5 4-2 1.8a15 15 0 0 0 5 5l1.8-2 4 1.5v3c0 1.1-.9 2-2 2A15.5 15.5 0 0 1 5.2 5.5c0-1.1.9-2 2-2Z" />
    ),
    store: (
      <>
        <path d="M3 10h18l-2-6H5l-2 6Zm1 0v10h16V10M8 20v-6h8v6" />
        <path d="M3 10c0 1.1.9 2 2 2s2-.9 2-2c0 1.1.9 2 2 2s2-.9 2-2c0 1.1.9 2 2 2s2-.9 2-2c0 1.1.9 2 2 2s2-.9 2-2" />
      </>
    ),
    lock: (
      <>
        <rect x="4" y="10" width="16" height="11" rx="2.5" />
        <path d="M8 10V7a4 4 0 1 1 8 0v3m-4 4v3" />
      </>
    ),
  };

  if (!name) {
    return null;
  }

  return (
    <svg
      className="field-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  );
}

export default function AuthField({
  id,
  name,
  label,
  icon,
  labelWrapperClassName,
  containerClassName,
  trailing,
  ...inputProps
}) {
  const labelElement = label ? (
    <Label htmlFor={id} className="auth-label">
      {label}
    </Label>
  ) : null;
  const wrappedLabel = labelWrapperClassName ? (
    <div className={labelWrapperClassName}>{labelElement}</div>
  ) : (
    labelElement
  );
  const field = (
    <>
      {wrappedLabel}
      <div className="input-wrap">
        <FieldIcon name={icon} />
        <TextInput
          id={id}
          name={name}
          className="auth-text-input"
          {...inputProps}
        />
        {trailing}
      </div>
    </>
  );

  return containerClassName ? (
    <div className={containerClassName}>{field}</div>
  ) : (
    field
  );
}
