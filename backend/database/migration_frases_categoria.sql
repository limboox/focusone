-- =====================================================
-- MIGRACIÓN: Agregar campos categoria y fecha a tabla frases
-- =====================================================

USE focusone;

-- Agregar columna categoria (ignora error si ya existe)
ALTER TABLE frases 
ADD COLUMN categoria VARCHAR(50) DEFAULT NULL
AFTER autor;

-- Agregar columna fecha (ignora error si ya existe)
ALTER TABLE frases 
ADD COLUMN fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP
AFTER categoria;

-- Verificar estructura actualizada
DESCRIBE frases;

SELECT 'Migración de frases completada!' AS resultado;
