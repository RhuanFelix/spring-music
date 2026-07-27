const API_URL = "http://localhost:8080";

// Função genérica para realizar requisições
export async function apiFetch(endpoint, options = {}) {
  const token = localStorage.getItem("token");

  const headers = {
    "Content-Type": "application/json",
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    // Tenta pegar a mensagem de erro vinda do backend
    const errorData = await response.json().catch(() => null);
    throw new Error(errorData?.message || `Erro ${response.status}: Falha na requisição`);
  }

  // Se a resposta for 204 No Content ou vazia
  if (response.status === 204) return null;

  return await response.json().catch(() => null);
}

export async function apiFetchSemToken(endpoint, options = {}) {
  const headers = {
    "Content-Type":"application/json",
    ...options.headers
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    // Tenta pegar a mensagem de erro vinda do backend
    const errorData = await response.json().catch(() => null);
    throw new Error(errorData?.message || `Erro ${response.status}: Falha na requisição`);
  }

  // Se a resposta for 204 No Content ou vazia
  if (response.status === 204) return null;

  return await response.json().catch(() => null);
}