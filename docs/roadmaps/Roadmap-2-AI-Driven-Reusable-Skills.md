# Roadmap 2 - AI-Driven Reusable Skills

Status: Complete. All seven skills created and individually validated; see the validation evidence for methods and limits.

## Objective and references

Create seven independent reusable AI skills for requirement analysis, test design, BDD proposals, framework analysis, implementation, review and execution.

References:

- [Roadmap 1 reference](../reference/Roadmap-1-Reference.md)
- [Roadmap 2 reference](../reference/Roadmap-2-Reference.md)
- [Completed framework roadmap](Roadmap-1-Framework-Development.md)

Follow this plan during implementation. Complete each step's validation and record its result before proceeding. Do not claim a skill is validated merely because its file exists.

## Existing framework assessment

- The repository is named DemoblazeAIDrivenFramework, but the implemented application is SauceDemo. Keep skills application-independent and discover application details from the current requirement and framework.
- `features/login.feature` contains three scenarios: valid login (`@smoke`), invalid credentials and locked-out user (`@regression`). These form the existing regression baseline.
- `src/pages/LoginPage.ts` uses private snake_case locators, individual browser action methods and Locator getters. Assertions belong in steps.
- `src/config/fixtures.ts` extends the BDD test with test-scoped `loginPage` and exports fixture-bound `Given`, `When` and `Then`. Steps use these exports rather than creating page objects.
- `playwright.config.ts` centrally configures BDD paths, dotenv, headed Chromium, timeouts, list/HTML reporters and failure screenshots/traces.
- TypeScript is strict. The project has Playwright, playwright-bdd, TypeScript, Node types and dotenv; no new runtime package is required just to author instruction skills.
- No project `.agents/skills/` directory exists yet. Reserved hooks, utilities and test-data folders should be used only when needed.
- `.env` and generated artifacts are ignored. `package-lock.json` is also currently ignored, although README recommends `npm ci`; check for a local lockfile before using that command. Do not change dependency policy as part of skill creation without a concrete need.
- This planning pass inspected source files; it did not rerun the framework tests. Establish a fresh baseline when implementation begins.

## Framework rules shared by the skills

Include the relevant rules in each skill so it can operate independently:

- Inspect the current repository before proposing changes; reuse existing steps, page methods, fixtures, utilities and test data.
- Keep features in `features/`, page objects in `src/pages/`, steps in `src/step-definitions/` and fixtures in `src/config/fixtures.ts`.
- Import BDD registrations from the fixture module. Create page objects in test-scoped fixtures, with login as an explicit business action.
- Keep locators private and snake_case. Use one browser action per action method and one value per input method. Expose Locator getters for assertions in steps.
- Use stable locators supported by inspected UI evidence; do not invent selectors or expected application behavior. Use retrying Playwright assertions and avoid fixed sleeps.
- Keep configuration centralized; do not introduce a second test runner or edit `.features-gen/` manually.
- Do not print environment secrets or include them in skill examples or evidence. Report actual command results, including failures and checks not run.
- Respect existing user changes. Implement only the validated scope authorized by the user; ask about critical missing requirements without adding routine approval checkpoints.

## Phase 1 - AI skills setup

### Step 1 - Confirm boundaries and establish the baseline

Explain the roles briefly: a prompt requests a task, a skill supplies reusable task instructions, and an agent selects and coordinates skills. Roadmap 2 creates skills; Roadmap 3 will define orchestration.

Read the current feature, page object, steps, fixture and configuration. Validate the existing framework from the repository root:

```powershell
node --version
npm.cmd --version
npm.cmd ls --depth=0
npx.cmd tsc --noEmit
npx.cmd bddgen
npx.cmd playwright test --list
npx.cmd playwright test --project=chromium
```

Use `.cmd` wrappers in this Windows PowerShell environment. Other shells may use `npm` and `npx`. If dependencies are missing, use `npm.cmd ci` when a lockfile exists, otherwise `npm.cmd install`. Install Chromium if needed with `npx.cmd playwright install chromium`.

