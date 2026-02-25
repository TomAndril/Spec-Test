# Tasks: Thermal Printer Connection and Printing

**Input**: Design documents from `/specs/001-thermal-printer-app/`  
**Prerequisites**: plan.md (required), spec.md (required), research.md, data-model.md, contracts/, quickstart.md

**Tests**: No explicit TDD/test-first request in spec; this plan prioritizes implementation and quickstart validation tasks.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and feature scaffolding

- [X] T001 Create feature folders `src/components/printer/`, `src/hooks/`, and `src/types/`
- [X] T002 Create Rust module folders `src-tauri/src/commands/` and `src-tauri/src/state/`
- [X] T003 [P] Add frontend printer contract types in `src/types/printer.ts`
- [X] T004 [P] Add backend printer DTO/domain models in `src-tauri/src/state/printer_models.rs`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core cross-boundary plumbing required before user stories

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T005 Implement typed command contracts from `contracts/tauri-commands.md` in `src-tauri/src/commands/contracts.rs`
- [X] T006 Implement app state for selected printer and last jobs in `src-tauri/src/state/printer_state.rs`
- [X] T007 Implement shared backend error mapping in `src-tauri/src/commands/errors.rs`
- [X] T008 Register command/state modules and Tauri command handlers in `src-tauri/src/lib.rs`
- [X] T009 Add frontend Tauri invoke client wrapper in `src/lib/printerClient.ts`
- [X] T010 Add frontend printer store/context for session selection in `src/hooks/usePrinterState.ts`

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Discover Connected Printers (Priority: P1) 🎯 MVP

**Goal**: Show connected USB thermal printers with clear empty/loading/error states.

**Independent Test**: Connect printers, open app, refresh list, verify detected printers or empty-state guidance.

### Implementation for User Story 1

- [X] T011 [US1] Implement `list_usb_thermal_printers` backend command in `src-tauri/src/commands/list_printers.rs`
- [X] T012 [US1] Wire list command registration and exports in `src-tauri/src/commands/mod.rs`
- [X] T013 [P] [US1] Build printer list UI component in `src/components/printer/PrinterList.tsx`
- [X] T014 [P] [US1] Build empty-state and loading-state component in `src/components/printer/PrinterDiscoveryState.tsx`
- [X] T015 [US1] Add printer discovery hook and refresh action in `src/hooks/usePrinterDiscovery.ts`
- [X] T016 [US1] Integrate discovery components into main screen in `src/App.tsx`

**Checkpoint**: User Story 1 is functional and independently verifiable.

---

## Phase 4: User Story 2 - Select and Print Content (Priority: P2)

**Goal**: Allow printer selection and successful text printing with clear action feedback.

**Independent Test**: Select a listed printer, enter text, print, and confirm output/success message.

### Implementation for User Story 2

- [X] T017 [US2] Implement `select_printer` backend command in `src-tauri/src/commands/select_printer.rs`
- [X] T018 [US2] Implement `print_text` backend command in `src-tauri/src/commands/print_text.rs`
- [X] T019 [US2] Wire select/print command registration in `src-tauri/src/commands/mod.rs`
- [X] T020 [P] [US2] Build printer selection component in `src/components/printer/PrinterSelector.tsx`
- [X] T021 [P] [US2] Build print editor/action panel in `src/components/printer/PrintComposer.tsx`
- [X] T022 [US2] Implement print workflow hook with validation in `src/hooks/usePrintWorkflow.ts`
- [X] T023 [US2] Integrate selection and print workflow into `src/App.tsx`
- [X] T024 [US2] Persist selected printer for session in `src/hooks/usePrinterState.ts`

**Checkpoint**: User Stories 1 and 2 both work independently.

---

## Phase 5: User Story 3 - Minimal and Elegant Printing Experience (Priority: P3)

**Goal**: Deliver a clean, elegant interface and concise status feedback for operational confidence.

