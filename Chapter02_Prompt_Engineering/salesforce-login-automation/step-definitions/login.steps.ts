/**
 * Step Definitions for Salesforce Login Page
 * Implements Cucumber step definitions with robust exception handling
 */

import { Given, When, Then } from '@cucumber/cucumber';
import { Page } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { CustomWorld } from '../support/world';
import { ExceptionHandler, AutomationError, AuthenticationError } from '../support/exception-handler';
import { testData } from '../support/test-data';
import * as dotenv from 'dotenv';

dotenv.config();

function getLoginPage(world: CustomWorld): LoginPage {
  return world.getLoginPage();
}

function getPage(world: CustomWorld): Page {
  return world.getPage();
}

Given('I navigate to the Salesforce login page', async function (this: CustomWorld) {
  const loginPage = getLoginPage(this);
  return ExceptionHandler.wrapAsync(async () => {
    try {
      await loginPage.navigateToLoginPage();
    } catch (error) {
      if (error instanceof AutomationError) {
        throw error;
      }
      throw new AutomationError(
        'Failed to navigate to Salesforce login page',
        'NAVIGATION_ERROR',
        { originalError: error instanceof Error ? error.message : String(error) }
      );
    }
  });
});

When('I enter valid username and password', async function (this: CustomWorld) {
  const loginPage = getLoginPage(this);
  return ExceptionHandler.wrapAsync(async () => {
    try {
      await loginPage.enterUsername(testData.validCredentials.username);
      await loginPage.enterPassword(testData.validCredentials.password);
    } catch (error) {
      if (error instanceof AutomationError) {
        throw error;
      }
      throw new AutomationError(
        'Failed to enter valid credentials',
        'ELEMENT_NOT_INTERACTABLE',
        { originalError: error instanceof Error ? error.message : String(error) }
      );
    }
  });
});

When('I enter valid username and valid password', async function (this: CustomWorld) {
  const loginPage = getLoginPage(this);
  return ExceptionHandler.wrapAsync(async () => {
    try {
      await loginPage.enterUsername(testData.validCredentials.username);
      await loginPage.enterPassword(testData.validCredentials.password);
    } catch (error) {
      if (error instanceof AutomationError) {
        throw error;
      }
      throw new AutomationError(
        'Failed to enter valid credentials',
        'ELEMENT_NOT_INTERACTABLE',
        { originalError: error instanceof Error ? error.message : String(error) }
      );
    }
  });
});

When('I enter valid username and wrong password', async function (this: CustomWorld) {
  const loginPage = getLoginPage(this);
  return ExceptionHandler.wrapAsync(async () => {
    try {
      await loginPage.enterUsername(testData.validCredentials.username);
      await loginPage.enterPassword(testData.invalidCredentials.wrongPassword.password);
    } catch (error) {
      if (error instanceof AutomationError) {
        throw error;
      }
      throw new AutomationError(
        'Failed to enter credentials with wrong password',
        'ELEMENT_NOT_INTERACTABLE',
        { originalError: error instanceof Error ? error.message : String(error) }
      );
    }
  });
});

When('I enter non-existent email and valid password', async function (this: CustomWorld) {
  const loginPage = getLoginPage(this);
  return ExceptionHandler.wrapAsync(async () => {
    try {
      await loginPage.enterUsername(testData.invalidCredentials.nonexistentEmail.username);
      await loginPage.enterPassword(testData.invalidCredentials.nonexistentEmail.password);
    } catch (error) {
      if (error instanceof AutomationError) {
        throw error;
      }
      throw new AutomationError(
        'Failed to enter non-existent email credentials',
        'ELEMENT_NOT_INTERACTABLE',
        { originalError: error instanceof Error ? error.message : String(error) }
      );
    }
  });
});

When('I enter empty username and valid password', async function (this: CustomWorld) {
  const loginPage = getLoginPage(this);
  return ExceptionHandler.wrapAsync(async () => {
    try {
      await loginPage.clearUsernameField();
      await loginPage.enterPassword(testData.validCredentials.password);
    } catch (error) {
      if (error instanceof AutomationError) {
        throw error;
      }
      throw new AutomationError(
        'Failed to enter empty username',
        'ELEMENT_NOT_INTERACTABLE',
        { originalError: error instanceof Error ? error.message : String(error) }
      );
    }
  });
});

When('I enter valid username and empty password', async function (this: CustomWorld) {
  const loginPage = getLoginPage(this);
  return ExceptionHandler.wrapAsync(async () => {
    try {
      await loginPage.enterUsername(testData.validCredentials.username);
      await loginPage.clearPasswordField();
    } catch (error) {
      if (error instanceof AutomationError) {
        throw error;
      }
      throw new AutomationError(
        'Failed to enter empty password',
        'ELEMENT_NOT_INTERACTABLE',
        { originalError: error instanceof Error ? error.message : String(error) }
      );
    }
  });
});