Validation: record command outcomes, the three discovered scenarios and their execution results. Resolve or explicitly identify baseline blockers before attributing failures to a new skill.

### Step 2 - Create the skill folder structure

Required paths, created during implementation:

```text
.agents/skills/
  requirement-analysis/SKILL.md
  test-scenario-design/SKILL.md
  bdd-feature-generation/SKILL.md
  framework-impact-analysis/SKILL.md
  automation-implementation/SKILL.md
  code-review/SKILL.md
  execution-and-debugging/SKILL.md
```

Supporting evidence file: `docs/roadmaps/Roadmap-2-Skill-Validation.md`. Keep sample inputs, expected outcomes and actual validation results together there; avoid extra scripts or packages unless required.

Validation: all seven paths are present, with no duplicate skill folders. If the environment restricts writes to `.agents/`, record the restriction and obtain the required filesystem access rather than relocating skills silently.

### Step 3 - Define a consistent skill format

Each file starts with YAML frontmatter containing a `name` matching its folder and a `description` explaining what it does and when to use it. Follow with Purpose, Input, Instructions, Rules, Output and Validation criteria.

Keep instructions concise and reusable. Define minimum inputs, how to handle missing information, task boundaries and an observable completion condition. Skills must accept supplied inputs independently rather than require an earlier conversation or skill invocation.

Validation: check frontmatter and required sections in every file. Read the applicable skill-authoring guidance when implementation begins and use its validator if available. Structural checks supplement behavioral validation; they do not replace it.

## Phase 2 - Requirement and test design skills

### Step 4 - Skill 1: Requirement Analysis

File: `.agents/skills/requirement-analysis/SKILL.md`.

- Input: business requirement and available business context.
- Instructions: identify intended behavior, acceptance criteria, scope, assumptions, dependencies and missing information. Ask for clarification only where missing information blocks a reliable result.
- Output: requirement summary with acceptance-criteria IDs, assumptions, open questions and readiness status. Distinguish supplied facts from assumptions.
- Validation: use one clear requirement and one incomplete requirement. The clear case yields testable criteria; the incomplete case identifies the critical gap without inventing business rules. No automation files change.

### Step 5 - Skill 2: Test Scenario Design

File: `.agents/skills/test-scenario-design/SKILL.md`.

- Input: an analysed requirement with acceptance criteria and known gaps.
- Instructions: design relevant positive, negative and edge scenarios; map each scenario to acceptance criteria; identify coverage gaps and remove duplicates.
- Output: scenario table with IDs, criterion mappings, preconditions, inputs and expected outcomes; include coverage gaps or blocked cases.
- Validation: independently supply a requirement summary. Verify each criterion is covered or explicitly marked unresolved, and expected outcomes follow the requirement. Repeat with a different business requirement to check reusability.

### Step 6 - Skill 3: BDD Feature Generation

File: `.agents/skills/bdd-feature-generation/SKILL.md`.

- Input: designed scenarios and the existing feature/step vocabulary.
- Instructions: propose readable Feature and Scenario content; use Background for repeated business setup and Scenario Outline/Examples only where useful. Reuse exact existing steps when semantics match and identify proposed new bindings.
- Output: proposed Gherkin content, suggested destination path and a reused/new step list. Actual feature creation or modification belongs to Skill 5.
- Validation: provide scenario inputs independently and compare against `features/login.feature` and `loginSteps.ts`. Check Gherkin syntax, coverage, duplicate scenarios and ambiguous wording. Validate proposals in a temporary location if parsing is needed; do not insert them into live feature discovery. Do not require `bddgen` to pass for new steps that have not been implemented yet.

## Phase 3 - Framework analysis and implementation skills

### Step 7 - Skill 4: Framework Impact Analysis

File: `.agents/skills/framework-impact-analysis/SKILL.md`.

