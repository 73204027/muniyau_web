const BASE_URL = 'http://localhost:3000/api';

export const api = {
  get: async (endpoint, headers = {}) => {
    const res = await fetch(`${BASE_URL}/${endpoint}`, { headers });
    if (!res.ok) throw new Error(await res.text());
    return await res.json();
  },
  post: async (endpoint, data, headers = {}) => {
    const isFormData = data instanceof FormData;
    const res = await fetch(`${BASE_URL}/${endpoint}`, {
      method: 'POST',
      headers: isFormData ? headers : { 'Content-Type': 'application/json', ...headers },
      body: isFormData ? data : JSON.stringify(data)
    });
    if (!res.ok) throw new Error(await res.text());
    return await res.json();
  },
  put: async (endpoint, id, data, headers = {}) => {
    const res = await fetch(`${BASE_URL}/${endpoint}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', ...headers },
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error(await res.text());
    return await res.json();
  },
  delete: async (endpoint, id, headers = {}) => {
    const res = await fetch(`${BASE_URL}/${endpoint}/${id}`, {
      method: 'DELETE',
      headers
    });
    if (!res.ok) throw new Error(await res.text());
    return await res.json();
  }
};