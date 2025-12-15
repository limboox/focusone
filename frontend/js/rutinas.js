// frontend/js/rutinas.js - Vista de usuario con diseño moderno
let rutinasData = [];

// Iconos por tipo de rutina
const tipoIconos = {
    'cardio': '🏃',
    'fuerza': '💪',
    'flexibilidad': '🧘',
    'hiit': '⚡',
    'yoga': '🧘‍♀️',
    'pilates': '🤸'
};

document.addEventListener('DOMContentLoaded', () => {
    cargarRutinas();
});

async function cargarRutinas() {
    try {
        const data = await fetchAuth('/rutinas/publicadas');
        rutinasData = Array.isArray(data) ? data : [];
        renderizarRutinas();
        cargarNuevaRutina();
    } catch (error) {
        console.error('Error cargando rutinas:', error);
        document.getElementById('rutinasGrid').innerHTML = `
            <div class="col-12 text-center text-white">
                <p>Error al cargar las rutinas. Por favor, intenta de nuevo.</p>
            </div>
        `;
    }
}

async function cargarNuevaRutina() {
    try {
        const rutina = await fetchAuth('/rutinas/nueva');
        if (rutina) {
            const icono = tipoIconos[rutina.tipo?.toLowerCase()] || '🏋️';
            let contenidoHTML = `
                <strong>${icono} ${escapeHtml(rutina.titulo)}</strong><br>
                ${escapeHtml(rutina.descripcion || 'Sin descripción')}
            `;
            
            // Añadir imagen/GIF si existe
            if (rutina.imagen_url) {
                contenidoHTML = `
                    <div class="text-center mb-3">
                        <img src="${escapeHtml(rutina.imagen_url)}" 
                             alt="${escapeHtml(rutina.titulo)}" 
                             class="img-fluid rounded" 
                             style="max-height: 250px; object-fit: cover; border: 2px solid rgba(255,255,255,0.3);">
                    </div>
                    <strong>${icono} ${escapeHtml(rutina.titulo)}</strong><br>
                    ${escapeHtml(rutina.descripcion || 'Sin descripción')}
                `;
            }
            
            document.getElementById('rutina-dia-descripcion').innerHTML = contenidoHTML;
        } else {
            document.getElementById('rutina-dia-descripcion').textContent = 'No hay rutinas disponibles';
        }
    } catch (error) {
        console.error('Error cargando nueva rutina:', error);
        document.getElementById('rutina-dia-descripcion').textContent = 'Error al cargar rutina';
    }
}

function mostrarTodas() {
    renderizarRutinas();
}

function renderizarRutinas() {
    const grid = document.getElementById('rutinasGrid');
    
    if (!rutinasData || rutinasData.length === 0) {
        grid.innerHTML = `
            <div class="col-12 text-center text-white">
                <i class="bi bi-inbox" style="font-size: 4rem; opacity: 0.5;"></i>
                <p class="mt-3">No hay rutinas disponibles aún</p>
            </div>
        `;
        return;
    }
    
    grid.innerHTML = rutinasData.map(rutina => {
        const icono = tipoIconos[rutina.tipo?.toLowerCase()] || '🏋️';
        const nivel = rutina.nivel?.toLowerCase() || 'principiante';
        const nivelClass = `nivel-${nivel}`;
        
        // Añadir imagen si existe
        let imagenHTML = '';
        if (rutina.imagen_url) {
            imagenHTML = `
                <div class="text-center mb-2">
                    <img src="${escapeHtml(rutina.imagen_url)}" 
                         alt="${escapeHtml(rutina.titulo)}" 
                         class="img-fluid rounded" 
                         style="max-height: 150px; width: 100%; object-fit: cover; border: 2px solid rgba(255,255,255,0.2);">
                </div>
            `;
        }
        
        return `
            <div class="rutina-card">
                <span class="nivel-badge ${nivelClass}">${escapeHtml(nivel)}</span>
                <span class="tipo-icon">${icono}</span>
                ${imagenHTML}
                <h4>${escapeHtml(rutina.titulo)}</h4>
                <p>${escapeHtml(rutina.descripcion || 'Sin descripción')}</p>
                <div class="rutina-footer">
                    <small><i class="bi bi-tag"></i> ${escapeHtml(rutina.tipo || 'General')}</small>
                </div>
            </div>
        `;
    }).join('');
}