When('I enter invalid email format and valid password', async function (this: CustomWorld) {
  const loginPage = getLoginPage(this);
  return ExceptionHandler.wrapAsync(async () => {
    try {
      await loginPage.enterUsername(testData.invalidCredentials.invalidEmailFormat.username);
      await loginPage.enterPassword(testData.invalidCredentials.invalidEmailFormat.password);
    } catch (error) {
      if (error instanceof AutomationError) {
        throw error;
      }
      throw new AutomationError(
        'Failed to enter invalid email format',
        'ELEMENT_NOT_INTERACTABLE',
        { originalError: error instanceof Error ? error.message : String(error) }
      );
    }
  });
});

When('I leave both username and password empty', async function (this: CustomWorld) {
  const loginPage = getLoginPage(this);
  return ExceptionHandler.wrapAsync(async () => {
    try {
      await loginPage.clearAllFields();
    } catch (error) {
      if (error instanceof AutomationError) {
        throw error;
      }
      throw new AutomationError(
        'Failed to clear all fields',
        'ELEMENT_NOT_INTERACTABLE',
        { originalError: error instanceof Error ? error.message : String(error) }
      );
    }
  });
});

When('I enter valid username and password with special characters', async function (this: CustomWorld) {
  const loginPage = getLoginPage(this);
  return ExceptionHandler.wrapAsync(async () => {
    try {
      await loginPage.enterUsername(testData.validCredentials.username);
      await loginPage.enterPassword(testData.invalidCredentials.specialCharacters.password);
    } catch (error) {
      if (error instanceof AutomationError) {
        throw error;
      }
      throw new AutomationError(
        'Failed to enter credentials with special characters',
        'ELEMENT_NOT_INTERACTABLE',
        { originalError: error instanceof Error ? error.message : String(error) }
      );
    }
  });
});

When('I enter SQL injection in username field', async function (this: CustomWorld) {
  const loginPage = getLoginPage(this);
  return ExceptionHandler.wrapAsync(async () => {
    try {
      await loginPage.enterUsername("' OR '1'='1' --");
      await loginPage.enterPassword(testData.validCredentials.password);
    } catch (error) {
      if (error instanceof AutomationError) {
        throw error;
      }
      throw new AutomationError(
        'Failed to enter SQL injection payload',
        'ELEMENT_NOT_INTERACTABLE',
        { originalError: error instanceof Error ? error.message : String(error) }
      );
    }
  });
});

When('I enter XSS payload in username field', async function (this: CustomWorld) {
  const loginPage = getLoginPage(this);
  return ExceptionHandler.wrapAsync(async () => {
    try {
      await loginPage.enterUsername('<script>alert("XSS")</script>');
      await loginPage.enterPassword(testData.validCredentials.password);
    } catch (error) {
      if (error instanceof AutomationError) {
        throw error;
      }
      throw new AutomationError(
        'Failed to enter XSS payload',
        'ELEMENT_NOT_INTERACTABLE',
        { originalError: error instanceof Error ? error.message : String(error) }
      );
    }
  });
});

When('I enter valid password', async function (this: CustomWorld) {
  const loginPage = getLoginPage(this);
  return ExceptionHandler.wrapAsync(async () => {
    try {
      await loginPage.enterPassword(testData.validCredentials.password);
    } catch (error) {
      if (error instanceof AutomationError) {
        throw error;
      }
      throw new AutomationError(
        'Failed to enter valid password',
        'ELEMENT_NOT_INTERACTABLE',
        { originalError: error instanceof Error ? error.message : String(error) }
      );
    }
  });
});

When('I check the remember me checkbox', async function (this: CustomWorld) {
  const loginPage = getLoginPage(this);
  return ExceptionHandler.wrapAsync(async () => {
    try {
      await loginPage.clickRememberMe();
    } catch (error) {
      if (error instanceof AutomationError) {
        throw error;
      }
      throw new AutomationError(
        'Failed to check remember me checkbox',
        'ELEMENT_NOT_INTERACTABLE',
        { originalError: error instanceof Error ? error.message : String(error) }
      );
    }
  });
});

When('I click the login button', async function (this: CustomWorld) {
  const loginPage = getLoginPage(this);
  return ExceptionHandler.wrapAsync(async () => {
    try {
      await loginPage.clickLoginButton();
    } catch (error) {
      if (error instanceof AutomationError) {
        throw error;
      }
      throw new AutomationError(
        'Failed to click login button',
        'ELEMENT_NOT_INTERACTABLE',
        { originalError: error instanceof Error ? error.message : String(error) }
      );
    }
  });
});

