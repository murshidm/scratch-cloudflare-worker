import { defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "scratch-cloudflare-worker",
		compatibilityDate: "2026-12-19",
		entrypoint: "src/index.js",
	},
});
