<!--
SYNC IMPACT REPORT

Version Change: 1.1.0 → 1.1.1
Clarified multi-agent parity for Gemini; no new sections added

Modified Principles:
- V. Multi-Agent Compatibility → added explicit Gemini parity requirements

Added Sections:
- None

Removed Sections:
- None

Templates Requiring Updates:
- ✅ .specify/templates/plan-template.md (footer reference: version + correct constitution path)
- ✅ CLAUDE.md (no change required)
- ✅ .specify/templates/spec-template.md (no change)
- ✅ .specify/templates/tasks-template.md (no change)

Follow-up TODOs:
- TODO(GEMINI_FILE): Create and maintain `GEMINI.md` at repo root if Gemini is used
- TODO(COMMANDS_PARITY): Ensure `.gemini/` command configs exist when adopting Gemini CLI
-->

# Speckit Constitution

## Core Principles

### I. Specification-First Development
Every feature MUST begin with a complete specification (spec.md) before any implementation planning or coding begins. Specifications MUST:
- Focus exclusively on WHAT users need and WHY (zero implementation details)
- Be written for business stakeholders, not developers
- Mark every ambiguity with `[NEEDS CLARIFICATION: specific question]`
- Include mandatory sections: User Scenarios & Testing, Requirements
- Pass the Review Checklist before progressing to /plan command

**Rationale**: Specifications are the contract between user needs and technical implementation. Starting with implementation details or vague requirements leads to expensive rework and missed requirements. Forcing clarity upfront (through /clarify if needed) reduces downstream cost exponentially.

### II. Test-Driven Development (TDD)
Tests MUST be written before implementation code. The TDD cycle is NON-NEGOTIABLE:
1. Write contract tests and integration tests from design artifacts (Phase 1)
2. Verify all tests fail (no implementation exists yet)
3. Implement code to make tests pass
4. Refactor while keeping tests green

Test tasks MUST:
- Appear in tasks.md before corresponding implementation tasks
- Cover all contracts, entities, and user scenarios from Phase 1 design
- Be marked with [P] for parallel execution when testing independent files

**Rationale**: TDD ensures requirements are testable, implementation is verifiable, and prevents gold-plating. Writing tests first forces clear thinking about interfaces and behavior before diving into implementation details.

### III. Constitutional Compliance
All design and implementation work MUST pass Constitution Checks at two gates:
1. **Pre-planning gate** (before Phase 0 research in /plan command)
2. **Post-design gate** (after Phase 1 design artifacts in /plan command)

Violations MUST be documented in the Complexity Tracking section of plan.md with:
- Explicit justification for the violation
- Explanation of why simpler alternatives were rejected
- Acknowledgment of the technical debt or complexity introduced

**Rationale**: Complexity is a force multiplier for bugs, maintenance cost, and onboarding friction. Constitutional compliance gates prevent accidental complexity creep and force conscious decisions when complexity is unavoidable.

### IV. Incremental Clarity
Ambiguities MUST be resolved through the /clarify command before planning begins, unless the user explicitly overrides. The clarification process:
- Detects ambiguities using a taxonomy (functional scope, data model, non-functional requirements, edge cases, etc.)
- Generates maximum 5 targeted questions per session
- Integrates answers into spec.md under `## Clarifications` section incrementally

After clarification, spec.md MUST NOT contain any remaining `[NEEDS CLARIFICATION]` markers before /plan command execution.

**Rationale**: Planning and implementation on ambiguous requirements creates wasted work. Each unresolved ambiguity is a potential rework cycle. Forcing clarification before design compresses multiple rounds of feedback into upfront investment.

### V. Multi-Agent Compatibility
The framework MUST support multiple AI code editors without favoring any single tool. Agent-specific context files:
- Are generated incrementally during Phase 1 of /plan (O(1) operation)
- Stay under 150 lines for token efficiency
- Preserve manual additions between designated markers
- Follow naming conventions: CLAUDE.md (Claude Code), GEMINI.md (Gemini CLI), .github/copilot-instructions.md (GitHub Copilot), QWEN.md (Qwen Code), AGENTS.md (opencode)

Command implementations MUST use platform-agnostic PowerShell scripts with JSON output for all file paths and prerequisites.

Gemini Parity Requirements:
- During /plan Phase 1, the agent MUST run `.specify/scripts/powershell/update-agent-context.ps1 -AgentType gemini` to update `GEMINI.md` incrementally.
- Where command definitions exist for other agents, equivalent Gemini configuration SHOULD be provided (e.g., `.gemini/`), keeping guidance aligned unless platform constraints differ.
- Shared templates MUST remain agent-agnostic; any agent-specific differences belong only in agent files.

**Rationale**: AI code editors are evolving rapidly. Framework lock-in to a single tool creates migration cost and reduces user choice. Agent-agnostic design maximizes reach and longevity.

### VI. Clean & Modular Code
All implementation code MUST follow clean code principles and modular architecture patterns. When using Next.js 15, implementations MUST adhere to Next.js 15 best practices:

