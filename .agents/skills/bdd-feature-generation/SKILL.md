---
name: bdd-feature-generation
description: Propose Gherkin from designed scenarios using existing step vocabulary, before automation implementation writes feature files.
---

# BDD Feature Generation

## Purpose

Produce readable proposed Gherkin with explicit step reuse and binding gaps.

## Input

Designed scenarios with expected outcomes, plus access to existing feature files and step definitions if available. Accept scenarios directly; no previous skill invocation is required.

## Instructions

1. Inspect `features/**/*.feature` and `src/step-definitions/**/*.ts` when operating in this repository. Compare behavior, not only matching words; flag existing coverage instead of duplicating it.
2. Convert the supplied scenarios into Feature and Scenario content. Use Background only for shared business preconditions; use Scenario Outline and Examples for meaningful data variations of the same behavior.
3. Reuse exact step text when its semantics and existing assertion fit. List new step bindings separately; avoid overlapping patterns, ambiguous wording and UI action detail unrelated to the business outcome.
4. Preserve scenario/acceptance-criterion traceability in a short mapping outside the Gherkin. Retain appropriate existing tags; propose new tags only when useful.
5. Check syntax, duplicate coverage and expected outcomes. If a parser is available, validate a temporary proposal outside configured feature discovery.

## Rules

- Return a proposal; do not create or modify live feature files. Feature writes belong to automation implementation.
- Do not run `bddgen` against unimplemented proposals or label missing new bindings as implementation defects.
- Never put secret credentials in Examples. Do not invent business rules, selectors or error messages to fill gaps.
- Background describes business setup; fixtures manage dependencies, and hooks handle cross-cutting setup/evidence.

## Output

Proposed Gherkin, suggested `features/` path, scenario-to-criterion mapping, reused/new step list, existing coverage and unresolved questions. State syntax checks actually performed.

## Validation criteria

The proposal covers supported scenarios with valid Gherkin, uses existing vocabulary where appropriate, avoids duplicate scenarios and identifies new bindings explicitly. Live source files remain unchanged.
