-- Agregar columna imagen_url a tabla rutinas
-- Ejecutar en MySQL Workbench

USE focusone;

ALTER TABLE rutinas ADD COLUMN imagen_url VARCHAR(500) NULL;
