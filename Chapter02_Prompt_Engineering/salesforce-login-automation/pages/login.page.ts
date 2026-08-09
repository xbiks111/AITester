/**
 * Login Page Object for Salesforce Login Automation
 * Implements Page Object Model with CSS locators and robust exception handling
 */

import { Page, Locator } from '@playwright/test';
import { BasePage } from './base.page';
import {
  AutomationError,
  ElementNotFoundError,
  ElementNotVisibleError,
  ElementNotInteractableError,
  AuthenticationError,
  ExceptionHandler
} from '../support/exception-handler';
import { testData, selectors } from '../support/test-data';

export class LoginPage extends BasePage {
  private readonly loginSelectors = selectors.loginPage;

  constructor(page: Page) {
    super(page, testData.urls.loginPage);
  }

  public getPageUrl(): string {
    return '/';
  }

  public async navigateToLoginPage(): Promise<void> {
    return ExceptionHandler.wrapAsync(async () => {
      try {
        await this.navigateTo(testData.urls.loginPage);
        await this.waitForLoadState('networkidle');
        await this.assertLoginPageLoaded();
      } catch (error) {
        if (error instanceof AutomationError) {
          throw error;
        }
        throw new AutomationError(
          'Failed to navigate to login page',
          'NAVIGATION_ERROR',
          { originalError: error instanceof Error ? error.message : String(error) }
        );
      }
    }, { url: testData.urls.loginPage });
  }

  public async assertLoginPageLoaded(): Promise<void> {
    return ExceptionHandler.wrapAsync(async () => {
      try {
        await this.assertElementVisible(this.loginSelectors.usernameInput);
        await this.assertElementVisible(this.loginSelectors.passwordInput);
        await this.assertElementVisible(this.loginSelectors.loginButton);
      } catch (error) {
        throw new ElementNotVisibleError(
          'Login page elements',
          'username, password, login button',
          { url: this.getCurrentURL(), originalError: error instanceof Error ? error.message : String(error) }
        );
      }
    });
  }

  public async enterUsername(username: string): Promise<void> {
    return ExceptionHandler.wrapAsync(async () => {
      try {
        const usernameField = await this.waitForElement(this.loginSelectors.usernameInput, 'visible');
        await usernameField.clear();
        await usernameField.fill(username);
      } catch (error) {
        if (error instanceof AutomationError) {
          throw error;
        }
        throw new ElementNotInteractableError(
          'Username input field',
          this.loginSelectors.usernameInput,
          { username, url: this.getCurrentURL(), originalError: error instanceof Error ? error.message : String(error) }
        );
      }
    }, { username });
  }

  public async enterPassword(password: string): Promise<void> {
    return ExceptionHandler.wrapAsync(async () => {
      try {
        const passwordField = await this.waitForElement(this.loginSelectors.passwordInput, 'visible');
        await passwordField.clear();
        await passwordField.fill(password);
      } catch (error) {
        if (error instanceof AutomationError) {
          throw error;
        }
        throw new ElementNotInteractableError(
          'Password input field',
          this.loginSelectors.passwordInput,
          { url: this.getCurrentURL(), originalError: error instanceof Error ? error.message : String(error) }
        );
      }
    });
  }

  public async clickLoginButton(): Promise<void> {
    return ExceptionHandler.wrapAsync(async () => {
      try {
        const loginButton = await this.waitForElement(this.loginSelectors.loginButton, 'visible');
        await loginButton.click();
        await this.waitForLoadState('networkidle');
      } catch (error) {
        if (error instanceof AutomationError) {
          throw error;
        }
        throw new ElementNotInteractableError(
          'Login button',
          this.loginSelectors.loginButton,
          { url: this.getCurrentURL(), originalError: error instanceof Error ? error.message : String(error) }
        );
      }
    });
  }

  public async clickRememberMe(): Promise<void> {
    return ExceptionHandler.wrapAsync(async () => {
      try {
        const rememberMeCheckbox = await this.waitForElement(this.loginSelectors.rememberMeCheckbox, 'visible');
        const isChecked = await rememberMeCheckbox.isChecked();
        if (!isChecked) {
          await rememberMeCheckbox.click();
        }
      } catch (error) {
        if (error instanceof AutomationError) {
          throw error;
        }
        throw new ElementNotInteractableError(
          'Remember me checkbox',
          this.loginSelectors.rememberMeCheckbox,
          { url: this.getCurrentURL(), originalError: error instanceof Error ? error.message : String(error) }
        );
      }
    });
  }

  public async isRememberMeChecked(): Promise<boolean> {
    return ExceptionHandler.wrapAsync(async () => {
      try {
        const rememberMeCheckbox = this.page.locator(this.loginSelectors.rememberMeCheckbox);
        return await rememberMeCheckbox.isChecked();
      } catch (error) {
        return false;
      }
    });
  }

