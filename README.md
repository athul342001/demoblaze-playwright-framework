# 🚀 DemoBlaze Automation Framework

## 🎯 About This Project

This project is a scalable UI Automation framework developed using **Playwright + TypeScript** following industry-standard Automation practices.

The framework automates major user journeys of the DemoBlaze e-commerce application and demonstrates skills commonly expected from an SDET or Automation QA Engineer.

### Key Highlights

✅ Playwright Automation

✅ TypeScript Framework Design

✅ Page Object Model (POM)

✅ Reusable Test Components

✅ Test Data Management

✅ Git & GitHub Version Control

✅ Assertions & Validations

✅ End-to-End Test Coverage

---

## 🏗 Framework Architecture

```text
📦 DEMO_Project

├── 📂 pages
│   ├── HomePage.ts
│   └── LoginPage.ts
│
├── 📂 tests
│   ├── login.test.ts
│   └── logout.test.ts
│
├── 📂 testdata
│   └── userdata.ts
│
├── playwright.config.ts
├── package.json
└── README.md
```

---

## 🧠 Automation Design Pattern

The framework uses:

- Page Object Model (POM)
- Reusable Locators
- Encapsulated Page Actions
- Centralized Test Data
- Playwright Assertions
- Modular Test Design

Benefits:

- Easy Maintenance
- High Scalability
- Reduced Code Duplication
- Better Readability

---

## ✅ Automated Scenarios

### Login Validation

- User launches application
- User clicks Login
- User enters valid credentials
- User logs successfully
- User name validation

### Logout Validation

- Existing user logs in
- User performs logout
- User session terminated
- Login option reappears

---

## 🔧 Installation

Clone Repository

```bash
git clone https://github.com/athul34200i/demoblaze-playwright-framework.git
```

Install Packages

```bash
npm install
```

---

## ▶ Execute Tests

Run All Tests

```bash
npx playwright test
```

Run Login Tests

```bash
npx playwright test tests/login.test.ts
```

Run Logout Tests

```bash
npx playwright test tests/logout.test.ts
```

Run UI Mode

```bash
npx playwright test --ui
```

---

## 📊 Reporting

Generate Playwright Report

```bash
npx playwright show-report
```

Report includes:

- Execution Summary
- Pass/Fail Status
- Error Screenshots
- Detailed Logs
- Execution Duration

---

## 💡 Skills Demonstrated

### Testing

- Functional Testing
- Regression Testing
- End-to-End Testing
- Smoke Testing

### Automation

- Playwright
- TypeScript
- Assertions
- Locator Strategies
- Framework Development

### DevOps & SCM

- Git
- GitHub
- CI/CD Ready Structure

---

## 📈 Future Enhancements

- [ ] Product Search Automation
- [ ] Add To Cart Flow
- [ ] Purchase Flow Automation
- [ ] Data Driven Testing
- [ ] Cross Browser Execution
- [ ] GitHub Actions CI Pipeline
- [ ] Docker Integration
- [ ] API Testing Integration
- [ ] Environment Configuration

---

## 👨‍💻 About Me

**Athul T P**

QA Engineer with 4+ years of experience in:

- Banking Domain Testing
- E-commerce Domain Testing
- Selenium Automation
- Playwright Automation
- Java
- TypeScript
- API Testing
- End-to-End Testing

### Connect

🔗 GitHub:
https://github.com/athul34200i

🔗 Repository:
https://github.com/athul34200i/demoblaze-playwright-framework

---

⭐ If you found this framework useful, feel free to star the repository.