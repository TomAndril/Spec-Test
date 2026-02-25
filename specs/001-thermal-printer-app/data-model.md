# Data Model: Thermal Printer Connection and Printing

## Entity: PrinterDevice

Represents a USB thermal printer discovered by the backend.

### Fields

- `id` (string, required): Stable unique device identifier.
- `displayName` (string, required): Human-readable printer label.
- `vendorId` (string, optional): USB vendor identifier.
- `productId` (string, optional): USB product identifier.
- `connectionStatus` (enum, required): `connected | disconnected`.
- `isSelected` (boolean, required): Whether this printer is currently active.
- `lastSeenAt` (timestamp, required): Most recent detection timestamp.

### Validation Rules

- `id` MUST be non-empty and unique per discovered device.
- `displayName` SHOULD be non-empty; if unavailable, fallback label MUST be provided.
- `isSelected` MUST be true for at most one connected device at a time.

## Entity: PrintJob

Represents one user-initiated print operation.

### Fields

- `jobId` (string, required): Unique job identifier.
- `printerId` (string, required): References `PrinterDevice.id`.
- `content` (string, required): Printable text payload.
- `status` (enum, required): `queued | printing | succeeded | failed`.
- `submittedAt` (timestamp, required): Job creation time.
- `completedAt` (timestamp, optional): Completion time for terminal statuses.
- `errorCode` (string, optional): Structured backend failure code.
- `errorMessage` (string, optional): User-readable failure detail.

### Validation Rules

- `content` MUST contain at least one printable character.
- `content` length MUST be bounded to prevent oversized payload failures.
- `printerId` MUST reference a currently known printer when submission occurs.

### State Transitions

- `queued -> printing -> succeeded`
- `queued -> printing -> failed`
- Direct terminal transition from `queued -> failed` is allowed for validation failures.

## Entity: UiNotification

Represents concise feedback shown to the user.

### Fields

- `notificationId` (string, required): Unique notification id.
- `level` (enum, required): `info | success | warning | error`.
- `message` (string, required): User-facing status text.
- `context` (enum, required): `discovery | selection | print`.
- `createdAt` (timestamp, required): Creation timestamp.

### Validation Rules

- `message` MUST be concise and actionable.
- `level=error` notifications SHOULD include a recovery suggestion when possible.

## Relationships

- One `PrinterDevice` can be referenced by many `PrintJob` records over time.
- One `PrintJob` can generate one or more `UiNotification` entries.
