-- Clear existing data
DELETE FROM feedbacks;
DELETE FROM users;

-- Re-insert 5 fake users
-- Location IDs are based on schema (1='My location (Anonas)', etc.)
INSERT INTO users (
  id,
  citi_id,
  email,
  username,
  auth_provider,
  avatar_url,
  location_id,
  bio,
  is_verified,
  is_active,
  user_role,
  account_created_at,
  updated_at
) VALUES
(gen_random_uuid(), 'CITI0001', 'juan.dela.cruz@email.com', 'juan_delacruz', 'email', null, 1, 'Bio 1', true, true, 'citizen', NOW(), NOW()),
(gen_random_uuid(), 'CITI0002', 'maria.santos@email.com', 'maria_santos', 'email', null, 5, 'Bio 2', true, true, 'citizen', NOW(), NOW()),
(gen_random_uuid(), 'CITI0003', 'alex.reyes@email.com', 'alex_reyes', 'email', null, 8, 'Bio 3', false, true, 'citizen', NOW(), NOW()),
(gen_random_uuid(), 'CITI0004', 'carlos.garcia@email.com', 'carlos_garcia', 'email', null, 12, 'Bio 4', true, true, 'citizen', NOW(), NOW()),
(gen_random_uuid(), 'CITI0005', 'rosa.morales@email.com', 'rosa_morales', 'email', null, 2, 'Bio 5', true, true, 'citizen', NOW(), NOW());

-- Insert 5 fake feedbacks with specific scenarios
-- Scenarios:
-- 1. Unverified, Pending (Should show NO status tag, NO banner)
-- 2. Verified, In Progress (Should show "This feedback is in progress" banner)
-- 3. Verified, On Hold (Should show "This feedback is on hold" banner)
-- 4. Verified, Resolved (Should show "This feedback is resolved" banner)
-- 5. Unverified, Pending (Another pending one)

-- Note: user_ids are selected dynamically

INSERT INTO feedbacks (
  id,
  feedback_id,
  user_id,
  complaint_type,
  service_category_id,
  location_id,
  geolocation,
  caption,
  status,
  is_verified,
  rating,
  likes_count,
  discussions_count,
  shares_count,
  reports_count,
  created_at,
  updated_at
) VALUES
-- 1. Unverified, Pending
(
  gen_random_uuid(), 'FB-000001', (SELECT id FROM users WHERE username = 'juan_delacruz'),
  'complaint', 9, 1, 
  '{"latitude": 14.5994, "longitude": 121.0347}', 
  'Lubak lubak na daan sa Anonas.', 
  'pending', false, null, 10, 2, 0, 0, NOW() - INTERVAL '2 hours', NOW()
),
-- 2. Verified, In Progress
(
  gen_random_uuid(), 'FB-000002', (SELECT id FROM users WHERE username = 'maria_santos'),
  'complaint', 2, 5, 
  '{"latitude": 14.6091, "longitude": 121.0245}', 
  'Walang tubig maghapon dito sa amin.', 
  'in_progress', true, null, 45, 12, 5, 0, NOW() - INTERVAL '5 hours', NOW()
),
-- 3. Verified, On Hold
(
  gen_random_uuid(), 'FB-000003', (SELECT id FROM users WHERE username = 'alex_reyes'),
  'suggestion', 6, 8, 
  '{"latitude": 14.6352, "longitude": 121.0175}', 
  'Sana po magkaroon ng solar street lights.', 
  'on_hold', true, null, 25, 4, 2, 0, NOW() - INTERVAL '1 day', NOW()
),
-- 4. Verified, Resolved
(
  gen_random_uuid(), 'FB-000004', (SELECT id FROM users WHERE username = 'carlos_garcia'),
  'compliment', 4, 12, 
  '{"latitude": 14.5890, "longitude": 121.0450}', 
  'Salamat sa mabilis na paghakot ng basura.', 
  'resolved', true, 5, 100, 20, 15, 0, NOW() - INTERVAL '2 days', NOW()
),
-- 5. Unverified, Pending
(
  gen_random_uuid(), 'FB-000005', (SELECT id FROM users WHERE username = 'rosa_morales'),
  'complaint', 1, 2, 
  '{"latitude": 14.6123, "longitude": 121.0289}', 
  'Masungit na staff sa health center.', 
  'pending', false, 1, 5, 1, 0, 0, NOW() - INTERVAL '30 minutes', NOW()
);

-- Verify
SELECT 'Users and Feedbacks Re-created' as info;
SELECT u.username, f.status, f.is_verified, f.caption FROM feedbacks f JOIN users u ON f.user_id = u.id ORDER BY f.created_at DESC;
