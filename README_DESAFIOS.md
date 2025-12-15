# 🎯 Sistema de Desafíos Progresivos - FocusOne

## 📋 Resumen del Sistema

Este proyecto implementa un **sistema de retos progresivos tipo "30 días"** (similar a apps de fitness) donde el contenido se desbloquea secuencialmente. El usuario debe completar el día 1 para acceder al día 2, y así sucesivamente.

### ✨ Características Principales
- 🔒 **Desbloqueo Progresivo**: Contenido bloqueado hasta completar días anteriores
- 📊 **Dashboard Visual**: Grid de días con indicadores (bloqueado/actual/completado)
- 🎨 **UI Gamificada**: Progress bars, badges, candados, checkmarks
- 🛡️ **Validación Server-Side**: Seguridad contra saltos de días
- 📱 **Contenido Múltiple**: Cada día incluye rutina + lectura + receta + frase

---

## 🚀 Configuración Inicial

### 1️⃣ Preparar Base de Datos

#### a) Importar Schema Principal
```bash
# En MySQL Workbench o línea de comandos:
mysql -u root -p focusone < focusone.sql
```

#### b) Poblar Datos de Ejemplo
```bash
# Ejecutar script de ejemplo con desafío de 30 días:
mysql -u root -p focusone < backend/database/ejemplo_desafios.sql
```

Este script crea:
- ✅ 1 desafío de 30 días: "Transformación FocusOne"
- ✅ 10 rutinas de ejercicio (cardio, fuerza, flexibilidad)
- ✅ 10 lecturas motivacionales
- ✅ 10 recetas saludables
- ✅ 10 frases inspiradoras
- ✅ 30 días de contenido asignado

### 2️⃣ Configurar Backend

```bash
cd backend
npm install
```

#### Verificar archivo `.env`:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=tu_contraseña
DB_NAME=focusone
JWT_SECRET=tu_clave_secreta_aqui
PORT=3000
```

#### Crear usuario administrador:
```bash
node create_admin.js
```

### 3️⃣ Iniciar Aplicación

#### Backend:
```bash
cd backend
npm start
```
Deberías ver: `Servidor corriendo en http://localhost:3000`

#### Frontend:
1. Abre VS Code
2. Clic derecho en `frontend/index.html`
3. Selecciona "Open with Live Server"
4. Navegador abrirá en `http://127.0.0.1:5500/frontend/index.html`

---

## 🎮 Flujo de Uso del Sistema

### Para Usuarios

1. **Registro/Login**
   - Ir a `index.html` → Registro
   - Crear cuenta con email y contraseña
   - Login con credenciales

2. **Acceder a Desafíos**
   - En el Dashboard, clic en el card morado "Desafíos"
   - Verás el desafío "Transformación FocusOne 30 Días"

3. **Iniciar Desafío**
   - Clic en "Ver Desafío"
   - Clic en "Iniciar Desafío"
   - Se creará tu progreso (día 1 desbloqueado)

4. **Dashboard de Días**
   - Verás grid de 30 días
   - 🔒 **Bloqueado**: Días futuros (gris, candado)
   - ⭐ **Actual**: Día que puedes hacer hoy (amarillo)
   - ✅ **Completado**: Días ya terminados (verde, check)
   - Progress bar muestra tu avance

5. **Ver Contenido del Día**
   - Clic en día actual
   - Verás 4 secciones:
     - ⚡ **Rutina**: Ejercicio del día
     - 📖 **Lectura**: Artículo motivacional
     - 🍳 **Receta**: Comida saludable
     - 💬 **Frase**: Mensaje inspirador

6. **Completar Día**
   - Clic en "Completar Día"
   - Día se marca como completado ✅
   - Siguiente día se desbloquea automáticamente
   - Puedes continuar inmediatamente

7. **Progreso**
   - Barra de progreso muestra: "Día X de 30"
   - Al completar día 30 → Desafío terminado 🎉

### Para Administradores

1. **Login Admin**
   - Email: `admin@focusone.com`
   - Contraseña: `1234` (si usaste create_admin.js)

2. **Panel Admin** (`admin.html`)
   - Gestionar usuarios
   - CRUD de lecturas
   - CRUD de progreso de usuarios
   - (Próximamente: CRUD de desafíos)

---

## 🗂️ Estructura del Proyecto

