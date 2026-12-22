const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || 'Terjadi kesalahan pada server');
  }
  return data;
}

export const siswaApi = {
  getAll: () => request('/siswa'),
  create: (payload) => request('/siswa', { method: 'POST', body: JSON.stringify(payload) }),
  update: (id, payload) => request(`/siswa/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  remove: (id) => request(`/siswa/${id}`, { method: 'DELETE' }),
};