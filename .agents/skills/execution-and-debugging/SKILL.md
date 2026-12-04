---
name: execution-and-debugging
description: Execute reviewed Playwright BDD scenarios, diagnose failures from evidence and repair authorized automation faults with bounded retries and honest reporting.
---

# Execution and Debugging

## Purpose

Run reviewed automation and distinguish automation failures from application or environment problems.

## Input

Reviewed automation, review status, expected behavior, intended scenarios, target directory and available environment. Accept these artifacts independently; no previous skill invocation is required. Resolve blocking review findings before browser execution.

## Instructions

1. Inspect central configuration and confirm reviewed scope and prerequisites. Load required environment values without printing them; report missing dependencies, credentials or browser access as environment blockers.
2. From the target root, run `npx.cmd bddgen`, then `npx.cmd playwright test --list`. Confirm discovered scenarios match intended scope before executing. Use the shell's `npx` equivalent outside PowerShell.
3. Run `npx.cmd playwright test --project=chromium`, using `--grep` with the intended name/tag for focused checks where appropriate. Follow configured browser projects if the framework changes.
4. Inspect exit status, failing step, assertion/call log and available screenshot, trace or report. Classify the cause as automation, application, environment or unresolved; state supporting evidence and uncertainty.
5. Repair only evidence-backed automation faults within existing authorization. Re-review the diff, run `npx.cmd tsc --noEmit`, regenerate, discover and rerun affected scenarios. If shared code changes, rerun the original login regression cases too.
6. Allow at most two repair-and-rerun attempts after the initial failing run. Stop earlier for unchanged repeated failure, confirmed application defect or blocked environment. Respect stricter task limits and existing runner retries; do not layer unbounded reruns.
7. Return actual counts, commands, outcomes, evidence paths and unresolved issues. Use `npx.cmd playwright show-report reports/html-report` when report inspection is needed; stop a temporary server after validation.

## Rules

- Never weaken a valid assertion, skip a failing scenario or increase timeouts blindly to make a run pass. Compare against the supplied requirement before correcting an assertion.
- Report application defects separately; changing application code or business expectations needs scope beyond automation repair.
- Do not invent a root cause when evidence is insufficient. A permission/network issue is not proof of an application defect.
- Keep fixes in source, never in `.features-gen/`. Preserve central configuration, test-scoped fixtures, private locators and assertions in steps.
- Keep secrets out of console summaries and evidence documents. Read evidence selectively and redact credential fields before displaying snapshots or logs; even demo pages can display passwords. Generated reports, screenshots and traces remain ignored and may contain sensitive data.
- Within disposable validation work, keep faults and repairs inside the designated copy.

## Output

Execution/debugging summary with reviewed scope, commands and exit results, discovered/executed/pass/fail counts, root-cause classification and evidence, source changes, repair attempt count and unresolved failures. Identify checks not run.

## Validation criteria

Reported results match actual runs. An authorized automation fault can be diagnosed and repaired without altering valid business expectations. Application/environment failures stop with evidence and bounded attempts, and shared-code fixes receive regression checks.
