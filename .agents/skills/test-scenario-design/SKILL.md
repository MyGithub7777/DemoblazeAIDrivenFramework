---
name: test-scenario-design
description: Design positive, negative and relevant edge scenarios from analysed requirements, with acceptance-criteria coverage before writing Gherkin.
---

# Test Scenario Design

## Purpose

Turn known business behavior into distinct, traceable test scenarios.

## Input

An analysed requirement with acceptance-criteria IDs, assumptions and open questions. Accept supplied analysis independently of any previous skill run.

## Instructions

1. Check that expected behavior is specified. Preserve criterion IDs; mark unclear outcomes blocked and ask only the questions needed to resolve them.
2. Design positive, negative and boundary cases that apply to the requirement. Do not add a case category just to fill a template.
3. Give each scenario an ID, criterion mapping, preconditions, input/action and observable expected result. Avoid credentials and UI implementation details.
4. Map every criterion to its scenarios. Identify uncovered criteria and eliminate duplicate scenarios that exercise the same behavior with no meaningful distinction.
5. Note relevant existing scenarios if the framework is available; a covered behavior should be reused rather than duplicated.

## Rules

- Design only; do not write features, steps or page objects, and do not run browser tests.
- Do not assume SauceDemo, Demoblaze or a particular page layout unless the supplied requirement identifies it.
- Do not invent error messages, validation ranges or security policies. Label unsupported cases as questions rather than executable expectations.

## Output

A scenario table with IDs, criterion mappings, preconditions, inputs/actions and expected outcomes, followed by coverage gaps, blocked cases and assumptions.

## Validation criteria

Each criterion is covered or explicitly unresolved; each scenario has a supported, observable outcome. Negative and edge coverage is justified by the requirement, and scenarios are reusable inputs to Gherkin design without source changes.
