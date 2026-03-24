CREATE TABLE IF NOT EXISTS products (
    id BIGSERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    short_description TEXT NOT NULL,
    full_description TEXT NOT NULL,
    technology TEXT NOT NULL,
    application_area TEXT NOT NULL,
    price_segment TEXT NOT NULL,
    price NUMERIC(12,2) NOT NULL CHECK (price > 0),
    image_url TEXT NOT NULL,
    is_active BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS rules (
    id BIGSERIAL PRIMARY KEY,
    business_type TEXT NOT NULL,
    goal TEXT NOT NULL,
    budget_level TEXT NOT NULL,
    product_id BIGINT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    explanation TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS requests (
    id BIGSERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    company_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT NOT NULL,
    comment TEXT NOT NULL DEFAULT '',
    product_id BIGINT NULL REFERENCES products(id) ON DELETE SET NULL,
    recommended_product_id BIGINT NULL REFERENCES products(id) ON DELETE SET NULL,
    payback_months NUMERIC(10,2) NULL,
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    status TEXT NOT NULL CHECK (status IN ('new', 'in_progress', 'processed', 'closed'))
);

CREATE TABLE IF NOT EXISTS admin_users (
    id BIGSERIAL PRIMARY KEY,
    login TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL
);
