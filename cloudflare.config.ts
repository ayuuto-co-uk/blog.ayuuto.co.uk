import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig((ctx) => {
	return {
		accountId: "9abb43110d3ec8f138b3fef00ba1e16b",
		worker: {
			name: "blog-ayuuto-co-uk",
			compatibilityDate: "2026-12-31",
			compatibilityFlags: ["nodejs_compat"],
			entrypoint,
			observability: {
				enabled: true,
				logs: { enabled: true },
				traces: { enabled: true, headSamplingRate: 0.05 },
				issues: { enabled: true },
			},
			domains: [
				{
					hostname: "blog.ayuuto.co.uk",
					production: true,
					previews: true,
				},
			],
			workersDev: true,
			previewUrls: true,
			cache: {
				enabled: false,
			},
			assets: {
				// basePath: "/",
				htmlHandling: "drop-trailing-slash",
				notFoundHandling: "404-page",
			},
			env: {
				ASSETS: bindings.assets(),
			},
		},
	};
});
