// frontend/js/admin_lectura.js
document.addEventListener('DOMContentLoaded', () => {
  const tablaBody = document.querySelector('#tablaLecturasAdmin tbody');
  const btnAdd = document.getElementById('btnAddLectura');
  const formCard = document.getElementById('lecturaFormCard');
  const form = document.getElementById('formLecturaAdmin');
  const msg = document.getElementById('lecturaMsg');
  const btnCancel = document.getElementById('btnCancelLectura');
  let editingId = null;

  // --- Funciones de UI ---
  const showForm = (show = true) => {
    formCard.style.display = show ? 'block' : 'none';
    if (!show) {
      editingId = null;
      form.reset();
      msg.textContent = '';
      document.getElementById('formTitleLectura').textContent = 'Agregar lectura';
    }
  };

  const showMessage = (text, isError = true) => {
    msg.textContent = text;
    msg.style.color = isError ? 'red' : 'green';
  };

  const escapeHtml = (txt = "") =>
    txt.replace(/[&<>"']/g, c => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;",
      '"': "&quot;", "'": "&#39;"
    })[c]);

  // --- Renderizado de tabla ---
  const renderRow = (r) => {
    const generoBadges = {
      'desarrollo personal': 'primary',
      'negocios': 'success',
      'ficcion': 'danger',
      'biografia': 'warning',
      'ciencia': 'info',
      'autoayuda': 'light',
      'historia': 'secondary'
    };
    const badgeClass = generoBadges[r.genero?.toLowerCase()] || 'secondary';
    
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
    tr.dataset.lecturaId = r.id;
    tr.innerHTML = `
      <td>${r.id}</td>
      <td>${escapeHtml(r.titulo)}</td>
      <td>${escapeHtml(r.autor || '')}</td>
      <td><span class="badge bg-${badgeClass}">${escapeHtml(r.genero || 'General')}</span></td>
      <td>${r.paginas || '—'}</td>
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
    if (!Array.isArray(rows) || rows.length === 0) {
      tablaBody.innerHTML = '<tr><td colspan="8" class="text-center">No hay lecturas</td></tr>';
      return;
    }
    rows.forEach(r => tablaBody.appendChild(renderRow(r)));
  };

  // --- Cargar datos ---
  async function load() {
    try {
      const rows = await fetchAuth('/lecturas', { method: 'GET' });
      renderTable(rows);
    } catch (err) {
      console.error('Error cargando lecturas:', err);
      tablaBody.innerHTML = '<tr><td colspan="8" class="text-danger">Error cargando lecturas</td></tr>';
    }
  }

  const handleEdit = async (id) => {
    try {
      const item = await fetchAuth(`/lecturas/${id}`, { method: 'GET' });
      if (!item) return alert('Lectura no encontrada');

      editingId = id;
      document.getElementById('lec_titulo').value = item.titulo || '';
      document.getElementById('lec_autor').value = item.autor || '';
      document.getElementById('lec_descripcion').value = item.descripcion || '';
      document.getElementById('lec_genero').value = item.genero || '';
      document.getElementById('lec_paginas').value = item.paginas || '';
      
      // Convertir fecha_publicacion de MySQL a datetime-local
      if (item.fecha_publicacion) {
        const fecha = new Date(item.fecha_publicacion);
        const año = fecha.getFullYear();
        const mes = String(fecha.getMonth() + 1).padStart(2, '0');
        const dia = String(fecha.getDate()).padStart(2, '0');
        const horas = String(fecha.getHours()).padStart(2, '0');
        const minutos = String(fecha.getMinutes()).padStart(2, '0');
        document.getElementById('lec_fecha_publicacion').value = `${año}-${mes}-${dia}T${horas}:${minutos}`;
      } else {
        document.getElementById('lec_fecha_publicacion').value = '';
      }
      
      document.getElementById('formTitleLectura').textContent = 'Editar lectura';
      showForm(true);
    } catch (err) {
      console.error(err);
      alert('Error cargando lectura para editar');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('¿Eliminar esta lectura?')) return;
    try {
      await fetchAuth(`/lecturas/${id}`, { method: 'DELETE' });
      showMessage('✅ Lectura eliminada', false);
      load();
    } catch (err) {
      console.error(err);
      showMessage('❌ Error al eliminar lectura', true);
    }
  };

  // --- Eventos ---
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

    const fechaInput = document.getElementById('lec_fecha_publicacion').value;

    const body = {
      titulo: document.getElementById('lec_titulo').value.trim(),
      autor: document.getElementById('lec_autor').value.trim(),
      descripcion: document.getElementById('lec_descripcion').value.trim(),
      genero: document.getElementById('lec_genero').value,
      paginas: document.getElementById('lec_paginas').value ? parseInt(document.getElementById('lec_paginas').value) : null
    };
    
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

    if (!body.titulo || !body.autor || !body.descripcion || !body.genero) {
      return showMessage('❌ Todos los campos son requeridos excepto páginas', true);
    }

    const method = editingId ? 'PUT' : 'POST';
    const url = editingId ? `/lecturas/${editingId}` : `/lecturas`;

    try {
      await fetchAuth(url, { method, body: JSON.stringify(body), headers: { 'Content-Type': 'application/json' } });
      showMessage(editingId ? '✅ Lectura actualizada' : '✅ Lectura creada', false);
      load();
      setTimeout(() => showForm(false), 1500);
    } catch (err) {
      console.error(err);
      showMessage('❌ Error al guardar lectura', true);
    }
  });

  // --- Inicializar ---
  load();
});
