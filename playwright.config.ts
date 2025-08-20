import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  // 📁 Kde jsou umístěné testovací soubory
  testDir: './ui-tests',

  // Run tests in files in parallel
  fullyParallel: true,

  // ⏱️ Maximální doba běhu jednoho testu
  timeout: 30 * 1000, // 30 sekund

  // 🔁 Kolikrát opakovat test, pokud selže (např. na CI)
  retries: 1,

  // ✅ Timeout pro `expect(...)` – např. čekání na zobrazení elementu
  expect: {
    timeout: 5000,
  },

  // 🧪 Výchozí nastavení pro každý test
  use: {
    baseURL: 'https://lovable.dev/projects/96f629c9-6031-4f68-8bd0-680a3c64b6e3',

    // 📸 Screenshot jen při selhání testu
    screenshot: 'on',

    // 🎥 Video jen při selhání – hodí se pro debug
    video: 'retain-on-failure',

    // 🧼 Vyčisti stav před každým testem
    actionTimeout: 0, // žádné globální timeouty
    trace: 'on-first-retry', // povolí trace při prvním selhání
  },

  // 🧪 Projekty = prohlížeče nebo zařízení, ve kterých se testuje
  projects: [
    {
      name: 'Chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'Firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'WebKit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
  // 🧾 Report ve formátu HTML
  reporter: [['html', { open: 'never' }]],
});
