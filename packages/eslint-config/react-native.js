import { config as reactConfig } from "./react-internal.js";
import reactNativePlugin from "eslint-plugin-react-native";
import globals from "globals";

/**
 * A custom ESLint configuration for React Native applications.
 *
 * @type {import("eslint").Linter.Config[]} */
export const config = [
  ...reactConfig,
  {
    plugins: {
      "react-native": reactNativePlugin,
    },
    languageOptions: {
      globals: {
        ...globals.node,
        ...globals.jest,
      },
    },
    rules: {
      ...reactNativePlugin.configs.all.rules,
      "react-native/no-unused-styles": "warn",
      "react-native/split-platform-components": "warn",
      "react-native/no-inline-styles": "warn",
      "react-native/no-color-literals": "warn",
      "react-native/no-raw-text": "off", // Allow raw text in Expo apps
    },
  },
];
