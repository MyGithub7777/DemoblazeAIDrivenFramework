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

## Reusable AI skills

Seven project skills live under `.agents/skills/`. They can be used independently with supplied inputs; they do not require an orchestration agent or a previous skill run. Codex's local loader has verified all seven as enabled repository skills. Refresh the project/session if a newly added skill is absent from your current skill picker. You can also explicitly ask Codex to read its `SKILL.md` by path.

| Skill | Purpose | Example request |
| --- | --- | --- |
| `requirement-analysis` | Identify testable criteria and critical gaps | Use $requirement-analysis to analyse this requirement: [requirement]. |
| `test-scenario-design` | Design mapped positive, negative and edge cases | Use $test-scenario-design with this analysed requirement: [summary and criteria]. |
| `bdd-feature-generation` | Propose Gherkin and reused/new bindings | Use $bdd-feature-generation with these scenarios: [scenarios]. Return a proposal only. |
| `framework-impact-analysis` | Plan minimal framework changes | Use $framework-impact-analysis for this proposed Gherkin: [content]. |
| `automation-implementation` | Implement an authorized plan using fixtures and POM | Use $automation-implementation to implement this validated plan and Gherkin: [plan and content]. |
| `code-review` | Review correctness, reuse and framework conventions | Use $code-review to review these changes against this requirement: [scope and requirement]. |
| `execution-and-debugging` | Run reviewed tests and diagnose failures with bounded repair | Use $execution-and-debugging to run these reviewed scenarios: [scope and review status]. |

The Gherkin skill proposes content; the implementation skill writes feature/code changes. Analysis and review skills leave automation source unchanged. Execution resolves blocking review findings first, repairs only authorized automation faults, and allows at most two repair attempts after an initial failure. It reports application and environment issues separately without weakening valid assertions.

See [Roadmap 2](docs/roadmaps/Roadmap-2-AI-Driven-Reusable-Skills.md) and [skill validation evidence](docs/roadmaps/Roadmap-2-Skill-Validation.md) for scope and results. Behavioral checks are manual author-run exercises plus real command/browser checks, not independent-agent evaluations. Sample automation and fault evidence remain under ignored `reports/skill-validation/`; the live suite still contains only its original three scenarios. Orchestration is reserved for Roadmap 3.
