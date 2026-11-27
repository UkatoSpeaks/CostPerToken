import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      // The taste-skill kit's scripts (system.js, motion.js) set up each page on a full load, so internal links stay plain <a>.
      "@next/next/no-html-link-for-pages": "off",
      // Static export with no image optimizer; the images are small SVG logos.
      "@next/next/no-img-element": "off",
      // The kit needs its stylesheets, fonts and its backgrounds.js head script in a fixed order before first paint.
      "@next/next/no-css-tags": "off",
      "@next/next/no-page-custom-font": "off",
      "@next/next/no-sync-scripts": "off",
    },
  },
  {
    // The snapshot script reads untyped JSON from outside APIs.
    files: ["scripts/**"],
    rules: { "@typescript-eslint/no-explicit-any": "off" },
  },
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Third-party design kit and local scratch files.
    "public/assets/**",
    ".taste-skill/**",
  ]),
]);

export default eslintConfig;