- Input: proposed Gherkin content and access to the existing framework.
- Instructions: inspect affected files, identify reusable components, determine new/modified files, map steps to page methods and fixtures, and identify regression risks and dependencies.
- Output: file-by-file implementation plan with reasons, reuse decisions, unresolved questions, ordered changes and validation commands.
- Validation: use one proposal entirely covered by existing components and one requiring a small extension. Verify the plan cites real files and methods, introduces only necessary changes and leaves source files untouched. Unknown selectors or business behavior remain explicit gaps.

### Step 8 - Skill 5: Automation Implementation

File: `.agents/skills/automation-implementation/SKILL.md`.

- Input: validated implementation plan, proposed Gherkin and user-authorized scope.
- Instructions: create/update only the planned features, page objects, steps and fixtures; reuse utilities and test data where applicable. Follow the framework rules above and avoid duplicate registrations or components.
- Output: implemented changes, changed-file summary and validation performed, with remaining review items.
- Validation: exercise the skill on an explicitly designated disposable copy of the framework, excluding `.env`, dependencies and generated artifacts from copied content. Use a small specified change such as a missing-username login case, with expected behavior supplied by the validation input. Verify the diff is limited to the plan, existing components are reused and `npx.cmd tsc --noEmit` passes. Keep candidate changes available for independent review/execution checks; do not merge sample automation into the main framework as a side effect of validating a skill.

## Phase 4 - Review and execution skills

### Step 9 - Skill 6: Code Review

File: `.agents/skills/code-review/SKILL.md`.

- Input: implemented automation changes and their requirement/plan context.
- Instructions: review correctness, scope, coding standards, reuse, fixtures, locator evidence, assertions and regressions; run `npx.cmd tsc --noEmit`. Identify actionable issues with file locations and severity.
- Output: review summary, findings, validation results and blocking/nonblocking status. Suggest fixes without modifying source during the review itself.
- Validation: independently review a compatible sample and a deliberately flawed sample in the disposable copy. Confirm detection of relevant faults such as direct POM creation in steps, duplicate bindings, fixed waits or missing assertions. A passing type check alone must not imply review approval. Resolve blocking findings before Skill 7 executes tests.

### Step 10 - Skill 7: Execution and Debugging

File: `.agents/skills/execution-and-debugging/SKILL.md`.

- Input: reviewed automation, review status, intended scenarios and available environment.
- Instructions: generate BDD tests, confirm discovered scope, execute relevant scenarios and inspect reports/screenshots/traces. Classify failures as automation, application, environment or unresolved before changing code.
- Fix only automation faults within authorized scope, review changed code, type-check, regenerate and rerun affected tests. Never weaken valid assertions to obtain a pass; report application defects separately.
- Set a simple limit of two evidence-driven repair attempts after the initial failing run. Stop earlier for a confirmed application defect, blocked environment or unchanged repeated failure; report what remains unresolved.
- Output: commands, counts, outcomes, evidence paths, root-cause assessment, changes, repair attempts and unresolved failures.
- Validation: independently run reviewed baseline automation and a controlled automation fault in the disposable copy. Confirm successful diagnosis and bounded repair. Use a supplied application-defect/environment-failure example to verify honest reporting without assertion weakening or endless retries. Recheck the three original login scenarios after any repair affecting shared code.

Commands for this skill:

```powershell
npx.cmd bddgen
npx.cmd playwright test --list
npx.cmd playwright test --project=chromium
npx.cmd playwright show-report reports/html-report
```

Use `--grep` with the intended scenario name or tag for focused execution where appropriate. HTML output is `reports/html-report`; failure evidence is under `test-results/`.

## Phase 5 - Individual skill validation

### Step 11 - Validate and finalize all seven skills

For each skill, supply its input directly and invoke it individually. Do not build a coordinating agent or require a full seven-skill sequence to prove independent behavior.

Record the following in `docs/roadmaps/Roadmap-2-Skill-Validation.md`:

