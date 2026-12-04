# Roadmap 1 - Framework Development

Status: Roadmap 1 complete. Phases 1 and 2 implemented and validated.

## Reference and project assessment

- Reference: [Roadmap-1-Reference.md](../reference/Roadmap-1-Reference.md), stored in `docs/reference/`.
- Initial assessment before implementation: the project contained only `README.md` and the reference document. Phase 1 has now added the package files, configuration, login feature, page object and step definitions; see the validation log.
- The README describes a Playwright, TypeScript and Playwright BDD framework. The repository name is `DemoblazeAIDrivenFramework`, while the reference demonstrates SauceDemo.
- This plan follows the reference's SauceDemo login examples in the existing repository. Phase 1 follows the authorized roadmap using SauceDemo. If Demoblaze is required, adjust URLs, credentials, locators, feature text and assertions to its actual behavior before coding; do not assume SauceDemo examples apply to it.
- Use Playwright as the test runner with `playwright-bdd`; no separate Cucumber runner is required.

## Working rules

Follow the steps in order. Complete each validation before advancing. Introduce direct page object creation in Phase 1, then replace it with fixtures in Phase 2, as the reference teaches.

Run commands from the existing repository root in PowerShell. Do not create another project directory. Use npm.cmd and npx.cmd in this Windows PowerShell session because execution policy blocks npm.ps1/npx.ps1. Validation results are recorded below.

## Phase 1 - Basic framework setup

### Step 1 - Check prerequisites

Required tools: Node.js with npm, Visual Studio Code, a Playwright extension and a Gherkin-supporting extension. Install TypeScript locally in Step 3.

Commands:

```powershell
node --version
npm --version
```

Validation: Node.js and npm are available and compatible with the Playwright version selected during initialization. Confirm the editor extensions are installed.

### Step 2 - Initialize the existing project

Command:

```powershell
npm init playwright@latest
```

Choose TypeScript and install browsers. Keep initialization limited to this framework; CI setup is outside this roadmap.

Required files and folders:

- `package.json`, `package-lock.json`, `playwright.config.ts`, `.gitignore`.
- `features/`, `src/pages/`, `src/step-definitions/`, `src/hooks/`, `src/utils/`, `src/config/`, `test-data/`.
- `reports/` and `screenshots/` as artifact destinations; these may be created when needed.
- Starter `tests/` examples may exist temporarily. Remove these examples when switching to BDD-generated tests in Step 5.

Ignore `node_modules/`, `.env`, `.features-gen/`, `reports/`, `screenshots/`, `test-results/` and `playwright-report/` in the root `.gitignore`.

Validation: package files and the central Playwright configuration exist in this repository. Review generated files and confirm secrets and execution artifacts are ignored. Empty reserved folders need no placeholder code.

### Step 3 - Install dependencies and configure the environment

Commands:

```powershell
npm install -D playwright-bdd
npm install dotenv
npm install -D typescript @types/node
npm ls --depth=0
```

Required files: update `package.json` and `package-lock.json`; create local `.env` with the reference values:

```dotenv
BASE_URL=https://www.saucedemo.com/
SAUCE_USERNAME=standard_user
SAUCE_PASSWORD=secret_sauce
```

Playwright is installed by initialization. Use `SAUCE_USERNAME` rather than `USERNAME`, which Windows may already define. Keep `.env` out of version control and do not print passwords.

Validation: dependencies resolve without missing or invalid packages. `git check-ignore .env` identifies the ignore rule.

### Step 4 - Configure TypeScript

Required file: `tsconfig.json`.

Use the reference settings: `target: ES2022`, `module: ESNext`, `moduleResolution: Bundler`, `strict`, `esModuleInterop`, `resolveJsonModule`, Node types, `skipLibCheck` and `noEmit`. Include `src/**/*.ts` and `playwright.config.ts`; exclude `node_modules`, `.features-gen`, `reports` and `test-results`.

Command and validation:

```powershell
npx tsc --noEmit
```

Resolve configuration and type errors before continuing.

### Step 5 - Configure Playwright and BDD

Required file: root `playwright.config.ts`.

- Load `.env` using `dotenv/config`.
- Use `defineBddConfig` with `features/**/*.feature` and `src/step-definitions/**/*.ts`; use its returned directory as Playwright's `testDir`.
- Use `BASE_URL` with the reference SauceDemo fallback.
- Configure Chromium using `Desktop Chrome`, a 30-second test timeout and a 10-second assertion timeout.
- Match the reference's headed execution (`headless: false`).
- Configure list and HTML reporters; HTML output goes to `reports/html-report` with automatic opening disabled.
- Capture screenshots only on failure and retain traces on failure.
- Remove generated starter test examples so the BDD suite is the intended execution scope.

