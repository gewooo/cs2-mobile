-- CitiSense Supabase Database Schema
-- Citizen Feedback Platform for Government Services

-- ==================== ENUMS ====================
CREATE TYPE auth_provider AS ENUM ('email', 'google', 'facebook');
CREATE TYPE complaint_type AS ENUM ('complaint', 'suggestion', 'compliment');
CREATE TYPE feedback_status AS ENUM ('pending', 'in_progress', 'on_hold', 'resolved', 'rejected');
CREATE TYPE user_role AS ENUM ('citizen', 'admin');

-- ==================== SERVICE CATEGORIES ====================
CREATE TABLE IF NOT EXISTS service_categories (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    icon_url VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert 12 service categories
INSERT INTO service_categories (name, description) VALUES
    ('Health', 'Hospitals, Clinics, Pharmacies'),
    ('Infrastructure', 'Roads, Bridges, Utilities'),
    ('Social Welfare', 'Benefits, Assistance, Programs'),
    ('Environment', 'Sanitation, Recycling, Pollution'),
    ('Peace and Order', 'Police, Fire, Security'),
    ('Public Facilities', 'Parks, Amenities, Maintenance'),
    ('Economic Services', 'Business, Commerce, Employment'),
    ('Agriculture', 'Farming, Livestock, Crops'),
    ('Education', 'Schools, Training, Libraries'),
    ('Housing', 'Construction, Properties, Rentals'),
    ('Tourism', 'Hotels, Attractions, Recreation'),
    ('Transportation', 'Buses, Routes, Traffic')
ON CONFLICT (name) DO NOTHING;

-- ==================== LOCATIONS (BARANGAYS) ====================
CREATE TABLE IF NOT EXISTS locations (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert barangay locations
INSERT INTO locations (name) VALUES
    ('My location (Anonas)'),
    ('City Hall'),
    ('Anonas'),
    ('Bactad East'),
    ('Bayoas'),
    ('Bolaoen'),
    ('Cabaruan'),
    ('Cabuloan'),
    ('Camanang'),
    ('Camantiles'),
    ('Casantaan'),
    ('Catablan'),
    ('Cayambanaan'),
    ('Consolacion'),
    ('Dilan Paurido'),
    ('Labit Proper'),
    ('Labit West'),
    ('Mabanogbog'),
    ('Macalong'),
    ('Nancalobasaan'),
    ('Oitama'),
    ('Palina East'),
    ('Palina West'),
    ('Pinmaludpod'),
    ('Poblacion'),
    ('Pedro T. Orata'),
    ('San Jose'),
    ('San Vicente'),
    ('Santa Lucia'),
    ('Santo Domingo'),
    ('Sugcong'),
    ('Tipuso'),
    ('Tulong')
ON CONFLICT (name) DO NOTHING;

-- ==================== USERS TABLE ====================
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    citi_id VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL, -- from auth.users, kept for denormalization
    username VARCHAR(100) UNIQUE NOT NULL,
    auth_provider auth_provider NOT NULL DEFAULT 'email',
    avatar_url VARCHAR(255),
    location_id BIGINT REFERENCES locations(id) ON DELETE SET NULL, -- user's barangay
    bio TEXT,
    is_verified BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    user_role user_role DEFAULT 'citizen',
    account_created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_citi_id ON users(citi_id);
CREATE INDEX idx_users_username ON users(username);

-- ==================== USER RELATIONSHIPS ====================
CREATE TABLE IF NOT EXISTS user_follows (
    id BIGSERIAL PRIMARY KEY,
    follower_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    following_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(follower_id, following_id),
    CHECK (follower_id != following_id)
);

CREATE INDEX idx_user_follows_follower ON user_follows(follower_id);
CREATE INDEX idx_user_follows_following ON user_follows(following_id);

-- ==================== USER BLOCKS ====================
CREATE TABLE IF NOT EXISTS user_blocks (
    id BIGSERIAL PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    blocked_user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, blocked_user_id),
    CHECK (user_id != blocked_user_id)
);

CREATE INDEX idx_user_blocks_user ON user_blocks(user_id);

-- ==================== FEEDBACKS TABLE ====================
CREATE TABLE IF NOT EXISTS feedbacks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    feedback_id VARCHAR(50) UNIQUE NOT NULL,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    complaint_type complaint_type NOT NULL,
    service_category_id BIGINT NOT NULL REFERENCES service_categories(id),
    location_id BIGINT REFERENCES locations(id) ON DELETE SET NULL, -- selected barangay or City Hall
    geolocation JSONB, -- {latitude, longitude} - for custom geotagged location
    caption TEXT NOT NULL,
    status feedback_status DEFAULT 'pending',
    is_verified BOOLEAN DEFAULT FALSE,
    rating INTEGER, -- 1-5 scale
    likes_count INTEGER DEFAULT 0,
    discussions_count INTEGER DEFAULT 0,
    shares_count INTEGER DEFAULT 0,
    reports_count INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_feedbacks_user_id ON feedbacks(user_id);
CREATE INDEX idx_feedbacks_service_category ON feedbacks(service_category_id);
CREATE INDEX idx_feedbacks_status ON feedbacks(status);
CREATE INDEX idx_feedbacks_created_at ON feedbacks(created_at DESC);

-- ==================== FEEDBACK MEDIA ====================
CREATE TABLE IF NOT EXISTS feedback_media (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    feedback_id UUID NOT NULL REFERENCES feedbacks(id) ON DELETE CASCADE,
    media_type VARCHAR(50) NOT NULL, -- 'photo' or 'video'
    media_url VARCHAR(255) NOT NULL,
    thumbnail_url VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_feedback_media_feedback_id ON feedback_media(feedback_id);

-- ==================== FEEDBACK STATUS TIMELINE ====================
CREATE TABLE IF NOT EXISTS feedback_status_history (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    feedback_id UUID NOT NULL REFERENCES feedbacks(id) ON DELETE CASCADE,
    previous_status feedback_status,
    new_status feedback_status NOT NULL,
    updated_by UUID REFERENCES users(id),
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_feedback_status_history_feedback_id ON feedback_status_history(feedback_id);
CREATE INDEX idx_feedback_status_history_created_at ON feedback_status_history(created_at DESC);

-- ==================== FEEDBACK STATUS UPDATE MEDIA ====================
CREATE TABLE IF NOT EXISTS feedback_status_media (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    status_history_id UUID NOT NULL REFERENCES feedback_status_history(id) ON DELETE CASCADE,
    media_type VARCHAR(50) NOT NULL, -- 'photo' or 'video'
    media_url VARCHAR(255) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_feedback_status_media_status_history_id ON feedback_status_media(status_history_id);

-- ==================== FEEDBACK LIKES ====================
CREATE TABLE IF NOT EXISTS feedback_likes (
    id BIGSERIAL PRIMARY KEY,
    feedback_id UUID NOT NULL REFERENCES feedbacks(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(feedback_id, user_id)
);

CREATE INDEX idx_feedback_likes_feedback_id ON feedback_likes(feedback_id);
CREATE INDEX idx_feedback_likes_user_id ON feedback_likes(user_id);

-- ==================== FEEDBACK DISCUSSIONS (COMMENTS) ====================
CREATE TABLE IF NOT EXISTS feedback_discussions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    feedback_id UUID NOT NULL REFERENCES feedbacks(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    parent_discussion_id UUID REFERENCES feedback_discussions(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    likes_count INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_feedback_discussions_feedback_id ON feedback_discussions(feedback_id);
CREATE INDEX idx_feedback_discussions_user_id ON feedback_discussions(user_id);
CREATE INDEX idx_feedback_discussions_parent ON feedback_discussions(parent_discussion_id);

-- ==================== DISCUSSION LIKES ====================
CREATE TABLE IF NOT EXISTS discussion_likes (
    id BIGSERIAL PRIMARY KEY,
    discussion_id UUID NOT NULL REFERENCES feedback_discussions(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(discussion_id, user_id)
);

CREATE INDEX idx_discussion_likes_discussion_id ON discussion_likes(discussion_id);
CREATE INDEX idx_discussion_likes_user_id ON discussion_likes(user_id);

-- ==================== FEEDBACK SHARES/REPOSTS ====================
CREATE TABLE IF NOT EXISTS feedback_shares (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    feedback_id UUID NOT NULL REFERENCES feedbacks(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    share_type VARCHAR(50) NOT NULL, -- 'repost', 'link_share', 'social_media'
    target_platform VARCHAR(50), -- 'facebook', 'twitter', 'whatsapp', etc.
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_feedback_shares_feedback_id ON feedback_shares(feedback_id);
CREATE INDEX idx_feedback_shares_user_id ON feedback_shares(user_id);

-- ==================== FEEDBACK REPORTS ====================
CREATE TABLE IF NOT EXISTS feedback_reports (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    feedback_id UUID NOT NULL REFERENCES feedbacks(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    reason TEXT NOT NULL,
    status VARCHAR(50) DEFAULT 'pending', -- 'pending', 'reviewed', 'resolved'
    admin_notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    resolved_at TIMESTAMP WITH TIME ZONE
);

CREATE INDEX idx_feedback_reports_feedback_id ON feedback_reports(feedback_id);
CREATE INDEX idx_feedback_reports_user_id ON feedback_reports(user_id);
CREATE INDEX idx_feedback_reports_status ON feedback_reports(status);

-- ==================== SAVED FEEDBACKS ====================
CREATE TABLE IF NOT EXISTS user_saved_feedbacks (
    id BIGSERIAL PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    feedback_id UUID NOT NULL REFERENCES feedbacks(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, feedback_id)
);

CREATE INDEX idx_user_saved_feedbacks_user_id ON user_saved_feedbacks(user_id);
CREATE INDEX idx_user_saved_feedbacks_feedback_id ON user_saved_feedbacks(feedback_id);

-- ==================== DRAFT FEEDBACKS ====================
CREATE TABLE IF NOT EXISTS user_drafts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    complaint_type complaint_type NOT NULL,
    service_category_id BIGINT REFERENCES service_categories(id),
    location JSONB,
    caption TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_user_drafts_user_id ON user_drafts(user_id);

-- ==================== USER SEARCHES ====================
CREATE TABLE IF NOT EXISTS user_searches (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    search_query TEXT NOT NULL,
    filters JSONB, -- {category, status, location_radius, etc.}
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_user_searches_user_id ON user_searches(user_id);
CREATE INDEX idx_user_searches_created_at ON user_searches(created_at DESC);

-- ==================== NOTIFICATIONS ====================
CREATE TABLE IF NOT EXISTS notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    type VARCHAR(50) NOT NULL, -- 'like', 'comment', 'follow', 'feedback_update', 'reply'
    related_user_id UUID REFERENCES users(id),
    feedback_id UUID REFERENCES feedbacks(id),
    discussion_id UUID REFERENCES feedback_discussions(id),
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_notifications_user_id ON notifications(user_id);
CREATE INDEX idx_notifications_is_read ON notifications(is_read);
CREATE INDEX idx_notifications_created_at ON notifications(created_at DESC);

-- ==================== USER RATINGS ON FEEDBACKS ====================
CREATE TABLE IF NOT EXISTS feedback_ratings (
    id BIGSERIAL PRIMARY KEY,
    feedback_id UUID NOT NULL REFERENCES feedbacks(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(feedback_id, user_id)
);

CREATE INDEX idx_feedback_ratings_feedback_id ON feedback_ratings(feedback_id);
CREATE INDEX idx_feedback_ratings_user_id ON feedback_ratings(user_id);

-- ==================== USER CONFIRMATIONS ON FEEDBACKS ====================
CREATE TABLE IF NOT EXISTS feedback_confirmations (
    id BIGSERIAL PRIMARY KEY,
    feedback_id UUID NOT NULL REFERENCES feedbacks(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    is_confirmed BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(feedback_id, user_id)
);

CREATE INDEX idx_feedback_confirmations_feedback_id ON feedback_confirmations(feedback_id);
CREATE INDEX idx_feedback_confirmations_user_id ON feedback_confirmations(user_id);

-- ==================== SEEN FEEDBACKS ====================
CREATE TABLE IF NOT EXISTS feedback_views (
    id BIGSERIAL PRIMARY KEY,
    feedback_id UUID NOT NULL REFERENCES feedbacks(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    viewed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(feedback_id, user_id)
);

CREATE INDEX idx_feedback_views_feedback_id ON feedback_views(feedback_id);
CREATE INDEX idx_feedback_views_user_id ON feedback_views(user_id);
