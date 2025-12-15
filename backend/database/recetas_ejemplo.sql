-- Datos de ejemplo para recetas saludables
-- Ejecutar después de migration_recetas_campos.sql

INSERT INTO recetas (titulo, descripcion, ingredientes, categoria, calorias) VALUES
('Avena con Frutas', 'Bowl de avena cremosa con frutas frescas y miel, perfecto para empezar el día con energía.', '1 taza de avena, 1 plátano, 1/2 taza de fresas, 1 cucharada de miel, leche de almendras', 'desayuno', 320),
('Ensalada César Saludable', 'Versión ligera de la clásica ensalada césar con pollo a la plancha y aderezo casero bajo en calorías.', 'Lechuga romana, pechuga de pollo, queso parmesano light, croutones integrales, aderezo césar light', 'almuerzo', 280),
('Salmón a la Plancha', 'Filete de salmón con limón y hierbas aromáticas acompañado de vegetales al vapor.', 'Filete de salmón, limón, ajo, romero, brócoli, zanahorias', 'cena', 420),
('Smoothie Verde Detox', 'Batido energizante con espinaca, frutas y semillas de chía para limpiar el organismo.', 'Espinaca, plátano, manzana verde, jengibre, semillas de chía, agua de coco', 'bebida', 180),
('Hummus con Vegetales', 'Snack nutritivo de garbanzos cremosos con palitos de vegetales crujientes.', 'Garbanzos, tahini, limón, ajo, zanahoria, apio, pepino', 'snack', 150),
('Pollo a la Plancha con Quinoa', 'Pechuga de pollo marinada con especias servida sobre quinoa tricolor y vegetales salteados.', 'Pechuga de pollo, quinoa, pimientos, cebolla, especias, aceite de oliva', 'almuerzo', 380),
('Yogurt Parfait', 'Capas de yogurt griego con granola casera y frutos rojos frescos.', 'Yogurt griego, granola, arándanos, fresas, miel', 'desayuno', 250),
('Tacos de Pescado', 'Tacos ligeros con pescado blanco, repollo morado y salsa de aguacate.', 'Filete de pescado blanco, tortillas de maíz, repollo morado, aguacate, limón, cilantro', 'cena', 340),
('Brownie Proteico', 'Brownie saludable hecho con proteína en polvo y cacao sin azúcar añadida.', 'Proteína chocolate, harina de almendra, cacao, huevos, endulzante natural', 'postre', 180),
('Bowl de Acai', 'Smoothie bowl de acai con toppings de frutas, coco y semillas para un desayuno completo.', 'Pulpa de acai, plátano congelado, granola, coco rallado, semillas de girasol', 'desayuno', 300),
('Wrap Vegetariano', 'Tortilla integral rellena de hummus, vegetales frescos y queso bajo en grasa.', 'Tortilla integral, hummus, lechuga, tomate, pepino, queso fresco', 'almuerzo', 290),
('Té Verde con Limón', 'Bebida antioxidante refrescante para hidratación durante todo el día.', 'Té verde, limón, jengibre fresco, miel opcional', 'bebida', 25);
