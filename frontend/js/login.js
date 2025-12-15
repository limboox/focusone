// frontend/login.js
// Manejo del formulario de login que está en `index.html` (form id: loginForm)
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('loginForm');
  const errorEl = document.getElementById('error');
  const submitButton = form ? form.querySelector('button[type="submit"]') : null;

  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    errorEl.textContent = '';

    const correo = document.getElementById('correo').value.trim();
    const clave = document.getElementById('clave').value;
    if (!correo || !clave) { errorEl.textContent = 'Correo y clave requeridos'; return; }

    // **MEJORA UX**: Deshabilitar el botón para prevenir múltiples envíos
    submitButton.disabled = true;
    submitButton.textContent = 'Iniciando sesión...';

    try {
      const res = await fetch(apiBase + '/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ correo, clave })
      });

      const data = await res.json();
      if (!res.ok) { errorEl.textContent = data.error || 'Error en login'; return; }

      saveToken(data.token);
      saveUser(data.usuario);

      if (data.usuario && data.usuario.rol === 'admin') window.location.href = 'admin.html';
      else window.location.href = 'dashboard.html';
    } catch (err) {
      console.error(err);
      errorEl.textContent = 'Error de conexión con el servidor';
    } finally {
      // **MEJORA UX**: Volver a habilitar el botón si el login falla
      submitButton.disabled = false;
      submitButton.textContent = 'Iniciar Sesión';
    }
  });
});