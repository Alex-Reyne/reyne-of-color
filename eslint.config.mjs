import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    // The Sanity Studio is a standalone app with its own toolchain and
    // node_modules; the app's config cannot resolve `sanity`/`@sanity/vision`,
    // so keep app linting scoped away from studio/.
    ignores: ["studio/**"],
  },
];

export default eslintConfig;
