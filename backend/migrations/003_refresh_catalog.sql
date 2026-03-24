DELETE FROM rules;
DELETE FROM products;

INSERT INTO products (id, name, category, short_description, full_description, technology, application_area, price_segment, price, image_url, is_active) VALUES
(1, 'SFERA TUBE MED', 'Аппарат компрессии и вибрации', 'Медицинский аппарат для деликатных процедур, восстановительных программ и профессионального лимфодренажного воздействия.', 'Аппарат SFERA TUBE MED работает по принципу компрессии и вибрации, ориентирован на медицинский и премиальный эстетический сегмент. Подходит для центров, где важны мягкое воздействие, стабильное качество процедур и профессиональное позиционирование оборудования.', 'Компрессия и вибрация', 'Восстановительные процедуры, лимфодренаж, деликатные протоколы', 'premium', 28900.00, 'https://static.tildacdn.biz/tild3034-3866-4763-b062-373137326633/___2.png', TRUE),
(2, 'B-FLEXY', 'Аппарат вакуумно-роликовой коррекции фигуры', 'Профессиональный аппарат для антицеллюлитных программ, моделирования силуэта и запуска востребованных процедур по телу.', 'B-FLEXY работает по вакуумно-роликовой технологии и подходит салонам, студиям коррекции фигуры и wellness-центрам, которым нужен понятный коммерческий инструмент для процедур по телу с устойчивым спросом.', 'Вакуумно-роликовая технология', 'Коррекция фигуры, антицеллюлитные программы, body shaping', 'medium', 23800.00, 'https://static.tildacdn.biz/tild6532-3663-4332-b139-663430653939/111.png', TRUE),
(3, 'R-SLEEK', 'Аппарат вибро-металлокомпрессии', 'Премиальное решение для интенсивной коррекции фигуры и программ моделирования силуэта.', 'R-SLEEK позиционируется как аппарат вибро-металлокомпрессии для премиального сегмента. Подходит студиям и центрам, где нужен выраженный технологичный продукт для интенсивной работы по телу и высокому среднему чеку.', 'Вибро-металлокомпрессия', 'Интенсивная коррекция фигуры, моделирование силуэта, премиальные процедуры', 'premium', 31900.00, 'https://static.tildacdn.biz/tild3134-3836-4162-a139-623033383930/__1.png', TRUE)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  short_description = EXCLUDED.short_description,
  full_description = EXCLUDED.full_description,
  technology = EXCLUDED.technology,
  application_area = EXCLUDED.application_area,
  price_segment = EXCLUDED.price_segment,
  price = EXCLUDED.price,
  image_url = EXCLUDED.image_url,
  is_active = EXCLUDED.is_active;

INSERT INTO rules (id, business_type, goal, budget_level, product_id, explanation) VALUES
(1, 'beauty_salon', 'body_shaping', 'medium', 2, 'B-FLEXY подходит салону красоты, который хочет запустить востребованные процедуры по коррекции фигуры и быстро монетизировать body-направление.'),
(2, 'beauty_salon', 'premium_body', 'premium', 3, 'R-SLEEK логичен для салона, который делает ставку на премиальные интенсивные процедуры и более высокий средний чек.'),
(3, 'wellness_center', 'body_shaping', 'medium', 2, 'Для wellness-центра B-FLEXY даёт понятный набор процедур по телу и хорошо ложится в курсовые программы.'),
(4, 'spa_center', 'drainage', 'premium', 1, 'SFERA TUBE MED подойдёт для деликатных лимфодренажных и восстановительных протоколов в premium-сегменте.'),
(5, 'medical_center', 'rehabilitation', 'premium', 1, 'Для медицинского центра SFERA TUBE MED выглядит наиболее уместным выбором за счёт мягкого воздействия и профессионального позиционирования.'),
(6, 'beauty_clinic', 'premium_body', 'premium', 3, 'R-SLEEK соответствует формату клиники или премиального центра, где важен технологичный имидж и интенсивные протоколы по телу.'),
(7, 'clinic', 'multi_service', 'premium', 1, 'Если нужен универсальный акцент на деликатные и восстановительные процедуры, SFERA TUBE MED является более безопасным стратегическим выбором.'),
(8, 'spa_center', 'body_shaping', 'medium', 2, 'Для SPA-центра B-FLEXY даёт коммерчески понятный набор процедур по коррекции фигуры и антицеллюлитному уходу.')
ON CONFLICT (id) DO UPDATE SET
  business_type = EXCLUDED.business_type,
  goal = EXCLUDED.goal,
  budget_level = EXCLUDED.budget_level,
  product_id = EXCLUDED.product_id,
  explanation = EXCLUDED.explanation;

UPDATE requests
SET product_id = CASE
    WHEN product_id IS NULL THEN NULL
    WHEN product_id IN (1, 2, 3) THEN product_id
    ELSE NULL
  END,
  recommended_product_id = CASE
    WHEN recommended_product_id IS NULL THEN NULL
    WHEN recommended_product_id IN (1, 2, 3) THEN recommended_product_id
    ELSE NULL
  END;

SELECT setval('products_id_seq', (SELECT MAX(id) FROM products));
SELECT setval('rules_id_seq', (SELECT MAX(id) FROM rules));