Validation: `npx tsc --noEmit` passes. Confirm feature and step paths match the planned files. Generate and discover tests after Steps 6 and 7 provide a complete scenario.

### Step 6 - Add the first feature

Required file: `features/login.feature`.

Copy the reference's `SauceDemo Login Functionality` feature and `@smoke` valid-login scenario. Preserve its exact step text:

```gherkin
Given user navigates to SauceDemo login page
When user enters valid username and password
And user clicks on login button
Then user should see the products page
```

Validation: the scenario describes one valid login and each step has a matching implementation in Step 7.

### Step 7 - Implement the page object and step definitions

Required files:

- `src/pages/LoginPage.ts`: private, snake_case locators; navigation, individual username/password input methods, login click, `getProductsTitle()` and `getErrorMessage()` locator getters.
- `src/step-definitions/loginSteps.ts`: register steps through `createBdd()` and create `LoginPage` directly around the built-in scenario `page` in each step.

Follow the reference's selectors and method names. Keep one browser action per action method, and pass each input method only its own value. Keep assertions in steps, using locator getters and Playwright retrying assertions. Validate credentials before use and provide a clear missing-environment-variable error. The successful login assertion expects the `Products` title.

Validation: `npx tsc --noEmit` passes; all four steps match the feature; page objects contain no assertion methods.

### Step 8 - Generate and execute the first scenario

Commands:

```powershell
npx tsc --noEmit
npx bddgen
npx playwright test --list
npx playwright test --project=chromium
npx playwright show-report reports/html-report
```

Validation: generation reports no undefined or duplicate steps; the runner discovers one scenario; valid login reaches Products; the HTML report records the actual result. On failure, inspect available screenshots/traces and fix the cause before continuing. Never edit `.features-gen/` manually.

### Step 9 - Extend login coverage

Required files: update `features/login.feature` and `src/step-definitions/loginSteps.ts`; reuse `LoginPage.ts` methods.

- Keep valid login tagged `@smoke`.
- Add the reference's invalid-credentials and locked-out-user scenarios tagged `@regression`.
- Implement their dedicated credential steps before running them. Use intentionally invalid values for invalid login and the reference application's locked-out account for the locked-out case.
- Assert visible error feedback for invalid login and the specific locked-out error text for the locked-out scenario.

Commands:

```powershell
npx tsc --noEmit
npx bddgen
npx playwright test --list
npx playwright test --project=chromium
npx playwright show-report reports/html-report
```

Validation: exactly three login scenarios are discovered and pass with independent browser state. No undefined or duplicate steps remain. Direct page object creation still exists at this stage, ready for Phase 2.

## Phase 2 - Fixtures and reusability

### Step 10 - Introduce custom fixtures

Required files:

- Create `src/config/fixtures.ts`: extend `test` from `playwright-bdd` with a typed, test-scoped `loginPage` fixture; construct `LoginPage` with the built-in `page` and pass it to `use`.
- Export `Given`, `When` and `Then` using `createBdd(test)` from the same fixture file.
- Update `playwright.config.ts`: include both `src/config/fixtures.ts` and `src/step-definitions/**/*.ts` in BDD `steps` paths.
- Update all steps in `src/step-definitions/loginSteps.ts` to import the fixture-bound registrations and receive `loginPage` by injection.

Replace the Phase 1 registrations; do not keep both versions. Remove direct `new LoginPage(...)` calls from steps. Keep login as a scenario action; the fixture must not log in automatically. Preserve all three scenarios and assertions.

Validation: `npx tsc --noEmit` and `npx bddgen` pass. Review that page object creation is centralized and each scenario receives its own fixture instance.

### Step 11 - Validate and document the completed framework

Commands:

```powershell
npx tsc --noEmit
npx bddgen
npx playwright test --list
npx playwright test --project=chromium
npx playwright show-report reports/html-report
git status --short
```

Required file: update `README.md` with prerequisites, environment variable names, setup commands, generation/execution/report commands and the fixture-based folder structure. Record actual validation outcomes in this roadmap as work progresses.

Validation:

- All three scenarios are discovered and pass after the fixture migration.
- The report opens from `reports/html-report`; failure evidence follows configuration.
- No secrets, dependencies, generated BDD tests or execution artifacts appear as files to commit.
- Setup and execution instructions reflect the selected application and actual implementation.
- If login is unexpectedly rejected, check environment variable presence and `dotenv/config`, then regenerate tests without exposing passwords.

