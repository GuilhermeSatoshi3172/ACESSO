import { Button } from "flowbite-react";
import { formatCurrency } from "../../utils/money.js";
import styles from "../../styles/Storefront.module.css";

function FeaturedDrillArtwork() {
  return (
    <svg
      className={styles.drillArt}
      viewBox="0 0 420 300"
      role="img"
      aria-label="Parafusadeira amarela e preta"
    >
      <defs>
        <linearGradient id="hero-yellow" x2="0" y2="1">
          <stop stopColor="#ffd65a" />
          <stop offset=".55" stopColor="#efaa20" />
          <stop offset="1" stopColor="#c47a0f" />
        </linearGradient>
        <linearGradient id="hero-black" x2="1" y2="1">
          <stop stopColor="#505752" />
          <stop offset="1" stopColor="#171c19" />
        </linearGradient>
        <linearGradient id="hero-steel">
          <stop stopColor="#7a817d" />
          <stop offset=".45" stopColor="#d8dedb" />
          <stop offset="1" stopColor="#555d58" />
        </linearGradient>
      </defs>
      <g transform="translate(45 35) rotate(-7 170 130)">
        <path
          fill="url(#hero-steel)"
          d="M46 91h40v40H46c-11 0-20-9-20-20s9-20 20-20Z"
        />
        <path
          fill="#323935"
          d="M43 97h41v28H43c-8 0-14-6-14-14s6-14 14-14Z"
        />
        <path fill="#aeb5b1" d="M18 104h20v13H18z" />
        <path fill="#202622" d="M76 82h42v58H76z" />
        <path
          fill="url(#hero-yellow)"
          d="M105 73h141c14 0 25 11 25 25v52c0 15-11 26-26 26H115L96 145V92z"
        />
        <path fill="#d99118" d="M106 82h126v13H106z" />
        <path fill="#ffc743" d="M120 98h91v51h-91z" />
        <path fill="#d7951b" d="M136 103h13v39h-13zM157 103h13v39h-13zM178 103h13v39h-13z" />
        <path
          fill="url(#hero-black)"
          d="M190 166h45l-19 84c-2 8-9 13-17 13h-34c-10 0-17-9-14-19l23-70z"
        />
        <path fill="#393f3b" d="m171 232 60 9-4 20-62-9z" />
        <path fill="#1a1f1c" d="M166 251h65v15c0 6-5 10-10 10h-48c-6 0-10-4-10-10z" />
        <path fill="#fac446" d="M214 99h23v43h-23z" />
        <path fill="#252a27" d="M215 115h17v19h-17z" />
        <path fill="#101512" d="M236 104h11v30h-11z" />
        <path fill="#222824" d="M111 158h39v13h-39z" />
        <path fill="#f7c43f" d="M131 151h18v9h-18z" />
        <rect x="101" y="75" width="19" height="99" rx="7" fill="#272d29" />
        <path fill="#fce19a" d="M41 92h7v38h-7z" />
        <circle cx="254" cy="122" r="6" fill="#333a35" />
        <path d="M192 174h12" stroke="#777f79" strokeWidth="3" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export default function WeeklyOffer({ product, store, onAdd }) {
  return (
    <section className={styles.hero} id="promos" aria-label="Oferta da semana">
      <div className={styles.heroCopy}>
        <span className={styles.eyebrow}>Oferta da semana</span>
        <h2>
          Sua obra com
          <br />
          mais potência.
        </h2>
        <p>{product.name}</p>
        <span className={styles.offerStore}>Vendido por {store.name}</span>
        <div className={styles.priceLine}>
          <span className={styles.oldPrice}>
            {formatCurrency(product.previousPrice)}
          </span>
          <span className={styles.newPrice}>{formatCurrency(product.price)}</span>
        </div>
        <Button
          className={styles.primary}
          type="button"
          onClick={() => onAdd(product, store.id)}
          title="Adicionar à sacola demonstrativa."
        >
          Aproveitar oferta
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M5 12h14m-6-6 6 6-6 6" />
          </svg>
        </Button>
      </div>
      <span className={styles.discount}>{product.discount}</span>
      <FeaturedDrillArtwork />
    </section>
  );
}
