import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  accountId: "0108f49268e9f9f7a6250364c6415f8e",
  worker: defineWorker({
    name: "verdurften",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-08",
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ASSETS: bindings.assets(),
    },
  }),
});
