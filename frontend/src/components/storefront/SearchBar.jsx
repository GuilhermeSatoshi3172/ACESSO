import { TextInput } from "flowbite-react";
import styles from "../../styles/Storefront.module.css";

export default function SearchBar({ value, onChange }) {
  return (
    <label className={styles.searchBox} aria-label="Buscar produtos">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <circle cx="10.8" cy="10.8" r="6.8" />
        <path d="m16 16 4.5 4.5" />
      </svg>
      <TextInput
        id="storefront-search"
        type="search"
        aria-label="Buscar produtos"
        placeholder="O que sua obra precisa hoje?"
        autoComplete="off"
        value={value}
        onChange={onChange}
      />
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        aria-hidden="true"
      >
        <path d="M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m13-5v3a2 2 0 0 1-2 2h-3" />
      </svg>
    </label>
  );
}
