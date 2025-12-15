// frontend/js/recetas.js - Vista de usuario con diseño moderno y carrusel
let recetasData = [];
let categoriaActual = 'todas';
let carruselIndex = 0;

// Categorías del carrusel
const categorias = [
    { nombre: 'desayuno', icono: '🌅', titulo: 'Desayuno' },
    { nombre: 'almuerzo', icono: '🍽️', titulo: 'Almuerzo' },
    { nombre: 'cena', icono: '🌙', titulo: 'Cena' },
    { nombre: 'snack', icono: '🍎', titulo: 'Snack' },
    { nombre: 'postre', icono: '🍰', titulo: 'Postre' }
];

// Iconos por categoría
const categoriaIconos = {
    'desayuno': '🌅',
    'almuerzo': '🍽️',
    'cena': '🌙',
    'snack': '🍎',
    'postre': '🍰',
    'bebida': '🥤'
};

// Imágenes placeholder por categoría
const categoriaBg = {
    'desayuno': '🥐',
    'almuerzo': '🍲',
    'cena': '🍝',
    'snack': '🥗',
    'postre': '🧁',
    'bebida': '🍹'
};

document.addEventListener('DOMContentLoaded', () => {
    cargarRecetas();
    cargarCarruselRecetas();
});

async function cargarRecetas() {
    try {
        const data = await fetchAuth('/recetas/publicadas');
        recetasData = Array.isArray(data) ? data : [];
        renderizarRecetas();
    } catch (error) {
        console.error('Error cargando recetas:', error);
        document.getElementById('recetasGrid').innerHTML = `
            <div class="col-12 text-center text-white">
                <p>Error al cargar las recetas. Por favor, intenta de nuevo.</p>
            </div>
        `;
    }
}

async function cargarCarruselRecetas() {
    const container = document.getElementById('carruselRecetas');
    container.innerHTML = '';
    
    for (const cat of categorias) {
        try {
            const receta = await fetchAuth(`/recetas/nueva/${cat.nombre}`);
            
            const card = document.createElement('div');
            card.className = 'receta-dia-card';
            card.innerHTML = `
                <span class="categoria-icon">${cat.icono}</span>
                <h5>${cat.titulo}</h5>
                <div class="titulo-receta">${escapeHtml(receta.titulo || 'Sin receta')}</div>
                <div class="descripcion-receta">${escapeHtml(receta.descripcion || 'No disponible')}</div>
                ${receta.calorias ? `<div class="calorias">📊 ${receta.calorias} kcal</div>` : ''}
            `;
            container.appendChild(card);
        } catch (error) {
            // Si no hay receta en esta categoría, mostrar placeholder
            const card = document.createElement('div');
            card.className = 'receta-dia-card';
            card.style.opacity = '0.6';
            card.innerHTML = `
                <span class="categoria-icon">${cat.icono}</span>
                <h5>${cat.titulo}</h5>
                <div class="titulo-receta">No disponible</div>
                <div class="descripcion-receta">Aún no hay recetas en esta categoría</div>
            `;
            container.appendChild(card);
        }
    }
}

function moverCarrusel(direccion) {
    const container = document.getElementById('carruselRecetas');
    const cardWidth = 280 + 24; // ancho card + gap
    carruselIndex += direccion;
    
    // Limitar índice
    const maxIndex = Math.max(0, categorias.length - 3);
    carruselIndex = Math.max(0, Math.min(carruselIndex, maxIndex));
    
    container.scrollLeft = carruselIndex * cardWidth;
}

function renderizarRecetas() {
    const grid = document.getElementById('recetasGrid');
    
    if (!recetasData || recetasData.length === 0) {
        grid.innerHTML = `
            <div class="col-12 text-center text-white">
                <i class="bi bi-inbox" style="font-size: 4rem; opacity: 0.5;"></i>
                <p class="mt-3">No hay recetas disponibles aún</p>
            </div>
        `;
        return;
    }
    
    // Filtrar recetas
    let recetasFiltradas = categoriaActual === 'todas' 
        ? recetasData 
        : recetasData.filter(r => r.categoria?.toLowerCase() === categoriaActual.toLowerCase());
    
    if (recetasFiltradas.length === 0) {
        grid.innerHTML = `
            <div class="col-12 text-center text-white">
                <i class="bi bi-search" style="font-size: 3rem; opacity: 0.5;"></i>
                <p class="mt-3">No hay recetas en esta categoría</p>
            </div>
        `;
        return;
    }
    
    grid.innerHTML = recetasFiltradas.map(receta => {
        const icono = categoriaBg[receta.categoria?.toLowerCase()] || '🍽️';
        const categoria = receta.categoria || 'General';
        
        return `
            <div class="receta-card">
                <div class="receta-imagen">${icono}</div>
                <span class="categoria-badge">${escapeHtml(categoria)}</span>
                <div class="receta-contenido">
                    <h4>${escapeHtml(receta.titulo)}</h4>
                    <p>${escapeHtml(receta.descripcion || 'Sin descripción')}</p>
                    ${receta.ingredientes ? `
                        <div class="receta-ingredientes">
                            <strong>Ingredientes:</strong> ${escapeHtml(receta.ingredientes)}
                        </div>
                    ` : ''}
                    <div class="receta-footer">
                        <small><i class="bi bi-clock"></i> ${escapeHtml(categoria)}</small>
                        ${receta.calorias ? `<span class="calorias-badge">📊 ${receta.calorias} kcal</span>` : ''}
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function filtrarPorCategoria(categoria) {
    categoriaActual = categoria;
    
    // Actualizar botones activos
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.categoria === categoria);
    });
    
    renderizarRecetas();
}
