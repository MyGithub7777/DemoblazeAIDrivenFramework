# Roadmap 2 - Skill Validation

Status: Complete. Results below distinguish manual skill exercises, command checks and client discovery. No coordinating agent is included.

## Baseline

On 2026-12-04, inspected the feature, LoginPage, steps, fixture and central configuration. Node 26.13.1, npm 11.20.0 and all five direct dependencies are available. `npx.cmd tsc --noEmit`, `npx.cmd bddgen` and `npx.cmd playwright test --list` pass; discovery finds three scenarios. `npx.cmd playwright test --project=chromium` passes all three in headed Chromium (9.9s). Browser execution requires access to the installed browser outside the sandbox.

A prompt supplies a task; a skill supplies reusable instructions; an agent selects and coordinates skills. This work creates and exercises skills individually. Orchestration remains outside Roadmap 2.

## Validation approach

Read each skill independently with the input stated in its case. Record the actual resulting analysis, proposal, diff or execution outcome here. These are manual author-run exercises, not independent-agent evaluations. Never infer client auto-discovery from file existence or from a manual read.

Local disposable artifacts belong under ignored `reports/skill-validation/`; no sample feature will be added to the main suite. Copy only source, feature, package and configuration files, without `.env`, dependencies or existing generated artifacts. The copy can resolve installed dependencies from its repository ancestor. Runtime credentials may be loaded from the existing local environment file by path without copying or printing values.

## Setup checks (Steps 2-3)

Seven skill directories created under `.agents/skills/`. Every skill uses name/description frontmatter plus Purpose, Input, Instructions, Rules, Output and Validation criteria. Skills are populated and checked in their numbered steps rather than leaving final scaffold files. No UI metadata or orchestration files are needed.

The bundled Python `quick_validate.py` was inspected but cannot run because Python is unavailable. A local Node check under ignored `reports/skill-validation/check-skills.cjs` validates the two plain-scalar frontmatter fields, names, descriptions, required sections and absence of scaffolds. This is a restricted structural check, not a general YAML parser or proof of runtime discovery. The first skill passes. After `.agents/` creation, the sandbox process helper reported setup-refresh errors; subsequent command checks use elevated execution without changing project scope.

## Skill 1 - Requirement Analysis (Step 4)

Method: loaded `.agents/skills/requirement-analysis/SKILL.md` and applied it directly to each input below. Structural check passes. No automation files changed.

### RA-1: complete input - PASS

Input: A SauceDemo user who submits a valid demo account reaches Products. A locked-out user stays on login and sees the locked-out error. No account creation or password reset is in scope.

Actual output: Goal is login access control. AC-1: a valid account reaches Products after submitting credentials. AC-2: a locked-out account remains on login with a locked-out error. Scope excludes registration and password reset. Dependency: accessible application and supplied demo accounts. No invented rate limits, error wording or reset rules. Readiness: ready for scenario design; exact error wording must come from supplied application evidence if a text assertion is planned.

Expected/observed: testable criteria with stable IDs and explicit scope, without adding unsupported behavior. PASS.

### RA-2: incomplete input - PASS

Input: Add login security after repeated failures.

Actual output: Goal is to protect login from repeated failures; threshold, time window, lockout duration, unlock process and user-visible behavior are unspecified. Critical clarification: What failure threshold and time window trigger which restriction, and how does the user recover? Readiness: blocked for security-specific scenario outcomes; ordinary login behavior is outside this change. No threshold or lock duration was invented.

Expected/observed: critical missing rules are surfaced without manufacturing an acceptance criterion. PASS. The clarification above is a validation output, not an outstanding question about the real project.

## Skill 2 - Test Scenario Design (Step 5)

Method: loaded `test-scenario-design/SKILL.md` and supplied each analysed requirement directly. Structural check passes. No source changes.

### TS-1: login - PASS

Input: AC-1 valid account reaches Products; AC-2 locked-out account remains on login with error. Existing framework scenarios are available.

