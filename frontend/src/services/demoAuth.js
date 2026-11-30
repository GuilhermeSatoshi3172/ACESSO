import { demoAdminCredentials } from "../data/demoAdmin.js";

const accountsStorageKey = "obrae.demo.accounts";
const shopAccountsStorageKey = "obrae.demo.shop-accounts";
const customerSessionStorageKey = "obrae.demo.customer-session";
const shopSessionStorageKey = "obrae.demo.shop-session";
const adminSessionStorageKey = "obrae.demo.admin-session";
const passwordHashIterations = 150000;

function getAccountStorageKey(isShop) {
  return isShop ? shopAccountsStorageKey : accountsStorageKey;
}

function getSessionStorageKey(isShop) {
  return isShop ? shopSessionStorageKey : customerSessionStorageKey;
}

function getAccounts(storageKey) {
  const savedAccounts = localStorage.getItem(storageKey);

  if (savedAccounts === null) {
    return [];
  }

  const accounts = JSON.parse(savedAccounts);
  if (!Array.isArray(accounts)) {
    throw new Error("Os dados de demonstração salvos no navegador são inválidos.");
  }

  return accounts;
}

function bytesToHex(bytes) {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function hexToBytes(hex) {
  if (!/^(?:[0-9a-f]{2})+$/i.test(hex)) {
    throw new Error("O cadastro salvo no navegador contém uma senha inválida.");
  }

  return new Uint8Array(hex.match(/.{2}/g).map((byte) => parseInt(byte, 16)));
}

async function hashPassword(password, salt) {
  if (!window.crypto || !window.crypto.subtle) {
    throw new Error("Este navegador não oferece suporte à validação local de senha.");
  }

  const passwordKey = await window.crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"],
  );
  const hash = await window.crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt,
      iterations: passwordHashIterations,
      hash: "SHA-256",
    },
    passwordKey,
    256,
  );

  return bytesToHex(new Uint8Array(hash));
}

export async function registerDemoAccount(values, isShop) {
  const email = values.email.trim().toLowerCase();
  const storageKey = getAccountStorageKey(isShop);
  const accounts = getAccounts(storageKey);

  if (accounts.some((account) => account.email === email)) {
    return { message: "Já existe uma conta de demonstração com este e-mail." };
  }

  const shopDetails = isShop
    ? {
        street: values.rua.trim(),
        streetNumber: values.numero_endereco.trim(),
        postalCode: values.cep.replace(/\D/g, ""),
        cnpj: values.cnpj.replace(/\D/g, ""),
        city: values.cidade.trim(),
        state: values.estado.trim().toUpperCase(),
      }
    : {};

  if (isShop && accounts.some((account) => account.cnpj === shopDetails.cnpj)) {
    return { message: "Já existe uma conta de demonstração com este CNPJ." };
  }

  const salt = window.crypto.getRandomValues(new Uint8Array(16));
  const saltHex = bytesToHex(salt);
  const passwordHash = await hashPassword(values.senha, salt);

  accounts.push({
    name: isShop ? values.nome_loja.trim() : values.nome.trim(),
    email,
    phone: values.telefone.trim(),
    ...shopDetails,
    salt: saltHex,
    passwordHash,
  });
  localStorage.setItem(storageKey, JSON.stringify(accounts));
  sessionStorage.setItem(getSessionStorageKey(isShop), email);

  return {
    redirectTo: isShop ? "/lojista" : "/",
  };
}

export async function loginDemoAccount(values, isShop) {
  const email = values.email.trim().toLowerCase();
  const storageKey = getAccountStorageKey(isShop);
  const account = getAccounts(storageKey).find(
    (savedAccount) => savedAccount.email === email,
  );

  if (!account) {
    return { message: "E-mail ou senha inválidos." };
  }

  const salt = hexToBytes(account.salt);
  const passwordHash = await hashPassword(values.senha, salt);

  if (passwordHash !== account.passwordHash) {
    return { message: "E-mail ou senha inválidos." };
  }

  sessionStorage.setItem(getSessionStorageKey(isShop), account.email);

  return {
    redirectTo: isShop ? "/lojista" : "/",
  };
}

export function getDemoAccountSession(isShop) {
  const storageKey = getSessionStorageKey(isShop);
  const email = sessionStorage.getItem(storageKey);

  if (email === null) {
    return null;
  }

  const account = getAccounts(getAccountStorageKey(isShop)).find(
    (savedAccount) => savedAccount.email === email,
  );

  if (!account || typeof account.name !== "string" || !account.name.trim()) {
    sessionStorage.removeItem(storageKey);
    return null;
  }

  return {
    email: account.email,
    name: account.name,
    profile: isShop ? "Lojista" : "Cliente",
  };
}

export function isDemoAccountAuthenticated(isShop) {
  return getDemoAccountSession(isShop) !== null;
}

export function logoutDemoAccount(isShop) {
  sessionStorage.removeItem(getSessionStorageKey(isShop));
}

export function loginDemoAdmin(values) {
  const email = values.email.trim().toLowerCase();

  if (
    email !== demoAdminCredentials.email ||
    values.password !== demoAdminCredentials.password
  ) {
    return { message: "E-mail ou senha inválidos." };
  }

  sessionStorage.setItem(adminSessionStorageKey, demoAdminCredentials.email);
  return { redirectTo: "/admin" };
}

export function getDemoAdminSession() {
  const savedEmail = sessionStorage.getItem(adminSessionStorageKey);

  if (savedEmail === null) {
    return null;
  }

  const email =
    savedEmail === "authenticated" ? demoAdminCredentials.email : savedEmail;
  if (email !== demoAdminCredentials.email) {
    sessionStorage.removeItem(adminSessionStorageKey);
    return null;
  }

  return {
    email: demoAdminCredentials.email,
    name: demoAdminCredentials.name,
    profile: demoAdminCredentials.profile,
  };
}

export function isDemoAdminAuthenticated() {
  return getDemoAdminSession() !== null;
}

export function logoutDemoAdmin() {
  sessionStorage.removeItem(adminSessionStorageKey);
}
