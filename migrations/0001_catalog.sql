CREATE TABLE IF NOT EXISTS countries (
  slug TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  continent TEXT NOT NULL DEFAULT 'Weltweit',
  flag TEXT NOT NULL DEFAULT '🌍',
  starting_price INTEGER NOT NULL DEFAULT 299,
  data TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS regions (
  slug TEXT PRIMARY KEY,
  country_slug TEXT NOT NULL,
  name TEXT NOT NULL,
  data TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_regions_country ON regions(country_slug);

CREATE TABLE IF NOT EXISTS cities (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL,
  country_slug TEXT NOT NULL,
  region_slug TEXT NOT NULL,
  name TEXT NOT NULL,
  data TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_cities_slug ON cities(slug);
CREATE INDEX IF NOT EXISTS idx_cities_region ON cities(region_slug);
CREATE INDEX IF NOT EXISTS idx_cities_country ON cities(country_slug);

CREATE TABLE IF NOT EXISTS hotels (
  slug TEXT PRIMARY KEY,
  country_slug TEXT NOT NULL,
  region_slug TEXT NOT NULL,
  city_slug TEXT NOT NULL DEFAULT '',
  name TEXT NOT NULL,
  rating REAL NOT NULL DEFAULT 8.5,
  price_from INTEGER NOT NULL DEFAULT 299,
  data TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_hotels_country ON hotels(country_slug);
CREATE INDEX IF NOT EXISTS idx_hotels_region ON hotels(region_slug);
CREATE INDEX IF NOT EXISTS idx_hotels_city ON hotels(city_slug);

CREATE TABLE IF NOT EXISTS excursions (
  id TEXT PRIMARY KEY,
  country_slug TEXT NOT NULL,
  region_slug TEXT NOT NULL,
  city_slug TEXT NOT NULL DEFAULT '',
  title TEXT NOT NULL,
  price_from INTEGER NOT NULL DEFAULT 29,
  data TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_excursions_country ON excursions(country_slug);
CREATE INDEX IF NOT EXISTS idx_excursions_region ON excursions(region_slug);
CREATE INDEX IF NOT EXISTS idx_excursions_city ON excursions(city_slug);

CREATE TABLE IF NOT EXISTS sights (
  slug TEXT PRIMARY KEY,
  country_slug TEXT NOT NULL,
  region_slug TEXT NOT NULL,
  city_slug TEXT NOT NULL,
  name TEXT NOT NULL,
  price_from INTEGER NOT NULL DEFAULT 0,
  data TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_sights_country ON sights(country_slug);
CREATE INDEX IF NOT EXISTS idx_sights_region ON sights(region_slug);
CREATE INDEX IF NOT EXISTS idx_sights_city ON sights(city_slug);
