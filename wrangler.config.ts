import { defineWranglerConfig } from "wrangler/experimental-config";

export default defineWranglerConfig((ctx) => {
	return {
		build: {
			command:
				"hugo  --logLevel=debug --cleanDestinationDir=true --enableGitInfo=true --ignoreCache=true --minify=false",
			// command: "hugo --cleanDestinationDir=true --enableGitInfo=true --ignoreCache=true --minify=false --forceSyncStatic=true",
			// command: "hugo --enableGitInfo=true --minify=false --logLevel=debug",
		},
		uploadSourceMaps: true,
		minify: false,
		types: {
			generate: true,
		},
		assetsDirectory: "./public",
		dev: {
			ip: "0.0.0.0",
			port: 8080,
			host: "localhost",
		},
	};
});
