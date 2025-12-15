-- =====================================================
-- DATOS DE EJEMPLO PARA SISTEMA DE DESAFÍOS
-- =====================================================
-- Ejecuta este script después de importar focusone.sql
-- para poblar la base de datos con un desafío de ejemplo

USE focusone;

-- =====================================================
-- 1. INSERTAR DESAFÍO DE EJEMPLO (30 DÍAS)
-- =====================================================
INSERT INTO desafios (nombre, descripcion, duracion_dias) VALUES 
('Transformación FocusOne 30 Días', 'Desafío completo de 30 días para mejorar tu salud física y mental. Incluye rutinas de ejercicio, lecturas motivacionales, recetas saludables y frases inspiradoras.', 30);

SET @desafio_id = LAST_INSERT_ID();

-- =====================================================
-- 2. INSERTAR RUTINAS (10 ejemplos)
-- =====================================================
INSERT INTO rutinas (nombre, descripcion, duracion_minutos, tipo) VALUES
('Cardio Básico', 'Calentamiento cardiovascular de bajo impacto. Ideal para comenzar.', 15, 'cardio'),
('Fuerza Core', 'Ejercicios para fortalecer el abdomen y la zona lumbar.', 20, 'fuerza'),
('Flexibilidad y Estiramiento', 'Rutina de yoga básica para mejorar flexibilidad.', 15, 'flexibilidad'),
('Cardio Intermedio', 'Sesión de cardio con intervalos de alta intensidad.', 25, 'cardio'),
('Fuerza Tren Superior', 'Ejercicios para brazos, hombros y pecho sin equipo.', 20, 'fuerza'),
('Yoga Restaurativo', 'Secuencia de yoga para reducir estrés y mejorar postura.', 30, 'flexibilidad'),
('Cardio Avanzado', 'Entrenamiento de alta intensidad (HIIT) para quemar grasa.', 30, 'cardio'),
('Fuerza Tren Inferior', 'Rutina para piernas y glúteos con peso corporal.', 25, 'fuerza'),
('Meditación y Respiración', 'Ejercicios de mindfulness y técnicas de respiración.', 15, 'meditacion'),
('Circuito Full Body', 'Entrenamiento completo que combina cardio y fuerza.', 35, 'mixto');

-- =====================================================
-- 3. INSERTAR LECTURAS (10 ejemplos)
-- =====================================================
INSERT INTO lecturas (titulo, contenido, autor, duracion_lectura) VALUES
('El Poder del Ahora', 'La importancia de vivir en el presente. Aprende a dejar ir el pasado y no preocuparte por el futuro. El momento presente es lo único real.', 'Eckhart Tolle', 5),
('Hábitos Atómicos', 'Pequeños cambios que generan grandes resultados. La clave está en la consistencia, no en la perfección. Mejora 1% cada día.', 'James Clear', 7),
('Mentalidad de Crecimiento', 'Desarrolla la creencia de que puedes mejorar con esfuerzo. Los desafíos son oportunidades, no obstáculos.', 'Carol Dweck', 6),
('La Fuerza de la Disciplina', 'La disciplina vence al talento cuando el talento no se disciplina. Establece rutinas y mantén la consistencia.', 'Anónimo', 5),
('Inteligencia Emocional', 'Comprende y gestiona tus emociones. La autoconciencia es el primer paso hacia el crecimiento personal.', 'Daniel Goleman', 8),
('El Monje que Vendió su Ferrari', 'Lecciones sobre balance entre éxito material y bienestar espiritual. Prioriza tu salud mental.', 'Robin Sharma', 10),
('Mindfulness en la Vida Diaria', 'Integra la atención plena en actividades cotidianas. Come, camina y trabaja con conciencia total.', 'Jon Kabat-Zinn', 6),
('Productividad sin Estrés', 'Organiza tus tareas de forma efectiva. La claridad mental viene de sistemas, no de memoria.', 'David Allen', 7),
('Resiliencia Mental', 'Desarrolla la capacidad de recuperarte de adversidades. El fracaso es solo feedback para mejorar.', 'Angela Duckworth', 8),
('Gratitud y Abundancia', 'Practica la gratitud diaria. Lo que aprecias, se aprecia. Enfócate en lo que tienes, no en lo que falta.', 'Rhonda Byrne', 5);

