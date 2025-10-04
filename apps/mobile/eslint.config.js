import { config } from "@repo/eslint-config/react-native";

export default [
  ...config,
  {
    ignores: ["node_modules/**", ".expo/**", "dist/**"],
  },
];
