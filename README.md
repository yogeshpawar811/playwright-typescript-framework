# Enterprise-style Playwright TypeScript Framework

Synthetic banking payment application and layered UI/API automation portfolio. No client code or real financial data.

[![Quality gates](https://github.com/yogeshpawar811/playwright-typescript-framework/actions/workflows/regression.yml/badge.svg)](https://github.com/yogeshpawar811/playwright-typescript-framework/actions/workflows/regression.yml)

## Quick start
Requires Node.js 22.
```sh
npm install
npx playwright install chromium firefox webkit
npm run typecheck
npm test
npm run report
```
Run subsets with npm run test:ui, npm run test:api or npm run test:smoke. Set BASE_URL for a compatible external environment.

## Architecture
```mermaid
flowchart TD
 CI[GitHub Actions] --> Runner[Playwright runner]
 Runner --> UI[UI tests]
 Runner --> API[API tests]
 UI --> POM[Page objects]
 API --> Client[API clients]
 POM --> Demo[Synthetic payment application]
 Client --> Demo
 Runner --> Reports[HTML and Allure results]
```
Fixtures inject reusable page objects and API clients. 16 planned executions (10 API and 6 browser) cover creation, retrieval, invalid amounts, duplicate replay, conflicting requests, missing records and UI feedback.

## Reporting
HTML reports via npm run report. Raw Allure results in allure-results; Allure HTML generation requires a compatible CLI. CI uploads diagnostics even on failure.

## Limitations
Portfolio demonstration, not a production banking system. Demo cookie authentication and Ajv response schema validation are included. No production authorization, persistence, real payment rails or ledger. CI exports the generated lockfile as an artifact until it is committed. Execution status must be verified in Actions.

[Interview preparation](docs/INTERVIEW.md).

[Showcase details](docs/SHOWCASE.md).