Then('I should be logged in successfully', async function (this: CustomWorld) {
  const loginPage = getLoginPage(this);
  return ExceptionHandler.wrapAsync(async () => {
    try {
      await loginPage.assertLoginSuccess();
    } catch (error) {
      if (error instanceof AutomationError) {
        throw error;
      }
      throw new AuthenticationError(
        'Login was not successful',
        { originalError: error instanceof Error ? error.message : String(error) }
      );
    }
  });
});

Then('I should see an error message indicating invalid credentials', async function (this: CustomWorld) {
  const loginPage = getLoginPage(this);
  return ExceptionHandler.wrapAsync(async () => {
    try {
      await loginPage.assertLoginFailure();
    } catch (error) {
      if (error instanceof AutomationError) {
        throw error;
      }
      throw new AuthenticationError(
        'Expected invalid credentials error message',
        { originalError: error instanceof Error ? error.message : String(error) }
      );
    }
  });
});

Then('I should see an error message indicating username is required', async function (this: CustomWorld) {
  const loginPage = getLoginPage(this);
  return ExceptionHandler.wrapAsync(async () => {
    try {
      const isErrorVisible = await loginPage.isErrorMessageVisible();
      if (!isErrorVisible) {
        throw new AuthenticationError(
          'Expected username required error message but none was displayed'
        );
      }
    } catch (error) {
      if (error instanceof AutomationError) {
        throw error;
      }
      throw new AuthenticationError(
        'Username required error assertion failed',
        { originalError: error instanceof Error ? error.message : String(error) }
      );
    }
  });
});

Then('I should see an error message indicating password is required', async function (this: CustomWorld) {
  const loginPage = getLoginPage(this);
  return ExceptionHandler.wrapAsync(async () => {
    try {
      const isErrorVisible = await loginPage.isErrorMessageVisible();
      if (!isErrorVisible) {
        throw new AuthenticationError(
          'Expected password required error message but none was displayed'
        );
      }
    } catch (error) {
      if (error instanceof AutomationError) {
        throw error;
      }
      throw new AuthenticationError(
        'Password required error assertion failed',
        { originalError: error instanceof Error ? error.message : String(error) }
      );
    }
  });
});

Then('I should see an error message indicating credentials are required', async function (this: CustomWorld) {
  const loginPage = getLoginPage(this);
  return ExceptionHandler.wrapAsync(async () => {
    try {
      const isErrorVisible = await loginPage.isErrorMessageVisible();
      if (!isErrorVisible) {
        throw new AuthenticationError(
          'Expected credentials required error message but none was displayed'
        );
      }
    } catch (error) {
      if (error instanceof AutomationError) {
        throw error;
      }
      throw new AuthenticationError(
        'Credentials required error assertion failed',
        { originalError: error instanceof Error ? error.message : String(error) }
      );
    }
  });
});

Then('the username field should be visible', async function (this: CustomWorld) {
  const loginPage = getLoginPage(this);
  return ExceptionHandler.wrapAsync(async () => {
    try {
      const isVisible = await loginPage.isUsernameFieldVisible();
      if (!isVisible) {
        throw new AutomationError(
          'Username field is not visible',
          'ELEMENT_NOT_VISIBLE'
        );
      }
    } catch (error) {
      if (error instanceof AutomationError) {
        throw error;
      }
      throw new AutomationError(
        'Username field visibility assertion failed',
        'ELEMENT_NOT_VISIBLE',
        { originalError: error instanceof Error ? error.message : String(error) }
      );
    }
  });
});

Then('the password field should be visible', async function (this: CustomWorld) {
  const loginPage = getLoginPage(this);
  return ExceptionHandler.wrapAsync(async () => {
    try {
      const isVisible = await loginPage.isPasswordFieldVisible();
      if (!isVisible) {
        throw new AutomationError(
          'Password field is not visible',
          'ELEMENT_NOT_VISIBLE'
        );
      }
    } catch (error) {
      if (error instanceof AutomationError) {
        throw error;
      }
      throw new AutomationError(
        'Password field visibility assertion failed',
        'ELEMENT_NOT_VISIBLE',
        { originalError: error instanceof Error ? error.message : String(error) }
      );
    }
  });
});

Then('the login button should be visible', async function (this: CustomWorld) {
  const loginPage = getLoginPage(this);
  return ExceptionHandler.wrapAsync(async () => {
    try {
      const isVisible = await loginPage.isLoginButtonVisible();
      if (!isVisible) {
        throw new AutomationError(
          'Login button is not visible',
          'ELEMENT_NOT_VISIBLE'
        );
      }
    } catch (error) {
      if (error instanceof AutomationError) {
        throw error;
      }
      throw new AutomationError(
        'Login button visibility assertion failed',
        'ELEMENT_NOT_VISIBLE',
        { originalError: error instanceof Error ? error.message : String(error) }
      );
    }
  });
});