  public async clickForgotPassword(): Promise<void> {
    return ExceptionHandler.wrapAsync(async () => {
      try {
        const forgotPasswordLink = await this.waitForElement(this.loginSelectors.forgotPasswordLink, 'visible');
        await forgotPasswordLink.click();
        await this.waitForLoadState('networkidle');
      } catch (error) {
        if (error instanceof AutomationError) {
          throw error;
        }
        throw new ElementNotInteractableError(
          'Forgot password link',
          this.loginSelectors.forgotPasswordLink,
          { url: this.getCurrentURL(), originalError: error instanceof Error ? error.message : String(error) }
        );
      }
    });
  }

  public async getErrorMessage(): Promise<string> {
    return ExceptionHandler.wrapAsync(async () => {
      try {
        const errorElement = await this.waitForElement(this.loginSelectors.errorMessage, 'visible', 10000);
        return await errorElement.textContent() || '';
      } catch (error) {
        if (error instanceof AutomationError) {
          throw error;
        }
        throw new ElementNotFoundError(
          'Error message element',
          this.loginSelectors.errorMessage,
          { url: this.getCurrentURL(), originalError: error instanceof Error ? error.message : String(error) }
        );
      }
    });
  }

  public async isErrorMessageVisible(): Promise<boolean> {
    return ExceptionHandler.wrapAsync(async () => {
      try {
        return await this.isElementVisible(this.loginSelectors.errorMessage, 5000);
      } catch (error) {
        return false;
      }
    });
  }

  public async isUsernameFieldVisible(): Promise<boolean> {
    return ExceptionHandler.wrapAsync(async () => {
      try {
        return await this.isElementVisible(this.loginSelectors.usernameInput, 5000);
      } catch (error) {
        return false;
      }
    });
  }

  public async isPasswordFieldVisible(): Promise<boolean> {
    return ExceptionHandler.wrapAsync(async () => {
      try {
        return await this.isElementVisible(this.loginSelectors.passwordInput, 5000);
      } catch (error) {
        return false;
      }
    });
  }

  public async isLoginButtonVisible(): Promise<boolean> {
    return ExceptionHandler.wrapAsync(async () => {
      try {
        return await this.isElementVisible(this.loginSelectors.loginButton, 5000);
      } catch (error) {
        return false;
      }
    });
  }

  public async isLoginButtonEnabled(): Promise<boolean> {
    return ExceptionHandler.wrapAsync(async () => {
      try {
        return await this.isElementEnabled(this.loginSelectors.loginButton, 5000);
      } catch (error) {
        return false;
      }
    });
  }

  public async getUsernameFieldText(): Promise<string> {
    return ExceptionHandler.wrapAsync(async () => {
      try {
        const usernameField = this.page.locator(this.loginSelectors.usernameInput);
        return await usernameField.inputValue();
      } catch (error) {
        throw new ElementNotFoundError(
          'Username field value',
          this.loginSelectors.usernameInput,
          { url: this.getCurrentURL(), originalError: error instanceof Error ? error.message : String(error) }
        );
      }
    });
  }

  public async getPasswordFieldText(): Promise<string> {
    return ExceptionHandler.wrapAsync(async () => {
      try {
        const passwordField = this.page.locator(this.loginSelectors.passwordInput);
        return await passwordField.inputValue();
      } catch (error) {
        throw new ElementNotFoundError(
          'Password field value',
          this.loginSelectors.passwordInput,
          { url: this.getCurrentURL(), originalError: error instanceof Error ? error.message : String(error) }
        );
      }
    });
  }

  public async performLogin(username: string, password: string): Promise<void> {
    return ExceptionHandler.wrapAsync(async () => {
      try {
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickLoginButton();
      } catch (error) {
        if (error instanceof AutomationError) {
          throw error;
        }
        throw new AuthenticationError(
          'Login operation failed',
          { username, url: this.getCurrentURL(), originalError: error instanceof Error ? error.message : String(error) }
        );
      }
    }, { username });
  }

  public async performLoginWithRememberMe(username: string, password: string): Promise<void> {
    return ExceptionHandler.wrapAsync(async () => {
      try {
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickRememberMe();
        await this.clickLoginButton();
      } catch (error) {
        if (error instanceof AutomationError) {
          throw error;
        }
        throw new AuthenticationError(
          'Login with remember me operation failed',
          { username, url: this.getCurrentURL(), originalError: error instanceof Error ? error.message : String(error) }
        );
      }
    }, { username });
  }

  public async assertLoginSuccess(): Promise<void> {
    return ExceptionHandler.wrapAsync(async () => {
      try {
        await this.waitForLoadState('networkidle');
        const currentUrl = this.getCurrentURL();
        if (currentUrl.includes('login.salesforce.com') && !currentUrl.includes('/?locale=in')) {
          throw new AuthenticationError(
            'Login was not successful - still on login page',
            { url: currentUrl }
          );
        }
      } catch (error) {
        if (error instanceof AutomationError) {
          throw error;
        }
        throw new AuthenticationError(
          'Login success assertion failed',
          { url: this.getCurrentURL(), originalError: error instanceof Error ? error.message : String(error) }
        );
      }
    });
  }

