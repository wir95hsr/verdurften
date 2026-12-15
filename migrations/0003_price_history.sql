-- Phase 2: Preisverläufe (wird zusätzlich bei jedem Cron-Lauf per CREATE TABLE IF NOT EXISTS sichergestellt)
CREATE TABLE IF NOT EXISTS price_daily (
    day TEXT NOT NULL,
    region_slug TEXT NOT NULL,
    country_slug TEXT NOT NULL,
    min_price INTEGER NOT NULL,
    median_price INTEGER NOT NULL,
    offer_count INTEGER NOT NULL,
    cheapest_json TEXT,
    observed_at TEXT NOT NULL,
    PRIMARY KEY (day, region_slug)
  );

CREATE INDEX IF NOT EXISTS idx_price_daily_region ON price_daily(region_slug, day);

CREATE TABLE IF NOT EXISTS price_monthly (
    travel_month TEXT NOT NULL,
    region_slug TEXT NOT NULL,
    country_slug TEXT NOT NULL,
    min_price INTEGER NOT NULL,
    median_price INTEGER NOT NULL,
    offer_count INTEGER NOT NULL,
    cheapest_json TEXT,
    observed_at TEXT NOT NULL,
    PRIMARY KEY (travel_month, region_slug)
  );

CREATE INDEX IF NOT EXISTS idx_price_monthly_region ON price_monthly(region_slug, travel_month);

-- Phase 3: Preisalarm (Double-Opt-in), wird bei Bedarf auch zur Laufzeit angelegt
CREATE TABLE IF NOT EXISTS price_alerts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL,
    region_slug TEXT NOT NULL,
    max_price INTEGER NOT NULL,
    token TEXT NOT NULL UNIQUE,
    status TEXT NOT NULL DEFAULT 'pending',
    created_at TEXT NOT NULL,
    confirmed_at TEXT,
    last_sent_at TEXT,
    last_price INTEGER
  );
CREATE INDEX IF NOT EXISTS idx_price_alerts_status ON price_alerts(status, region_slug);
CREATE INDEX IF NOT EXISTS idx_price_alerts_email ON price_alerts(email);
