// frontend/js/admin_rutinas.js
document.addEventListener('DOMContentLoaded', () => {
  const tablaBody = document.querySelector('#tablaRutinasAdmin tbody');
  const btnAdd = document.getElementById('btnAddRutina');
  const formCard = document.getElementById('rutinaFormCard');
  const form = document.getElementById('formRutinaAdmin');
  const msg = document.getElementById('rutinaMsg');
  const btnCancel = document.getElementById('btnCancelRutina');

  let editingId = null;

  // -----------------------------
  // Utilidades UI
  // -----------------------------
  const showForm = (show = true) => {
    formCard.style.display = show ? 'block' : 'none';
    if (!show) {
      editingId = null;
      form.reset();
      msg.textContent = '';
      document.getElementById('formTitleRutina').textContent = 'Agregar rutina';
    }
  };

  const showMessage = (text, error = true) => {
    msg.textContent = text;
    msg.style.color = error ? 'red' : 'green';
  };

  const escapeHtml = (txt = "") =>
    txt.replace(/[&<>"']/g, c => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;",
      '"': "&quot;", "'": "&#39;"
    })[c]);

  // -----------------------------
  // Render tabla
  // -----------------------------
  const renderRow = (r) => {
    const nivelBadges = {
      'principiante': 'success',
      'intermedio': 'warning',
      'avanzado': 'danger'
    };
    const badgeClass = nivelBadges[r.nivel?.toLowerCase()] || 'secondary';
    
    // Calcular estado de publicación
    let fechaTexto = 'Inmediata';
    let estadoBadge = '<span class="badge bg-success">✅ Publicada</span>';
    
    if (r.fecha_publicacion) {
      const fechaPub = new Date(r.fecha_publicacion);
      const ahora = new Date();
      const opciones = { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' };
      fechaTexto = fechaPub.toLocaleString('es-ES', opciones);
      
      if (fechaPub > ahora) {
        estadoBadge = '<span class="badge bg-warning">⏰ Programada</span>';
      }
    }
    
    const tr = document.createElement('tr');
    tr.dataset.rutinaId = r.id;
    tr.innerHTML = `
      <td>${r.id}</td>
      <td>${escapeHtml(r.titulo)}</td>
      <td><span class="badge bg-info">${escapeHtml(r.tipo || 'General')}</span></td>
      <td><span class="badge bg-${badgeClass}">${escapeHtml(r.nivel || 'Principiante')}</span></td>
      <td>${fechaTexto}</td>
      <td>${estadoBadge}</td>
      <td>
        <button class="btn btn-sm btn-primary me-1" data-id="${r.id}" data-act="edit">✏️</button>
        <button class="btn btn-sm btn-danger" data-id="${r.id}" data-act="del">🗑️</button>
      </td>
    `;
    return tr;
  };

  const renderTable = (rows) => {
    tablaBody.innerHTML = '';
    if (!rows || rows.length === 0) {
      tablaBody.innerHTML = '<tr><td colspan="7" class="text-center">No hay rutinas</td></tr>';
      return;
    }
    rows.forEach(r => tablaBody.appendChild(renderRow(r)));
  };

  // -----------------------------
  // Cargar rutinas
  // -----------------------------
  async function load() {
    try {
      const rows = await fetchAuth('/rutinas', { method: 'GET' });
      renderTable(rows);
    } catch (err) {
      console.error('Error cargando rutinas:', err);
      tablaBody.innerHTML = '<tr><td colspan="7" class="text-danger">Error cargando rutinas</td></tr>';
    }
  }

  const handleEdit = async (id) => {
    try {
      const item = await fetchAuth(`/rutinas/${id}`, { method: 'GET' });
      if (!item) return alert('Rutina no encontrada');

      editingId = id;
      document.getElementById('r_titulo').value = item.titulo || '';
      document.getElementById('r_descripcion').value = item.descripcion || '';
      document.getElementById('r_tipo').value = item.tipo || '';
      document.getElementById('r_nivel').value = item.nivel || '';
      document.getElementById('r_imagen_url').value = item.imagen_url || '';
      
      // Convertir fecha_publicacion de MySQL a datetime-local
      if (item.fecha_publicacion) {
        const fecha = new Date(item.fecha_publicacion);
        const año = fecha.getFullYear();
        const mes = String(fecha.getMonth() + 1).padStart(2, '0');
        const dia = String(fecha.getDate()).padStart(2, '0');
        const horas = String(fecha.getHours()).padStart(2, '0');
        const minutos = String(fecha.getMinutes()).padStart(2, '0');
        document.getElementById('r_fecha_publicacion').value = `${año}-${mes}-${dia}T${horas}:${minutos}`;
      } else {
        document.getElementById('r_fecha_publicacion').value = '';
      }
      
      document.getElementById('formTitleRutina').textContent = 'Editar rutina';
      showForm(true);
    } catch (err) {
      console.error('Error al editar:', err);
      alert('Error al cargar la rutina');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('¿Eliminar esta rutina?')) return;
    
    try {
      await fetchAuth(`/rutinas/${id}`, { method: 'DELETE' });
      showMessage('✅ Rutina eliminada', false);
      load();
    } catch (err) {
      console.error('Error al eliminar:', err);
      showMessage('❌ Error al eliminar rutina', true);
    }
  };

  // -----------------------------
  // Listeners
  // -----------------------------
  btnAdd.addEventListener('click', () => {
    editingId = null;
    showForm(true);
  });
  
  btnCancel.addEventListener('click', () => showForm(false));

  tablaBody.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-act]');
    if (!btn) return;
    const { id, act } = btn.dataset;
    if (act === 'edit') handleEdit(id);
    else if (act === 'del') handleDelete(id);
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    showMessage('');

    const titulo = document.getElementById('r_titulo').value.trim();
    const descripcion = document.getElementById('r_descripcion').value.trim();
    const tipo = document.getElementById('r_tipo').value;
    const nivel = document.getElementById('r_nivel').value;
    const imagen_url = document.getElementById('r_imagen_url').value.trim();
    const fechaInput = document.getElementById('r_fecha_publicacion').value;

    if (!titulo || !descripcion || !tipo || !nivel) {
      return showMessage('❌ Todos los campos son requeridos', true);
    }

    const body = { titulo, descripcion, tipo, nivel };
    
    // Añadir imagen_url si existe
    if (imagen_url) {
      body.imagen_url = imagen_url;
    }
    
    // Convertir datetime-local a formato MySQL si existe
    if (fechaInput) {
      const fecha = new Date(fechaInput);
      const año = fecha.getFullYear();
      const mes = String(fecha.getMonth() + 1).padStart(2, '0');
      const dia = String(fecha.getDate()).padStart(2, '0');
      const horas = String(fecha.getHours()).padStart(2, '0');
      const minutos = String(fecha.getMinutes()).padStart(2, '0');
      const segundos = String(fecha.getSeconds()).padStart(2, '0');
      body.fecha_publicacion = `${año}-${mes}-${dia} ${horas}:${minutos}:${segundos}`;
    }

    try {
      if (editingId) {
        await fetchAuth(`/rutinas/${editingId}`, {
          method: 'PUT',
          body: JSON.stringify(body),
          headers: { 'Content-Type': 'application/json' }
        });
        showMessage('✅ Rutina actualizada', false);
      } else {
        await fetchAuth('/rutinas', {
          method: 'POST',
          body: JSON.stringify(body),
          headers: { 'Content-Type': 'application/json' }
        });
        showMessage('✅ Rutina creada', false);
      }
      
      load();
      setTimeout(() => showForm(false), 1500);
    } catch (err) {
      console.error('Error al guardar:', err);
      showMessage('❌ Error al guardar rutina', true);
    }
  });

  // -----------------------------
  // Inicializar tabla
  // -----------------------------
  load();
});
