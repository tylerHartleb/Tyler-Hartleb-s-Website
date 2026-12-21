import js from "@eslint/js";
import vue from "eslint-plugin-vue";
import prettier from "@vue/eslint-config-prettier/skip-formatting";
import globals from "globals";

export default [
  { ignores: ["dist/**", "amplify/**"] },
  js.configs.recommended,
  ...vue.configs["flat/essential"],
  { files: ["src/**/*.{js,vue}"], languageOptions: { globals: globals.browser } },
  { rules: { "vue/multi-word-component-names": ["error", { ignores: ["Home", "Card", "Project", "Modal"] }] } },
  prettier,
];
