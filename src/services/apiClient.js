// API Client prepared for future Express/MongoDB backend integration.
// Currently unused in local MVP mode when VITE_USE_API !== 'true'.

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

export async function apiRequest(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    const errorPayload = await response.json().catch(() => ({}));
    throw new Error(errorPayload.message || `API request failed with status ${response.status}`);
  }

  return response.json();
}
