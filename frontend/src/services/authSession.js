const sessionStorageKey = "obrae.auth.session";

export function getAuthSession() {
  try {
    const raw = sessionStorage.getItem(sessionStorageKey);
    if (!raw) return null;
    const session = JSON.parse(raw);
    return session?.token && session?.user ? session : null;
  } catch {
    return null;
  }
}

export function getAccessToken() {
  return getAuthSession()?.token || null;
}

export function saveAuthSession(session) {
  sessionStorage.setItem(sessionStorageKey, JSON.stringify(session));
}

export function clearAuthSession() {
  sessionStorage.removeItem(sessionStorageKey);
}