import next from "eslint-config-next/core-web-vitals";
import ts from "eslint-config-next/typescript";
export default [
  ...next,
  ...ts,
  {
    ignores: [
      ".research/**",
      "qa/**",
      ".next/**",
      "node_modules/**",
      "next-env.d.ts",
    ],
  },
];
