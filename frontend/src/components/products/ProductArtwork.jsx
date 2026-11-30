export default function ProductArtwork({ product }) {
  switch (product.artwork) {
    case "cement":
      return (
        <svg viewBox="0 0 180 170" role="img" aria-label={product.name}>
          <defs>
            <linearGradient id="cement-sack" x2="1" y2="1">
              <stop stopColor="#e9d5ad" />
              <stop offset="1" stopColor="#b9986c" />
            </linearGradient>
          </defs>
          <path
            d="m56 23 65-5 10 121-67 11z"
            fill="url(#cement-sack)"
            stroke="#9a805b"
            strokeWidth="2"
          />
          <path d="m58 29 61-5M63 139l65-6" stroke="#f7e9ce" strokeWidth="3" />
          <path d="m65 51 49-4 3 51-49 4z" fill="#65845b" />
          <text
            x="88"
            y="70"
            fill="#fff"
            fontSize="8"
            fontWeight="800"
            textAnchor="middle"
            transform="rotate(-5 88 70)"
          >
            VOTORAN
          </text>
          <text
            x="90"
            y="83"
            fill="#f3edcf"
            fontSize="5.4"
            textAnchor="middle"
            transform="rotate(-5 90 83)"
          >
            CIMENTO TODAS AS OBRAS
          </text>
          <text
            x="94"
            y="119"
            fill="#65543d"
            fontSize="7"
            fontWeight="700"
            textAnchor="middle"
            transform="rotate(-5 94 119)"
          >
            CP II-F-32 • 50 kg
          </text>
        </svg>
      );
    case "paint":
      return (
        <svg viewBox="0 0 180 170" role="img" aria-label={product.name}>
          <defs>
            <linearGradient id="paint-can" x2="1">
              <stop stopColor="#d8dcda" />
              <stop offset=".2" stopColor="#fff" />
              <stop offset=".8" stopColor="#f9faf9" />
              <stop offset="1" stopColor="#c8cecb" />
            </linearGradient>
          </defs>
          <ellipse cx="91" cy="43" rx="43" ry="12" fill="#858c88" />
          <path
            d="M48 43h86v81a9 9 0 0 1-9 9H57a9 9 0 0 1-9-9z"
            fill="url(#paint-can)"
            stroke="#abb1ae"
          />
          <ellipse
            cx="91"
            cy="43"
            rx="41"
            ry="9"
            fill="#e7eae8"
            stroke="#8a928d"
          />
          <path d="M61 65h60v40H61z" fill="#f8f8f5" />
          <path d="M62 71h58v18H62z" fill="#ef4b0b" />
          <text
            x="91"
            y="84"
            fill="white"
            fontSize="13"
            fontWeight="800"
            textAnchor="middle"
          >
            Suvinil
          </text>
          <path d="m81 96 19-5 16 4-17 20-21-7z" fill="#8051a2" />
          <path d="M64 59v-9m54 9v-9" stroke="#68716c" strokeWidth="3" />
          <path
            d="M63 41c4-17 52-17 57 0"
            fill="none"
            stroke="#717a74"
            strokeWidth="2"
          />
        </svg>
      );
    case "featuredDrill":
    case "drill":
      return (
        <svg viewBox="0 0 180 170" role="img" aria-label={product.name}>
          <path d="M31 65h26v30H31z" fill="#7d8580" />
          <path
            d="M52 58h75c8 0 14 6 14 14v28c0 8-6 14-14 14h-75z"
            fill="#f2b522"
          />
          <path d="M53 60h17v51H53z" fill="#303733" />
          <path d="M74 66h43v33H74z" fill="#ffc73c" />
          <path
            d="M93 113h29l-9 39c-2 6-6 9-12 9h-20c-6 0-9-5-7-10z"
            fill="#353c37"
          />
          <path d="M79 150h39v11H79z" fill="#1d2420" />
          <path d="M28 70h28v20H28z" fill="#bcc2bf" />
          <path d="M131 68h9v38h-9z" fill="#343b36" />
          <circle cx="122" cy="85" r="5" fill="#38413a" />
          <path d="M78 65v38m15-38v38" stroke="#d89210" strokeWidth="4" />
        </svg>
      );
    case "faucet":
      return (
        <svg viewBox="0 0 180 170" role="img" aria-label={product.name}>
          <defs>
            <linearGradient id="faucet-chrome">
              <stop stopColor="#818a85" />
              <stop offset=".25" stopColor="#f6f8f7" />
              <stop offset=".55" stopColor="#9aa29d" />
              <stop offset=".77" stopColor="#fff" />
              <stop offset="1" stopColor="#818985" />
            </linearGradient>
          </defs>
          <path
            d="M90 123V81a21 21 0 0 1 21-21h16a18 18 0 0 1 18 18v11h-12V78a6 6 0 0 0-6-6h-16a9 9 0 0 0-9 9v42z"
            fill="none"
            stroke="url(#faucet-chrome)"
            strokeWidth="13"
            strokeLinecap="round"
          />
          <path
            d="M109 59V46h18v13M76 123h52M84 125v14m38-14v14"
            stroke="url(#faucet-chrome)"
            strokeWidth="9"
            strokeLinecap="round"
          />
          <path
            d="M130 89h17"
            stroke="#77807a"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path
            d="M146 94s-6 9-6 13a6 6 0 0 0 12 0c0-4-6-13-6-13"
            fill="#7cbee0"
          />
        </svg>
      );
    default:
      return null;
  }
}
