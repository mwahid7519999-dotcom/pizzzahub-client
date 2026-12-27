const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export async function getAuthToken(email) {
  const key = `pizzahub_jwt_${email}`;
  const cached = localStorage.getItem(key);
  if (cached) return cached;

  const res = await fetch(`${API_URL}/api/jwt`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  });
  const data = await res.json();
  if (data.token) localStorage.setItem(key, data.token);
  return data.token;
}

export async function apiRequest(endpoint, email, options = {}) {
  const token = await getAuthToken(email);
  const res = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      ...(options.headers || {}),
    },
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "API Error");
  return data;
}
