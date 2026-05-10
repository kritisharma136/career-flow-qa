# Careerflow AI - QA Assignment

## Overview

This project contains the UI automation framework developed for the Careerflow AI QA Engineer technical assignment. The framework is implemented using Playwright with TypeScript and follows the Page Object Model (POM) design pattern for better maintainability, readability, and reusability.

The automation suite covers both positive and negative test scenarios with assertion-based validations and GitHub Actions CI integration.

---

# Tech Stack

- Playwright
- TypeScript
- Node.js
- GitHub Actions

---

# Framework Design

The framework is designed using the Page Object Model (POM) approach to separate page interactions from test logic.

Key implementation highlights:

- Reusable page classes
- Assertion-driven validations
- Positive and negative test coverage
- Synchronization handling using Playwright waits
- CI execution using GitHub Actions
- Modular and maintainable test structure

---

# Automated Test Scenarios

## 1. End-to-End User Flow
- User Login
- Product Validation
- Add Product to Cart
- Logout Validation

## 2. Negative Login Validation
- Invalid login attempt
- Error message verification

---

# Project Structure

```text
career-flow-qa/
│
├── .github/workflows
├── fixtures
├── pages
├── tests
├── utils
├── playwright.config.ts
├── package.json
└── README.md
```

---

# Setup Instructions

## Clone Repository

```bash
git clone https://github.com/kritisharma136/career-flow-qa.git
```

## Install Dependencies

```bash
npm install
```

## Install Playwright Browsers

```bash
npx playwright install
```

---

# Run Tests

## Run All Tests

```bash
npx playwright test
```

## Run Tests in Headed Mode

```bash
npx playwright test --headed
```

## Run Specific Test

```bash
npx playwright test tests/e2eFlow.spec.ts
```

---

# CI/CD Integration

GitHub Actions workflow is configured to automatically execute the Playwright test suite on every push to the main branch.

---

# Assumptions

- Public demo application remains accessible during execution
- Stable internet connection is available
- Test data used in automation remains unchanged

---

# AI Tool Usage

The following AI tools were used during development:

- ChatGPT
  - Edge-case brainstorming
  - Synchronization issue review
  - Test coverage validation

- GitHub Copilot
  - Locator suggestions
  - Reusable method generation
  - Minor refactoring assistance

Final implementation decisions, debugging, and validation were performed manually.

---

# Author

Kriti Sharma
