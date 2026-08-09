/**
 * Custom Exception Classes for Salesforce Login Automation Framework
 * Provides structured error handling with context information
 */

export class AutomationError extends Error {
  public readonly errorCode: string;
  public readonly context: Record<string, unknown>;
  public readonly timestamp: Date;

  constructor(
    message: string,
    errorCode: string = 'AUTOMATION_ERROR',
    context: Record<string, unknown> = {}
  ) {
    super(message);
    this.name = 'AutomationError';
    this.errorCode = errorCode;
    this.context = context;
    this.timestamp = new Date();
    Object.setPrototypeOf(this, AutomationError.prototype);
  }

  public toJSON(): Record<string, unknown> {
    return {
      name: this.name,
      message: this.message,
      errorCode: this.errorCode,
      context: this.context,
      timestamp: this.timestamp.toISOString(),
      stack: this.stack
    };
  }
}

export class ElementNotFoundError extends AutomationError {
  constructor(
    elementDescription: string,
    selector: string,
    context: Record<string, unknown> = {}
  ) {
    super(
      `Element not found: ${elementDescription} with selector '${selector}'`,
      'ELEMENT_NOT_FOUND',
      { elementDescription, selector, ...context }
    );
    this.name = 'ElementNotFoundError';
    Object.setPrototypeOf(this, ElementNotFoundError.prototype);
  }
}

export class ElementNotVisibleError extends AutomationError {
  constructor(
    elementDescription: string,
    selector: string,
    context: Record<string, unknown> = {}
  ) {
    super(
      `Element not visible: ${elementDescription} with selector '${selector}'`,
      'ELEMENT_NOT_VISIBLE',
      { elementDescription, selector, ...context }
    );
    this.name = 'ElementNotVisibleError';
    Object.setPrototypeOf(this, ElementNotVisibleError.prototype);
  }
}

export class ElementNotInteractableError extends AutomationError {
  constructor(
    elementDescription: string,
    selector: string,
    context: Record<string, unknown> = {}
  ) {
    super(
      `Element not interactable: ${elementDescription} with selector '${selector}'`,
      'ELEMENT_NOT_INTERACTABLE',
      { elementDescription, selector, ...context }
    );
    this.name = 'ElementNotInteractableError';
    Object.setPrototypeOf(this, ElementNotInteractableError.prototype);
  }
}

export class TimeoutError extends AutomationError {
  constructor(
    operation: string,
    timeoutMs: number,
    context: Record<string, unknown> = {}
  ) {
    super(
      `Timeout occurred during operation: ${operation} after ${timeoutMs}ms`,
      'TIMEOUT_ERROR',
      { operation, timeoutMs, ...context }
    );
    this.name = 'TimeoutError';
    Object.setPrototypeOf(this, TimeoutError.prototype);
  }
}

export class NavigationError extends AutomationError {
  constructor(
    url: string,
    context: Record<string, unknown> = {}
  ) {
    super(
      `Navigation failed to URL: ${url}`,
      'NAVIGATION_ERROR',
      { url, ...context }
    );
    this.name = 'NavigationError';
    Object.setPrototypeOf(this, NavigationError.prototype);
  }
}

export class AuthenticationError extends AutomationError {
  constructor(
    message: string,
    context: Record<string, unknown> = {}
  ) {
    super(message, 'AUTHENTICATION_ERROR', context);
    this.name = 'AuthenticationError';
    Object.setPrototypeOf(this, AuthenticationError.prototype);
  }
}

export class ValidationError extends AutomationError {
  constructor(
    field: string,
    value: unknown,
    expected: string,
    context: Record<string, unknown> = {}
  ) {
    super(
      `Validation failed for field '${field}': expected ${expected}, got '${value}'`,
      'VALIDATION_ERROR',
      { field, value, expected, ...context }
    );
    this.name = 'ValidationError';
    Object.setPrototypeOf(this, ValidationError.prototype);
  }
}

