// frontend/js/lecturas.js - Vista de usuario con sistema de programación
let lecturasData = [];

// Iconos por género
const generoIconos = {
    'desarrollo personal': '📈',
    'negocios': '💼',
    'ficcion': '📖',
    'biografia': '👤',
    'ciencia': '🔬',
    'autoayuda': '🌟',
    'historia': '📜'
};

document.addEventListener('DOMContentLoaded', () => {
    cargarLecturas();
    cargarNuevaLectura();
});

async function cargarLecturas() {
    try {
        const data = await fetchAuth('/lecturas/publicadas');
        lecturasData = Array.isArray(data) ? data : [];
        renderizarLecturas();
    } catch (error) {
        console.error('Error cargando lecturas:', error);
        document.getElementById('lecturasGrid').innerHTML = `
            <div class="col-12 text-center text-white">
                <p>Error al cargar las lecturas. Por favor, intenta de nuevo.</p>
            </div>
        `;
    }
}

async function cargarNuevaLectura() {
    try {
        const lectura = await fetchAuth('/lecturas/nueva');
        if (lectura) {
            const icono = generoIconos[lectura.genero?.toLowerCase()] || '📚';
            document.getElementById('lectura-dia-descripcion').innerHTML = `
                <strong>${icono} ${escapeHtml(lectura.titulo)}</strong><br>
                <em>por ${escapeHtml(lectura.autor || 'Autor desconocido')}</em><br>
                ${escapeHtml(lectura.descripcion || 'Sin descripción')}
            `;
        } else {
            document.getElementById('lectura-dia-descripcion').textContent = 'No hay lecturas disponibles';
        }
    } catch (error) {
        console.error('Error cargando nueva lectura:', error);
        document.getElementById('lectura-dia-descripcion').textContent = 'Error al cargar lectura';
    }
}

function mostrarTodas() {
    renderizarLecturas();
}

function renderizarLecturas() {
    const grid = document.getElementById('lecturasGrid');
    
    if (!lecturasData || lecturasData.length === 0) {
        grid.innerHTML = `
            <div class="col-12 text-center text-white">
                <i class="bi bi-inbox" style="font-size: 4rem; opacity: 0.5;"></i>
                <p class="mt-3">No hay lecturas disponibles aún</p>
            </div>
        `;
        return;
    }
    
    grid.innerHTML = lecturasData.map(lectura => {
        const icono = generoIconos[lectura.genero?.toLowerCase()] || '📚';
        const genero = lectura.genero || 'General';
        const generoClass = `genero-${genero.toLowerCase().replace(' ', '-')}`;
        
        return `
            <div class="lectura-card">
                <span class="genero-badge ${generoClass}">${escapeHtml(genero)}</span>
                <span class="libro-icon">${icono}</span>
                <h4>${escapeHtml(lectura.titulo)}</h4>
                <div class="autor">por ${escapeHtml(lectura.autor || 'Autor desconocido')}</div>
                <p>${escapeHtml(lectura.descripcion || 'Sin descripción')}</p>
                <div class="lectura-footer">
                    <small><i class="bi bi-bookmark"></i> ${escapeHtml(genero)}</small>
                    ${lectura.paginas ? `<span class="paginas-badge">📄 ${lectura.paginas} págs</span>` : ''}
                </div>
            </div>
        `;
    }).join('');
}
    
    renderizarLecturas();

