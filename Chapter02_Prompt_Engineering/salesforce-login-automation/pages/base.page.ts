/**
 * Base Page Class for Salesforce Login Automation Framework
 * Provides common methods and utilities for all page objects
 */

import { Page, Locator, expect, PageScreenshotOptions } from '@playwright/test';
import {
  AutomationError,
  ElementNotFoundError,
  ElementNotVisibleError,
  ElementNotInteractableError,
  TimeoutError,
  NavigationError,
  ExceptionHandler
} from '../support/exception-handler';

export abstract class BasePage {
  protected readonly page: Page;
  protected readonly baseURL: string;
  protected readonly defaultTimeout: number;

  constructor(page: Page, baseURL?: string) {
    this.page = page;
    this.baseURL = baseURL || process.env.SALESFORCE_LOGIN_URL || 'https://login.salesforce.com/?locale=in';
    this.defaultTimeout = parseInt(process.env.DEFAULT_TIMEOUT || '60000', 10);
  }

  public async navigateTo(url: string): Promise<void> {
    return ExceptionHandler.wrapAsync(async () => {
      try {
        await this.page.goto(url, { timeout: this.defaultTimeout });
        await this.waitForLoadState('networkidle');
      } catch (error) {
        throw new NavigationError(url, {
          originalError: error instanceof Error ? error.message : String(error)
        });
      }
    }, { url, page: this.page.url() });
  }

  public async waitForLoadState(
    state: 'load' | 'domcontentloaded' | 'networkidle' = 'networkidle',
    timeout: number = this.defaultTimeout
  ): Promise<void> {
    return ExceptionHandler.wrapAsync(async () => {
      try {
        await this.page.waitForLoadState(state, { timeout });
      } catch (error) {
        throw new TimeoutError(
          `Waiting for load state: ${state}`,
          timeout,
          { state, url: this.page.url() }
        );
      }
    });
  }

  public async waitForElement(
    selector: string,
    state: 'attached' | 'detached' | 'visible' | 'hidden' = 'visible',
    timeout: number = this.defaultTimeout
  ): Promise<Locator> {
    return ExceptionHandler.wrapAsync(async () => {
      try {
        const locator = this.page.locator(selector);
        await locator.waitFor({ state, timeout });
        return locator;
      } catch (error) {
        if (state === 'visible') {
          throw new ElementNotVisibleError(
            `Element with selector '${selector}'`,
            selector,
            { state, url: this.page.url() }
          );
        }
        throw new ElementNotFoundError(
          `Element with selector '${selector}'`,
          selector,
          { state, url: this.page.url() }
        );
      }
    }, { selector, state });
  }

  public async getElement(selector: string): Promise<Locator> {
    return ExceptionHandler.wrapSync(() => {
      try {
        const locator = this.page.locator(selector);
        if (!locator) {
          throw new ElementNotFoundError(
            `Element with selector '${selector}'`,
            selector,
            { url: this.page.url() }
          );
        }
        return locator;
      } catch (error) {
        if (error instanceof AutomationError) {
          throw error;
        }
        throw new ElementNotFoundError(
          `Element with selector '${selector}'`,
          selector,
          { url: this.page.url(), originalError: error instanceof Error ? error.message : String(error) }
        );
      }
    }, { selector });
  }

  public async clickElement(selector: string, timeout: number = this.defaultTimeout): Promise<void> {
    return ExceptionHandler.wrapAsync(async () => {
      try {
        const element = await this.waitForElement(selector, 'visible', timeout);
        await element.click({ timeout });
      } catch (error) {
        if (error instanceof AutomationError) {
          throw error;
        }
        throw new ElementNotInteractableError(
          `Element with selector '${selector}'`,
          selector,
          { url: this.page.url(), originalError: error instanceof Error ? error.message : String(error) }
        );
      }
    }, { selector });
  }

  public async fillElement(selector: string, value: string, timeout: number = this.defaultTimeout): Promise<void> {
    return ExceptionHandler.wrapAsync(async () => {
      try {
        const element = await this.waitForElement(selector, 'visible', timeout);
        await element.clear();
        await element.fill(value, { timeout });
      } catch (error) {
        if (error instanceof AutomationError) {
          throw error;
        }
        throw new ElementNotInteractableError(
          `Element with selector '${selector}'`,
          selector,
          { value, url: this.page.url(), originalError: error instanceof Error ? error.message : String(error) }
        );
      }
    }, { selector, value });
  }

public async getElementText(selector: string, timeout: number = this.defaultTimeout): Promise<string> {
    return ExceptionHandler.wrapAsync(async () => {
      try {
        const element = await this.waitForElement(selector, 'visible', timeout);
        return (await element.textContent()) || '';
      } catch (error) {
        if (error instanceof AutomationError) {
          throw error;
        }
        throw new ElementNotFoundError(
          `Element text for selector '${selector}'`,
          selector,
          { url: this.page.url(), originalError: error instanceof Error ? error.message : String(error) }
        );
      }
    }, { selector });
  }

  public async isElementVisible(selector: string, timeout: number = 5000): Promise<boolean> {
    return ExceptionHandler.wrapAsync(async () => {
      try {
        const element = this.page.locator(selector);
        return await element.isVisible({ timeout });
      } catch (error) {
        return false;
      }
    }, { selector });
  }

  public async isElementEnabled(selector: string, timeout: number = 5000): Promise<boolean> {
    return ExceptionHandler.wrapAsync(async () => {
      try {
        const element = this.page.locator(selector);
        return await element.isEnabled({ timeout });
      } catch (error) {
        return false;
      }
    }, { selector });
  }