export class ConfigurationError extends AutomationError {
  constructor(
    configKey: string,
    context: Record<string, unknown> = {}
  ) {
    super(
      `Configuration error: Missing or invalid configuration for '${configKey}'`,
      'CONFIGURATION_ERROR',
      { configKey, ...context }
    );
    this.name = 'ConfigurationError';
    Object.setPrototypeOf(this, ConfigurationError.prototype);
  }
}

export class BrowserError extends AutomationError {
  constructor(
    message: string,
    context: Record<string, unknown> = {}
  ) {
    super(message, 'BROWSER_ERROR', context);
    this.name = 'BrowserError';
    Object.setPrototypeOf(this, BrowserError.prototype);
  }
}

export class ScreenshotError extends AutomationError {
  constructor(
    message: string,
    context: Record<string, unknown> = {}
  ) {
    super(message, 'SCREENSHOT_ERROR', context);
    this.name = 'ScreenshotError';
    Object.setPrototypeOf(this, ScreenshotError.prototype);
  }
}

export class TestDataError extends AutomationError {
  constructor(
    message: string,
    context: Record<string, unknown> = {}
  ) {
    super(message, 'TEST_DATA_ERROR', context);
    this.name = 'TestDataError';
    Object.setPrototypeOf(this, TestDataError.prototype);
  }
}

export type ErrorHandlerFunction = (
  error: Error,
  context?: Record<string, unknown>
) => void;

export class ExceptionHandler {
  private static instance: ExceptionHandler;
  private errorHandlers: Map<string, ErrorHandlerFunction[]> = new Map();

  private constructor() {}

  public static getInstance(): ExceptionHandler {
    if (!ExceptionHandler.instance) {
      ExceptionHandler.instance = new ExceptionHandler();
    }
    return ExceptionHandler.instance;
  }

  public registerHandler(
    errorType: string,
    handler: ErrorHandlerFunction
  ): void {
    if (!this.errorHandlers.has(errorType)) {
      this.errorHandlers.set(errorType, []);
    }
    this.errorHandlers.get(errorType)!.push(handler);
  }

  public handle(error: Error, context: Record<string, unknown> = {}): void {
    const errorType = error.constructor.name;
    const handlers = this.errorHandlers.get(errorType);

    if (handlers && handlers.length > 0) {
      handlers.forEach((handler) => handler(error, context));
    } else {
      console.error(
        `[${new Date().toISOString()}] Unhandled error [${errorType}]:`,
        error.message,
        context
      );
    }
  }

  public static wrapAsync<T>(
    fn: () => Promise<T>,
    context: Record<string, unknown> = {}
  ): Promise<T> {
    return fn().catch((error: Error) => {
      if (error instanceof AutomationError) {
        throw error;
      }
      throw new AutomationError(
        error.message,
        'UNEXPECTED_ERROR',
        { originalError: error.message, ...context }
      );
    });
  }

  public static wrapSync<T>(
    fn: () => T,
    context: Record<string, unknown> = {}
  ): T {
    try {
      return fn();
    } catch (error) {
      if (error instanceof AutomationError) {
        throw error;
      }
      throw new AutomationError(
        error instanceof Error ? error.message : String(error),
        'UNEXPECTED_ERROR',
        { originalError: error instanceof Error ? error.message : String(error), ...context }
      );
    }
  }

  public static createErrorWithContext(
    error: Error,
    additionalContext: Record<string, unknown>
  ): AutomationError {
    if (error instanceof AutomationError) {
      return new AutomationError(
        error.message,
        error.errorCode,
        { ...error.context, ...additionalContext }
      );
    }
    return new AutomationError(
      error.message,
      'UNEXPECTED_ERROR',
      { originalError: error.message, ...additionalContext }
    );
  }

  public static isRetryable(error: Error): boolean {
    const retryableErrors = [
      'TimeoutError',
      'ElementNotVisibleError',
      'BrowserError',
      'NavigationError'
    ];
    return retryableErrors.includes(error.constructor.name);
  }

  public static getRetryDelay(attempt: number, baseDelay: number = 1000): number {
    return baseDelay * Math.pow(2, attempt - 1);
  }
}