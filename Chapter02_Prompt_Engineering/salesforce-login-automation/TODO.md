# TODO - Salesforce Login Automation Framework Fixes

## Task
Complete and fix the enterprise-level Playwright + Cucumber framework for Salesforce Login (https://login.salesforce.com/).

## Steps
- [x] 1. Fix `cucumber.config.ts` - export plain `IConfiguration` object (no `config()` wrapper, no invalid `timeout` field)
- [x] 2. Refactor `world.ts` to extend standard `World` from `@cucumber/cucumber` (remove `@cucumber/playwright` dependency)
- [x] 3. Reconcile hooks vs world context wiring in `hooks.ts` (register CustomWorld via setWorldConstructor)
- [x] 4. Reconcile `login.steps.ts` to use CustomWorld page/loginPage (remove its own Before/After that conflict)
- [x] 5. Add missing step definition `"I enter valid password"` in `login.steps.ts`
- [x] 6. Update `package.json` scripts to use CLI flags (cucumber v10 doesn't support `.ts` config files)
- [x] 7. Verify with TypeScript compile check (`npm run tsc`) - passes with no errors
- [x] 8. Verify step definitions with cucumber dry-run - all 69 steps defined, no undefined steps
- [x] 9. Run tests (`npm test`) - framework executes against live Salesforce login; 2 scenarios pass
- [x] 10. Increase Cucumber default step timeout from 5000ms to 60000ms via `setDefaultTimeout` in `hooks.ts`

## Runtime Notes (not framework defects)
- Login success/failure scenarios require **real Salesforce credentials** in `.env` (placeholders cannot authenticate)
- Salesforce periodically changes its DOM; selectors like `.logo_img` / remember-me may need updating to current markup
- Screenshots are captured on failure in `reports/screenshots/`