## Expected final structure

```text
DemoblazeAIDrivenFramework/
  docs/reference/Roadmap-1-Reference.md
  docs/roadmaps/Roadmap-1-Framework-Development.md
  features/login.feature
  src/
    pages/LoginPage.ts
    step-definitions/loginSteps.ts
    config/fixtures.ts
    hooks/                         # reserved
    utils/                         # reserved
  test-data/                       # reserved
  reports/                         # generated, ignored
  screenshots/                     # artifacts, ignored
  .env                             # local, ignored
  .gitignore
  playwright.config.ts
  tsconfig.json
  package.json
  package-lock.json
  README.md
```

## Scope and completion

Roadmap 1 is complete when the three login scenarios pass using reusable page objects, fixture injection and centralized configuration, with working reports and documented execution commands.

Products, Cart and Checkout page objects and fixtures are follow-up work after this roadmap. Keep repeated business steps in Gherkin Background, reusable dependencies in fixtures, and cross-cutting setup/evidence in hooks when needed. Prefer built-in screenshot and trace support. AI features, CI pipelines and additional reporting systems are outside this roadmap.

Implementation progress: see the step validation log below. Phase 1 uses SauceDemo as specified in this roadmap; the repository name is retained. Phase 2 was subsequently authorized and is now complete.

## Step validation log

- Step 1 complete: Node v26.13.1 and npm 11.20.0 available. VS Code found; installed extensions include ms-playwright.playwright 1.1.19 and cucumberopen.cucumber-official 1.12.1. Extension CLI cannot start under sandbox permissions, so installation was verified from the extension directory. Use npm.cmd/npx.cmd without changing execution policy. Package compatibility will be checked during installation.

- Step 2 complete: initialized TypeScript Playwright with Chromium in the existing root using --quiet --lang=TypeScript --browser=chromium --no-examples. Browser installation succeeded; required folders and root configuration/package files exist. No starter examples or CI workflow created. git check-ignore confirms every planned secret/artifact path is ignored.
- Step 3 complete: installed @playwright/test 1.65.2, playwright-bdd 9.2.1, TypeScript 7.0.2, @types/node 26.6.11 and dotenv 18.0.10. npm ls --depth=0 passes; install reports no vulnerabilities or engine incompatibilities. Local .env created with reference values; git check-ignore .env passes.
- Step 4 complete: tsconfig.json matches the reference settings. npx.cmd tsc --noEmit passes.
- Step 5 complete: central config now uses BDD feature/step globs, dotenv, Chromium headed mode, reference timeouts, HTML/list reporters and failure screenshots/traces. No starter examples exist. npx.cmd tsc --noEmit passes.
- Step 6 complete: added the exact reference smoke scenario and step text. Gherkin parser validates one scenario with four steps. Binding validation follows in Step 7.
- Step 7 complete: reference LoginPage and direct-construction step definitions implemented. Assertions remain in steps; locators are private with getters. TypeScript check and BDD generation pass, confirming all four bindings without undefined/duplicate steps.
- Step 8 complete: TypeScript and BDD generation pass; --list discovers exactly one scenario. Headed Chromium valid login passes (1 passed). Initial sandbox run could not access the browser executable; rerunning with installed-browser access passed. HTML report served at localhost:9323 and returned HTTP 200. Report server stopped after validation.
- Step 9 complete: valid, invalid and locked-out scenarios implemented with reused page methods and direct page object construction. TypeScript and BDD generation pass; --list discovers exactly three scenarios; headed Chromium run reports 3 passed (13.4s). Fresh HTML report serves successfully (HTTP 200). Secrets/generated artifacts remain ignored. Phase 1 complete; Steps 10-11 (Phase 2) not started.
- Step 10 complete: added typed test-scoped loginPage fixture and fixture-bound BDD registrations; all eight step definitions now use injected loginPage. Central configuration includes fixtures.ts. Direct POM creation exists only in the fixture; login remains a scenario action. TypeScript checking and BDD generation pass without duplicate or undefined steps.
- Step 11 complete: TypeScript checking, BDD generation and discovery pass; all three fixture-based scenarios pass in headed Chromium (3 passed, 8.5s). Fresh HTML report returns HTTP 200; report server stopped. README documents prerequisites, local environment setup, commands, fixture structure and troubleshooting. Final review found .env tracked and missing its ignore rule; restored the rule and removed .env from the index while retaining the local file. Existing commits may still contain its earlier contents. Generated artifacts remain ignored. Roadmap 1 complete.