-- =====================================================
-- 4. INSERTAR RECETAS (10 ejemplos)
-- =====================================================
INSERT INTO recetas (nombre, ingredientes, instrucciones, categoria, calorias) VALUES
('Smoothie Verde Energizante', 'Espinacas, plátano, manzana verde, jengibre, agua de coco', '1. Lava las espinacas. 2. Pela el plátano y la manzana. 3. Agrega todos los ingredientes a la licuadora. 4. Licua hasta obtener consistencia suave. 5. Sirve frío.', 'desayuno', 180),
('Bowl de Avena con Frutas', 'Avena, leche de almendras, arándanos, fresas, miel, nueces', '1. Cocina la avena con leche de almendras. 2. Sirve en un bowl. 3. Decora con frutas frescas. 4. Agrega nueces picadas. 5. Endulza con miel.', 'desayuno', 320),
('Ensalada de Quinoa y Aguacate', 'Quinoa, aguacate, tomate cherry, pepino, limón, aceite de oliva', '1. Cocina la quinoa según instrucciones. 2. Pica verduras. 3. Mezcla todos los ingredientes. 4. Aliña con limón y aceite. 5. Sirve fresco.', 'almuerzo', 380),
('Pollo al Horno con Vegetales', 'Pechuga de pollo, brócoli, zanahoria, pimiento, ajo, especias', '1. Precalienta horno a 200°C. 2. Sazona el pollo. 3. Corta vegetales en trozos. 4. Coloca todo en bandeja. 5. Hornea 35 minutos.', 'cena', 420),
('Tostadas de Aguacate y Huevo', 'Pan integral, aguacate, huevo, tomate, sal, pimienta', '1. Tuesta el pan. 2. Machaca el aguacate. 3. Unta en el pan. 4. Prepara huevo pochado. 5. Coloca encima y decora.', 'desayuno', 290),
('Wrap de Atún y Vegetales', 'Tortilla integral, atún, lechuga, zanahoria, yogur griego', '1. Escurre el atún. 2. Ralla zanahoria. 3. Mezcla atún con yogur. 4. Coloca en tortilla. 5. Enrolla y sirve.', 'almuerzo', 350),
('Salmón a la Plancha con Espárragos', 'Filete de salmón, espárragos, limón, ajo, aceite de oliva', '1. Sazona el salmón. 2. Calienta sartén. 3. Cocina salmón 4 min por lado. 4. Saltea espárragos. 5. Sirve con limón.', 'cena', 450),
('Parfait de Yogur y Granola', 'Yogur griego, granola, miel, frutos rojos, almendras', '1. Coloca capa de yogur en vaso. 2. Agrega granola. 3. Añade frutos rojos. 4. Repite capas. 5. Decora con almendras.', 'snack', 220),
('Sopa de Lentejas', 'Lentejas, zanahoria, cebolla, apio, tomate, especias', '1. Remoja lentejas. 2. Sofríe verduras. 3. Agrega lentejas y agua. 4. Cocina 30 min. 5. Sazona al gusto.', 'cena', 280),
('Batido de Proteína Natural', 'Leche, plátano, mantequilla de maní, avena, canela', '1. Agrega todos los ingredientes. 2. Licua hasta suavizar. 3. Ajusta consistencia con leche. 4. Sirve inmediatamente.', 'snack', 310);

-- =====================================================
-- 5. INSERTAR FRASES MOTIVACIONALES (10 ejemplos)
-- =====================================================
INSERT INTO frases (texto, autor) VALUES
('El éxito es la suma de pequeños esfuerzos repetidos día tras día.', 'Robert Collier'),
('No cuentes los días, haz que los días cuenten.', 'Muhammad Ali'),
('La disciplina es el puente entre metas y logros.', 'Jim Rohn'),
('Tu cuerpo puede soportar casi cualquier cosa. Es tu mente la que debes convencer.', 'Anónimo'),
('El único entrenamiento malo es el que no se hizo.', 'Anónimo'),
('Comienza donde estás. Usa lo que tienes. Haz lo que puedas.', 'Arthur Ashe'),
('El dolor que sientes hoy será la fuerza que sentirás mañana.', 'Anónimo'),
('No se trata de ser el mejor, se trata de ser mejor que ayer.', 'Anónimo'),
('La motivación te hace empezar, el hábito te mantiene en marcha.', 'Jim Ryun'),
('Cree en ti mismo y todo será posible.', 'Anónimo');

