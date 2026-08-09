/**
 * Custom Cucumber World for Salesforce Login Automation
 * Provides dependency injection and shared context for test scenarios
 */

import { Page } from '@playwright/test';
import { World, IWorldOptions } from '@cucumber/cucumber';
import { LoginPage } from '../pages/login.page';
import { BasePage } from '../pages/base.page';
import { ExceptionHandler } from './exception-handler';
import * as dotenv from 'dotenv';

dotenv.config();

export interface TestContext {
  page: Page;
  loginPage: LoginPage;
  currentPage: BasePage | null;
  testStartTime: Date;
  scenarioName: string;
  scenarioTags: string[];
  environment: string;
  baseURL: string;
  variables: Record<string, unknown>;
}

export class CustomWorld extends World {
  public context!: TestContext;
  public page!: Page;
  public loginPage!: LoginPage;

  constructor(options: IWorldOptions) {
    super(options);
    this.context = {
      page: this.page,
      loginPage: this.loginPage,
      currentPage: null,
      testStartTime: new Date(),
      scenarioName: '',
      scenarioTags: [],
      environment: process.env.NODE_ENV || 'test',
      baseURL: process.env.SALESFORCE_LOGIN_URL || 'https://login.salesforce.com/?locale=in',
      variables: {}
    };
  }

  public initializeContext(page: Page): void {
    this.page = page;
    this.loginPage = new LoginPage(page);
    this.context.page = page;
    this.context.loginPage = this.loginPage;
    this.context.testStartTime = new Date();
  }

  public getPage(): Page {
    return this.page;
  }

  public getLoginPage(): LoginPage {
    return this.loginPage;
  }

  public setCurrentPage(page: BasePage): void {
    this.context.currentPage = page;
  }

  public getCurrentPage(): BasePage | null {
    return this.context.currentPage;
  }

  public setScenarioInfo(name: string, tags: string[]): void {
    this.context.scenarioName = name;
    this.context.scenarioTags = tags;
  }

  public setVariable(key: string, value: unknown): void {
    this.context.variables[key] = value;
  }

  public getVariable<T>(key: string): T | undefined {
    return this.context.variables[key] as T;
  }

  public getEnvironment(): string {
    return this.context.environment;
  }

  public getBaseURL(): string {
    return this.context.baseURL;
  }

  public getTestStartTime(): Date {
    return this.context.testStartTime;
  }

  public async takeScreenshotOnFailure(scenarioName: string): Promise<Buffer | null> {
    return ExceptionHandler.wrapAsync(async () => {
      try {
        const screenshot = await this.page.screenshot({
          path: `reports/screenshots/${scenarioName.replace(/\s+/g, '_')}-${Date.now()}.png`,
          fullPage: true
        });
        return screenshot;
      } catch (error) {
        console.error('Failed to take screenshot on failure:', error);
        return null;
      }
    });
  }

  public async cleanup(): Promise<void> {
    return ExceptionHandler.wrapAsync(async () => {
      try {
        if (this.page) {
          await this.page.close();
        }
      } catch (error) {
        console.error('Error during cleanup:', error);
      }
    });
  }
}
