// frontend/js/frases.js
// fetchAuth ya incluye apiBase automáticamente
let todasLasFrases = [];
let categoriaActual = 'todas';

// Cargar frases publicadas
async function cargarFrases() {
    try {
        const response = await fetchAuth('/frases/publicadas');
        console.log('Frases cargadas:', response);
        todasLasFrases = response;
        renderizarFrases();
        cargarNuevaFrase(); // Cargar la última frase nueva
    } catch (error) {
        console.error('Error al cargar frases:', error);
        document.getElementById('frasesContainer').innerHTML = `
            <div class="col-12 text-center text-white">
                <p>Error al cargar las frases: ${error.message || 'Error desconocido'}</p>
            </div>
        `;
    }
}

// Cargar la última frase nueva publicada
async function cargarNuevaFrase() {
    try {
        const frase = await fetchAuth('/frases/nueva');
        if (frase) {
            document.getElementById('nuevaFraseTexto').textContent = `"${frase.texto}"`;
            document.getElementById('nuevaFraseAutor').textContent = `— ${frase.autor || 'Anónimo'}`;
        } else {
            document.getElementById('nuevaFraseTexto').textContent = 'No hay frases disponibles';
            document.getElementById('nuevaFraseAutor').textContent = '';
        }
    } catch (error) {
        console.error('Error al cargar nueva frase:', error);
        document.getElementById('nuevaFraseTexto').textContent = 'Error al cargar frase';
        document.getElementById('nuevaFraseAutor').textContent = '';
    }
}

// Renderizar grid de frases
function renderizarFrases() {
    const container = document.getElementById('frasesContainer');
    
    // Filtrar por categoría
    const frasesFiltradas = categoriaActual === 'todas' 
        ? todasLasFrases 
        : todasLasFrases.filter(f => f.categoria && f.categoria.toLowerCase() === categoriaActual);

    if (frasesFiltradas.length === 0) {
        container.innerHTML = `
            <div class="col-12 text-center text-white">
                <p>No hay frases en esta categoría</p>
            </div>
        `;
        return;
    }

    container.innerHTML = frasesFiltradas.map(frase => `
        <div class="frase-card">
            <div class="frase-texto">${escapeHtml(frase.texto)}</div>
            <div class="frase-autor">— ${escapeHtml(frase.autor || 'Anónimo')}</div>
            ${frase.categoria ? `<span class="frase-categoria">${escapeHtml(frase.categoria)}</span>` : ''}
        </div>
    `).join('');
}

// Filtrar por categoría
function filtrarPorCategoria(categoria) {
    categoriaActual = categoria;
    
    // Actualizar botones activos
    document.querySelectorAll('.categoria-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    renderizarFrases();
}

// Inicializar
document.addEventListener('DOMContentLoaded', () => {
    cargarFrases();
});
