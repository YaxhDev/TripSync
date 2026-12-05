const K = 'ts_token';
export const getToken = () => localStorage.getItem(K);
export const setToken = (t) => (t ? localStorage.setItem(K, t) : localStorage.removeItem(K));
// JWT subject = user's email (no /me endpoint in backend)
export const myEmail = () => {
  try { return JSON.parse(atob(getToken().split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).sub; } catch { return null; }
};
export async function api(path, { method = 'GET', body, form, raw } = {}) {
  const h = {}; const t = getToken();
  if (t) h.Authorization = 'Bearer ' + t;
  if (body) h['Content-Type'] = 'application/json';
  const r = await fetch(path, { method, headers: h, body: form || (body ? JSON.stringify(body) : undefined) });
  if (r.status === 401 && !path.startsWith('/auth')) { setToken(null); location.href = '/login'; }
  if (!r.ok) {
    let m = r.statusText;
    try {
      const j = await r.clone().json();
      const v = j.validationErrors && Object.values(j.validationErrors);
      m = v && v.length ? v.join(', ') : j.message || j.error || m;
    } catch { try { m = (await r.text()) || m; } catch {} }
    throw new Error(m);
  }
  if (raw) return r;
  if (r.status === 204) return null;
  return r.json().catch(() => null);
}
export const money = (n) => '₹' + Number(n || 0).toFixed(2);
