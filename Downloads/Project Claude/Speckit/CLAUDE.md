# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository Overview

**Speckit** is a structured feature development framework designed for AI-assisted code editors (Claude Code, Cursor, Gemini, etc.). It enforces a specification-first workflow with constitutional principles to guide implementation from concept to completion.

## Core Workflow Commands

All commands are designed to run from the repository root and are located in `.claude/commands/`, `.cursor/commands/`, and `.gemini/` directories.

### Development Lifecycle

```bash
# 1. Create feature specification from natural language description
/specify "Add user authentication with email/password"

# 2. (Optional) Clarify ambiguous requirements interactively
/clarify

# 3. Generate implementation plan with design artifacts
/plan

# 4. Generate ordered task breakdown
/tasks

# 5. Analyze cross-artifact consistency (after /tasks)
/analyze

# 6. Execute implementation tasks
/implement

# 7. Create/update project constitution
/constitution
```

### Command Execution Pattern

Each command follows this structure:
1. **Runs PowerShell script** from `.specify/scripts/powershell/` to gather prerequisites
2. **Parses JSON output** to get absolute file paths (FEATURE_DIR, SPEC_FILE, etc.)
3. **Loads templates** from `.specify/templates/`
4. **Generates artifacts** in `specs/[###-feature-name]/` directory
5. **Reports completion** with file paths and next steps

**CRITICAL**: PowerShell scripts must be run exactly as specified in command files with `-Json` flag for parseable output. Never run scripts multiple times per command - parse the JSON output once and use it throughout.

## Project Structure

```
.specify/
├── memory/
│   └── constitution.md          # Project governance principles (template)
├── scripts/
│   └── powershell/
│       ├── create-new-feature.ps1      # Creates feature branch + initializes spec
│       ├── setup-plan.ps1              # Sets up planning phase
│       ├── check-prerequisites.ps1     # Validates workflow state
│       ├── update-agent-context.ps1    # Updates agent-specific files
│       └── common.ps1                  # Shared utilities
└── templates/
    ├── spec-template.md         # Feature specification template
    ├── plan-template.md         # Implementation plan template
    ├── tasks-template.md        # Task breakdown template
    └── agent-file-template.md   # Agent context file template

.claude/commands/               # Claude Code command definitions
.cursor/commands/              # Cursor command definitions
.gemini/                       # Gemini-specific configurations

specs/                         # Generated per-feature documentation
└── [###-feature-name]/
    ├── spec.md               # Feature specification (what/why, no how)
    ├── research.md           # Technical decisions (Phase 0)
    ├── plan.md               # Implementation plan (Phase 1)
    ├── data-model.md         # Entity definitions (Phase 1)
    ├── quickstart.md         # Integration scenarios (Phase 1)
    ├── contracts/            # API contracts (Phase 1)
    └── tasks.md              # Ordered task breakdown (Phase 2)
```

## Constitutional Architecture

Speckit enforces development principles through a **constitution document** (`.specify/memory/constitution.md`). The constitution is a template with placeholders like `[PROJECT_NAME]`, `[PRINCIPLE_1_NAME]` that must be filled using `/constitution` command.

### Constitution Gates

- **Pre-planning check**: Validates design approach before Phase 0 research
- **Post-design check**: Re-validates after Phase 1 design artifacts are created
- Violations must be documented in `Complexity Tracking` section of plan.md with justification

## Template System

### Spec Template (spec-template.md)
- **Focus**: WHAT users need and WHY (no implementation details)
- **Audience**: Business stakeholders, not developers
- **Mark ambiguities**: Use `[NEEDS CLARIFICATION: question]` for any assumptions
- **Mandatory sections**: User Scenarios & Testing, Requirements
- **Optional sections**: Remove entirely if not applicable (no "N/A" placeholders)

### Plan Template (plan-template.md)
- **Scope**: Phase 0 (research) + Phase 1 (design) only
- **Outputs**: research.md, data-model.md, contracts/, quickstart.md, agent-specific file
- **Important**: Does NOT create tasks.md - that's done by `/tasks` command
- **Structure Decision**: Choose between Single/Web/Mobile project structure
- **Agent File Update**: Run `update-agent-context.ps1 -AgentType gemini` exactly as specified

