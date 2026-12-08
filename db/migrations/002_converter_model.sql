-- Migración 002: Modelo Entidad-Relación para Conversor Bs/USD (H10.2)

CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) NOT NULL UNIQUE,
    username VARCHAR(100) NOT NULL UNIQUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS currency_rates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    source VARCHAR(50) NOT NULL,
    rate NUMERIC(12, 4) NOT NULL CHECK (rate > 0),
    rate_date TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS conversion_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    amount_bs NUMERIC(15, 2) NOT NULL CHECK (amount_bs >= 0),
    amount_usd NUMERIC(15, 2) NOT NULL CHECK (amount_usd >= 0),
    rate_used NUMERIC(12, 4) NOT NULL CHECK (rate_used > 0),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS favorite_pairs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    base_currency VARCHAR(10) NOT NULL,
    target_currency VARCHAR(10) NOT NULL,
    is_active BOOLEAN DEFAULT true,
    CONSTRAINT unique_user_pair UNIQUE (user_id, base_currency, target_currency)
);

CREATE TABLE IF NOT EXISTS user_favorite_rates (
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    rate_id UUID NOT NULL REFERENCES currency_rates(id) ON DELETE CASCADE,
    added_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id, rate_id)
);
