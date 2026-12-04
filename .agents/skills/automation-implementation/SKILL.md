---
name: automation-implementation
description: Implement authorized Gherkin and a validated change plan in the existing Playwright BDD framework using reusable page objects, fixture-bound steps and test-scoped fixtures.
---

# Automation Implementation

## Purpose

Implement the agreed automation scope using current framework components.

## Input

A validated file-by-file implementation plan, proposed Gherkin, expected outcomes and the authorized working directory/scope. Supplied artifacts are sufficient; no earlier skill run is required.

## Instructions

1. Reconcile the plan with current source and user changes. Confirm business behavior and locator evidence; resolve material gaps before dependent code, while completing unaffected work.
2. Reuse existing features, steps, page methods and fixtures before adding new components. Create or modify only files necessary for the authorized plan.
3. Put features in `features/`, page classes in `src/pages/`, bindings in `src/step-definitions/` and reusable test-scoped dependencies in `src/config/fixtures.ts`. Use utilities/test data only where needed.
4. Keep page locators private and snake_case; expose Locator getters for step assertions. Keep one browser action per action method and pass each input method only its own value.
5. Import `Given`, `When` and `Then` from the fixture module. Use injected page objects instead of `new` in steps. Keep business login visible in scenarios rather than automatic in a fixture.
6. Run `npx.cmd tsc --noEmit` from the target root (or `npx tsc --noEmit` outside PowerShell). Compare the final diff with the plan and hand off changes for review. Report checks actually run, failures and remaining work.

## Rules

- Existing task authorization is sufficient for its validated scope; do not add a separate routine confirmation gate. Do not broaden scope to unrelated framework changes.
- Use observed stable locators and retrying Playwright assertions in steps; avoid fixed sleeps, duplicated bindings and invented application behavior.
- Keep root Playwright configuration central; no separate Cucumber runner or manual `.features-gen/` edits.
- Never copy, print or commit `.env` or secrets. Keep generated execution evidence ignored.
- For skill-validation exercises, modify only the designated disposable copy; do not merge samples into the main suite.

## Output

Automation changes, file-by-file summary, reuse decisions, validation commands/results and unresolved review items. Distinguish implementation success from browser execution, which belongs to reviewed execution.

## Validation criteria

The diff matches authorized behavior, reuses compatible components and preserves fixture isolation. Types pass or blockers are reported honestly; features have corresponding bindings and meaningful assertions. No unrelated user work or generated tests are modified.
