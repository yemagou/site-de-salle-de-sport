-- Insert sample coaches (users with coach role)
INSERT INTO users (email, password_hash, first_name, last_name, subscription_plan) VALUES
('marie.dubois@fitpro.cm', '$2a$10$example_hash_1', 'Marie', 'Dubois', 'elite'),
('sophie.martin@fitpro.cm', '$2a$10$example_hash_2', 'Sophie', 'Martin', 'elite'),
('thomas.bernard@fitpro.cm', '$2a$10$example_hash_3', 'Thomas', 'Bernard', 'elite'),
('marc.leroy@fitpro.cm', '$2a$10$example_hash_4', 'Marc', 'Leroy', 'elite')
ON CONFLICT (email) DO NOTHING;

-- Insert sample classes
INSERT INTO classes (title, description, category, level, duration, max_spots, coach_id, image_url) VALUES
('Yoga Flow', 'Enchaînements fluides pour améliorer flexibilité et équilibre', 'Yoga', 'Débutant', 60, 15, (SELECT id FROM users WHERE email = 'sophie.martin@fitpro.cm'), '/yoga-class.png'),
('HIIT Intense', 'Entraînement par intervalles à haute intensité', 'Cardio', 'Avancé', 45, 12, (SELECT id FROM users WHERE email = 'marie.dubois@fitpro.cm'), '/hiit-workout-gym.jpg'),
('Musculation', 'Renforcement musculaire complet', 'Musculation', 'Intermédiaire', 60, 10, (SELECT id FROM users WHERE email = 'thomas.bernard@fitpro.cm'), '/weight-training-gym.jpg'),
('Pilates', 'Renforcement du centre du corps', 'Pilates', 'Tous niveaux', 50, 15, (SELECT id FROM users WHERE email = 'sophie.martin@fitpro.cm'), '/pilates-class.png'),
('Cardio Boxing', 'Combinaison de boxe et cardio', 'Cardio', 'Intermédiaire', 45, 12, (SELECT id FROM users WHERE email = 'marc.leroy@fitpro.cm'), '/boxing-workout.jpg'),
('Spinning', 'Cours de vélo en salle', 'Cardio', 'Tous niveaux', 45, 20, (SELECT id FROM users WHERE email = 'marie.dubois@fitpro.cm'), '/spinning-bike-class.jpg')
ON CONFLICT DO NOTHING;

-- Insert sample class sessions for the next 7 days
INSERT INTO class_sessions (class_id, session_date, start_time, end_time, available_spots) VALUES
-- Monday
((SELECT id FROM classes WHERE title = 'Yoga Flow'), CURRENT_DATE + INTERVAL '1 day', '09:00', '10:00', 8),
((SELECT id FROM classes WHERE title = 'HIIT Intense'), CURRENT_DATE + INTERVAL '1 day', '18:00', '18:45', 3),
-- Tuesday
((SELECT id FROM classes WHERE title = 'Musculation'), CURRENT_DATE + INTERVAL '2 days', '10:00', '11:00', 5),
((SELECT id FROM classes WHERE title = 'Pilates'), CURRENT_DATE + INTERVAL '2 days', '19:00', '19:50', 10),
-- Wednesday
((SELECT id FROM classes WHERE title = 'Cardio Boxing'), CURRENT_DATE + INTERVAL '3 days', '18:30', '19:15', 2),
-- Thursday
((SELECT id FROM classes WHERE title = 'Yoga Flow'), CURRENT_DATE + INTERVAL '4 days', '09:00', '10:00', 12),
((SELECT id FROM classes WHERE title = 'Spinning'), CURRENT_DATE + INTERVAL '4 days', '19:00', '19:45', 15),
-- Friday
((SELECT id FROM classes WHERE title = 'HIIT Intense'), CURRENT_DATE + INTERVAL '5 days', '18:00', '18:45', 8),
-- Saturday
((SELECT id FROM classes WHERE title = 'Musculation'), CURRENT_DATE + INTERVAL '6 days', '10:00', '11:00', 7),
((SELECT id FROM classes WHERE title = 'Yoga Flow'), CURRENT_DATE + INTERVAL '6 days', '11:30', '12:30', 10)
ON CONFLICT DO NOTHING;

-- Insert sample news
INSERT INTO news (title, excerpt, content, category, image_url, author_id, featured, published, published_at) VALUES
('Nouveaux cours de Yoga disponibles dès lundi !', 
 'Nous sommes ravis d''annoncer l''arrivée de nouveaux cours de Yoga Flow avec Coach Sophie.',
 'Nous sommes ravis d''annoncer l''arrivée de nouveaux cours de Yoga Flow avec Coach Sophie. Inscrivez-vous dès maintenant pour profiter de cette nouvelle offre.',
 'Nouveautés',
 '/news-yoga.jpg',
 (SELECT id FROM users WHERE email = 'sophie.martin@fitpro.cm'),
 true,
 true,
 CURRENT_TIMESTAMP - INTERVAL '1 day'),
('Challenge Fitness de Février - Inscriptions ouvertes',
 'Rejoignez notre challenge mensuel et gagnez des prix !',
 'Rejoignez notre challenge mensuel et gagnez des prix ! 30 jours d''entraînement intensif avec suivi personnalisé.',
 'Événements',
 '/news-challenge.jpg',
 (SELECT id FROM users WHERE email = 'marie.dubois@fitpro.cm'),
 false,
 true,
 CURRENT_TIMESTAMP - INTERVAL '2 days')
ON CONFLICT DO NOTHING;

-- Insert sample premium content
INSERT INTO premium_content (title, description, content_type, duration, thumbnail_url, required_plan) VALUES
('Programme Complet de Prise de Masse', '12 semaines de programme détaillé', 'program', '12 semaines', '/premium-mass-program.jpg', 'premium'),
('Masterclass HIIT Avancé', 'Techniques avancées de HIIT', 'video', '45 min', '/premium-hiit-masterclass.jpg', 'premium'),
('Guide Nutrition Personnalisée', 'Calculez vos macros et créez votre plan', 'guide', 'PDF 50 pages', '/premium-nutrition-guide.jpg', 'premium'),
('Série Yoga Thérapeutique', '6 séances de yoga pour soulager les douleurs', 'series', '6 vidéos', '/premium-yoga-therapy.jpg', 'elite'),
('Programme Sèche Extrême', '8 semaines pour atteindre votre meilleur physique', 'program', '8 semaines', '/premium-cutting-program.jpg', 'elite'),
('Recettes Fitness Gourmet', '50 recettes healthy et délicieuses', 'ebook', 'PDF 80 pages', '/premium-recipes.jpg', 'elite')
ON CONFLICT DO NOTHING;
