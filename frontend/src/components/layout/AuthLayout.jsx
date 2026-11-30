import { useEffect } from "react";

function BrandMark({ isShop }) {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none">
        {isShop ? (
          <>
            <path
              d="M3 10h18l-2-6H5l-2 6Zm1 0v10h16V10M8 20v-6h8v6"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M3 10c0 1.1.9 2 2 2s2-.9 2-2c0 1.1.9 2 2 2s2-.9 2-2c0 1.1.9 2 2 2s2-.9 2-2c0 1.1.9 2 2 2s2-.9 2-2"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        ) : (
          <>
            <path
              d="m3.5 10 8.5-7 8.5 7v10.5h-17V10Z"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M9 20.5v-7h6v7M2 10.5l10-8 10 8"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
          </>
        )}
      </svg>
    </span>
  );
}

function BrandLink({ isShop, className }) {
  return (
    <a
      className={className}
      href="/"
      aria-label="Obraê — página inicial"
    >
      <BrandMark isShop={isShop} />
      <span>obraê</span>
    </a>
  );
}

function Artwork({ note }) {
  return (
    <div className="artwork" aria-hidden="true">
      <div className="art-sun" />
      <div className="art-building art-building-back" />
      <div className="art-building art-building-front">
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className="art-ground" />
      <div className="art-note">
        <span className="note-check">✓</span> {note}
      </div>
    </div>
  );
}

export default function AuthLayout({
  isShop,
  isRegistration,
  accountType,
  brandEyebrow,
  brandTitle,
  brandDescription,
  artworkNote,
  panelFooter,
  pageTitle,
  kicker,
  heading,
  description,
  links,
  children,
}) {
  useEffect(() => {
    document.title = pageTitle;
    return () => {
      document.title = "ConstruApp | Obraê";
    };
  }, [pageTitle]);

  const formContentClassName = [
    "form-content",
    isRegistration && "register-content",
    isShop && isRegistration && "shop-register-content",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <main className="auth-layout">
      <aside className="brand-panel">
        <BrandLink isShop={isShop} className="brand" />
        <div className="brand-copy">
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            {brandEyebrow}
          </span>
          <h1>{brandTitle}</h1>
          <p>{brandDescription}</p>
        </div>
        <Artwork note={artworkNote} />
        <p className="panel-footer">{panelFooter}</p>
      </aside>

      <section className="form-panel" aria-labelledby="form-title">
        <div className="form-top">
          <BrandLink isShop={isShop} className="mobile-brand" />
          <span className="account-type">
            <span />
            {accountType}
          </span>
        </div>

        <div className={formContentClassName}>
          <a className="back-link" href="/">
            <span aria-hidden="true">←</span> Voltar à loja
          </a>
          <div className="heading">
            <span className="form-kicker">{kicker}</span>
            <h2 id="form-title">{heading}</h2>
            <p>{description}</p>
          </div>

          {children}
          {links}
          <p className="secure-note">
            <span aria-hidden="true">◇</span>
            Demonstração: conta salva apenas neste navegador. Não é autenticação
            real; não use uma senha real.
          </p>
        </div>
      </section>
    </main>
  );
}
