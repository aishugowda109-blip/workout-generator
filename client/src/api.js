const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function handleResponse(res) {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed with status ${res.status}`);
  }
  return data;
}

export async function generateWorkout(payload) {
  const res = await fetch(`${API_URL}/workouts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return handleResponse(res);
}

export async function fetchHistory(name) {
  const query = name ? `?name=${encodeURIComponent(name)}` : "";
  const res = await fetch(`${API_URL}/workouts${query}`);
  return handleResponse(res);
}

export async function deleteWorkout(id) {
  const res = await fetch(`${API_URL}/workouts/${id}`, { method: "DELETE" });
  return handleResponse(res);
}
