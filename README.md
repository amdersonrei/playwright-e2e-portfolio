# 🎭 Playwright E2E & API Test Automation Framework

[![Playwright Tests](https://github.com/amdersonrei/playwright-e2e-portfolio/actions/workflows/playwright.yml/badge.svg)](https://github.com/amdersonrei/playwright-e2e-portfolio/actions/workflows/playwright.yml)

A scalable, production-grade **Quality Assurance Automation Framework** built with **Playwright** and **TypeScript**. Designed to demonstrate modern QA engineering practices, including **Custom Fixtures**, **Page Object Model (POM)**, **Hybrid API + UI Testing**, **API Contract Testing**, **Dockerization**, and **CI/CD** integration.

---

## 🚀 Key Highlights

* **Custom Fixtures (`test.extend`):** Automatic dependency injection for Page Objects and API Helpers, keeping test specs clean, readable, and boilerplate-free.
* **Hybrid Testing (API + UI):** Uses REST API endpoints (`APIRequestContext`) for fast, isolated test data setup (`beforeEach`) and teardown (`afterEach`), ensuring deterministic and independent E2E runs.
* **API Contract & Negative Testing:** Dedicated `@api` and `@negative` suites validating HTTP status codes, JSON payload schemas, error handling (`404`, `405`), and invalid UI login flows.
* **End-to-End Business Flows:** Full checkout journey including product search, cart management, payment processing, and real **invoice file download validation**.
* **Dynamic Test Data:** Powered by `@faker-js/faker` to generate unique, realistic user data on every execution.
* **Automatic Failure Evidence:** Configured to automatically capture **screenshots**, **videos**, and **Playwright Traces** on test failures.
* **Dockerized & CI/CD Ready:** Containerized with Docker and integrated with **GitHub Actions** for automated execution and HTML reporting on every push.

---

## 🛠️ Tech Stack

* **Framework:** [Playwright](https://playwright.dev/)
* **Language:** TypeScript
* **Data Generation:** [@faker-js/faker](https://fakerjs.dev/)
* **Containerization:** Docker
* **CI/CD:** GitHub Actions

---

## 📁 Project Architecture

```text
playwright-e2e-portfolio/
├── .github/workflows/           # GitHub Actions CI/CD pipeline
├── api/                         # REST API helpers (setup & teardown)
│   └── UserApiHelper.ts
├── fixtures/                    # Custom Playwright Fixtures (test.extend)
│   └── baseTest.ts
├── pages/                       # Page Object Models (UI locators & actions)
│   ├── CartPage.ts
│   ├── CheckoutPage.ts
│   ├── LoginPage.ts
│   └── ProductsPage.ts
├── tests/                       # Test suites organized by scope & tags
│   ├── api-products.spec.ts     # Pure REST API contract & negative tests (@api)
│   ├── e2e-purchase.spec.ts     # Full purchase + invoice download (@e2e)
│   ├── hybrid-auth.spec.ts      # Hybrid API setup + UI login
│   ├── negative-auth.spec.ts    # UI negative authentication scenarios (@negative)
│   └── saucedemo-checkout.spec.ts
├── utils/                       # Dynamic test data generators
│   └── userDataGenerator.ts
├── Dockerfile                   # Container image for isolated test execution
├── .dockerignore                # Docker build exclusions
├── package.json                 # Dependencies and npm test scripts
└── playwright.config.ts         # Global config (browsers, traces, screenshots, video)
```

---

## 💻 Getting Started

### Prerequisites
* Node.js (v18+ LTS)
* Git
* Docker *(optional, for containerized execution)*

### Installation
```bash
git clone [https://github.com/amdersonrei/playwright-e2e-portfolio.git](https://github.com/amdersonrei/playwright-e2e-portfolio.git)
cd playwright-e2e-portfolio
npm install
npx playwright install
```

### Running Tests
```bash
# Run all test suites (headless)
npm test

# Run only pure REST API contract tests (@api)
npm run test:api

# Run only full E2E purchase flow (@e2e)
npm run test:e2e

# Run only negative UI scenarios (@negative)
npm run test:negative

# Run tests with browser UI visible on Chromium
npm run test:headed

# Open the interactive HTML test report
npm run report
```

---

## 🐳 Running with Docker

Build the image and execute the entire test suite inside an isolated Linux container:

```bash
# Build the Docker image
docker build -t playwright-portfolio .

# Run all tests inside the container
docker run --rm playwright-portfolio
```

---

## 👤 Author

**Anderson de Paula**  
QA Automation Engineer | Playwright & TypeScript  
[GitHub](https://github.com/amdersonrei)