-- =====================================================
-- 6. ASIGNAR CONTENIDO A CADA DÍA DEL DESAFÍO (30 DÍAS)
-- =====================================================
-- Días 1-10
INSERT INTO desafio_contenido (desafio_id, dia, rutina_id, lectura_id, receta_id, frase_id) VALUES
(@desafio_id, 1, 1, 1, 1, 1),
(@desafio_id, 2, 2, 2, 2, 2),
(@desafio_id, 3, 3, 3, 3, 3),
(@desafio_id, 4, 1, 4, 4, 4),
(@desafio_id, 5, 4, 5, 5, 5),
(@desafio_id, 6, 5, 6, 6, 6),
(@desafio_id, 7, 3, 7, 7, 7),
(@desafio_id, 8, 2, 8, 8, 8),
(@desafio_id, 9, 6, 9, 9, 9),
(@desafio_id, 10, 7, 10, 10, 10);

-- Días 11-20 (reutilizando contenido con variaciones)
INSERT INTO desafio_contenido (desafio_id, dia, rutina_id, lectura_id, receta_id, frase_id) VALUES
(@desafio_id, 11, 8, 1, 1, 1),
(@desafio_id, 12, 1, 2, 2, 2),
(@desafio_id, 13, 9, 3, 3, 3),
(@desafio_id, 14, 4, 4, 4, 4),
(@desafio_id, 15, 2, 5, 5, 5),
(@desafio_id, 16, 10, 6, 6, 6),
(@desafio_id, 17, 3, 7, 7, 7),
(@desafio_id, 18, 5, 8, 8, 8),
(@desafio_id, 19, 6, 9, 9, 9),
(@desafio_id, 20, 7, 10, 10, 10);

-- Días 21-30 (fase final con mayor intensidad)
INSERT INTO desafio_contenido (desafio_id, dia, rutina_id, lectura_id, receta_id, frase_id) VALUES
(@desafio_id, 21, 7, 1, 1, 1),
(@desafio_id, 22, 10, 2, 2, 2),
(@desafio_id, 23, 8, 3, 3, 3),
(@desafio_id, 24, 4, 4, 4, 4),
(@desafio_id, 25, 7, 5, 5, 5),
(@desafio_id, 26, 10, 6, 6, 6),
(@desafio_id, 27, 2, 7, 7, 7),
(@desafio_id, 28, 9, 8, 8, 8),
(@desafio_id, 29, 7, 9, 9, 9),
(@desafio_id, 30, 10, 10, 10, 10);

-- =====================================================
-- VERIFICACIÓN
-- =====================================================
-- Ejecuta estas consultas para verificar que todo se insertó correctamente:

-- Ver el desafío creado
SELECT * FROM desafios WHERE id = @desafio_id;

-- Ver contenido del desafío (primeros 5 días)
SELECT 
    dc.dia,
    r.nombre AS rutina,
    l.titulo AS lectura,
    rec.nombre AS receta,
    f.texto AS frase
FROM desafio_contenido dc
LEFT JOIN rutinas r ON dc.rutina_id = r.id
LEFT JOIN lecturas l ON dc.lectura_id = l.id
LEFT JOIN recetas rec ON dc.receta_id = rec.id
LEFT JOIN frases f ON dc.frase_id = f.id
WHERE dc.desafio_id = @desafio_id
ORDER BY dc.dia
LIMIT 5;

-- Contar días del desafío
SELECT COUNT(*) AS total_dias 
FROM desafio_contenido 
WHERE desafio_id = @desafio_id;

-- =====================================================
-- ¡LISTO! Ahora puedes:
-- 1. Iniciar el backend: cd backend && npm start
-- 2. Abrir frontend con Live Server
-- 3. Registrar un usuario
-- 4. Ir a Desafíos y comenzar el reto de 30 días
-- =====================================================
