import next from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const config = [
  ...next,
  ...nextTs,
  {
    rules: {
      // Internal links are plain <a> on purpose: every page is a full load, which the inline
      // scroll-reveal script (RevealObserver) relies on. <Link> would skip it on navigation.
      "@next/next/no-html-link-for-pages": "off",
      // App Router: <head> in the root layout is the right place; this rule is for the Pages Router.
      "@next/next/no-head-element": "off",
    },
  },
  { ignores: [".next/**", "node_modules/**", "out/**", "next-env.d.ts", "output/**"] },
];

export default config;
