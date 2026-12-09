import { defineConfig } from "vitest/config";
import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";
import { playwright } from "@vitest/browser-playwright";

export default defineConfig({
  plugins: [storybookTest({ configDir: "./apps/storybook/.storybook" })],
  optimizeDeps: {
    include: ["@storybook/addon-a11y/preview", "@storybook/react-vite"],
  },
  test: {
    browser: {
      enabled: true,
      provider: playwright(),
      instances: [{ browser: "chromium" }],
      headless: true,
    },
  },
});
