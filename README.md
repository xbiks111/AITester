# AI Tester

An AI-powered test automation and quality assurance framework built with Playwright.

## Overview

AI Tester combines Playwright's browser automation capabilities with AI-driven test generation, execution, and analysis to create smarter, more adaptive test suites.

## Features

- **AI-Generated Tests** — Automatically create test scripts from natural language descriptions
- **Smart Element Selection** — AI-powered locator strategies for resilient test selectors
- **Self-Healing Tests** — Tests that adapt to UI changes automatically
- **Intelligent Assertions** — Context-aware validation beyond simple equality checks
- **Visual Regression** — AI-enhanced screenshot comparison with semantic difference detection
- **Test Analytics** — AI-driven test failure analysis and reporting

## Prerequisites

- Node.js 18+
- Playwright
- An AI provider API key (e.g., OpenAI, Anthropic)

## Getting Started

```bash
# Install dependencies
npm install

# Install Playwright browsers
npx playwright install

# Run tests
npx playwright test
```

## Project Structure

```
├── tests/           # Test files
├── pages/           # Page Object Models
├── fixtures/        # Test fixtures and data
├── utils/           # Helper utilities
├── ai/              # AI integration layer
└── playwright.config.ts
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

## License

MIT
