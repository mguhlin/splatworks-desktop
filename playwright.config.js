const {defineConfig}=require('@playwright/test');
module.exports=defineConfig({
  testDir:'./tests',timeout:120000,workers:2,
  use:{baseURL:'http://127.0.0.1:4194',headless:true},
  projects:[{name:'chromium',use:{browserName:'chromium'}},{name:'webkit',use:{browserName:'webkit'}}],
  webServer:[4194,4195].map(port=>({
    command:'python3 tests/serve.py '+port,
    url:'http://127.0.0.1:'+port,
    reuseExistingServer:!process.env.CI,
  })),
});