  public async getElementAttribute(selector: string, attribute: string, timeout: number = this.defaultTimeout): Promise<string | null> {
    return ExceptionHandler.wrapAsync(async () => {
      try {
        const element = await this.waitForElement(selector, 'visible', timeout);
        return await element.getAttribute(attribute);
      } catch (error) {
        if (error instanceof AutomationError) {
          throw error;
        }
        throw new ElementNotFoundError(
          `Element attribute '${attribute}' for selector '${selector}'`,
          selector,
          { attribute, url: this.page.url(), originalError: error instanceof Error ? error.message : String(error) }
        );
      }
    }, { selector, attribute });
  }

  public async assertElementVisible(selector: string, timeout: number = this.defaultTimeout): Promise<void> {
    return ExceptionHandler.wrapAsync(async () => {
      try {
        const element = this.page.locator(selector);
        await expect(element).toBeVisible({ timeout });
      } catch (error) {
        throw new ElementNotVisibleError(
          `Element with selector '${selector}'`,
          selector,
          { url: this.page.url(), originalError: error instanceof Error ? error.message : String(error) }
        );
      }
    }, { selector });
  }

  public async assertElementHidden(selector: string, timeout: number = this.defaultTimeout): Promise<void> {
    return ExceptionHandler.wrapAsync(async () => {
      try {
        const element = this.page.locator(selector);
        await expect(element).toBeHidden({ timeout });
      } catch (error) {
        throw new ElementNotVisibleError(
          `Element with selector '${selector}' should be hidden`,
          selector,
          { url: this.page.url(), originalError: error instanceof Error ? error.message : String(error) }
        );
      }
    }, { selector });
  }

  public async assertElementEnabled(selector: string, timeout: number = this.defaultTimeout): Promise<void> {
    return ExceptionHandler.wrapAsync(async () => {
      try {
        const element = this.page.locator(selector);
        await expect(element).toBeEnabled({ timeout });
      } catch (error) {
        throw new ElementNotInteractableError(
          `Element with selector '${selector}' should be enabled`,
          selector,
          { url: this.page.url(), originalError: error instanceof Error ? error.message : String(error) }
        );
      }
    }, { selector });
  }

  public async assertElementText(selector: string, expectedText: string, timeout: number = this.defaultTimeout): Promise<void> {
    return ExceptionHandler.wrapAsync(async () => {
      try {
        const element = this.page.locator(selector);
        await expect(element).toHaveText(expectedText, { timeout });
      } catch (error) {
        throw new AutomationError(
          `Element text assertion failed for selector '${selector}'`,
          'ASSERTION_ERROR',
          { selector, expectedText, url: this.page.url(), originalError: error instanceof Error ? error.message : String(error) }
        );
      }
    }, { selector, expectedText });
  }

  public async assertElementContainsText(selector: string, expectedText: string, timeout: number = this.defaultTimeout): Promise<void> {
    return ExceptionHandler.wrapAsync(async () => {
      try {
        const element = this.page.locator(selector);
        await expect(element).toContainText(expectedText, { timeout });
      } catch (error) {
        throw new AutomationError(
          `Element text contains assertion failed for selector '${selector}'`,
          'ASSERTION_ERROR',
          { selector, expectedText, url: this.page.url(), originalError: error instanceof Error ? error.message : String(error) }
        );
      }
    }, { selector, expectedText });
  }

  public async takeScreenshot(options?: PageScreenshotOptions): Promise<Buffer> {
    return ExceptionHandler.wrapAsync(async () => {
      try {
        return await this.page.screenshot(options);
      } catch (error) {
        throw new AutomationError(
          'Failed to take screenshot',
          'SCREENSHOT_ERROR',
          { url: this.page.url(), originalError: error instanceof Error ? error.message : String(error) }
        );
      }
    }, { options });
  }

  public async waitForTimeout(timeout: number): Promise<void> {
    return ExceptionHandler.wrapAsync(async () => {
      await this.page.waitForTimeout(timeout);
    }, { timeout });
  }

  public async executeWithRetry<T>(
    operation: () => Promise<T>,
    maxRetries: number = 3,
    baseDelay: number = 1000
  ): Promise<T> {
    let lastError: Error | undefined;

    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        return await operation();
      } catch (error) {
        lastError = error instanceof Error ? error : new Error(String(error));

        if (attempt === maxRetries || !ExceptionHandler.isRetryable(lastError)) {
          throw lastError;
        }

        const delay = ExceptionHandler.getRetryDelay(attempt, baseDelay);
        await this.page.waitForTimeout(delay);
      }
    }

    throw lastError!;
  }

  public getPageTitle(): Promise<string> {
    return ExceptionHandler.wrapAsync(async () => {
      return await this.page.title();
    });
  }

  public getCurrentURL(): string {
    return this.page.url();
  }

  public async refreshPage(): Promise<void> {
    return ExceptionHandler.wrapAsync(async () => {
      await this.page.reload({ waitUntil: 'networkidle' });
    });
  }

  public async goBack(): Promise<void> {
    return ExceptionHandler.wrapAsync(async () => {
      await this.page.goBack();
    });
  }

  public async goForward(): Promise<void> {
    return ExceptionHandler.wrapAsync(async () => {
      await this.page.goForward();
    });
  }

  protected abstract getPageUrl(): string;

  public async isOnPage(): Promise<boolean> {
    return ExceptionHandler.wrapAsync(async () => {
      const currentUrl = this.getCurrentURL();
      return currentUrl.includes(this.getPageUrl());
    });
  }
}