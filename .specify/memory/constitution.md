<!--
Sync Impact Report
- Version change: template -> 1.0.0
- Modified principles:
  - Template Principle 1 -> I. Desktop-First Boundary Enforcement
  - Template Principle 2 -> II. Typed Frontend-Backend Contracts
  - Template Principle 3 -> III. Security by Default
  - Template Principle 4 -> IV. Quality Gates and Test Discipline
  - Template Principle 5 -> V. Simplicity, Performance, and Observability
- Added sections:
  - Technical Standards
  - Delivery Workflow
- Removed sections:
  - None
- Templates requiring updates:
  - ✅ updated `.specify/templates/plan-template.md`
  - ✅ reviewed `.specify/templates/spec-template.md` (no content change required)
  - ✅ updated `.specify/templates/tasks-template.md`
  - ⚠ pending `.specify/templates/commands/*.md` (directory not present in repository)
  - ✅ reviewed `README.md` (no content change required)
- Follow-up TODOs:
  - TODO(RATIFICATION_DATE): Original ratification date is unknown and must be set
    when historical adoption date is confirmed.
-->

# Spec-Test Constitution

## Core Principles

### I. Desktop-First Boundary Enforcement

This project MUST keep a strict boundary between frontend UI logic and privileged
system logic. React + TypeScript code in `src/` MUST handle presentation and user
interaction, while Rust code in `src-tauri/` MUST handle filesystem, OS, and other
privileged operations through Tauri commands/plugins. Rationale: clear privilege
boundaries reduce security risk and keep the codebase maintainable.

### II. Typed Frontend-Backend Contracts

Data crossing the Tauri boundary MUST use explicit, versioned types. Rust command
inputs/outputs MUST use concrete `serde`-serializable structs/enums, and matching
TypeScript types MUST be maintained for every command payload consumed by the UI.
Any breaking contract change MUST include a migration/update note in the related
spec or plan artifact. Rationale: typed contracts prevent runtime mismatch defects.

### III. Security by Default

The app MUST follow least privilege for capabilities and plugin usage. New
capabilities/plugins MUST be justified in specification artifacts and scoped to the
minimum needed commands/windows. Inputs from frontend to backend MUST be validated
in Rust before side effects occur, and secrets MUST NOT be hardcoded in frontend or
backend source. Rationale: desktop applications expose local-system surfaces that
require explicit defense-in-depth.

### IV. Quality Gates and Test Discipline

Every change MUST pass language-appropriate quality gates before merge:
- Frontend-impacting changes MUST pass `npm run build`.
- Rust/backend-impacting changes MUST pass `cargo check` and `cargo test`.
- Cross-boundary features MUST include at least one end-to-end validation path that
  exercises frontend invocation and Rust command handling together.
Rationale: dual-stack changes can silently fail at integration points unless both
stacks and their boundary are verified.

### V. Simplicity, Performance, and Observability

Implementations MUST prefer the simplest design that satisfies current requirements,
and MUST document complexity when introducing new layers, dependencies, or command
indirection. User-facing actions SHOULD remain responsive; long-running or blocking
work MUST be handled off the UI thread and surfaced with clear progress or outcome
messaging. Errors crossing layers MUST include actionable context for debugging.
Rationale: desktop UX quality depends on responsiveness and diagnosable failures.

## Technical Standards

- Approved baseline stack:
  - Frontend: React + TypeScript (Vite) in `src/`
  - Backend: Rust (Tauri v2) in `src-tauri/`
- New features MUST preserve this architecture unless a constitution amendment
  explicitly approves a stack change.
- Shared schemas, generated files, or contract artifacts SHOULD be committed when
  they are required for reproducible builds and interface consistency.

## Delivery Workflow

- Feature work MUST begin with `/speckit.specify` and `/speckit.plan` artifacts.
- Plans MUST include a Constitution Check that maps design choices to these
  principles and flags deviations.
- Tasks MUST be organized by independently testable user stories and include any
  required frontend, Rust, and integration validation activities.
- Pull requests MUST document which quality gates were run and their outcomes.

## Governance

This constitution is the authoritative engineering policy for this repository and
takes precedence over ad hoc development practices. Amendments require: (1) a clear
change description, (2) rationale, (3) impacted template/process updates, and
(4) approval by project maintainers. Versioning policy follows semantic intent for
governance documents: MAJOR for incompatible principle redefinitions/removals, MINOR
for new or materially expanded principles/sections, and PATCH for clarifications or
non-semantic wording improvements. Compliance review is mandatory in planning and
review workflows; constitution violations MUST be resolved or formally exempted with
documented justification before merge.

**Version**: 1.0.0 | **Ratified**: TODO(RATIFICATION_DATE): original adoption date unknown | **Last Amended**: 2026-02-25
