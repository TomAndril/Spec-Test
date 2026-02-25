# Research: Thermal Printer Connection and Printing

## Decision 1: Keep USB printer discovery and printing in Rust commands

- **Decision**: Implement device discovery and print execution in `src-tauri/` and
  expose only typed command interfaces to the UI.
- **Rationale**: This enforces privilege boundaries and avoids frontend direct access
  to OS-level resources.
- **Alternatives considered**:
  - Frontend-only access via browser APIs (insufficient device access and portability).
  - External background service (adds complexity beyond current scope).

## Decision 2: Use typed command contracts for every cross-boundary payload

- **Decision**: Define explicit request/response DTOs for list/select/print flows and
  mirror payload types in TypeScript.
- **Rationale**: Prevents serialization mismatch and supports stable feature evolution.
- **Alternatives considered**:
  - Unstructured JSON maps (faster initially, brittle over time).
  - Multiple ad hoc command response shapes (harder to maintain and test).

## Decision 3: Scope first release to text-only receipt printing

- **Decision**: Support plain text receipt content and defer image/logo/advanced ESC/POS
  formatting to later iterations.
- **Rationale**: Delivers core user value quickly with lower risk and fewer unknowns.
- **Alternatives considered**:
  - Full formatting support in MVP (higher effort, larger test matrix).
  - Vendor-specific printer features (reduced compatibility and portability).

## Decision 4: Refresh strategy for printer list

- **Decision**: Provide explicit user-triggered refresh and refresh after relevant app
  lifecycle events.
- **Rationale**: Keeps implementation deterministic and user-controllable while still
  handling dynamic device changes.
- **Alternatives considered**:
  - Constant polling (extra resource usage and noisy updates).
  - Manual app restart only (poor usability).

## Decision 5: UX style constraints for minimalistic and elegant interface

- **Decision**: Use a single primary screen with clear hierarchy: printer list, selected
  printer, content area, print action, status feedback.
- **Rationale**: Reduces cognitive load and aligns with requested minimal interface.
- **Alternatives considered**:
  - Multi-screen wizard flow (unnecessary navigation overhead).
  - Dense settings-heavy dashboard (conflicts with minimal design objective).

## Decision 6: Validation and failure handling

- **Decision**: Validate selected printer and content before print, and surface concise
  status messages for success/failure/disconnect.
- **Rationale**: Prevents avoidable failures and improves operator confidence.
- **Alternatives considered**:
  - Backend-only validation with generic errors (worse UX).
  - Silent retries without user context (opaque behavior).
