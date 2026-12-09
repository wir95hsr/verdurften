import type { SSRManifest } from 'astro';
import { App } from 'astro/app';
import { handle } from '@astrojs/cloudflare/handler';
import { syncTopOffersToD1, type D1Database } from './lib/liveSync';

interface WorkerEnv {
  DB?: D1Database;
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
        _controller: WorkerScheduledController,
        env: WorkerEnv,
        context: WorkerExecutionContext,
      ) {
        if (!env.DB) {
          console.error(JSON.stringify({ event: 'live_sync_skipped', reason: 'DB binding missing' }));
          return;
        }
        context.waitUntil(
          syncTopOffersToD1(env.DB).catch((err) => {
            console.error(
              JSON.stringify({
                event: 'live_sync_error',
                message: err instanceof Error ? err.message : String(err),
              }),
            );
          }),
        );
      },
    },
  };
}
