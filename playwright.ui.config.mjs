import {defineConfig} from '@playwright/test';

export default defineConfig({
  testDir:'./tests/browser',
  testMatch:['simplified.spec.mjs','new-features.spec.mjs'],
  timeout:45000,
  workers:1,
  use:{baseURL:'http://127.0.0.1:5185',headless:true,trace:'retain-on-failure'},
  webServer:{command:'npx vite --host 127.0.0.1 --port 5185 --strictPort',url:'http://127.0.0.1:5185',reuseExistingServer:true,timeout:30000},
});
