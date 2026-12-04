import { getAccessToken } from "./authSession.js";

const configuredApiBaseUrl = import.meta.env.VITE_API_URL?.trim().replace(/\/+$/, "");
const apiBaseUrl =
  configuredApiBaseUrl ||
  (import.meta.env.DEV ? "http://127.0.0.1:5000" : "");

export async function request(path, options = {}) {
  if (!apiBaseUrl) {
    throw new Error("Configure VITE_API_URL antes de fazer requisições à API.");
  }

  if (!path.startsWith("/") || path.startsWith("//")) {
    throw new Error("O caminho da API deve ser relativo ao domínio configurado.");
  }

  const headers = new Headers(options.headers);
  const accessToken = getAccessToken();
  if (accessToken && !headers.has("Authorization")) {
    headers.set("Authorization", `Bearer ${accessToken}`);
  }
  if (!headers.has("Accept")) {
    headers.set("Accept", "application/json");
  }
  if (typeof options.body === "string" && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(`${apiBaseUrl}${path}`, {
    ...options,
    headers,
  });
  const contentType = response.headers.get("content-type") || "";
  const body = contentType.includes("application/json")
    ? await response.json()
    : await response.text();

  if (!response.ok) {
    const message =
      typeof body === "string"
        ? body
        : body?.message || body?.error || body?.detail;
    throw new Error(message || `A API respondeu com status ${response.status}.`);
  }

  return body;
}