**Code Organization**:
- Single Responsibility: Each component, hook, or utility has one clear purpose
- DRY (Don't Repeat Yourself): Extract common logic into reusable modules
- Separation of Concerns: UI, business logic, and data access layers are distinct
- Clear module boundaries with well-defined interfaces

**Next.js 15 Specific Requirements**:
- Use App Router (app directory) over Pages Router for new features
- Prefer Server Components by default, Client Components only when needed ('use client')
- Implement Server Actions for data mutations instead of API routes when possible
- Use async/await for all Server Components with proper error boundaries
- Leverage React 19 features: `use()` hook, Server Actions, improved Suspense
- Follow file-based routing conventions: layout.tsx, page.tsx, loading.tsx, error.tsx
- Use TypeScript with strict mode enabled
- Implement proper metadata API for SEO (generateMetadata function)
- Use next/image for optimized image handling
- Use next/font for optimal font loading

**Code Quality Standards**:
- Functions under 50 lines (extract helpers if larger)
- Clear, descriptive naming (no abbreviations except common domain terms)
- JSDoc comments for complex functions or public APIs
- Consistent code formatting (Prettier/ESLint configuration required)
- No console.log in production code (use proper logging utilities)
- Proper error handling with user-friendly error messages

**Rationale**: Clean, modular code reduces cognitive load, accelerates onboarding, and minimizes bugs. Following Next.js 15 best practices ensures optimal performance, leverages modern React features, and maintains compatibility with the framework's evolution. Code quality is not negotiable—it compounds over time and directly impacts maintenance cost and development velocity.

## Phase Boundaries & Gates

### /specify → /clarify Boundary
**Gate Rule**: If spec.md contains `[NEEDS CLARIFICATION]` markers AND user has not explicitly overridden, the agent MUST instruct the user to run /clarify before proceeding to /plan.

**Exception**: User provides explicit override (e.g., "proceed without clarification" or "skip /clarify").

**Rationale**: Clarifying before planning prevents wasted research and design work on ambiguous requirements.

### /clarify → /plan Boundary
**Gate Rule**: Before executing /plan, the agent MUST verify:
- spec.md exists in the feature directory
- spec.md Review Checklist is complete
- Either (A) no `[NEEDS CLARIFICATION]` markers remain, OR (B) user explicitly overrode /clarify

**Output**: /plan command executes Phase 0 (research.md) and Phase 1 (design artifacts: data-model.md, contracts/, quickstart.md, agent-specific file).

**Rationale**: Planning requires a stable specification. Ambiguities resolved upfront prevent design churn.

### /plan → /tasks Boundary
**Gate Rule**: Before /tasks can execute, /plan MUST have completed:
- Phase 0: research.md with all technical unknowns resolved
- Phase 1: All design artifacts (data-model.md, contracts/, quickstart.md)
- Both Constitution Checks (pre-planning and post-design) passed or violations documented

**Output**: /tasks command generates tasks.md with ordered, dependency-aware task breakdown.

**Rationale**: Task generation requires complete design artifacts. Incomplete design leads to incomplete task lists or missing dependencies.

### /tasks → /implement Boundary
**Gate Rule**: Implementation can begin when:
- tasks.md exists with numbered tasks
- Dependencies are clearly marked (sequential vs [P] parallel)
- TDD tasks precede implementation tasks

**Output**: Agents or users execute tasks in dependency order, marking completed tasks as [X] in tasks.md.

**Rationale**: Ordered task execution with clear dependencies prevents merge conflicts, test failures, and incomplete implementations.

## Development Workflow

The canonical workflow enforced by this constitution:

```
/specify → spec.md created with [NEEDS CLARIFICATION] markers
    ↓
/clarify → Ambiguities resolved, ## Clarifications section added
    ↓
/plan → research.md + design artifacts (data-model.md, contracts/, quickstart.md, agent file)
    ↓
/tasks → tasks.md generated from design artifacts (Setup → Tests → Core → Integration → Polish)
    ↓
/implement → Execute tasks in dependency order, mark [X] when complete
    ↓
/analyze → Cross-artifact consistency validation (optional, recommended after /tasks)
```

**Parallel Execution**: Tasks marked [P] in tasks.md can run concurrently because they:
- Affect different files
- Have no dependencies on each other
- Are independently testable

## Governance

### Amendment Process
This constitution MAY be amended through the /constitution command. Amendments require:
1. **Version bump** following semantic versioning:
   - MAJOR: Backward incompatible principle removals or redefinitions
   - MINOR: New principles added or materially expanded guidance
   - PATCH: Clarifications, wording fixes, non-semantic refinements
2. **Sync Impact Report** prepended as HTML comment at top of document
3. **Template updates** for affected files (plan-template.md, spec-template.md, tasks-template.md, command files)
4. **Commit message** following format: `docs: amend constitution to vX.Y.Z (brief summary)`

### Compliance Review
All PRs and design reviews MUST verify:
- Constitution Check gates passed or violations documented in Complexity Tracking
- TDD cycle followed (tests before implementation)
- Specification-first workflow respected (no code before spec → plan → tasks)
- Agent-agnostic design preserved (no tool-specific assumptions in templates)
- Clean code principles followed (Principle VI) with proper modularization
- Next.js 15 best practices applied when using Next.js framework

### Complexity Tracking
When constitutional principles are violated (e.g., skipping TDD, adding implementation details to spec, bypassing Constitution Check, violating clean code principles), the violation MUST be documented in plan.md's Complexity Tracking section with:
- **Violation**: What principle was violated
- **Why Needed**: Explicit business or technical justification
- **Simpler Alternative Rejected Because**: Why the constitutional approach was insufficient

**Rationale**: Explicit documentation of violations creates accountability and enables informed future refactoring decisions.

### Runtime Guidance
This constitution supersedes all other development practices. For runtime development guidance, agents SHOULD consult:
- **CLAUDE.md**: Claude Code-specific context and command patterns
- **GEMINI.md**: Gemini CLI-specific context (if present)
- **.github/copilot-instructions.md**: GitHub Copilot context (if present)
- **Agent-file-template.md**: Generic template for new agent integrations

**Version**: 1.1.1 | **Ratified**: 2025-10-01 | **Last Amended**: 2025-10-01
