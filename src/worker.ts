import type { SSRManifest } from 'astro';
import { App } from 'astro/app';
import { handle } from '@astrojs/cloudflare/handler';
import { syncMonthPricesToD1, syncTopOffersToD1, type D1Database } from './lib/liveSync';
import { checkPriceAlerts, type AlertEnv } from './lib/priceAlert';
import type { PriceDb } from './lib/priceData';
import { getTrackedDestination } from './lib/priceView';
import { syncOperatorPricesToD1 } from './lib/operatorPrices';

/** Eigener Cron für den Veranstalter-Vergleich, damit jeder Lauf unter dem Abruf-Limit je Aufruf bleibt. */
const OPERATOR_CRON = '45 */3 * * *';

interface WorkerEnv extends AlertEnv {
  DB?: D1Database;
  ENABLE_LIVE_SYNC_CRON?: string;
  [key: string]: unknown;
}

interface WorkerExecutionContext {
  waitUntil(promise: Promise<unknown>): void;
  passThroughOnException(): void;
}

interface WorkerScheduledController {
  cron: string;
  scheduledTime: number;
  noRetry(): void;
}

export function createExports(manifest: SSRManifest) {
  const app = new App(manifest);

  return {
    default: {
      async fetch(request: Request, env: WorkerEnv, context: WorkerExecutionContext) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        return await handle(manifest, app, request, env as any, context as any);
      },
      async scheduled(
        controller: WorkerScheduledController,
        env: WorkerEnv,
        context: WorkerExecutionContext,
      ) {
        // Feature-Flag (Schritt 1.0a): api.specials.de ist nicht ueber api.tbe2.io/v1 dokumentiert/vertraglich hinterlegt
        if (env.ENABLE_LIVE_SYNC_CRON !== 'true') {
          console.log(JSON.stringify({ event: 'live_sync_skipped', reason: 'disabled_by_feature_flag' }));
          return;
        }
        if (!env.DB) {
          console.error(JSON.stringify({ event: 'live_sync_skipped', reason: 'DB binding missing' }));
          return;
        }
        const db = env.DB;
        if (controller.cron === OPERATOR_CRON) {
          context.waitUntil(
            syncOperatorPricesToD1(db as unknown as PriceDb, controller.scheduledTime || Date.now())
              .then((r) => console.log(JSON.stringify({ event: 'operator_prices_saved', ...r })))
              .catch((err) => {
                console.error(
                  JSON.stringify({
                    event: 'operator_prices_error',
                    message: err instanceof Error ? err.message : String(err),
                  }),
                );
              }),
          );
          return;
        }
        context.waitUntil(
          (async () => {
            await syncTopOffersToD1(db).catch((err) => {
              console.error(
                JSON.stringify({
                  event: 'live_sync_error',
                  message: err instanceof Error ? err.message : String(err),
                }),
              );
            });
            // Phase 3: Preisalarme (nur aktiv, wenn ein Mail-Dienst eingerichtet ist)
            await checkPriceAlerts(db as unknown as PriceDb, env, (slug) => getTrackedDestination(slug)?.name ?? slug)
              .then((r) => r.checked > 0 && console.log(JSON.stringify({ event: 'price_alerts', ...r })))
              .catch((err) => {
                console.error(
                  JSON.stringify({
                    event: 'price_alert_error',
                    message: err instanceof Error ? err.message : String(err),
                  }),
                );
              });
            // Phase 2: Monatspreise (ein Reisemonat pro Lauf, rollierend)
            await syncMonthPricesToD1(db, controller.scheduledTime || Date.now()).catch((err) => {
              console.error(
                JSON.stringify({
                  event: 'price_monthly_error',
                  message: err instanceof Error ? err.message : String(err),
                }),
              );
            });
          })(),
        );
      },
    },
  };
}
