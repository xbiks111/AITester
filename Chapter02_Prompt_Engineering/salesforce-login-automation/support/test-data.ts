/**
 * Test Data Constants for Salesforce Login Automation
 * Centralized test data management for valid and invalid scenarios
 */

import * as dotenv from 'dotenv';
dotenv.config();

export interface TestCredentials {
  username: string;
  password: string;
  description: string;
}

export interface TestData {
  validCredentials: TestCredentials;
  invalidCredentials: {
    wrongPassword: TestCredentials;
    nonexistentEmail: TestCredentials;
    emptyUsername: TestCredentials;
    emptyPassword: TestCredentials;
    invalidEmailFormat: TestCredentials;
    specialCharacters: TestCredentials;
  };
  urls: {
    loginPage: string;
    homePage: string;
    forgotPassword: string;
  };
  timeouts: {
    default: number;
    short: number;
    long: number;
  };
  expectedMessages: {
    invalidCredentials: string;
    emptyUsername: string;
    emptyPassword: string;
    loginSuccess: string;
  };
}

export const testData: TestData = {
  validCredentials: {
    username: process.env.SALESFORCE_VALID_USERNAME || 'test.user@company.com',
    password: process.env.SALESFORCE_VALID_PASSWORD || 'ValidPassword123!',
    description: 'Valid Salesforce credentials for successful login'
  },
  invalidCredentials: {
    wrongPassword: {
      username: process.env.SALESFORCE_VALID_USERNAME || 'test.user@company.com',
      password: process.env.SALESFORCE_WRONG_PASSWORD || 'WrongPassword789!',
      description: 'Valid username with incorrect password'
    },
    nonexistentEmail: {
      username: process.env.SALESFORCE_NONEXISTENT_EMAIL || 'nonexistent.user@invalid-domain.com',
      password: process.env.SALESFORCE_VALID_PASSWORD || 'ValidPassword123!',
      description: 'Non-existent email address'
    },
    emptyUsername: {
      username: '',
      password: process.env.SALESFORCE_VALID_PASSWORD || 'ValidPassword123!',
      description: 'Empty username field'
    },
    emptyPassword: {
      username: process.env.SALESFORCE_VALID_USERNAME || 'test.user@company.com',
      password: '',
      description: 'Empty password field'
    },
    invalidEmailFormat: {
      username: 'invalid-email-format',
      password: process.env.SALESFORCE_VALID_PASSWORD || 'ValidPassword123!',
      description: 'Invalid email format'
    },
    specialCharacters: {
      username: 'user@domain.com',
      password: 'P@$$w0rd!#$%^&*()',
      description: 'Password with special characters'
    }
  },
  urls: {
    loginPage: process.env.SALESFORCE_LOGIN_URL || 'https://login.salesforce.com/?locale=in',
    homePage: 'https://login.salesforce.com/home',
    forgotPassword: 'https://login.salesforce.com/securableUI/idp/v2/password-reset/request'
  },
  timeouts: {
    default: 60000,
    short: 5000,
    long: 120000
  },
  expectedMessages: {
    invalidCredentials: 'We couldn\'t log you in.',
    emptyUsername: 'Please enter your password.',
    emptyPassword: 'Please enter your password.',
    loginSuccess: 'Lightning Experience'
  }
};

export const selectors = {
  loginPage: {
    usernameInput: '#username',
    passwordInput: '#password',
    loginButton: '#Login',
    rememberMeCheckbox: '#remember_uname',
    rememberMeLabel: 'label[for="remember_uname"]',
    forgotPasswordLink: '#forgot_password',
    errorMessage: '#errorHolder',
    usernameError: '#errorHolder .loginError',
    passwordError: '#errorHolder .loginError',
    loginContainer: '.loginContent',
    salesforceLogo: '.logo_img',
    footerLinks: '.footer-links',
    languageSelector: '#lang',
    newPasswordLink: '#newPassword',
    tryInApiLink: '#try_in_api',
    createAccountLink: '#createAccountLink'
  },
  homePage: {
    appLauncher: '[data-id="all_apps"]',
    userMenu: '.userMenu',
    setupMenu: '#setupMenu'
  }
};

export const testTags = {
  smoke: '@smoke',
  regression: '@regression',
  valid: '@valid',
  invalid: '@invalid',
  login: '@login',
  credentials: '@credentials',
  ui: '@ui',
  functional: '@functional',
  critical: '@critical',
  optional: '@optional'
};

export const testPriority = {
  critical: 'critical',
  high: 'high',
  medium: 'medium',
  low: 'low'
};

export const testStatus = {
  pass: 'PASS',
  fail: 'FAIL',
  skip: 'SKIP',
  pending: 'PENDING'
};