### Backend (`/backend`)
```
controllers/
  ├── desafioController.js    ✨ NUEVO - Lógica de desafíos
  ├── lecturaController.js
  ├── rutinaController.js
  └── ...

routes/
  ├── desafioRoutes.js        ✨ NUEVO - Endpoints de desafíos
  └── ...

database/
  ├── db.js
  └── ejemplo_desafios.sql    ✨ NUEVO - Datos de ejemplo

middleware/
  ├── authMiddleware.js
  └── isAdmin.js

app.js                         ✨ MODIFICADO - Ruta /api/desafios
```

### Frontend (`/frontend`)
```
views/
  ├── desafios.html           ✨ NUEVO - Página de desafíos
  ├── finanzas.html
  └── ...

js/
  ├── desafios.js             ✨ NUEVO - Lógica frontend
  ├── helpers.js              (centralizado)
  └── ...

dashboard.html                ✨ MODIFICADO - Card de desafíos
```

### Base de Datos
```sql
desafios                      -- Retos principales (nombre, duración)
  └── desafio_contenido       -- Contenido por día (rutina, lectura, etc)
      └── usuario_desafios    -- Progreso del usuario (día actual, estado)

rutinas, lecturas, recetas, frases  -- Contenido independiente
```

---

## 🔒 Sistema de Desbloqueo

### Validación Server-Side
```javascript
// En desafioController.js - obtenerContenidoDia()

// ❌ Usuario intenta acceder a día 5, pero está en día 2
if (parseInt(dia) > progreso[0].dia_actual) {
    return res.status(403).json({ 
        error: 'Este día está bloqueado',
        bloqueado: true 
    });
}

// ✅ Solo permite acceso a días 1-2 (actuales o anteriores)
```

### Flujo de Completado
1. Usuario completa día N
2. Backend incrementa `dia_actual` a N+1
3. Frontend recarga progreso
4. Día N+1 se desbloquea automáticamente
5. Días N+2, N+3... siguen bloqueados

---

## 📡 Endpoints API

### Desafíos (`/api/desafios`)
```
GET    /                           - Listar todos los desafíos
GET    /:desafioId/progreso        - Obtener progreso del usuario
POST   /:desafioId/iniciar         - Iniciar desafío
GET    /:desafioId/dia/:dia        - Obtener contenido de día (con validación)
POST   /:desafioId/dia/:dia/completar - Completar día
```

Todos requieren autenticación (`verifyToken` middleware).

---

## 🐛 Troubleshooting

### Backend no inicia
```bash
# Verificar que MySQL esté corriendo
# Verificar credenciales en .env
# Revisar logs en consola
```

### "Este día está bloqueado"
- ✅ Comportamiento esperado
- Solo puedes ver días ya desbloqueados
- Completa días anteriores primero

### Card de Desafíos no aparece
- Verifica que `dashboard.html` tiene el card morado
- Confirma que el onclick redirige a `views/desafios.html`

### Error 401 Unauthorized
- Token expirado o inválido
- Logout y login nuevamente

### No aparecen desafíos
- Verifica que ejecutaste `ejemplo_desafios.sql`
- Consulta en MySQL: `SELECT * FROM desafios;`

---

## 🎨 Personalización CSS

### Clases en `desafios.html`:
```css
.desafio-card          /* Card de desafío */
.dias-grid             /* Grid de días */
.dia-card              /* Card individual de día */
.dia-card.bloqueado    /* Día bloqueado (gris + candado) */
.dia-card.actual       /* Día actual (amarillo) */
.dia-card.completado   /* Día completado (verde + check) */
```

### Iconos Bootstrap:
- 🔒 `bi-lock-fill` - Días bloqueados
- ✅ `bi-check-circle-fill` - Días completados
- 🏆 `bi-trophy-fill` - Título de sección

---

## 📈 Próximas Mejoras

### Pendientes:
- [ ] Panel admin para crear/editar desafíos
- [ ] Notificaciones push diarias
- [ ] Sistema de rachas (días consecutivos)
- [ ] Logros y badges
- [ ] Compartir progreso en redes sociales
- [ ] Desafíos mensuales automáticos

### Ideas Adicionales:
- Recordatorios por email
- Gráficas de progreso
- Desafíos en equipo
- Recompensas virtuales

---

## 📞 Soporte

Si encuentras errores:
1. Revisa logs del backend en consola
2. Abre DevTools (F12) en navegador
3. Verifica que las tablas existen en MySQL
4. Confirma que el token JWT es válido

---

## 🎉 ¡Listo para Usar!

Tu sistema de desafíos progresivos está completo. Ejecuta:

```bash
# Terminal 1 - Backend
cd backend
npm start

# Terminal 2 - Live Server (desde VS Code)
# Clic derecho en index.html → Open with Live Server
```

¡Disfruta de tu sistema tipo "30 días" completamente funcional! 🚀
