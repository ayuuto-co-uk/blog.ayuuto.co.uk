import { buildAssetManifest } from "@cloudflare/worker-bundler";
import { WorkerEntrypoint } from "cloudflare:workers";

type Env = {
	ASSETS: Fetcher;
};

export default {
	async fetch(request, env): Promise<Response> {
		const url = new URL(request.url);
		const pathname = url.pathname;

		if (pathname.startsWith("/health")) {
			return new Response(JSON.stringify({ status: "ok" }), {
				headers: {
					"User-Agent": "ayuuto.co.uk/0.0.1",
					"Content-Type": "application/json",
				},
			});
		}

		return env.ASSETS.fetch(request);
	},
} satisfies ExportedHandler<Env>;
