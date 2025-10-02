# Gemini CLI Runtime Guidance

This file contains specific instructions and context for the Gemini CLI agent, as per the project constitution (Principle V: Multi-Agent Compatibility).

## Communication Protocol

- **Language**: All communication with the user MUST be in Turkish.

## Active Feature: 001-would-like-to

**Feature**: Kişisel Harcama Takip Uygulaması
**Branch**: `001-would-like-to`
**Status**: Planning Complete (ready for /tasks)

### Technical Stack (Updated: Next.js 15 Approach)
- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript 5.x (strict mode)
- **Server**: Server Components + Server Actions + Route Handlers
- **Backend Logic**: src/server/ folder (per user requirement)
- **Storage**: Browser Local Storage (JSON, accessed via Server Actions)
- **Testing**: Vitest + React Testing Library + Next.js test utilities
- **Target**: Modern browsers (Chrome 90+, Firefox 88+, Safari 14+)

### Key Decisions (Next.js Specific)
1. Next.js 15 App Router (Server Components + Server Actions)
2. Backend logic in src/server/ (Route Handlers + Services)
3. Local Storage persistence (hybrid server/client approach)
4. Server Components by default (Client Components only for interactivity)
5. No Redux/Context (Next.js data flow patterns)
6. Native Date (no external date libraries)
7. TypeScript strict mode + Next.js path aliases

### Architecture (Next.js Structure)
```
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout (Server Component)
│   ├── page.tsx           # Dashboard (Server Component)
│   ├── components/        # Client Components ('use client')
│   └── actions/           # Server Actions (mutations)
├── server/                # Backend logic (user requirement)
│   ├── services/          # Business logic (expense, category)
│   └── storage/           # Storage abstraction (localStorage)
├── models/                # TypeScript interfaces (shared)
└── lib/                   # Utilities (date, validation)

tests/
├── server/                # Server logic tests (services, storage)
├── actions/               # Server Action tests
├── components/            # Component tests (Client Components)
└── integration/           # User scenario tests (5 quickstart scenarios)
```

### Entity Summary
- **Expense**: id, amount, date, categoryId, description, timestamps
- **Category**: id, name, createdAt

### Key Requirements
- FR-005: Show last 10 expenses sorted by amount (high to low)
- FR-006: Calculate current month total
- FR-009: Accept zero and negative amounts (empty rejected)
- FR-011: User-defined categories (CRUD operations)

### Recent Changes
- 2025-10-02: **Updated to Next.js 15 App Router** (per user requirement)
- 2025-10-02: Backend logic structure: src/server/ folder with services
- 2025-10-02: Server Components + Server Actions pattern adopted
- 2025-10-02: Planning phase complete, ready for task generation
- 2025-10-02: 5 clarifications resolved (category mgmt, sorting, display count, monthly total, amount validation)
- 2025-10-02: Technical research complete (Next.js 15, Vitest, Server Components)
- 2025-10-02: Design artifacts created (data-model, contracts, quickstart scenarios)

## Development Guidelines

### TDD Workflow (Next.js Specific)
1. Write Server Service tests (fail)
2. Implement Server Services (pass tests)
3. Write Server Action tests (fail)
4. Implement Server Actions (pass tests)
5. Write Client Component tests (fail)
6. Implement Client Components (pass tests)
7. Write integration tests (fail)
8. Wire Server Components + Actions (pass integration tests)
9. Refactor (keep tests green)

### Next.js 15 Best Practices
- ✅ App Router (file-based routing)
- ✅ Server Components by default ('use client' only when needed)
- ✅ Server Actions for mutations (progressive enhancement)
- ✅ Async/await in Server Components
- ✅ Metadata API (SEO optimization)
- ✅ TypeScript strict mode
- ✅ Path aliases (@/* for src/*)

### Constitutional Compliance
- ✅ Specification-first (spec.md complete with clarifications)
- ✅ TDD mandatory (tests before implementation in tasks.md)
- ✅ Clean & modular (Next.js 15 patterns: Server/Client separation, src/server/ logic)
- ✅ No violations (simple architecture, appropriate Next.js patterns)

### Next Command
Run `/tasks` to generate ordered task breakdown from design artifacts.
