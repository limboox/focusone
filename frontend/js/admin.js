document.addEventListener('DOMContentLoaded', () => {
    // --- Elementos del DOM ---
    const tablaUsuariosBody = document.querySelector('#tablaUsuarios tbody');
    const userPanel = document.getElementById('userPanel');
    const panelTitle = document.getElementById('panelTitle');
    const btnAddUser = document.getElementById('btnAddUser');
    const btnSaveUser = document.getElementById('btnSaveUser');
    const btnCancelUser = document.getElementById('btnCancelUser');
    const msgPanel = document.getElementById('msgPanel');

    // Inputs del formulario
    const inputNombre = document.getElementById('uNombre');
    const inputCorreo = document.getElementById('uCorreo');
    const inputClave = document.getElementById('uClave');
    const selectRol = document.getElementById('uRol');

    // Protección de acceso: solo admin
    const currentUser = getUser();
    if (!currentUser || currentUser.rol !== 'admin') {
        window.location.href = 'dashboard.html';
        return;
    }
    document.getElementById('btnLogout')?.addEventListener('click', logoutClient);

    // Tabs del panel admin
    const tabs = document.querySelectorAll('#adminTabs .nav-link');
    const panels = document.querySelectorAll('.panel-section, .admin-panel');
    const loadedPanels = new Set();

    function setActiveTab(targetSel) {
        tabs.forEach(t => t.classList.toggle('active', t.dataset.target === targetSel));
    }
    function showPanel(targetSel) {
        panels.forEach(p => p.style.display = ('#' + p.id === targetSel ? 'block' : 'none'));
        // Lazy load por panel
        if (!loadedPanels.has(targetSel)) {
            if (targetSel === '#panelUsers') { try { cargarUsuarios(); } catch (e) { console.error(e); } }
            if (targetSel === '#panelFrases' && typeof window.loadFrasesAdmin === 'function') window.loadFrasesAdmin();
            if (targetSel === '#panelLecturas' && typeof window.loadLecturasAdmin === 'function') window.loadLecturasAdmin();
            if (targetSel === '#panelRutinas' && typeof window.loadRutinasAdmin === 'function') window.loadRutinasAdmin();
            if (targetSel === '#panelRecetas' && typeof window.loadRecetasAdmin === 'function') window.loadRecetasAdmin();
            loadedPanels.add(targetSel);
        }
    }
    tabs.forEach(a => a.addEventListener('click', (e) => {
        e.preventDefault();
        const target = a.dataset.target;
        setActiveTab(target);
        showPanel(target);
    }));

    let editingUserId = null; // Variable para saber si estamos editando o creando
    const API_USERS = '/users';

    // --- Funciones de Renderizado ---
    const renderFilaUsuario = (usuario) => `
        <tr data-id="${usuario.id}">
            <td>${usuario.id}</td>
            <td>${escapeHtml(usuario.nombre)}</td>
            <td>${escapeHtml(usuario.correo)}</td>
            <td>${escapeHtml(usuario.rol)}</td>
            <td>${new Date(usuario.creado_en).toLocaleDateString()}</td>
            <td>
                <button class="btn btn-sm btn-primary btn-edit" data-id="${usuario.id}">Editar</button>
                <button class="btn btn-sm btn-danger btn-delete" data-id="${usuario.id}">Eliminar</button>
            </td>
        </tr>
    `;

    // --- Lógica de Datos (CRUD) ---
    async function cargarUsuarios() {
        const tbody = document.querySelector('#tablaUsuarios tbody');
        if (!tbody) return;
        tbody.innerHTML = '<tr><td colspan="6" class="text-center">Cargando usuarios...</td></tr>';
        try {
            const usuarios = await fetchAuth(API_USERS);
            if (usuarios.length === 0) {
                tbody.innerHTML = '<tr><td colspan="6" class="text-center">No se encontraron usuarios.</td></tr>';
            } else {
                tbody.innerHTML = usuarios.map(renderFilaUsuario).join('');
            }
        } catch (error) {
            const errorMsg = error.body?.error || 'Error al cargar usuarios.';
            tbody.innerHTML = `<tr><td colspan="6" class="text-center text-danger">${errorMsg}</td></tr>`;
            if (error.status === 403) { // Si el error es de permisos, lo indicamos
                document.querySelector('.text-muted').textContent = 'No tienes permisos para ver este panel.';
            }
        }
    }

    // --- Funciones del Formulario ---
    function showUserPanel(isEditing = false, user = {}) {
        editingUserId = isEditing ? user.id : null;
        panelTitle.textContent = isEditing ? `Editando a ${user.nombre}` : 'Agregar Usuario';
        
        inputNombre.value = user.nombre || '';
        inputCorreo.value = user.correo || '';
        selectRol.value = user.rol || 'usuario';
        inputClave.value = ''; // Siempre limpiar la clave
        inputClave.placeholder = isEditing ? 'Dejar vacío para no cambiar' : 'Contraseña';

        msgPanel.textContent = '';
        userPanel.style.display = 'block';
    }

    function hideUserPanel() {
        userPanel.style.display = 'none';
        editingUserId = null;
    }

    // --- Event Listeners ---
    btnAddUser.addEventListener('click', () => showUserPanel(false));
    btnCancelUser.addEventListener('click', hideUserPanel);

    btnSaveUser.addEventListener('click', async () => {
        const body = {
            nombre: inputNombre.value.trim(),
            correo: inputCorreo.value.trim(),
            rol: selectRol.value,
        };
        const clave = inputClave.value;
        if (clave) body.clave = clave; // Solo añadir la clave si no está vacía

        if (!body.nombre || !body.correo) {
            msgPanel.textContent = 'Nombre y correo son obligatorios.';
            return;
        }

        try {
            let url = API_USERS;
            let method = 'POST';

            if (editingUserId) {
                url = `${API_USERS}/${editingUserId}`;
                method = 'PUT';
            }

            await fetchAuth(url, { method, body: JSON.stringify(body) });
            hideUserPanel();
            await cargarUsuarios();
        } catch (error) {
            msgPanel.textContent = error.body?.error || 'Error al guardar el usuario.';
        }
    });

    (document.querySelector('#tablaUsuarios tbody'))?.addEventListener('click', async (e) => {
        const target = e.target;
        const id = target.dataset.id;

        // Botón Eliminar
        if (target.classList.contains('btn-delete')) {
            if (confirm(`¿Estás seguro de que quieres eliminar al usuario con ID ${id}?`)) {
                try {
                    await fetchAuth(`${API_USERS}/${id}`, { method: 'DELETE' });
                    await cargarUsuarios();
                } catch (error) {
                    alert(error.body?.error || 'No se pudo eliminar el usuario.');
                }
            }
        }

        // Botón Editar
        if (target.classList.contains('btn-edit')) {
            // Buscamos los datos del usuario en la fila de la tabla para no hacer otra llamada a la API
            const row = target.closest('tr');
            const user = {
                id: id,
                nombre: row.cells[1].textContent,
                correo: row.cells[2].textContent,
                rol: row.cells[3].textContent,
            };
            showUserPanel(true, user);
        }
    });

    // --- Inicialización ---
    setActiveTab('#panelUsers');
    showPanel('#panelUsers');
});