**Independent Test**: Complete discover-select-print flow with no guidance; verify visual clarity and understandable statuses.

### Implementation for User Story 3

- [X] T025 [US3] Implement minimal page layout and visual hierarchy in `src/App.tsx`
- [X] T026 [P] [US3] Add reusable UI primitives (card/button/notice) in `src/components/printer/PrinterUiPrimitives.tsx`
- [X] T027 [P] [US3] Add focused styling for elegant interface in `src/styles/printer.css`
- [X] T028 [US3] Implement concise notification/banner component in `src/components/printer/PrinterNotification.tsx`
- [X] T029 [US3] Connect print/discovery notifications to UI states in `src/hooks/usePrintWorkflow.ts`

**Checkpoint**: All user stories are independently functional with refined UX.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Hardening, docs, and validation across all stories

- [X] T030 [P] Update integration notes and command mappings in `specs/001-thermal-printer-app/contracts/tauri-commands.md`
- [X] T031 Run manual validation scenarios from `specs/001-thermal-printer-app/quickstart.md` and record outcomes in `specs/001-thermal-printer-app/quickstart.md`
- [X] T032 Run quality gates `npm run build` and `cargo check && cargo test` and log results in `specs/001-thermal-printer-app/quickstart.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: No dependencies, start immediately.
- **Phase 2 (Foundational)**: Depends on Phase 1; blocks all user stories.
- **Phase 3 (US1)**: Depends on Phase 2; defines MVP.
- **Phase 4 (US2)**: Depends on Phase 3 data/flows but remains independently testable after completion.
- **Phase 5 (US3)**: Depends on US1 + US2 screens/hooks to polish final UX.
- **Phase 6 (Polish)**: Depends on all targeted stories being complete.

### User Story Dependencies

- **US1 (P1)**: Starts after foundational phase, no story dependencies.
- **US2 (P2)**: Depends on US1 discovery list and selected printer state.
- **US3 (P3)**: Depends on US1 + US2 flows to apply cohesive minimal design and notifications.

### Parallel Opportunities

- **Setup**: `T003`, `T004`
- **US1**: `T013`, `T014`
- **US2**: `T020`, `T021`
- **US3**: `T026`, `T027`
- **Polish**: `T030` can run while final validation preparation is ongoing

---

## Parallel Example: User Story 1

```bash
Task: "T013 [US1] Build printer list UI component in src/components/printer/PrinterList.tsx"
Task: "T014 [US1] Build empty-state and loading-state component in src/components/printer/PrinterDiscoveryState.tsx"
```

## Parallel Example: User Story 2

```bash
Task: "T020 [US2] Build printer selection component in src/components/printer/PrinterSelector.tsx"
Task: "T021 [US2] Build print editor/action panel in src/components/printer/PrintComposer.tsx"
```

## Parallel Example: User Story 3

```bash
Task: "T026 [US3] Add reusable UI primitives in src/components/printer/PrinterUiPrimitives.tsx"
Task: "T027 [US3] Add focused styling in src/styles/printer.css"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1 and Phase 2.
2. Complete Phase 3 (US1) for printer discovery.
3. Validate US1 independently using quickstart Scenario 1.
4. Demo MVP before moving to printing flow.

### Incremental Delivery

1. Add US1 discovery flow.
2. Add US2 selection + print flow.
3. Add US3 visual refinement and concise feedback.
4. Run full quickstart scenarios and quality gates.

### Parallel Team Strategy

1. One developer handles Rust command and state tasks.
2. One developer handles React UI components and hooks.
3. Converge in integration tasks (`T016`, `T023`, `T029`) before polish.

---

## Notes

- All tasks follow required checklist format: checkbox, ID, optional `[P]`, optional `[USx]`, and exact path.
- MVP scope recommendation: **Phase 1 + Phase 2 + Phase 3 (US1 only)**.
- Story task counts: **US1: 6**, **US2: 8**, **US3: 5**.