Then('the remember me checkbox should be visible', async function (this: CustomWorld) {
  const loginPage = getLoginPage(this);
  return ExceptionHandler.wrapAsync(async () => {
    try {
      const isChecked = await loginPage.isRememberMeChecked();
      if (typeof isChecked !== 'boolean') {
        throw new AutomationError(
          'Remember me checkbox is not visible',
          'ELEMENT_NOT_VISIBLE'
        );
      }
    } catch (error) {
      if (error instanceof AutomationError) {
        throw error;
      }
      throw new AutomationError(
        'Remember me checkbox visibility assertion failed',
        'ELEMENT_NOT_VISIBLE',
        { originalError: error instanceof Error ? error.message : String(error) }
      );
    }
  });
});

Then('the forgot password link should be visible', async function (this: CustomWorld) {
  const loginPage = getLoginPage(this);
  return ExceptionHandler.wrapAsync(async () => {
    try {
      const isVisible = await loginPage.isElementVisible('#forgot_password', 5000);
      if (!isVisible) {
        throw new AutomationError(
          'Forgot password link is not visible',
          'ELEMENT_NOT_VISIBLE'
        );
      }
    } catch (error) {
      if (error instanceof AutomationError) {
        throw error;
      }
      throw new AutomationError(
        'Forgot password link visibility assertion failed',
        'ELEMENT_NOT_VISIBLE',
        { originalError: error instanceof Error ? error.message : String(error) }
      );
    }
  });
});

Then('the page title should contain {string}', async function (this: CustomWorld, expectedTitle: string) {
  const page = getPage(this);
  return ExceptionHandler.wrapAsync(async () => {
    try {
      const title = await page.title();
      if (!title.includes(expectedTitle)) {
        throw new AutomationError(
          `Page title '${title}' does not contain '${expectedTitle}'`,
          'VALIDATION_ERROR',
          { expectedTitle, actualTitle: title }
        );
      }
    } catch (error) {
      if (error instanceof AutomationError) {
        throw error;
      }
      throw new AutomationError(
        'Page title assertion failed',
        'VALIDATION_ERROR',
        { expectedTitle, originalError: error instanceof Error ? error.message : String(error) }
      );
    }
  });
});

Then('the Salesforce logo should be visible', async function (this: CustomWorld) {
  const loginPage = getLoginPage(this);
  return ExceptionHandler.wrapAsync(async () => {
    try {
      const isVisible = await loginPage.isElementVisible('.logo_img', 5000);
      if (!isVisible) {
        throw new AutomationError(
          'Salesforce logo is not visible',
          'ELEMENT_NOT_VISIBLE'
        );
      }
    } catch (error) {
      if (error instanceof AutomationError) {
        throw error;
      }
      throw new AutomationError(
        'Salesforce logo visibility assertion failed',
        'ELEMENT_NOT_VISIBLE',
        { originalError: error instanceof Error ? error.message : String(error) }
      );
    }
  });
});

Then('no error message should be displayed', async function (this: CustomWorld) {
  const loginPage = getLoginPage(this);
  return ExceptionHandler.wrapAsync(async () => {
    try {
      const isErrorVisible = await loginPage.isErrorMessageVisible();
      if (isErrorVisible) {
        const errorMessage = await loginPage.getErrorMessage();
        throw new AutomationError(
          `Error message should not be displayed but found: ${errorMessage}`,
          'VALIDATION_ERROR'
        );
      }
    } catch (error) {
      if (error instanceof AutomationError) {
        throw error;
      }
      throw new AutomationError(
        'Error message visibility assertion failed',
        'VALIDATION_ERROR',
        { originalError: error instanceof Error ? error.message : String(error) }
      );
    }
  });
});

Then('the remember me checkbox should be checked', async function (this: CustomWorld) {
  const loginPage = getLoginPage(this);
  return ExceptionHandler.wrapAsync(async () => {
    try {
      const isChecked = await loginPage.isRememberMeChecked();
      if (!isChecked) {
        throw new AutomationError(
          'Remember me checkbox should be checked but is not',
          'VALIDATION_ERROR'
        );
      }
    } catch (error) {
      if (error instanceof AutomationError) {
        throw error;
      }
      throw new AutomationError(
        'Remember me checkbox checked assertion failed',
        'VALIDATION_ERROR',
        { originalError: error instanceof Error ? error.message : String(error) }
      );
    }
  });
});
