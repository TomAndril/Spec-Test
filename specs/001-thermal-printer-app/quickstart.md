# Quickstart: Thermal Printer Feature Validation

## Prerequisites

- One or more USB thermal printers connected to the host machine.
- Desktop app dependencies installed.
- System permissions allow USB/printer access.

## Run Locally

1. Install dependencies:
   - `npm install`
2. Start app in development mode:
   - `npm run tauri dev`

## Validation Scenarios

### Scenario 1: List connected USB thermal printers

1. Open the app.
2. Navigate to the printer screen.
3. Trigger refresh if needed.
4. Verify all connected USB thermal printers appear with clear labels.

Expected result:
- Printer list loads in under 3 seconds.
- Empty-state guidance appears when no device is connected.

### Scenario 2: Select printer and print sample text

1. Choose one printer from the list.
2. Enter sample receipt text.
3. Trigger print.
4. Confirm paper output and success feedback.

Expected result:
- Print succeeds and status message is shown.
- Selected printer remains active for current app session.

### Scenario 3: Disconnection handling

1. Select a printer.
2. Disconnect the printer cable/device.
3. Attempt a print.

Expected result:
- App shows a clear failure message.
- User can refresh and select an available printer.

## Quality Gates

Run before merge:

- `npm run build`
- `cd src-tauri && cargo check && cargo test`
