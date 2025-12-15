-- Datos de ejemplo para rutinas de ejercicio
-- Ejecutar después de migration_rutinas_tipo_nivel.sql

INSERT INTO rutinas (titulo, descripcion, tipo, nivel) VALUES
('Cardio Matutino Intensivo', 'Sesión de cardio de alta intensidad para empezar el día con energía. Incluye saltos, burpees y sprints.', 'cardio', 'intermedio'),
('Fuerza Total Body', 'Rutina completa de fuerza trabajando todos los grupos musculares. Sentadillas, press de banca y dominadas.', 'fuerza', 'avanzado'),
('Yoga para Principiantes', 'Introducción suave al yoga con posturas básicas para mejorar flexibilidad y reducir estrés.', 'yoga', 'principiante'),
('HIIT 20 Minutos', 'Entrenamiento HIIT de 20 minutos para quemar calorías rápidamente. Perfecto para agendas ocupadas.', 'hiit', 'intermedio'),
('Estiramiento y Flexibilidad', 'Rutina de estiramientos profundos para mejorar movilidad y prevenir lesiones.', 'flexibilidad', 'principiante'),
('Cardio Ligero - Caminata Activa', 'Caminata rápida de 30 minutos ideal para empezar a moverte sin impacto alto.', 'cardio', 'principiante'),
('Fuerza - Piernas y Glúteos', 'Enfoque en tren inferior con sentadillas, zancadas y peso muerto. Fortalece y tonifica.', 'fuerza', 'intermedio'),
('Pilates Core Strength', 'Trabaja tu core con ejercicios de pilates enfocados en abdomen y espalda baja.', 'pilates', 'intermedio'),
('HIIT Avanzado 30 Min', 'Rutina HIIT extrema con ejercicios compuestos. Solo para atletas experimentados.', 'hiit', 'avanzado'),
('Yoga Flow Intermedio', 'Secuencia fluida de yoga con posturas intermedias para mejorar equilibrio y concentración.', 'yoga', 'intermedio'),
('Cardio - Ciclismo Indoor', 'Sesión de spinning de 45 minutos con intervalos de alta y baja intensidad.', 'cardio', 'avanzado'),
('Fuerza - Torso y Brazos', 'Desarrolla la parte superior del cuerpo con press militar, remo y curl de bíceps.', 'fuerza', 'principiante');
