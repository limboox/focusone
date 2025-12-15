// frontend/register.js
// Manejo del formulario de registro que está en `register.html` (form id: registerForm)
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('registerForm');
  const errorEl = document.getElementById('errorRegistro');
  const submitButton = form ? form.querySelector('button[type="submit"]') : null;

  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    errorEl.textContent = '';
    errorEl.style.color = 'red'; // Reset color

    const nombre = document.getElementById('nombre').value.trim();
    const correo = document.getElementById('correoRegistro').value.trim();
    const clave = document.getElementById('claveRegistro').value;
    if (!nombre || !correo || !clave) { errorEl.textContent = 'Todos los campos son obligatorios'; return; }

    // **MEJORA UX**: Deshabilitar el botón para prevenir múltiples envíos
    submitButton.disabled = true;
    submitButton.textContent = 'Registrando...';

    try {
      const res = await fetch(apiBase + '/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre, correo, clave })
      });

      const data = await res.json();
      if (!res.ok) { errorEl.textContent = data.error || 'Error en registro'; return; }

      errorEl.style.color = 'green';
      errorEl.textContent = data.message || 'Registrado. Inicia sesión.';
      form.reset();
    } catch (err) {
      console.error(err);
      errorEl.textContent = 'Error de conexión con el servidor';
    } finally {
      // **MEJORA UX**: Volver a habilitar el botón
      submitButton.disabled = false;
      submitButton.textContent = 'Registrarse';
    }
  });
});
