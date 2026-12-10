function decodeJwtPayload(token) {
  const base64Url = token.split('.')[1];
  if (!base64Url) return null;
  const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
  const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), '=');
  return JSON.parse(atob(padded));
}

export function setStoredAuth({ token, email, name }) {
  if (token) sessionStorage.setItem('token', token);
  if (email) sessionStorage.setItem('userEmail', email);
  if (name) {
    sessionStorage.setItem('userName', name);
  } else {
    sessionStorage.removeItem('userName');
  }
}

export function getStoredToken() {
  const token = sessionStorage.getItem('token');
  if (!token) return null;

  try {
    const payload = decodeJwtPayload(token);
    if (payload?.exp && payload.exp * 1000 <= Date.now()) {
      clearStoredAuth();
      return null;
    }
  } catch {
    clearStoredAuth();
    return null;
  }

  return token;
}

export function getStoredUser() {
  const token = getStoredToken();
  const storedEmail = sessionStorage.getItem('userEmail') || '';
  const storedName = sessionStorage.getItem('userName') || '';

  if (token) {
    try {
      const payload = decodeJwtPayload(token);
      if (payload) {
        const email = payload.email || storedEmail;
        const name = payload.name || storedName || (email ? email.split('@')[0] : 'User');
        return { name, email };
      }
    } catch {
      // Fall back to sessionStorage values if token cannot be decoded
    }
  }

  return {
    name: storedName || (storedEmail ? storedEmail.split('@')[0] : 'User'),
    email: storedEmail,
  };
}

export function clearStoredAuth() {
  sessionStorage.removeItem('token');
  sessionStorage.removeItem('userEmail');
  sessionStorage.removeItem('userName');
  localStorage.removeItem('token');
  localStorage.removeItem('userEmail');
  localStorage.removeItem('userName');
}
