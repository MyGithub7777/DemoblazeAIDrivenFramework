---
name: requirement-analysis
description: Analyse a business requirement into testable acceptance criteria, scope and open questions before test design or automation.
---

# Requirement Analysis

## Purpose

Establish what the business requires without inventing application behavior.

## Input

A business requirement, plus any supplied business context or acceptance criteria. Accept this input directly; no prior skill invocation is required.

## Instructions

1. Identify the actor, goal, preconditions, intended outcomes and scope. Preserve supplied acceptance criteria; assign stable IDs such as AC-1 where absent.
2. Separate supplied facts, explicit assumptions, dependencies and unanswered questions. Do not infer the application from the repository name: this repository currently automates SauceDemo.
3. Express criteria as observable behavior, including failure outcomes only when supported by the requirement.
4. Ask concise clarification questions for gaps that prevent reliable test design. Continue analysing the known parts; mark affected criteria blocked rather than choosing an unsupported answer.
5. Report readiness for scenario design and any remaining limitations.

## Rules

- This is analysis only: do not create features, change automation or execute browser tests.
- Do not require selectors, credentials or implementation details to describe business behavior.
- Keep the result reusable across business domains. Never include secret values in the summary.

## Output

A requirement summary containing scope, numbered acceptance criteria, assumptions, dependencies, open questions and readiness status. Label conditional criteria clearly.

## Validation criteria

Every criterion is grounded in supplied facts and is testable, or explicitly blocked by a named gap. A complete requirement can proceed without an extra approval checkpoint; an incomplete requirement does not silently acquire business rules. No source files change.
