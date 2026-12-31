import js from "@eslint/js";
import eslintConfigPrettier from "eslint-config-prettier/flat";
import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";

export default defineConfig([
	{
		ignores: [
			".agents/**",
			".claude/**",
			".cloudflare/**",
			".ignore/**",
			".wrangler/**",
			"dist/**",
			"node_modules/**",
			"public/**",
			"resources/**",
			"test/**",
			"content/**",
			"content.bak/**",
			"layouts/**",
			"static/**",
		],
	},
	js.configs.recommended,
	...tseslint.configs.recommended,
	{
		rules: {
			"@typescript-eslint/no-unused-vars": [
				"error",
				{
					argsIgnorePattern: "^_",
					varsIgnorePattern: "^_",
				},
			],
		},
	},
	eslintConfigPrettier,
]);
