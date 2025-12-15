-- ================================================
-- MIGRACIÓN: Agregar fecha de publicación a frases
-- Ejecutar TODO el archivo en MySQL Workbench
-- ================================================

USE focusone;

-- Deshabilitar safe mode temporalmente
SET SQL_SAFE_UPDATES = 0;

-- ================================================
-- PASO 1: Agregar columna fecha_publicacion
-- ================================================

ALTER TABLE frases 
ADD COLUMN fecha_publicacion DATETIME NULL;

-- ================================================
-- PASO 2: Restaurar safe mode
-- ================================================

SET SQL_SAFE_UPDATES = 1;

-- ================================================
-- VERIFICACIÓN FINAL
-- ================================================

SELECT 'Migración completada exitosamente.' AS Resultado;
DESCRIBE frases;