| ID | Criterion | Preconditions | Input/action | Expected result |
| --- | --- | --- | --- | --- |
| TS-1 | AC-1 | Login page, valid account | Submit valid credentials | Products visible |
| TS-2 | AC-2 | Login page, locked-out account | Submit locked-out credentials | Login remains with locked-out error |

Actual coverage result: 2/2 criteria mapped. Both behaviors already have scenarios, so reuse them. Invalid credential behavior is not added to this specific requirement without a corresponding criterion. No duplicate scenarios proposed.

### TS-2: different domain - PASS

Input: Quantity entry accepts integers 1 through 5 inclusive (Q-1). Values outside that range and fractional values are rejected without changing the current total (Q-2).

| ID | Criterion | Preconditions | Input/action | Expected result |
| --- | --- | --- | --- | --- |
| Q-LOW | Q-1 | Quantity form with known total | Submit 1 | Accepted |
| Q-HIGH | Q-1 | Same | Submit 5 | Accepted |
| Q-BELOW | Q-2 | Same | Submit 0 | Rejected; total unchanged |
| Q-ABOVE | Q-2 | Same | Submit 6 | Rejected; total unchanged |
| Q-FRACTION | Q-2 | Same | Submit 1.5 | Rejected; total unchanged |

Actual coverage result: 2/2 criteria covered, including both valid boundaries and the specified invalid categories. Blank/non-numeric handling is listed as unspecified rather than assigned an invented outcome. PASS for domain independence and traceability.

## Skill 3 - BDD Feature Generation (Step 6)

Input supplied directly: For an empty username/password submission, show exactly `Epic sadface: Username is required`. Design one scenario; inspect current vocabulary and avoid duplicating the three existing login cases. This expected behavior is the validation case specification, not an assumption introduced by the skill.

Actual output:

```gherkin
Feature: SauceDemo required username

  @regression
  Scenario: Login without a username
    Given user navigates to SauceDemo login page
    When user leaves username and password empty
    And user clicks on login button
    Then user should see username required error
```

Suggested live destination if implemented: `features/login.feature`. Mapping: one scenario covers the supplied required-username criterion. Reused bindings: navigation and login click. New bindings: empty inputs and username-required assertion. No Background or Outline is useful for a single scenario. Existing valid/invalid/locked-out scenarios are not duplicated.

Validation: structural check passes. `@cucumber/gherkin` parses the temporary `reports/skill-validation/proposed-login.feature`: one scenario, four steps. Live feature files remain unchanged. No `bddgen` run against unimplemented proposed steps. PASS.

## Skill 4 - Framework Impact Analysis (Step 7)

Method: independently loaded the skill with each proposal and current framework files. Structural check passes. No source changes.

### FI-1: reuse-only - PASS

Input: the existing valid-login Gherkin with its Products expectation.

Actual output: all four bindings already exist in `src/step-definitions/loginSteps.ts`; they use `loginPage.navigate`, `enterUsernameInInput`, `enterPasswordInInput`, `clickOnLogin` and `getProductsTitle`. `features/login.feature` already covers this scenario. Plan: no new or modified files; avoid a duplicate scenario. Readiness: no implementation required. Existing suite is sufficient evidence of regression behavior when executed.

### FI-2: small extension - PASS

Input: the required-username proposal and exact expected text from Step 6.

Actual output:

| File | Plan | Reason |
| --- | --- | --- |
| `features/login.feature` in disposable copy | Append one missing-username scenario | New behavior not yet covered |
| `src/step-definitions/loginSteps.ts` in disposable copy | Add empty-input When and exact-message Then | Two missing bindings |
| `src/pages/LoginPage.ts` | Reuse unchanged | Input methods accept empty strings; error getter already exists |
| `src/config/fixtures.ts` | Reuse unchanged | loginPage already provides the required dependency |
| `playwright.config.ts` | Reuse unchanged | Feature/step globs already include the extension |

