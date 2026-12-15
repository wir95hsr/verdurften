import type { APIRoute } from 'astro';
import { getSitemapUrlsByType, sitemapResponse } from '../../lib/sitemaps';

// Eine Quelle für alle Sitemaps: src/lib/sitemaps.ts (gleiche Regeln wie noindex auf den Seiten).
export const GET: APIRoute = () => sitemapResponse(getSitemapUrlsByType('sehenswuerdigkeiten'));
