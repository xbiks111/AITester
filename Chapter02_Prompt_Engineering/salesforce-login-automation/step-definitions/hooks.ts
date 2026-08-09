/**
 * Cucumber Hooks for Salesforce Login Automation
 * Implements setup/teardown logic with tag-based execution
 */

import { Before, After, BeforeAll, AfterAll, BeforeStep, AfterStep, setWorldConstructor, setDefaultTimeout, Status } from '@cucumber/cucumber';
import { Page, chromium, firefox, webkit, Browser, BrowserContext } from '@playwright/test';
import { CustomWorld } from '../support/world';
import { AutomationError } from '../support/exception-handler';
import * as dotenv from 'dotenv';
import * as fs from 'fs';
import * as path from 'path';

dotenv.config();

// Set a generous default step timeout for real-world navigation (Salesforce can be slow)
const DEFAULT_STEP_TIMEOUT = parseInt(process.env.DEFAULT_TIMEOUT || '60000', 10);
setDefaultTimeout(DEFAULT_STEP_TIMEOUT);

setWorldConstructor(CustomWorld);

let browser: Browser;
let context: BrowserContext;
let page: Page;

function getTagNames(pickle: { tags: readonly { name: string }[] }): string[] {
  return pickle.tags.map(tag => tag.name);
}

BeforeAll(async function () {
  console.log('========================================');
  console.log('Salesforce Login Automation Test Suite');
  console.log('========================================');
  console.log(`Environment: ${process.env.NODE_ENV || 'test'}`);
  console.log(`Base URL: ${process.env.SALESFORCE_LOGIN_URL || 'https://login.salesforce.com/?locale=in'}`);
  console.log(`Browser: ${process.env.BROWSER || 'chromium'}`);
  console.log(`Headless: ${process.env.HEADLESS !== 'false'}`);
  console.log('========================================');

  const browserType = process.env.BROWSER || 'chromium';
  const headless = process.env.HEADLESS !== 'false';

  try {
    switch (browserType) {
      case 'chromium':
        browser = await chromium.launch({ headless });
        break;
      case 'firefox':
        browser = await firefox.launch({ headless });
        break;
      case 'webkit':
        browser = await webkit.launch({ headless });
        break;
      default:
        browser = await chromium.launch({ headless });
    }
  } catch (error) {
    throw new AutomationError(
      `Failed to launch browser: ${browserType}`,
      'BROWSER_ERROR',
      { browserType, headless, originalError: error instanceof Error ? error.message : String(error) }
    );
  }
});

AfterAll(async function () {
  try {
    if (browser) {
      await browser.close();
    }
  } catch (error) {
    console.error('Error closing browser:', error);
  }
  console.log('========================================');
  console.log('Test Suite Completed');
  console.log('========================================');
});

Before({ tags: '@smoke or @regression or @valid or @invalid' }, async function ({ pickle }) {
  const tagNames = getTagNames(pickle);
  console.log(`\n[SETUP] Starting scenario: "${pickle.name}"`);
  console.log(`[SETUP] Tags: ${tagNames.join(', ')}`);
  console.log(`[SETUP] Start time: ${new Date().toISOString()}`);

  try {
    context = await browser.newContext({
      viewport: {
        width: parseInt(process.env.VIEWPORT_WIDTH || '1920', 10),
        height: parseInt(process.env.VIEWPORT_HEIGHT || '1080', 10)
      },
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
      javaScriptEnabled: true,
      ignoreHTTPSErrors: true
    });

    page = await context.newPage();

    const world = this as CustomWorld;
    world.initializeContext(page);
    world.setScenarioInfo(pickle.name, tagNames);

    await page.context().setExtraHTTPHeaders({
      'Accept-Language': 'en-US,en;q=0.9'
    });

    console.log(`[SETUP] Browser context created with viewport: ${process.env.VIEWPORT_WIDTH || '1920'}x${process.env.VIEWPORT_HEIGHT || '1080'}`);
  } catch (error) {
    throw new AutomationError(
      'Failed to set up test scenario',
      'BROWSER_ERROR',
      { scenarioName: pickle.name, tags: tagNames, originalError: error instanceof Error ? error.message : String(error) }
    );
  }
});

After({ tags: '@smoke or @regression or @valid or @invalid' }, async function ({ result, pickle }) {
  const world = this as CustomWorld;
  const testStartTime = world.getTestStartTime();
  const endTime = new Date();
  const duration = endTime.getTime() - testStartTime.getTime();

  console.log(`\n[TEARDOWN] Scenario: "${pickle.name}"`);
  console.log(`[TEARDOWN] Status: ${result?.status || 'unknown'}`);
  console.log(`[TEARDOWN] Duration: ${duration}ms`);
  console.log(`[TEARDOWN] End time: ${endTime.toISOString()}`);

  if (result?.status === Status.FAILED) {
    const screenshotDir = path.join(process.cwd(), 'reports', 'screenshots');
    if (!fs.existsSync(screenshotDir)) {
      fs.mkdirSync(screenshotDir, { recursive: true });
    }

    const screenshotPath = path.join(
      screenshotDir,
      `${pickle.name.replace(/\s+/g, '_').replace(/[^a-zA-Z0-9_]/g, '')}-${Date.now()}.png`
    );

    try {
      await page.screenshot({ path: screenshotPath, fullPage: true });
      console.log(`[TEARDOWN] Screenshot saved: ${screenshotPath}`);
    } catch (error) {
      console.error('[TEARDOWN] Failed to save screenshot:', error);
    }

    try {
      await page.context().tracing.stop({
        path: path.join(
          process.cwd(),
          'reports',
          'traces',
          `${pickle.name.replace(/\s+/g, '_').replace(/[^a-zA-Z0-9_]/g, '')}-${Date.now()}.zip`
        )
      });
    } catch (error) {
      console.error('[TEARDOWN] Failed to save trace:', error);
    }
  }

  try {
    await page.close();
    await context.close();
    console.log('[TEARDOWN] Browser context and page closed successfully');
  } catch (error) {
    console.error('[TEARDOWN] Error during cleanup:', error);
  }
});

Before({ tags: '@valid' }, async function () {
  console.log('[VALID LOGIN] Setting up valid login scenario');
});

Before({ tags: '@invalid' }, async function () {
  console.log('[INVALID LOGIN] Setting up invalid login scenario');
});

Before({ tags: '@smoke' }, async function () {
  console.log('[SMOKE TEST] Running smoke test scenario');
});

Before({ tags: '@regression' }, async function () {
  console.log('[REGRESSION TEST] Running regression test scenario');
});

Before({ tags: '@critical' }, async function () {
  console.log('[CRITICAL TEST] Running critical test scenario');
});

Before({ tags: '@rememberme' }, async function () {
  console.log('[REMEMBER ME] Testing remember me functionality');
});

BeforeStep(async function ({ pickleStep }) {
  console.log(`[STEP] Executing: ${pickleStep.text}`);
});

AfterStep(async function ({ result, pickleStep }) {
  if (result.status === Status.FAILED) {
    console.error(`[STEP FAILED] ${pickleStep.text}`);
    console.error(`[STEP ERROR] ${result.exception?.message || 'Unknown error'}`);
  }
});

Before({ tags: '@login' }, async function () {
  console.log('[LOGIN] Login page test scenario');
});

Before({ tags: '@ui' }, async function () {
  console.log('[UI TEST] UI element verification scenario');
});

Before({ tags: '@functional' }, async function () {
  console.log('[FUNCTIONAL TEST] Functional test scenario');
});

Before({ tags: '@credentials' }, async function () {
  console.log('[CREDENTIALS TEST] Credentials validation scenario');
});