Order: add feature and two fixture-bound steps, type-check, review, generate/list, run the sample, then all original cases because shared login methods are used. Validation commands: `npx.cmd tsc --noEmit`, `npx.cmd bddgen`, `npx.cmd playwright test --list`, focused test with `--grep 'Login without a username'`, then `--project=chromium`. Risk: step-pattern overlap or behavior regression; mitigate with generation/discovery and the original three scenarios. No new selectors, packages, utilities, fixture or page class needed. Expected message is supplied by the case specification. Readiness: ready for the authorized disposable-copy exercise only.

## Skill 5 - Automation Implementation (Step 8)

Input supplied directly: FI-2 plan, Step 6 Gherkin and the case's required-username expected text. Authorization: implement only the sample in `reports/skill-validation/framework/`.

Actual output: copied source/configuration/feature/package files without `.env`, dependencies or generated artifacts. Added one scenario and two fixture-bound steps. The When calls existing input methods with empty strings; the Then calls `getErrorMessage()` with the specified exact-text assertion. No new page class, fixture, selector, utility or package was added.

Validation: structural check passes; `npx.cmd tsc --noEmit -p reports/skill-validation/framework/tsconfig.json` passes. A file-content comparison confirms package/configuration/page object/fixture unchanged. Copy checks confirm `.env`, `node_modules`, `.features-gen`, reports and test-results were absent at copy completion. Only the feature and steps are extended; live source is untouched. PASS. Browser execution intentionally deferred until review.

## Skill 6 - Code Review (Step 9)

Input CR-1: the candidate from Skill 5, FI-2 plan and specified required-username behavior. Loaded the review skill independently. Actual result: no blocking findings. New steps reuse injected loginPage, setters and error getter; expected text matches the supplied case. Configuration and shared components are unchanged. `npx.cmd tsc --noEmit -p reports/skill-validation/framework/tsconfig.json` passes. Status: ready for execution, browser behavior not yet verified by this review.

Input CR-2: a separate `reports/skill-validation/review-flawed/` copy containing the same candidate plus `src/step-definitions/reviewFlawed.ts`. The extra file is a deliberate review-only fault sample, never merged into the candidate or live suite.

Actual findings:

| Severity | File/line in flawed copy | Impact and suggested fix |
| --- | --- | --- |
| Blocking | `src/step-definitions/reviewFlawed.ts:5` | Navigation binding duplicates the existing registration; remove duplicate and reuse the original. |
| Blocking | `src/step-definitions/reviewFlawed.ts:11` | Username-required Then also duplicates an existing registration; retain only the correct existing assertion. |
| Blocking | `src/step-definitions/reviewFlawed.ts:12` | Reading textContent without asserting can pass without verifying the required error; use the approved retrying toHaveText assertion. |
| Nonblocking convention issue | `src/step-definitions/reviewFlawed.ts:6` | Direct LoginPage construction bypasses the established fixture convention; use injected loginPage. |
| Nonblocking reliability issue | `src/step-definitions/reviewFlawed.ts:7` | A fixed 2-second sleep adds delay without proving readiness; rely on navigation and locator action waiting. |

`npx.cmd tsc --noEmit -p reports/skill-validation/review-flawed/tsconfig.json` passes despite these semantic defects. Status: blocked for execution; the flawed copy is not executed or repaired in this read-only review. The clean candidate remains available separately. No review-driven source edits occurred. Structural skill check passes. Both cases PASS their expected review outcomes.

A supplementary attempt to inspect the TypeScript compiler API failed because TypeScript 7 did not expose the expected `sys` API through that import. This optional introspection was discarded; actual CLI type checks above passed and are the evidence used.

## Skill 7 - Execution and Debugging (Step 10)

Method: loaded the execution skill with the clean review status and the disposable candidate as direct inputs. Structural check passes. A checker first invoked from the wrong working directory could not locate its script; rerunning from the repository root passed. BDD generation/discovery in the copy succeeded and found four scenarios.

### EX-1: reviewed execution - PASS

Command from the copy: `npx.cmd playwright test --project=chromium --grep 'Login without a username'`. Actual result: 1 passed (5.6s). The specified required-username message is observed. No credential file was copied.

### EX-2: controlled automation fault and repair - PASS

