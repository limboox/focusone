// Métodos de ahorro
const metodos = [
    {
        id: '50-30-20',
        icono: '📊',
        titulo: '50/30/20',
        badge: 'Más Popular',
        descripcion: 'Regla simple y efectiva: divide tu ingreso en tres categorías para mantener un balance saludable entre necesidades, deseos y ahorros.',
        comoFunciona: '<strong>50%</strong> Necesidades (vivienda, comida, servicios)<br><strong>30%</strong> Gustos personales (entretenimiento, hobbies)<br><strong>20%</strong> Ahorros e inversiones',
        idealPara: 'Personas que buscan simplicidad y quieren empezar a ahorrar sin complicaciones.',
        categorias: [
            { nombre: 'Necesidades', porcentaje: 50, clase: 'necesidades' },
            { nombre: 'Gustos', porcentaje: 30, clase: 'gustos' },
            { nombre: 'Ahorros', porcentaje: 20, clase: 'ahorro' }
        ]
    },
    {
        id: '80-20',
        icono: '💰',
        titulo: '80/20',
        badge: 'Simplificado',
        descripcion: 'El método más simple de todos. Aparta el 20% para ahorro automáticamente y vive con el resto sin complicarte la vida.',
        comoFunciona: '<strong>20%</strong> Ahorro automático (apenas recibes tu ingreso)<br><strong>80%</strong> Gastos totales (todos tus gastos incluidos)',
        idealPara: 'Principiantes que quieren empezar a ahorrar sin hacer presupuestos detallados.',
        categorias: [
            { nombre: 'Gastos Totales', porcentaje: 80, clase: 'gastos' },
            { nombre: 'Ahorros', porcentaje: 20, clase: 'ahorro' }
        ]
    },
    {
        id: 'kakebo',
        icono: '📖',
        titulo: 'Kakebo',
        badge: 'Método Japonés',
        descripcion: 'Sistema de ahorro japonés tradicional que te ayuda a ser consciente de cada gasto, reflexionando sobre tus hábitos financieros.',
        comoFunciona: '<strong>Sobrevivencia:</strong> Comida, transporte, vivienda<br><strong>Opcional:</strong> Salidas, restaurantes<br><strong>Cultura:</strong> Libros, cursos<br><strong>Extras:</strong> Imprevistos',
        idealPara: 'Personas reflexivas que quieren entender profundamente sus patrones de gasto.',
        categorias: [
            { nombre: 'Sobrevivencia', porcentaje: 50, clase: 'necesidades' },
            { nombre: 'Cultura', porcentaje: 15, clase: 'gustos' },
            { nombre: 'Opcional', porcentaje: 20, clase: 'gastos' },
            { nombre: 'Extras', porcentaje: 15, clase: 'ahorro' }
        ]
    },
    {
        id: 'sobres',
        icono: '✉️',
        titulo: 'Método Sobres',
        badge: 'Tradicional',
        descripcion: 'Sistema físico donde asignas efectivo en sobres para cada categoría. Cuando se acaba el dinero del sobre, no puedes gastar más en esa categoría.',
        comoFunciona: 'Crea sobres físicos o digitales por categoría (comida, transporte, entretenimiento). Asigna presupuesto fijo a cada uno y respétalo.',
        idealPara: 'Personas que gastan de más con tarjeta y necesitan límites visuales y tangibles.',
        categorias: [
            { nombre: 'Alimentación', porcentaje: 30, clase: 'necesidades' },
            { nombre: 'Transporte', porcentaje: 15, clase: 'necesidades' },
            { nombre: 'Entretenimiento', porcentaje: 15, clase: 'gustos' },
            { nombre: 'Servicios', porcentaje: 20, clase: 'gastos' },
            { nombre: 'Ahorros', porcentaje: 20, clase: 'ahorro' }
        ]
    },
    {
        id: '52-semanas',
        icono: '📅',
        titulo: 'Desafío 52 Semanas',
        badge: 'Reto Anual',
        descripcion: 'Ahorra de forma incremental durante un año. Semana 1: $1, Semana 2: $2... Semana 52: $52. Total anual: $1,378.',
        comoFunciona: 'Cada semana aumentas $1 tu ahorro. Puedes hacerlo al revés (empezar con $52) o aleatorio. Al final del año habrás ahorrado automáticamente.',
        idealPara: 'Personas que necesitan motivación gamificada y les gustan los retos progresivos.',
        categorias: [
            { nombre: 'Semana 1-13', porcentaje: 10, clase: 'ahorro' },
            { nombre: 'Semana 14-26', porcentaje: 20, clase: 'ahorro' },
            { nombre: 'Semana 27-39', porcentaje: 30, clase: 'ahorro' },
            { nombre: 'Semana 40-52', porcentaje: 40, clase: 'ahorro' }
        ]
    },
    {
        id: 'hormiga',
        icono: '🐜',
        titulo: 'Ahorro Hormiga',
        badge: 'Pequeños Gastos',
        descripcion: 'Identifica y elimina gastos pequeños innecesarios que se acumulan. Un café diario de $3 = $90 al mes = $1,080 al año.',
        comoFunciona: 'Registra todos los gastos pequeños por 1 mes. Identifica patrones (café, snacks, apps). Elimina o reduce los innecesarios y ahorra esa diferencia.',
        idealPara: 'Personas que tienen ingresos estables pero no entienden por qué no les alcanza el dinero.',
        categorias: [
            { nombre: 'Café/Bebidas', porcentaje: 30, clase: 'gastos' },
            { nombre: 'Snacks/Comida', porcentaje: 25, clase: 'gastos' },
            { nombre: 'Suscripciones', porcentaje: 20, clase: 'gastos' },
            { nombre: 'Otros Micro-gastos', porcentaje: 25, clase: 'gastos' }
        ]
    }
];

