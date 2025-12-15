-- Migración para actualizar tabla recetas con nuevos campos
-- Compatible con MariaDB/MySQL

-- Añadir columna descripcion
ALTER TABLE recetas ADD COLUMN descripcion TEXT;

-- Añadir columna categoria
ALTER TABLE recetas ADD COLUMN categoria VARCHAR(50) DEFAULT 'general';

-- Añadir columna calorias
ALTER TABLE recetas ADD COLUMN calorias INT DEFAULT NULL;

-- Añadir columna imagen
ALTER TABLE recetas ADD COLUMN imagen VARCHAR(255) DEFAULT '';

-- Actualizar recetas existentes con valores por defecto
UPDATE recetas SET categoria = 'general' WHERE categoria IS NULL OR categoria = '';
UPDATE recetas SET descripcion = SUBSTRING(ingredientes, 1, 100) WHERE descripcion IS NULL OR descripcion = '';
