// backend/controllers/desafioController.js
const db = require("../config/db");

// Listar todos los desafíos disponibles
exports.listarDesafios = async (req, res) => {
    try {
      const [desafios] = await db.query(`
        SELECT id, nombre, descripcion, duracion_dias 
        FROM desafios 
        ORDER BY id
      `);
      res.json(desafios);
    } catch (err) {
      console.error("Error listando desafíos:", err);
      res.status(500).json({ error: "Error al listar desafíos" });
    }
  };

// Obtener contenido de un día específico de un desafío
exports.obtenerContenidoDia = async (req, res) => {
    try {
      const { desafioId, dia } = req.params;
      const usuarioId = req.usuario.id;

      // Validar que el usuario tiene acceso a este día
      const [progreso] = await db.query(
        `SELECT dia_actual, estado FROM usuario_desafios 
         WHERE usuario_id = ? AND desafio_id = ?`,
        [usuarioId, desafioId]
      );

      // Si no ha iniciado el desafío, solo puede ver el día 1
      if (!progreso.length && parseInt(dia) !== 1) {
        return res.status(403).json({ 
          error: "Debes iniciar el desafío primero",
          bloqueado: true 
        });
      }

      // Si ya inició, validar que no intente acceder a días futuros
      if (progreso.length && parseInt(dia) > progreso[0].dia_actual) {
        return res.status(403).json({ 
          error: `Completa el día ${progreso[0].dia_actual} primero`,
          bloqueado: true,
          diaActual: progreso[0].dia_actual
        });
      }

      // Obtener el contenido del día
      const [contenido] = await db.query(`
        SELECT 
          dc.dia,
          r.id as rutina_id, r.titulo as rutina_titulo, r.descripcion as rutina_desc, r.video_url,
          l.id as lectura_id, l.titulo as lectura_titulo, l.contenido as lectura_contenido,
          rec.id as receta_id, rec.titulo as receta_titulo, rec.ingredientes, rec.instrucciones,
          f.id as frase_id, f.texto as frase_texto, f.autor as frase_autor
        FROM desafio_contenido dc
        LEFT JOIN rutinas r ON dc.rutina_id = r.id
        LEFT JOIN lecturas l ON dc.lectura_id = l.id
        LEFT JOIN recetas rec ON dc.receta_id = rec.id
        LEFT JOIN frases f ON dc.frase_id = f.id
        WHERE dc.desafio_id = ? AND dc.dia = ?
      `, [desafioId, dia]);

      if (!contenido.length) {
        return res.status(404).json({ error: "Contenido no encontrado para este día" });
      }

      // Formatear respuesta
      const resultado = {
        dia: contenido[0].dia,
        bloqueado: false,
        rutina: contenido[0].rutina_id ? {
          id: contenido[0].rutina_id,
          titulo: contenido[0].rutina_titulo,
          descripcion: contenido[0].rutina_desc,
          video_url: contenido[0].video_url
        } : null,
        lectura: contenido[0].lectura_id ? {
          id: contenido[0].lectura_id,
          titulo: contenido[0].lectura_titulo,
          contenido: contenido[0].lectura_contenido
        } : null,
        receta: contenido[0].receta_id ? {
          id: contenido[0].receta_id,
          titulo: contenido[0].receta_titulo,
          ingredientes: contenido[0].ingredientes,
          instrucciones: contenido[0].instrucciones
        } : null,
        frase: contenido[0].frase_id ? {
          id: contenido[0].frase_id,
          texto: contenido[0].frase_texto,
          autor: contenido[0].frase_autor
        } : null
      };

      res.json(resultado);
    } catch (err) {
      console.error("Error obteniendo contenido del día:", err);
      res.status(500).json({ error: "Error al obtener contenido" });
    }
  };

// Iniciar un desafío (solo puede iniciar el día 1)
exports.iniciarDesafio = async (req, res) => {
    try {
      const { desafioId } = req.params;
      const usuarioId = req.usuario.id;

      // Verificar si ya inició este desafío
      const [existe] = await db.query(
        `SELECT id FROM usuario_desafios WHERE usuario_id = ? AND desafio_id = ?`,
        [usuarioId, desafioId]
      );

      if (existe.length) {
        return res.status(400).json({ error: "Ya has iniciado este desafío" });
      }

      // Crear registro de progreso
      await db.query(`
        INSERT INTO usuario_desafios (usuario_id, desafio_id, dia_actual, estado, fecha_inicio)
        VALUES (?, ?, 1, 'en_progreso', NOW())
      `, [usuarioId, desafioId]);

      res.json({ 
        message: "Desafío iniciado exitosamente",
        diaActual: 1
      });
    } catch (err) {
      console.error("Error iniciando desafío:", err);
      res.status(500).json({ error: "Error al iniciar desafío" });
    }
  };

// Obtener progreso del usuario en un desafío
exports.obtenerProgreso = async (req, res) => {
    try {
      const { desafioId } = req.params;
      const usuarioId = req.usuario.id;

      const [progreso] = await db.query(`
        SELECT ud.*, d.nombre, d.descripcion, d.duracion_dias
        FROM usuario_desafios ud
        JOIN desafios d ON ud.desafio_id = d.id
        WHERE ud.usuario_id = ? AND ud.desafio_id = ?
      `, [usuarioId, desafioId]);

      if (!progreso.length) {
        return res.json({ 
          iniciado: false,
          mensaje: "Aún no has iniciado este desafío"
        });
      }

      res.json({
        iniciado: true,
        ...progreso[0]
      });
    } catch (err) {
      console.error("Error obteniendo progreso:", err);
      res.status(500).json({ error: "Error al obtener progreso" });
    }
  };

// Completar día y desbloquear el siguiente
exports.completarDia = async (req, res) => {
    try {
      const { desafioId, dia } = req.params;
      const usuarioId = req.usuario.id;

      // Verificar progreso actual
      const [progreso] = await db.query(
        `SELECT dia_actual, estado FROM usuario_desafios 
         WHERE usuario_id = ? AND desafio_id = ?`,
        [usuarioId, desafioId]
      );

      if (!progreso.length) {
        return res.status(400).json({ error: "Debes iniciar el desafío primero" });
      }

      // Validar que está intentando completar el día correcto
      if (parseInt(dia) !== progreso[0].dia_actual) {
        return res.status(400).json({ 
          error: `Debes completar el día ${progreso[0].dia_actual}` 
        });
      }

      // Verificar si es el último día
      const [desafio] = await db.query(
        `SELECT duracion_dias FROM desafios WHERE id = ?`,
        [desafioId]
      );

      const siguienteDia = parseInt(dia) + 1;
      const completado = siguienteDia > desafio[0].duracion_dias;

      // Actualizar progreso
      await db.query(`
        UPDATE usuario_desafios 
        SET dia_actual = ?,
            estado = ?,
            fecha_ultimo_progreso = NOW()
        WHERE usuario_id = ? AND desafio_id = ?
      `, [
        completado ? dia : siguienteDia,
        completado ? 'completado' : 'en_progreso',
        usuarioId,
        desafioId
      ]);

      res.json({ 
        message: completado 
          ? "¡Felicitaciones! Has completado el desafío" 
          : `Día ${dia} completado. Día ${siguienteDia} desbloqueado`,
        siguienteDia: completado ? null : siguienteDia,
        completado
      });
    } catch (err) {
      console.error("Error completando día:", err);
      res.status(500).json({ error: "Error al completar día" });
    }
  };
