import { defineConfig } from "vite-plus";

export default defineConfig({
  staged: {
    "*": "vp check --fix",
  },
  fmt: {
    printWidth: 100,
    ignorePatterns: ["**/dist/**", "pnpm-lock.yaml"],
  },
  lint: {
    plugins: ["typescript"],
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: { "vite-plus/prefer-vite-plus-imports": "error" },
    options: { typeAware: true, typeCheck: true },
    ignorePatterns: ["**/dist/**"],
    overrides: [
      {
        files: ["apps/**", "packages/ui/**"],
        plugins: ["react"],
        env: { browser: true },
      },
    ],
  },
  run: {
    cache: true,
  },
});
