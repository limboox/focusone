-- =====================================================
-- MIGRACIÓN: Agregar campo categoria a tabla finanzas
-- =====================================================
-- Ejecuta este script después de importar focusone.sql
-- para añadir soporte de categorías al método 50/30/20

USE focusone;

-- Agregar columna categoria (ignora error si ya existe)
ALTER TABLE finanzas 
ADD COLUMN categoria ENUM('necesidades', 'deseos', 'ahorros') DEFAULT 'necesidades'
AFTER descripcion;

-- Verificar estructura actualizada
DESCRIBE finanzas;

SELECT 'Migración completada exitosamente!' AS resultado;
