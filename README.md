# 🎭 Playwright E2E & API Test Automation Framework

[![Playwright Tests](https://github.com/amdersonrei/playwright-e2e-portfolio/actions/workflows/playwright.yml/badge.svg)](https://github.com/amdersonrei/playwright-e2e-portfolio/actions/workflows/playwright.yml)

A scalable, production-grade **Quality Assurance Automation Framework** built with **Playwright** and **TypeScript**. Designed to demonstrate modern testing practices, including **Page Object Model (POM)**, **Hybrid API + UI Testing**, dynamic test data generation, and **CI/CD** integration.

---

## 🚀 Key Highlights

* **Hybrid Testing (API + UI):** Uses REST API endpoints (`APIRequestContext`) for fast, isolated test data setup (`beforeEach`) and teardown (`afterEach`), keeping UI tests fast, deterministic, and independent.
* **Page Object Model (POM):** Clean separation between test logic and page locators/actions for high maintainability.
* **Dynamic Test Data:** Powered by `@faker-js/faker` to generate unique, realistic user data on every run—eliminating flaky tests caused by hardcoded data.
* **Cross-Browser Execution:** Configured to run across Chromium, Firefox, and WebKit.
* **CI/CD Pipeline:** Automated test execution and HTML report generation on every push and pull request via **GitHub Actions**.

---

## 🛠️ Tech Stack

* **Framework:** [Playwright](https://playwright.dev/)
* **Language:** TypeScript
* **Data Generation:** [@faker-js/faker](https://fakerjs.dev/)
* **CI/CD:** GitHub Actions
* **Containerization:** Docker

---

## 📁 Project Architecture

```text
playwright-e2e-portfolio/
├── .github/workflows/       # GitHub Actions CI/CD pipeline
├── api/                     # REST API helpers (setup & teardown)
│   └── UserApiHelper.ts
├── pages/                   # Page Object Models (UI locators & actions)
│   └── LoginPage.ts
├── tests/                   # E2E & Hybrid test suites
│   ├── hybrid-auth.spec.ts
│   └── saucedemo-checkout.spec.ts
├── utils/                   # Test data generators & shared utilities
│   └── userDataGenerator.ts
└── playwright.config.ts     # Global Playwright configuration
```

---

## 💻 Getting Started

### Prerequisites
* Node.js (v18+ LTS)
* Git

### Installation
```bash
git clone https://github.com/amdersonrei/playwright-e2e-portfolio.git
cd playwright-e2e-portfolio
npm install
npx playwright install
```

### Running Tests
```bash
# Run all tests in headless mode
npx playwright test

# Run tests with browser UI visible (headed mode)
npx playwright test --headed

# Run a specific test file on Chromium
npx playwright test tests/hybrid-auth.spec.ts --project=chromium

# Open the HTML test report
npx playwright show-report
```

---

## 🐳 Running with Docker (Optional)
```bash
docker run --rm -v ${PWD}:/work -w /work mcr.microsoft.com/playwright:v1.49.0-noble npm test
```

---

## 👤 Author

**Anderson de Paula**  
QA Automation Engineer | Playwright & TypeScript  
[GitHub](https://github.com/amdersonrei)