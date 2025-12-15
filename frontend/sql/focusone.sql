-- Active: 1719606593679@@127.0.0.1@3306@focusone
-- Borra la base de datos si ya existe para empezar desde cero
DROP DATABASE IF EXISTS focusone;
-- Crea la base de datos
CREATE DATABASE focusone;
-- Usa la base de datos recién creada
USE focusone;
-- Tabla de usuarios
CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(120) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    rol ENUM('admin', 'user') DEFAULT 'user',
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
-- Tabla de desafíos (los grandes retos, ej: "Abdomen en 30 días")
CREATE TABLE desafios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(255) NOT NULL,
    descripcion TEXT,
    duracion_dias INT NOT NULL DEFAULT 30
);
-- Tablas de contenido (independientes de los días)
CREATE TABLE rutinas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(200) NOT NULL,
    descripcion TEXT NOT NULL,
    video_url VARCHAR(255)
);
CREATE TABLE lecturas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(200) NOT NULL,
    contenido TEXT NOT NULL
);
CREATE TABLE recetas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(200) NOT NULL,
    ingredientes TEXT NOT NULL,
    instrucciones TEXT NOT NULL
);
CREATE TABLE frases (
    id INT AUTO_INCREMENT PRIMARY KEY,
    texto TEXT NOT NULL,
    autor VARCHAR(100)
);
-- Tabla que une el contenido con un día específico de un desafío
CREATE TABLE desafio_contenido (
    id INT AUTO_INCREMENT PRIMARY KEY,
    desafio_id INT NOT NULL,
    dia INT NOT NULL,
    -- Permitimos que un día tenga varios tipos de contenido (o ninguno)
    rutina_id INT,
    lectura_id INT,
    receta_id INT,
    frase_id INT,
    FOREIGN KEY (desafio_id) REFERENCES desafios(id) ON DELETE CASCADE,
    FOREIGN KEY (rutina_id) REFERENCES rutinas(id) ON DELETE
    SET NULL,
        FOREIGN KEY (lectura_id) REFERENCES lecturas(id) ON DELETE
    SET NULL,
        FOREIGN KEY (receta_id) REFERENCES recetas(id) ON DELETE
    SET NULL,
        FOREIGN KEY (frase_id) REFERENCES frases(id) ON DELETE
    SET NULL,
        -- Nos aseguramos que la combinación de desafío y día sea única
        UNIQUE KEY (desafio_id, dia)
);
-- Tabla de progreso del usuario POR desafío
CREATE TABLE usuario_desafios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL,
    desafio_id INT NOT NULL,
    dia_actual INT NOT NULL DEFAULT 1,
    estado ENUM(
        'no_iniciado',
        'en_progreso',
        'completado'
    ) NOT NULL DEFAULT 'no_iniciado',
    fecha_inicio TIMESTAMP NULL,
    -- Fecha en la que se completó el último día
    fecha_ultimo_progreso TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
    FOREIGN KEY (desafio_id) REFERENCES desafios(id) ON DELETE CASCADE,
    UNIQUE KEY (usuario_id, desafio_id)
);
-- Tablas adicionales que no cambian
CREATE TABLE agenda (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    titulo VARCHAR(200) NOT NULL,
    descripcion TEXT,
    fecha_evento DATETIME NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES usuarios(id) ON DELETE CASCADE
);
CREATE TABLE finanzas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    tipo ENUM('ingreso', 'gasto') NOT NULL,
    monto DECIMAL(10, 2) NOT NULL,
    descripcion TEXT,
    fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES usuarios(id) ON DELETE CASCADE
);
-- INSERTS DE EJEMPLO PARA EL NUEVO ESQUEMA
-- Usuario Admin
INSERT INTO usuarios (nombre, email, password, rol)
VALUES (
        'Admin',
        'admin@focusone.com',
        '$2b$10$9t.n.Lg.pA9hG.a/6Y5mVe3kC8C6x5j.cfk6/6C.B/jG5f4B.mZ.a',
        'admin'
    );
-- Creamos dos desafíos de ejemplo
INSERT INTO desafios (id, nombre, descripcion, duracion_dias)
VALUES (
        1,
        'Abdomen en 30 Días',
        'Un reto intensivo para marcar tu abdomen en un mes.',
        30
    ),
    (
        2,
        'Reto de Lectura Mensual',
        'Lee un libro en 30 días con nuestra guía de lectura diaria.',
        30
    );
-- Creamos contenido de ejemplo (rutinas, lecturas, etc.)
INSERT INTO rutinas (id, titulo, descripcion, video_url)
VALUES (
        1,
        'Crunch Abdominal Básico',
        '20 repeticiones de crunch abdominal clásico.',
        'https://www.youtube.com/watch?v=...'
    ),
    (
        2,
        'Plancha Frontal',
        'Mantener la posición de plancha durante 30 segundos.',
        'https://www.youtube.com/watch?v=...'
    );
INSERT INTO lecturas (id, titulo, contenido)
VALUES (
        1,
        'Capítulo 1: El Despertar',
        'Fragmento del libro "El Héroe de las Mil Caras".'
    ),
    (
        2,
        'Capítulo 2: La Llamada',
        'Continuación del libro "El Héroe de las Mil Caras".'
    );
INSERT INTO recetas (id, titulo, ingredientes, instrucciones)
VALUES (
        1,
        'Batido Verde Detox',
        'Espinacas, pepino, manzana verde, jengibre y agua.',
        'Licuar todos los ingredientes y servir frío.'
    );
INSERT INTO frases (id, texto, autor)
VALUES (
        1,
        'La disciplina es el puente entre las metas y los logros.',
        'Jim Rohn'
    ),
    (
        2,
        'La lectura es a la mente lo que el ejercicio al cuerpo.',
        'Joseph Addison'
    );
-- ASIGNAMOS EL CONTENIDO A LOS DÍAS DE CADA DESAFÍO
-- Día 1 del "Reto Abdomen"
INSERT INTO desafio_contenido (
        desafio_id,
        dia,
        rutina_id,
        receta_id,
        frase_id
    )
VALUES (1, 1, 1, 1, 1);
-- Día 2 del "Reto Abdomen"
INSERT INTO desafio_contenido (desafio_id, dia, rutina_id)
VALUES (1, 2, 2);
-- Día 1 del "Reto de Lectura"
INSERT INTO desafio_contenido (desafio_id, dia, lectura_id, frase_id)
VALUES (2, 1, 1, 2);
-- Día 2 del "Reto de Lectura"
INSERT INTO desafio_contenido (desafio_id, dia, lectura_id)
VALUES (2, 2, 2);
-- ... y así sucesivamente para los 30 días de cada reto.