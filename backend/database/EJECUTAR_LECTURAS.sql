-- ================================================
-- MIGRACIÓN COMPLETA: MÓDULO LECTURAS
-- Ejecutar TODO el archivo en MySQL Workbench
-- ================================================

USE focusone;

-- Deshabilitar safe mode temporalmente
SET SQL_SAFE_UPDATES = 0;

-- ================================================
-- PASO 1: Limpiar datos antiguos
-- ================================================

DELETE FROM lecturas WHERE 1=1;

-- ================================================
-- PASO 2: Modificar estructura de tabla lecturas
-- ================================================

-- Modificar columna contenido a NULL si existe
ALTER TABLE lecturas 
MODIFY COLUMN contenido TEXT NULL;

-- Añadir nuevas columnas
ALTER TABLE lecturas 
ADD COLUMN autor VARCHAR(200);

ALTER TABLE lecturas 
ADD COLUMN descripcion TEXT;

ALTER TABLE lecturas 
ADD COLUMN genero VARCHAR(100);

ALTER TABLE lecturas 
ADD COLUMN paginas INT;

-- ================================================
-- PASO 3: Insertar lecturas de ejemplo
-- ================================================

INSERT INTO lecturas (titulo, autor, descripcion, genero, paginas) VALUES
('Hábitos Atómicos', 'James Clear', 'Una guía práctica para crear buenos hábitos, romper los malos y dominar los pequeños comportamientos que conducen a resultados extraordinarios.', 'desarrollo personal', 320),

('El Poder del Ahora', 'Eckhart Tolle', 'Una guía para la iluminación espiritual que enseña a vivir en el momento presente y liberarse del sufrimiento mental.', 'desarrollo personal', 236),

('Piense y Hágase Rico', 'Napoleon Hill', 'Los principios fundamentales del éxito financiero basados en el estudio de las personas más exitosas del siglo XX.', 'negocios', 320),

('La Semana Laboral de 4 Horas', 'Tim Ferriss', 'Estrategias para escapar de la rutina laboral tradicional, vivir en cualquier lugar y unirte a los Nuevos Ricos.', 'negocios', 308),

('Cien Años de Soledad', 'Gabriel García Márquez', 'La épica historia de la familia Buendía a través de siete generaciones en el pueblo ficticio de Macondo.', 'ficcion', 417),

('1984', 'George Orwell', 'Una novela distópica que retrata una sociedad totalitaria donde el Gran Hermano vigila cada movimiento.', 'ficcion', 328),

('Steve Jobs', 'Walter Isaacson', 'La biografía autorizada del cofundador de Apple, basada en más de cuarenta entrevistas con Jobs durante dos años.', 'biografia', 656),

('El Diario de Ana Frank', 'Ana Frank', 'El testimonio conmovedor de una niña judía escondida durante la ocupación nazi de los Países Bajos.', 'biografia', 283),

('Sapiens', 'Yuval Noah Harari', 'Una exploración de la historia de la humanidad desde la Edad de Piedra hasta el siglo XXI.', 'ciencia', 443),

('Breve Historia del Tiempo', 'Stephen Hawking', 'Una introducción fascinante a los conceptos del tiempo, el espacio y el universo para el lector general.', 'ciencia', 212),

('El Hombre en Busca de Sentido', 'Viktor Frankl', 'Las experiencias del autor como prisionero en los campos de concentración nazis y su teoría de la logoterapia.', 'autoayuda', 184),
('El Arte de la Guerra', 'Sun Tzu', 'El tratado militar chino más antiguo y famoso, con estrategias aplicables a los negocios y la vida.', 'historia', 273);

-- ================================================
-- PASO 4: Restaurar safe mode
-- ================================================

SET SQL_SAFE_UPDATES = 1;

-- ================================================
-- VERIFICACIÓN FINAL
-- ================================================

SELECT 'Migración completada exitosamente. Total de lecturas:' AS Resultado, COUNT(*) AS Total FROM lecturas;
SELECT * FROM lecturas ORDER BY id;