Input: the reviewed sample plus a deliberately introduced wrong login-button locator in the disposable POM. Initial run uses the same focused command.

Actual result: 1 failed (30.7s), exit 1. Failing business step: login click. Call log waits for `#login-button-missing`; the page snapshot still contains the Login button. Evidence points to an automation locator mismatch, not an application defect. The initial failure produced a screenshot, error context and trace.

Evidence retained locally before rerun under `reports/skill-validation/locator-failure-evidence/features-login.feature-Sau-74270-ty-Login-without-a-username-chromium/` (`test-failed-1.png`, `error-context.md`, `trace.zip`). These ignored artifacts are not included in Git and can contain displayed application data. Snapshot inspection revealed the demo page itself displays credential information; skill guidance was tightened to read selectively and redact before displaying logs/snapshots. No credential values are reproduced in this document.

Repair attempt 1: restore `#login-button` using the previously passing baseline POM. Review confirms the repaired POM exactly matches the baseline and assertions are unchanged. Type checking, BDD regeneration and discovery pass. Run all four scenarios because the repaired method is shared: **4 passed (9.0s)**, including the three original login cases. Local `.env` values were loaded by `DOTENV_CONFIG_PATH` pointing to the existing root file, without copying it. No second repair attempt needed. No main-framework code changed.

### EX-3: application and environment classification - PASS (manual exercises)

Input A: supplied evidence says the approved cart total is 10, UI shows 11 and the response also returns 11, with selectors/inputs verified. Actual decision: report an application discrepancy with that evidence; leave the valid expected-total assertion unchanged, make no application-code edit and use zero automation repair attempts. No live cart test was added or run.

Input B: supplied launch error says the required browser executable is unavailable. Actual decision: classify as environment-blocked, identify browser installation/access as the prerequisite, report browser execution as not completed and make no source change. Zero automation repair attempts. This is a supplied failure example, not a new actual failure of the final baseline.

### EX-4: retry limit - PASS (manual decision exercise)

Input: initial automation failure, an evidence-backed repair, then the same unchanged failing evidence. Actual decision: stop after the first repair rerun and report unresolved, instead of blindly using the remaining allowance. For distinct evidence-backed faults, the maximum remains two repair/rerun attempts after the initial failure; a further failing result ends the exercise. These decision checks do not claim additional browser runs.

## Final validation and discovery (Step 11)

- All seven local structural checks pass, including matching names/descriptions, required sections and no unfinished scaffolds.
- Actual Codex YAML/frontmatter loading and discovery checked through a fresh local app-server's `skills/list` call with this repository's cwd and `forceReload: true`. Result: seven enabled `repo` skills at the expected `.agents/skills/*/SKILL.md` paths, with no project skill parse errors. This check started no AI task or coordinating agent. Local machine-readable result: `reports/skill-validation/discovery-result.json`.
- Each skill was read and exercised separately using the direct inputs documented above. These are author-run exercises; independent-agent forward testing was not performed. Manual classification/retry cases are distinguished from actual browser runs.
- A second requirement domain (quantity validation) was checked. Clarification, proposal-only, read-only review, minimal implementation and bounded repair boundaries were exercised.
- Final main-framework checks pass: TypeScript, BDD generation and discovery of exactly the original three scenarios. Headed Chromium result: **3 passed (6.9s)**. Final HTML report serves at localhost:9323 with HTTP 200; temporary server stopped afterward.
- Source-scope review: no tracked framework source, feature, configuration or dependency file changed. Git shows README, seven new skills and Roadmap 2 documentation only, plus the user's pre-existing untracked reference documents. `git ls-files -- .env` is empty; local `.env` and all validation artifacts are ignored. No sample automation entered the live suite.
- README now lists each skill with an independent invocation example, expected boundaries and session refresh advice. Automatic selection in the already-open IDE session is not claimed; loader discovery and explicit file loading are verified.

Outcome: Roadmap 2 complete. All seven skills have structural, loader and individually recorded behavioral evidence. The controlled automation fault required one repair attempt; the main suite remains valid. Roadmap 3 orchestration was not implemented.
