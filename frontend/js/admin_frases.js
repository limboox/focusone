// frontend/js/admin_frases.js
document.addEventListener('DOMContentLoaded', () => {
  const tablaBody = document.querySelector('#tablaFrasesAdmin tbody');
  const btnAdd = document.getElementById('btnAddFrase');
  const formCard = document.getElementById('fraseFormCard');
  const form = document.getElementById('formFraseAdmin');
  const msg = document.getElementById('fraseMsg');
  const btnCancel = document.getElementById('btnCancelFrase');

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
      document.getElementById('formTitleFrase').textContent = 'Agregar frase';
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
    const tr = document.createElement('tr');
    tr.dataset.fraseId = r.id;
    
    // Determinar estado de publicación
    let estadoBadge = '';
    let fechaTexto = '';
    
    if (r.fecha_publicacion) {
      const fechaPub = new Date(r.fecha_publicacion);
      const ahora = new Date();
      
      if (fechaPub > ahora) {
        estadoBadge = '<span class="badge bg-warning text-dark">⏰ Programada</span>';
        fechaTexto = fechaPub.toLocaleString('es-ES');
      } else {
        estadoBadge = '<span class="badge bg-success">✅ Publicada</span>';
        fechaTexto = fechaPub.toLocaleString('es-ES');
      }
    } else {
      estadoBadge = '<span class="badge bg-success">✅ Publicada</span>';
      fechaTexto = 'Inmediata';
    }
    
    tr.innerHTML = `
      <td>${r.id}</td>
      <td style="max-width: 300px; overflow: hidden; text-overflow: ellipsis;">${escapeHtml(r.texto)}</td>
      <td>${escapeHtml(r.autor || '—')}</td>
      <td><span class="badge bg-secondary">${escapeHtml(r.categoria || 'General')}</span></td>
      <td style="font-size: 12px;">${fechaTexto}</td>
      <td>${estadoBadge}</td>
      <td>
        <button class="btn btn-sm btn-primary me-1" data-id="${r.id}" data-act="edit" title="Editar">
          <i class="bi bi-pencil"></i>
        </button>
        <button class="btn btn-sm btn-danger" data-id="${r.id}" data-act="del" title="Eliminar">
          <i class="bi bi-trash"></i>
        </button>
      </td>
    `;
    return tr;
  };

  const renderTable = (rows) => {
    tablaBody.innerHTML = '';
    if (!rows || rows.length === 0) {
      tablaBody.innerHTML = '<tr><td colspan="7" class="text-center">No hay frases</td></tr>';
      return;
    }
    rows.forEach(r => tablaBody.appendChild(renderRow(r)));
  };

  // -----------------------------
  // Fetch lecturas
  // -----------------------------
  async function load() {
    try {
      const rows = await fetchAuth('/frases', { method: 'GET' });
      renderTable(rows);
    } catch (err) {
      console.error('Error cargando frases:', err);
      tablaBody.innerHTML = '<tr><td colspan="6" class="text-danger">Error cargando frases</td></tr>';
    }
  }

  const handleEdit = async (id) => {
    try {
      const item = await fetchAuth(`/frases/${id}`, { method: 'GET' });
      if (!item) return alert('Frase no encontrada');

      editingId = id;
      document.getElementById('f_texto').value = item.texto;
      document.getElementById('f_autor').value = item.autor || '';
      document.getElementById('f_categoria').value = item.categoria || '';
      
      // Formatear fecha para datetime-local
      if (item.fecha_publicacion) {
        const fecha = new Date(item.fecha_publicacion);
        const offset = fecha.getTimezoneOffset();
        const fechaLocal = new Date(fecha.getTime() - (offset * 60 * 1000));
        document.getElementById('f_fecha_publicacion').value = fechaLocal.toISOString().slice(0, 16);
      } else {
        document.getElementById('f_fecha_publicacion').value = '';
      }

      document.getElementById('formTitleFrase').textContent = 'Editar frase';
      showForm(true);
    } catch (err) {
      alert('Error cargando frase para editar');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('¿Eliminar frase?')) return;

    try {
      await fetchAuth(`/frases/${id}`, { method: 'DELETE' });
      const row = tablaBody.querySelector(`tr[data-frase-id="${id}"]`);
      if (row) row.remove();
    } catch (err) {
      alert('Error al eliminar frase');
    }
  };

  // -----------------------------
  // Listeners
  // -----------------------------
  btnAdd.addEventListener('click', () => showForm(true));
  btnCancel.addEventListener('click', () => showForm(false));

  tablaBody.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;

    const id = btn.dataset.id;
    if (btn.dataset.act === 'edit') handleEdit(id);
    if (btn.dataset.act === 'del') handleDelete(id);
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const fechaInput = document.getElementById('f_fecha_publicacion').value;
    let fechaPublicacion = null;
    
    if (fechaInput) {
      // Convertir a formato MySQL datetime
      fechaPublicacion = new Date(fechaInput).toISOString().slice(0, 19).replace('T', ' ');
    }

    const body = {
      texto: document.getElementById('f_texto').value.trim(),
      autor: document.getElementById('f_autor').value.trim(),
      categoria: document.getElementById('f_categoria').value.trim(),
      fecha_publicacion: fechaPublicacion
    };

    if (!body.texto) {
      return showMessage('El texto de la frase es requerido');
    }

    const method = editingId ? 'PUT' : 'POST';
    const url = editingId ? `/frases/${editingId}` : '/frases';

    try {
      await fetchAuth(url, { method, body: JSON.stringify(body), headers: { 'Content-Type': 'application/json' } });
      showMessage(editingId ? '✅ Frase actualizada' : '✅ Frase creada', false);
      await load();
      setTimeout(() => showForm(false), 1000);
    } catch (err) {
      console.error(err);
      showMessage('❌ Error guardando frase');
    }
  });

  // -----------------------------
  // Inicializar tabla
  // -----------------------------
  load();
});
