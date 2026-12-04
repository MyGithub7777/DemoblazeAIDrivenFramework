---
name: framework-impact-analysis
description: Analyse proposed Gherkin against the existing Playwright BDD framework and produce a minimal file-by-file implementation and regression plan without editing source.
---

# Framework Impact Analysis

## Purpose

Determine how proposed behavior fits into current automation before changing it.

## Input

Proposed Gherkin, its expected behavior and access to the current framework. Accept these artifacts directly; do not require earlier skill execution.

## Instructions

1. Read the target features, step definitions, page objects, `src/config/fixtures.ts`, `playwright.config.ts` and relevant utilities/data. Identify the application from these files and the supplied requirement, not the repository name.
2. Map each proposed step to an existing registration and page method where semantics match. Identify duplicate scenario coverage and recommend no change when behavior is already covered.
3. List each necessary new/modified file, reason and dependency. Distinguish reuse, modification and new implementation; avoid a new page class or fixture when current components suffice.
4. Identify missing requirement or UI evidence. Unknown locators or expected outcomes are blockers for those changes, not permission to guess.
5. Order the changes and specify review, type checking, BDD generation, discovery and focused/regression execution. Mark the plan ready or blocked, with explicit scope.

## Rules

- Analysis only; do not edit automation or generate runnable tests from unimplemented steps.
- Preserve fixture-bound step imports, test-scoped page objects and assertions in steps. Private snake_case locators and one-action page methods are the established conventions.
- Keep features in `features/` and implementation under `src/`. Configuration belongs in the root Playwright config; do not introduce another runner.
- Plans must preserve secrets, generated artifacts and unrelated user changes.

## Output

A step reuse map and file-by-file plan with reasons, ordered changes, dependencies, regression risks, unresolved questions, validation commands and readiness status.

## Validation criteria

The plan references real files/methods, distinguishes no-change coverage from necessary extensions, and includes validation of affected shared behavior. Every proposed new selector or assertion has evidence or an explicit gap. No source changes occur.
