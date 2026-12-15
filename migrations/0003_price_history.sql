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
