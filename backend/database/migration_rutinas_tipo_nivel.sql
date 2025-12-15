-- Migración para añadir campos tipo y nivel a la tabla rutinas
-- Compatible con MariaDB/MySQL

-- Añadir columna tipo (cardio, fuerza, flexibilidad, hiit, yoga, pilates)
ALTER TABLE rutinas ADD COLUMN tipo VARCHAR(50) DEFAULT 'general';

-- Añadir columna nivel (principiante, intermedio, avanzado)
ALTER TABLE rutinas ADD COLUMN nivel VARCHAR(20) DEFAULT 'principiante';

-- Opcional: Actualizar rutinas existentes con valores por defecto
UPDATE rutinas SET tipo = 'general' WHERE tipo IS NULL OR tipo = '';
UPDATE rutinas SET nivel = 'principiante' WHERE nivel IS NULL OR nivel = '';