| Skill | Minimum validation evidence |
| --- | --- |
| Requirement Analysis | Clear requirement and critical missing-information case |
| Test Scenario Design | Acceptance-criteria coverage and a second requirement |
| BDD Feature Generation | Valid proposed Gherkin, step reuse and no live feature edits |
| Framework Impact Analysis | Reuse-only and extension plans grounded in actual files |
| Automation Implementation | Scoped disposable-copy diff, fixture reuse and type-check result |
| Code Review | Compatible and flawed samples, findings and blocking status |
| Execution and Debugging | Successful execution, controlled fault repair and bounded failure reporting |

For every case, capture the input, expected behavior, actual output or concise evidence, files changed, commands/results, pass/fail/not-run status and follow-up fixes. Include at least one different business requirement across the design/analysis checks to prevent SauceDemo-only instructions.

Fix unclear instructions and repeat affected checks. Validate frontmatter, all required sections, input/output contracts and task boundaries for all seven files. Confirm skill discovery in the intended AI client; if a session refresh is needed, record that and verify loading before claiming invocation success.

Finally, rerun type checking, BDD generation, discovery and the three original Chromium login scenarios in the main framework. Confirm skill validation has not left sample features, duplicate steps or unrelated source changes. Update README with the seven skills, their locations and brief independent usage examples; record completion here.

## Input and output contracts

| Skill | Input | Output |
| --- | --- | --- |
| Requirement Analysis | Business requirement | Analysed requirement and criteria |
| Test Scenario Design | Analysed requirement | Mapped test scenarios |
| BDD Feature Generation | Scenarios and existing vocabulary | Proposed Gherkin and step reuse list |
| Framework Impact Analysis | Gherkin and current framework | Validated implementation plan |
| Automation Implementation | Authorized plan and Gherkin | Automation changes |
| Code Review | Changes and requirement context | Findings and review status |
| Execution and Debugging | Reviewed automation | Execution/debugging summary |

These contracts make future handoffs possible; automated sequencing and approval orchestration belong to Roadmap 3.

## Completion and progress

Roadmap 2 is complete when all seven skill files are discoverable, structurally valid, independently exercised and supported by recorded behavioral evidence; the original framework baseline remains valid and README explains usage. No orchestration agent, new application migration or unrelated framework expansion is included.

| Step | Status |
| --- | --- |
| 1 - Baseline and boundaries | Complete: dependencies/type checking/generation pass; 3 Chromium scenarios pass (9.9s). |
| 2 - Folder structure | Complete: seven folders created; skill content populated in Steps 4-10. |
| 3 - Common format | Complete: frontmatter and six sections verified for all seven skills; Codex loader reports no parse errors. |
| 4 - Requirement Analysis | Complete: structural check and complete/incomplete requirement exercises pass. |
| 5 - Test Scenario Design | Complete: structural check and login/quantity coverage exercises pass. |
| 6 - BDD Feature Generation | Complete: proposal parses; reused/new bindings identified; live features untouched. |
| 7 - Framework Impact Analysis | Complete: reuse-only and minimal extension plans verified against source. |
| 8 - Automation Implementation | Complete: disposable-copy extension passes type checking and scope/reuse checks. |
| 9 - Code Review | Complete: compatible sample accepted; flawed sample blocked despite passing types. |
| 10 - Execution and Debugging | Complete: real fault diagnosed/repaired in one attempt; 4 copy scenarios pass; stopping/classification exercises pass. |
| 11 - Independent validation and documentation | Complete: 7 structural/loader checks pass; individual author-run exercises recorded; README updated; 3 main Chromium scenarios pass (6.9s). |

Implementation progress: all 11 steps complete. See [skill validation evidence](Roadmap-2-Skill-Validation.md) for actual inputs, outputs, commands, results and limitations. Seven skills are enabled in Codex repository discovery. Behavioral validation used separate manual author-run exercises and real browser runs, without independent-agent evaluation or orchestration.
