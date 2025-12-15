-- Agregar columna fecha_publicacion a tabla lecturas
-- Ejecutar en MySQL Workbench

USE focusone;

ALTER TABLE lecturas ADD COLUMN fecha_publicacion DATETIME NULL;
