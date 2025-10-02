# Speckit

**Specification-First Development Framework for AI Code Editors**

Speckit enforces a structured, constitutional approach to feature development with AI assistants (Claude Code, Cursor, Gemini, etc.). It guides you from vague ideas to production-ready code through a specification-first workflow.

## Quick Start

```bash
# 1. Create feature specification from natural language
/specify "Add user authentication with email/password"

# 2. Clarify ambiguous requirements (optional but recommended)
/clarify

# 3. Generate implementation plan with design artifacts
/plan

# 4. Generate ordered task breakdown
/tasks

# 5. Execute implementation
/implement
```

## Core Principles

### 🎯 Specification-First Development
Every feature begins with a complete specification focusing on **WHAT** users need and **WHY**, with zero implementation details.

### 🧪 Test-Driven Development (TDD)
Tests are written before implementation code. TDD cycle is non-negotiable:
1. Write tests from design artifacts
2. Verify tests fail
3. Implement to make tests pass
4. Refactor while keeping tests green

### 📋 Constitutional Compliance
All work passes Constitution Checks at:
- Pre-planning gate (before research)
- Post-design gate (after design artifacts)

### 🔍 Incremental Clarity
Ambiguities resolved through `/clarify` before planning begins.

### 🤖 Multi-Agent Compatibility
Supports Claude Code, Cursor, Gemini, GitHub Copilot, and other AI editors without lock-in.

## Project Structure

```
.specify/
├── memory/
│   └── constitution.md          # Project governance principles
├── scripts/
│   └── powershell/             # Workflow automation scripts
└── templates/                   # Feature artifact templates

.claude/commands/               # Claude Code commands
.cursor/commands/              # Cursor commands
.gemini/                       # Gemini configurations

specs/                         # Per-feature documentation
└── [###-feature-name]/
    ├── spec.md               # Feature specification
    ├── research.md           # Technical decisions
    ├── plan.md               # Implementation plan
    ├── data-model.md         # Entity definitions
    ├── quickstart.md         # Integration scenarios
    ├── contracts/            # API contracts
    └── tasks.md              # Ordered task breakdown
```

## Workflow Commands

| Command | Purpose | Output |
|---------|---------|--------|
| `/specify "description"` | Create feature spec from natural language | `spec.md` with ambiguities marked |
| `/clarify` | Resolve ambiguities interactively | Updates `spec.md` with clarifications |
| `/plan` | Generate implementation plan | `research.md`, `plan.md`, design artifacts |
| `/tasks` | Generate task breakdown | `tasks.md` with dependencies |
| `/analyze` | Validate cross-artifact consistency | Consistency report |
| `/implement` | Execute tasks in order | Working code with tests |
| `/constitution` | Create/update project constitution | `constitution.md` |

## Development Workflow

```mermaid
graph TD
    A[/specify] --> B[spec.md with ambiguities]
    B --> C{Has clarifications?}
    C -->|Yes| D[/clarify]
    C -->|No / Override| E[/plan]
    D --> E
    E --> F[research.md + design artifacts]
    F --> G[/tasks]
    G --> H[tasks.md with dependencies]
    H --> I[/implement]
    I --> J[Working code + tests]
```

## Phase Boundaries

### /specify → /clarify
- Spec created with `[NEEDS CLARIFICATION]` markers
- Ambiguities detected using taxonomy

### /clarify → /plan
- Ambiguities resolved or explicitly overridden
- Spec passes Review Checklist

### /plan → /tasks
- Research complete (Phase 0)
- Design artifacts complete (Phase 1)
- Constitution Checks passed

### /tasks → /implement
- Tasks ordered by dependencies
- TDD tasks precede implementation

## Configuration

### Agent-Specific Files
- `CLAUDE.md` - Claude Code context
- `GEMINI.md` - Gemini CLI context
- `.github/copilot-instructions.md` - GitHub Copilot context
- `QWEN.md` - Qwen Code context
- `AGENTS.md` - opencode context

### PowerShell Scripts
Located in `.specify/scripts/powershell/`:
- `create-new-feature.ps1` - Initialize feature branch
- `setup-plan.ps1` - Prepare planning phase
- `check-prerequisites.ps1` - Validate workflow state
- `update-agent-context.ps1` - Update agent files

## Constitution

Speckit enforces development through a constitutional framework (`.specify/memory/constitution.md`):

- **Specification-First**: No code before spec → plan → tasks
- **TDD Mandatory**: Tests before implementation
- **Constitution Checks**: Pre-planning and post-design gates
- **Clean Code**: Modular architecture, single responsibility
- **Next.js 15 Best Practices**: When using Next.js

Violations must be documented in `Complexity Tracking` section with justification.

## Active Features

| ID | Branch | Feature | Status |
|----|--------|---------|--------|
| 001 | `001-would-like-to` | Kişisel Harcama Takip Uygulaması | Clarification Complete |

## Contributing

1. Run `/specify` with feature description
2. Resolve ambiguities with `/clarify`
3. Generate plan with `/plan`
4. Create tasks with `/tasks`
5. Implement with `/implement`
6. Follow constitution principles

## License

MIT License - See LICENSE file for details.

## Version

**Speckit Framework**: 1.0.0
**Constitution Version**: 1.1.1
**Last Updated**: 2025-10-02
