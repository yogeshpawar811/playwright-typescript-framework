import { defineConfig, devices } from '@playwright/test';
import { baseURL } from './src/config/environment';
export default defineConfig({
 testDir:'./tests', fullyParallel:true, forbidOnly:!!process.env.CI,
 retries:process.env.CI?1:0, workers:process.env.CI?1:undefined,
 reporter:[['list'],['html',{open:'never'}],['allure-playwright']],
 use:{baseURL,trace:'retain-on-failure',screenshot:'only-on-failure',video:'retain-on-failure'},
 projects:[{name:'api',testMatch:'**/api/*.spec.ts'},...(['chromium','firefox','webkit'] as const).map((name,i)=>({name,testMatch:'**/ui/*.spec.ts',use:{...devices[['Desktop Chrome','Desktop Firefox','Desktop Safari'][i]]}}))],
 webServer:process.env.BASE_URL?undefined:{command:'node demo/server.cjs',url:baseURL+'/health',reuseExistingServer:!process.env.CI,timeout:30000}
});