  public async assertLoginFailure(expectedError?: string): Promise<void> {
    return ExceptionHandler.wrapAsync(async () => {
      try {
        const isErrorVisible = await this.isErrorMessageVisible();
        if (!isErrorVisible) {
          throw new AuthenticationError(
            'Expected login failure but no error message was displayed',
            { url: this.getCurrentURL() }
          );
        }

        if (expectedError) {
          const actualError = await this.getErrorMessage();
          if (!actualError.includes(expectedError)) {
            throw new AuthenticationError(
              `Expected error message '${expectedError}' but got '${actualError}'`,
              { url: this.getCurrentURL(), expectedError, actualError }
            );
          }
        }
      } catch (error) {
        if (error instanceof AutomationError) {
          throw error;
        }
        throw new AuthenticationError(
          'Login failure assertion failed',
          { url: this.getCurrentURL(), originalError: error instanceof Error ? error.message : String(error) }
        );
      }
    }, { expectedError });
  }

  public async assertUsernameFieldEmpty(): Promise<void> {
    return ExceptionHandler.wrapAsync(async () => {
      try {
        const usernameValue = await this.getUsernameFieldText();
        if (usernameValue !== '') {
          throw new AutomationError(
            'Username field should be empty',
            'VALIDATION_ERROR',
            { actualValue: usernameValue, url: this.getCurrentURL() }
          );
        }
      } catch (error) {
        if (error instanceof AutomationError) {
          throw error;
        }
        throw new ElementNotFoundError(
          'Username field value',
          this.loginSelectors.usernameInput,
          { url: this.getCurrentURL(), originalError: error instanceof Error ? error.message : String(error) }
        );
      }
    });
  }

  public async assertPasswordFieldEmpty(): Promise<void> {
    return ExceptionHandler.wrapAsync(async () => {
      try {
        const passwordValue = await this.getPasswordFieldText();
        if (passwordValue !== '') {
          throw new AutomationError(
            'Password field should be empty',
            'VALIDATION_ERROR',
            { actualValue: passwordValue, url: this.getCurrentURL() }
          );
        }
      } catch (error) {
        if (error instanceof AutomationError) {
          throw error;
        }
        throw new ElementNotFoundError(
          'Password field value',
          this.loginSelectors.passwordInput,
          { url: this.getCurrentURL(), originalError: error instanceof Error ? error.message : String(error) }
        );
      }
    });
  }

  public async clearUsernameField(): Promise<void> {
    return ExceptionHandler.wrapAsync(async () => {
      try {
        const usernameField = await this.waitForElement(this.loginSelectors.usernameInput, 'visible');
        await usernameField.clear();
      } catch (error) {
        if (error instanceof AutomationError) {
          throw error;
        }
        throw new ElementNotInteractableError(
          'Username input field',
          this.loginSelectors.usernameInput,
          { url: this.getCurrentURL(), originalError: error instanceof Error ? error.message : String(error) }
        );
      }
    });
  }

  public async clearPasswordField(): Promise<void> {
    return ExceptionHandler.wrapAsync(async () => {
      try {
        const passwordField = await this.waitForElement(this.loginSelectors.passwordInput, 'visible');
        await passwordField.clear();
      } catch (error) {
        if (error instanceof AutomationError) {
          throw error;
        }
        throw new ElementNotInteractableError(
          'Password input field',
          this.loginSelectors.passwordInput,
          { url: this.getCurrentURL(), originalError: error instanceof Error ? error.message : String(error) }
        );
      }
    });
  }

  public async clearAllFields(): Promise<void> {
    return ExceptionHandler.wrapAsync(async () => {
      try {
        await this.clearUsernameField();
        await this.clearPasswordField();
      } catch (error) {
        if (error instanceof AutomationError) {
          throw error;
        }
        throw new AutomationError(
          'Failed to clear all fields',
          'ELEMENT_NOT_INTERACTABLE',
          { url: this.getCurrentURL(), originalError: error instanceof Error ? error.message : String(error) }
        );
      }
    });
  }

  public async getUsernameInputLocator(): Promise<Locator> {
    return ExceptionHandler.wrapSync(() => {
      return this.page.locator(this.loginSelectors.usernameInput);
    });
  }

  public async getPasswordInputLocator(): Promise<Locator> {
    return ExceptionHandler.wrapSync(() => {
      return this.page.locator(this.loginSelectors.passwordInput);
    });
  }

  public async getLoginButtonLocator(): Promise<Locator> {
    return ExceptionHandler.wrapSync(() => {
      return this.page.locator(this.loginSelectors.loginButton);
    });
  }

  public async getRememberMeCheckboxLocator(): Promise<Locator> {
    return ExceptionHandler.wrapSync(() => {
      return this.page.locator(this.loginSelectors.rememberMeCheckbox);
    });
  }

  public async getErrorMessageLocator(): Promise<Locator> {
    return ExceptionHandler.wrapSync(() => {
      return this.page.locator(this.loginSelectors.errorMessage);
    });
  }
}