### Tasks Template (tasks-template.md)
- **Dependencies**: Ordered by Setup → Tests → Core → Integration → Polish
- **Parallel Markers**: `[P]` indicates tasks that can run concurrently
- **TDD Enforcement**: Test tasks always precede implementation tasks
- **File Coordination**: Tasks affecting same files must run sequentially

## PowerShell Script Usage

### Common Script Patterns

```powershell
# Get feature context with JSON output (parse once, use throughout)
.specify/scripts/powershell/check-prerequisites.ps1 -Json

# Get minimal paths only
.specify/scripts/powershell/check-prerequisites.ps1 -Json -PathsOnly

# Get tasks with prerequisites
.specify/scripts/powershell/check-prerequisites.ps1 -Json -RequireTasks -IncludeTasks

# Create new feature (returns BRANCH_NAME and SPEC_FILE)
.specify/scripts/powershell/create-new-feature.ps1 -Json "feature description"

# Setup planning phase (returns FEATURE_SPEC, IMPL_PLAN, SPECS_DIR, BRANCH)
.specify/scripts/powershell/setup-plan.ps1 -Json

# Update agent context (NO additional arguments - runs exactly as shown)
.specify/scripts/powershell/update-agent-context.ps1 -AgentType gemini
```

**JSON Output Structure**: Scripts output JSON with keys like `FEATURE_DIR`, `SPEC_FILE`, `IMPL_PLAN`, `TASKS`, `AVAILABLE_DOCS`. Always parse this output and use absolute paths for all file operations.

## Workflow Phase Boundaries

### /specify → /clarify boundary
- **Clarify before plan**: Reduces downstream rework
- Detects ambiguities using taxonomy (functional scope, data model, non-functional requirements, edge cases, etc.)
- Maximum 5 targeted questions per session
- Integrates answers incrementally into spec.md under `## Clarifications` section

### /clarify → /plan boundary
- **Gate**: Check for `## Clarifications` section in spec.md
- If missing AND spec has ambiguities → instruct user to run `/clarify` first
- Exception: User explicitly overrides (e.g., "proceed without clarification")

### /plan → /tasks boundary
- **Plan outputs**: research.md, data-model.md, contracts/, quickstart.md completed
- Plan.md describes task generation approach in Phase 2 section
- **STOP**: /plan does NOT create tasks.md

### /tasks → /implement boundary
- **Prerequisites**: All design artifacts from Phase 1 must exist
- Loads tasks.md for execution plan
- Respects dependencies: sequential vs parallel execution
- Marks completed tasks as `[X]` in tasks.md

## File Path Conventions

- **Always use absolute paths** from JSON outputs
- **Feature directories**: `specs/[###-feature-name]/` where `###` is a number
- **Branch naming**: `###-feature-name` (matches directory number)
- **Agent files**: Repository root (CLAUDE.md, GEMINI.md, etc.)

## Error Recovery

### Common Issues
- **"No feature spec found"**: Run `/specify` first
- **"Missing prerequisites"**: Check which phase failed and run corresponding command
- **Constitution violations**: Document in Complexity Tracking with justification
- **Ambiguities remain**: Run `/clarify` to resolve before proceeding to `/plan`

### Validation Checkpoints
- After /specify: Review checklist in spec.md
- After /clarify: Ambiguity coverage summary
- After /plan: Progress Tracking section shows Phase 0-1 complete
- After /tasks: All tasks numbered with dependencies marked
- After /analyze: Consistency report with severity scores

## Agent-Specific Considerations

This framework supports multiple AI code editors:
- **Claude Code**: Uses `.claude/commands/`
- **Cursor**: Uses `.cursor/commands/`
- **Gemini**: Uses `.gemini/` configurations
- **Generic**: Uses `.specify/templates/agent-file-template.md` as base

Agent context files are updated incrementally (O(1) operation) during Phase 1 of `/plan` to stay under token limits (target: <150 lines).

## Development Principles

1. **Specification-first**: No code until spec → plan → tasks pipeline complete
2. **TDD enforcement**: Tests written and failing before implementation
3. **Constitutional compliance**: All work validated against project principles
4. **Incremental updates**: Specs and plans evolve through clarification cycles
5. **Multi-agent support**: Framework-agnostic design for any AI code editor
