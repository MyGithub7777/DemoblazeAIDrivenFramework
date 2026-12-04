---
name: code-review
description: Review Playwright BDD automation changes for requirement correctness, fixture and page-object conventions, reuse and regressions before browser execution.
---

# Code Review

## Purpose

Identify actionable automation issues and determine whether changes are ready for execution.

## Input

Implemented automation or a diff, the intended behavior/plan and relevant framework context. Accept these directly without relying on prior skill history.

## Instructions

1. Inspect changed files and their callers, feature bindings, page objects, fixture and root configuration. Check the diff against the requirement and flag missing context where it affects conclusions.
2. Check scenario coverage, duplicate/ambiguous bindings, locator evidence, meaningful retrying assertions, environment handling and regressions. Types alone cannot prove correctness.
3. Verify imports use fixture-bound BDD registrations and steps receive injected page objects. Page objects use private snake_case locators, one browser action per action method, individual input values and Locator getters; assertions remain in steps.
4. Identify redundant page classes, utilities/data or fixtures and unnecessary configuration changes. Keep login a scenario action; preserve per-test isolation.
5. Run `npx.cmd tsc --noEmit` from the target root (or the shell's `npx` equivalent). Record the exit result; report command/environment blockers distinctly from code defects.
6. Return findings with severity, file/line, concrete impact and suggested fix. Mark blocking issues to resolve before browser execution; state when no findings were identified and which checks were not performed.

## Rules

- Review is read-only: suggest fixes without editing source or executing browser tests as a side effect.
- Block incorrect assertions, unsupported behavior, broken bindings or meaningful isolation violations. Cosmetic preferences alone should not block execution.
- Avoid fixed waits and assertion weakening. Never include credential values in findings or evidence.
- Do not conflate a failing application or missing browser with an automation implementation defect.

## Output

A review summary, findings with severity and locations, suggested fixes, validation commands/results, remaining uncertainty and ready/blocked status.

## Validation criteria

Findings are grounded in inspected code and requirements; clean compatible code is not rejected for invented rules. A flawed sample is flagged even when TypeScript passes. Blocking findings are explicit, and review leaves source unchanged.
