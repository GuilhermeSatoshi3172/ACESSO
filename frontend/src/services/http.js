const apiBaseUrl = import.meta.env.VITE_API_URL?.trim().replace(/\/+$/, "");

export async function request(path, options = {}) {
  if (!apiBaseUrl) {
    throw new Error("Configure VITE_API_URL antes de fazer requisições à API.");
  }

  if (!path.startsWith("/") || path.startsWith("//")) {
    throw new Error("O caminho da API deve ser relativo ao domínio configurado.");
  }

  const headers = new Headers(options.headers);
  if (!headers.has("Accept")) {
    headers.set("Accept", "application/json");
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
      typeof body === "string" ? body : body?.message || body?.detail;
    throw new Error(message || `A API respondeu com status ${response.status}.`);
  }

  return body;
}