// Cargar métodos al iniciar
document.addEventListener('DOMContentLoaded', function() {
    cargarMetodos();
});

function cargarMetodos() {
    const grid = document.getElementById('metodosGrid');
    grid.innerHTML = '';
    
    metodos.forEach(metodo => {
        const card = document.createElement('div');
        card.className = 'metodo-card';
        card.onclick = () => seleccionarMetodo(metodo.id);
        
        card.innerHTML = `
            <span class="metodo-icono">${metodo.icono}</span>
            <div class="text-center">
                <span class="metodo-badge">${metodo.badge}</span>
            </div>
            <h4 class="metodo-titulo">${metodo.titulo}</h4>
            <p class="metodo-descripcion">${metodo.descripcion}</p>
            <div class="metodo-como">
                <h6><i class="bi bi-lightbulb"></i> ¿Cómo funciona?</h6>
                <p class="mb-0" style="font-size: 0.9rem;">${metodo.comoFunciona}</p>
            </div>
            <p class="metodo-para"><i class="bi bi-person-check"></i> ${metodo.idealPara}</p>
        `;
        
        grid.appendChild(card);
    });
}

function seleccionarMetodo(idMetodo) {
    // Actualizar select
    document.getElementById('metodoSeleccionado').value = idMetodo;
    
    // Actualizar cards visuales
    document.querySelectorAll('.metodo-card').forEach(card => {
        card.classList.remove('active');
    });
    event.currentTarget.classList.add('active');
    
    // Scroll a calculadora
    document.querySelector('.calculadora-card').scrollIntoView({ behavior: 'smooth', block: 'center' });
    
    // Si hay ingreso, recalcular
    const ingreso = parseFloat(document.getElementById('ingresoMensual').value);
    if (ingreso > 0) {
        calcularAhorro();
    }
}

function calcularAhorro() {
    const ingreso = parseFloat(document.getElementById('ingresoMensual').value);
    const metodoId = document.getElementById('metodoSeleccionado').value;
    const periodicidad = document.getElementById('periodicidad').value;
    
    if (!ingreso || ingreso <= 0) {
        alert('⚠️ Por favor ingresa un monto válido');
        return;
    }
    
    const metodo = metodos.find(m => m.id === metodoId);
    if (!metodo) return;
    
    // Calcular monto según periodicidad
    let montoBase = ingreso;
    let textoPeriodo = 'Distribución Mensual';
    
    if (periodicidad === 'quincenal') {
        montoBase = ingreso / 2;
        textoPeriodo = 'Distribución Quincenal';
    } else if (periodicidad === 'semanal') {
        montoBase = ingreso / 4;
        textoPeriodo = 'Distribución Semanal';
    }
    
    // Mostrar resultado
    const resultadoDiv = document.getElementById('resultadoCalculo');
    const periodoTexto = document.getElementById('periodoTexto');
    const itemsDiv = document.getElementById('resultadoItems');
    
    periodoTexto.textContent = textoPeriodo;
    itemsDiv.innerHTML = '';
    
    metodo.categorias.forEach(cat => {
        const monto = (montoBase * cat.porcentaje / 100).toFixed(2);
        const item = document.createElement('div');
        item.className = `resultado-item ${cat.clase}`;
        item.innerHTML = `
            <div>
                <span class="resultado-label">${cat.nombre}</span>
                <small class="d-block text-muted">${cat.porcentaje}%</small>
            </div>
            <span class="resultado-monto">$${monto}</span>
        `;
        itemsDiv.appendChild(item);
    });
    
    resultadoDiv.style.display = 'block';
    
    // Scroll suave al resultado
    setTimeout(() => {
        resultadoDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 100);
}

// Auto-calcular al cambiar valores
document.addEventListener('DOMContentLoaded', function() {
    ['ingresoMensual', 'metodoSeleccionado', 'periodicidad'].forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.addEventListener('change', function() {
                const ingreso = parseFloat(document.getElementById('ingresoMensual').value);
                if (ingreso > 0) {
                    calcularAhorro();
                }
            });
        }
    });
});
