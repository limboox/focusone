document.addEventListener('DOMContentLoaded', () => {

  const tablaBody = document.querySelector('#tablaRecetasAdmin tbody');
  const btnAdd = document.getElementById('btnAddReceta');

  const formCard = document.getElementById('recetaFormCard');
  const form = document.getElementById('formRecetaAdmin');
  const msg = document.getElementById('recetaMsg');
  const btnCancel = document.getElementById('btnCancelReceta');

  let editingId = null;

  // ===============================
  // FUNCIONES DE UI
  // ===============================
  const showForm = (show = true) => {
    formCard.style.display = show ? 'block' : 'none';
    if (!show) {
      form.reset();
      msg.textContent = '';
      editingId = null;
      document.getElementById('formTitleReceta').textContent = 'Agregar receta';
    }
  };

  const showMessage = (text, isError = true) => {
    msg.textContent = text;
    msg.style.color = isError ? 'red' : 'green';
  };

  // Seguridad XSS
  const escapeHtml = (txt) => {
    if (!txt) return '';
    return txt.replace(/[&<>"']/g, m => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[m]));
  };

  // ===============================
  // RENDERIZADO DE TABLA
  // ===============================
  const renderRow = (r) => {
    const tr = document.createElement('tr');
    tr.dataset.recetaId = r.id;

    const categoriaBadges = {
      'desayuno': 'primary',
      'almuerzo': 'success',
      'cena': 'dark',
      'snack': 'warning',
      'postre': 'danger',
      'bebida': 'info'
    };
    const badgeClass = categoriaBadges[r.categoria?.toLowerCase()] || 'secondary';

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

    tr.innerHTML = `
      <td>${r.id}</td>
      <td>${escapeHtml(r.titulo)}</td>
      <td><span class="badge bg-${badgeClass}">${escapeHtml(r.categoria || 'General')}</span></td>
      <td>${r.calorias ? r.calorias + ' kcal' : '—'}</td>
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

    if (!rows.length) {
      tablaBody.innerHTML = `
        <tr><td colspan="7" class="text-center">No hay recetas registradas</td></tr>
      `;
      return;
    }

    rows.forEach(r => tablaBody.appendChild(renderRow(r)));
  };

  // ===============================
  // CARGAR DATOS
  // ===============================
  async function load() {
    try {
      const data = await fetchAuth('/recetas', { method: 'GET' });
      renderTable(data);
    } catch (err) {
      console.error(err);
      tablaBody.innerHTML = `
        <tr><td colspan="7" class="text-danger">Error cargando recetas</td></tr>
      `;
    }
  }

  // ===============================
  // EDITAR
  // ===============================
  const handleEdit = async (id) => {
    try {
      const item = await fetchAuth(`/recetas/${id}`, { method: 'GET' });
      if (!item) return alert("Receta no encontrada");

      editingId = id;

      document.getElementById('rec_titulo').value = item.titulo || '';
      document.getElementById('rec_descripcion').value = item.descripcion || '';
      document.getElementById('rec_ingredientes').value = item.ingredientes || '';
      document.getElementById('rec_categoria').value = item.categoria || '';
      document.getElementById('rec_calorias').value = item.calorias || '';
      document.getElementById('rec_imagen').value = item.imagen || '';
      
      // Convertir fecha_publicacion de MySQL a datetime-local
      if (item.fecha_publicacion) {
        const fecha = new Date(item.fecha_publicacion);
        const año = fecha.getFullYear();
        const mes = String(fecha.getMonth() + 1).padStart(2, '0');
        const dia = String(fecha.getDate()).padStart(2, '0');
        const horas = String(fecha.getHours()).padStart(2, '0');
        const minutos = String(fecha.getMinutes()).padStart(2, '0');
        document.getElementById('rec_fecha_publicacion').value = `${año}-${mes}-${dia}T${horas}:${minutos}`;
      } else {
        document.getElementById('rec_fecha_publicacion').value = '';
      }
      
      document.getElementById('formTitleReceta').textContent = 'Editar receta';

      showForm(true);

    } catch (err) {
      console.error(err);
      alert("Error cargando receta para edición");
    }
  };

  // ===============================
  // ELIMINAR
  // ===============================
  const handleDelete = async (id) => {
    if (!confirm("¿Eliminar receta?")) return;

    try {
      await fetchAuth(`/recetas/${id}`, { method: 'DELETE' });

      const row = tablaBody.querySelector(`tr[data-receta-id="${id}"]`);
      if (row) row.remove();

    } catch (err) {
      console.error(err);
      alert("Error eliminando receta");
    }
  };

  // ===============================
  // EVENTOS
  // ===============================
  btnAdd.addEventListener('click', () => showForm(true));
  btnCancel.addEventListener('click', () => showForm(false));

  tablaBody.addEventListener('click', (e) => {
    const btn = e.target.closest('button'); 
    if (!btn) return;

    const id = btn.dataset.id;
    const act = btn.dataset.act;

    if (act === 'edit') handleEdit(id);
    if (act === 'del') handleDelete(id);
  });
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const fechaInput = document.getElementById('rec_fecha_publicacion').value;
    
    const body = {
      titulo: document.getElementById('rec_titulo').value.trim(),
      descripcion: document.getElementById('rec_descripcion').value.trim(),
      ingredientes: document.getElementById('rec_ingredientes').value.trim(),
      categoria: document.getElementById('rec_categoria').value,
      calorias: document.getElementById('rec_calorias').value ? parseInt(document.getElementById('rec_calorias').value) : null,
      imagen: document.getElementById('rec_imagen').value.trim(),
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

    if (!body.titulo || !body.descripcion || !body.categoria) {
      return showMessage('Título, descripción y categoría son requeridos', true);
    }

    const method = editingId ? 'PUT' : 'POST';
    const url = editingId ? `/recetas/${editingId}` : `/recetas`;

    try {
      await fetchAuth(url, { method, body: JSON.stringify(body), headers: { 'Content-Type': 'application/json' } });
      showMessage(editingId ? "✅ Receta actualizada" : "✅ Receta creada", false);

      await load();
      setTimeout(() => showForm(false), 1500);

    } catch (err) {
      console.error(err);
      const errorMsg = err.body?.error || "Error guardando receta";
      showMessage('❌ ' + errorMsg, true);
    }
  });

  // ===============================
  // INICIALIZAR
  // ===============================
  load();
});
