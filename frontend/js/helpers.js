// frontend/helpers.js
const apiBase = "http://localhost:3000/api";

/** Guarda el token JWT en localStorage. */
function saveToken(token) { localStorage.setItem("token", token); }

/** Obtiene el token JWT de localStorage. */
function getToken() { return localStorage.getItem("token"); }

/** Guarda el objeto de usuario en localStorage. */
function saveUser(user) { localStorage.setItem("user", JSON.stringify(user)); }

/** Obtiene el objeto de usuario de localStorage. */
function getUser() { const s = localStorage.getItem("user"); return s ? JSON.parse(s) : null; }

/** Limpia la sesión del usuario y lo redirige al login. */
function logoutClient() { localStorage.removeItem("token"); localStorage.removeItem("user"); window.location.href = "index.html"; }

/**
 * Escapa caracteres HTML para prevenir ataques XSS.
 * @param {string} s - La cadena de texto a escapar.
 * @returns {string} La cadena escapada.
 */
function escapeHtml(s) {
  if (!s) return "";
  return String(s).replace(/[&<>\"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

/**
 * Realiza una petición fetch a la API, añadiendo automáticamente el token de autorización.
 * Maneja errores y la expiración del token (401).
 * @param {string} path - La ruta de la API (ej. '/users').
 * @param {object} opts - Opciones para la petición fetch (method, body, etc.).
 * @returns {Promise<any>} La respuesta JSON de la API.
 */
async function fetchAuth(path, opts = {}) {
  const headers = opts.headers || {};
  headers["Accept"] = "application/json";
  if (opts.body && !(opts.body instanceof FormData)) headers["Content-Type"] = "application/json";
  
  const token = getToken();
  if (token) headers["Authorization"] = "Bearer " + token;
  
  const res = await fetch(apiBase + path, { ...opts, headers });

  // **MEJORA**: Manejo automático de errores 401 (Token inválido/expirado)
  if (res.status === 401) {
    console.warn("Token inválido o expirado. Cerrando sesión.");
    logoutClient();
    // Lanzamos un error para detener la ejecución del código que llamó a fetchAuth
    throw { status: 401, body: "No autorizado" };
  }

  const text = await res.text();
  try {
    const data = text ? JSON.parse(text) : null;
    if (!res.ok) throw { status: res.status, body: data || text };
    return data;
  } catch (err) {
    if (typeof err === "object" && err.status) throw err;
    throw { status: res.status, body: text || err };
  }
}