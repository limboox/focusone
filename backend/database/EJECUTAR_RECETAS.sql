-- EJECUTAR ESTE ARCHIVO COMPLETO EN MYSQL WORKBENCH
-- Copia y pega todo el contenido

-- Paso 1: Modificar campo instrucciones para permitir NULL
ALTER TABLE recetas MODIFY COLUMN instrucciones TEXT NULL;

-- Paso 2: Añadir nuevas columnas a la tabla recetas
ALTER TABLE recetas ADD COLUMN descripcion TEXT;
ALTER TABLE recetas ADD COLUMN categoria VARCHAR(50) DEFAULT 'general';
ALTER TABLE recetas ADD COLUMN calorias INT DEFAULT NULL;
ALTER TABLE recetas ADD COLUMN imagen VARCHAR(255) DEFAULT '';

-- Paso 3: Actualizar recetas existentes (si las hay)
UPDATE recetas SET categoria = 'general' WHERE categoria IS NULL OR categoria = '';
UPDATE recetas SET descripcion = SUBSTRING(ingredientes, 1, 100) WHERE descripcion IS NULL OR descripcion = '';

-- Paso 4: Insertar datos de ejemplo
INSERT INTO recetas (titulo, descripcion, ingredientes, categoria, calorias, instrucciones) VALUES
('Avena con Frutas', 'Bowl de avena cremosa con frutas frescas y miel, perfecto para empezar el día con energía.', '1 taza de avena, 1 plátano, 1/2 taza de fresas, 1 cucharada de miel, leche de almendras', 'desayuno', 320, 'Cocinar la avena con leche, servir en bowl y decorar con frutas frescas y miel.'),
('Ensalada César Saludable', 'Versión ligera de la clásica ensalada césar con pollo a la plancha y aderezo casero bajo en calorías.', 'Lechuga romana, pechuga de pollo, queso parmesano light, croutones integrales, aderezo césar light', 'almuerzo', 280, 'Cocinar el pollo, cortar la lechuga, mezclar con aderezo y agregar croutones.'),
('Salmón a la Plancha', 'Filete de salmón con limón y hierbas aromáticas acompañado de vegetales al vapor.', 'Filete de salmón, limón, ajo, romero, brócoli, zanahorias', 'cena', 420, 'Marinar el salmón con limón y hierbas, cocinar a la plancha 4 min por lado.'),
('Smoothie Verde Detox', 'Batido energizante con espinaca, frutas y semillas de chía para limpiar el organismo.', 'Espinaca, plátano, manzana verde, jengibre, semillas de chía, agua de coco', 'bebida', 180, 'Licuar todos los ingredientes hasta obtener textura suave y servir frío.'),
('Hummus con Vegetales', 'Snack nutritivo de garbanzos cremosos con palitos de vegetales crujientes.', 'Garbanzos, tahini, limón, ajo, zanahoria, apio, pepino', 'snack', 150, 'Procesar garbanzos con tahini, limón y ajo. Servir con vegetales cortados.'),
('Pollo a la Plancha con Quinoa', 'Pechuga de pollo marinada con especias servida sobre quinoa tricolor y vegetales salteados.', 'Pechuga de pollo, quinoa, pimientos, cebolla, especias, aceite de oliva', 'almuerzo', 380, 'Cocinar quinoa, marinar y asar el pollo, saltear vegetales y servir todo junto.'),
('Yogurt Parfait', 'Capas de yogurt griego con granola casera y frutos rojos frescos.', 'Yogurt griego, granola, arándanos, fresas, miel', 'desayuno', 250, 'En un vaso, alternar capas de yogurt, granola y frutas. Terminar con miel.'),
('Tacos de Pescado', 'Tacos ligeros con pescado blanco, repollo morado y salsa de aguacate.', 'Filete de pescado blanco, tortillas de maíz, repollo morado, aguacate, limón, cilantro', 'cena', 340, 'Cocinar el pescado, calentar tortillas, preparar salsa de aguacate y armar tacos.'),
('Brownie Proteico', 'Brownie saludable hecho con proteína en polvo y cacao sin azúcar añadida.', 'Proteína chocolate, harina de almendra, cacao, huevos, endulzante natural', 'postre', 180, 'Mezclar ingredientes, hornear a 180°C por 20 minutos y dejar enfriar.'),
('Bowl de Acai', 'Smoothie bowl de acai con toppings de frutas, coco y semillas para un desayuno completo.', 'Pulpa de acai, plátano congelado, granola, coco rallado, semillas de girasol', 'desayuno', 300, 'Licuar acai con plátano, servir en bowl y decorar con toppings al gusto.'),
('Wrap Vegetariano', 'Tortilla integral rellena de hummus, vegetales frescos y queso bajo en grasa.', 'Tortilla integral, hummus, lechuga, tomate, pepino, queso fresco', 'almuerzo', 290, 'Untar hummus en tortilla, agregar vegetales y queso, enrollar y cortar.'),
('Té Verde con Limón', 'Bebida antioxidante refrescante para hidratación durante todo el día.', 'Té verde, limón, jengibre fresco, miel opcional', 'bebida', 25, 'Preparar té verde, agregar limón y jengibre. Endulzar con miel si se desea.');
