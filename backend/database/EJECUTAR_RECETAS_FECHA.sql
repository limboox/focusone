-- Agregar columna fecha_publicacion a tabla recetas
-- Ejecutar en MySQL Workbench

USE focusone;

ALTER TABLE recetas ADD COLUMN fecha_publicacion DATETIME NULL;
