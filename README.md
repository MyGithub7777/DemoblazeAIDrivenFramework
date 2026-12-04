# DemoblazeAIDrivenFramework

A Playwright BDD framework using TypeScript, Page Object Model and test-scoped fixtures. Roadmap 1 currently tests SauceDemo login; the repository name is retained.

## Prerequisites

- Node.js and npm compatible with the locked dependencies (validated with Node 26.13.1 and npm 11.20.0).
- VS Code with Playwright and Gherkin support recommended.

## Setup

Run from the repository root. These commands use Windows PowerShell's `.cmd` wrappers to avoid blocked script wrappers; other shells can use `npm` and `npx`.

```powershell
npm.cmd ci
npx.cmd playwright install chromium
```

Create a local `.env` file with `BASE_URL`, `SAUCE_USERNAME` and `SAUCE_PASSWORD`. Set `BASE_URL` to `https://www.saucedemo.com/` and use its valid demo account credentials. The locked-out scenario uses `locked_out_user` with `SAUCE_PASSWORD`; invalid login uses intentionally invalid values. Keep `.env` untracked and never log passwords.

## Validate and run

Regenerate BDD tests whenever features or step definitions change:

```powershell
npx.cmd tsc --noEmit
npx.cmd bddgen
npx.cmd playwright test --list
npx.cmd playwright test --project=chromium
npx.cmd playwright show-report reports/html-report
```

The suite contains three scenarios: valid login (`@smoke`), invalid login and locked-out user (`@regression`). Chromium runs in headed mode. HTML reports are written to `reports/html-report`; failure screenshots and retained traces are stored under `test-results/`. To inspect a retained trace, run `npx.cmd playwright show-trace <path-to-trace.zip>`.

If login fails unexpectedly, check the local environment values and `dotenv/config`, then regenerate tests. If Chromium cannot launch, rerun its installation command and check browser access permissions.

## Structure

```text
features/login.feature              # Business scenarios
src/
  pages/LoginPage.ts                 # Private locators and browser actions
  step-definitions/loginSteps.ts     # Gherkin bindings and assertions
  config/fixtures.ts                # Test-scoped page object injection
  hooks/                            # Reserved
  utils/                            # Reserved
test-data/                          # Reserved
playwright.config.ts                # BDD paths, browser, timeouts and reporting
tsconfig.json                       # Strict TypeScript checking
docs/reference/Roadmap-1-Reference.md
docs/roadmaps/Roadmap-1-Framework-Development.md
```

Each scenario receives its own `loginPage` fixture backed by Playwright's isolated `page`. Steps import the fixture-bound `Given`, `When` and `Then`; login stays an explicit scenario action. Page objects provide locators and actions, while steps contain assertions.

Dependencies, `.env`, generated `.features-gen/` tests and execution artifacts are ignored by Git. Do not edit generated tests manually. Empty reserved directories may not appear in a fresh checkout until needed.
