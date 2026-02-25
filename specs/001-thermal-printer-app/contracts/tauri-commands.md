# Contract: Tauri Commands for Thermal Printer Feature

## Purpose

Define typed interfaces between frontend and backend for printer discovery, selection,
and print execution.

## Command: `list_usb_thermal_printers`

### Request

- No payload.

### Response

```json
{
  "printers": [
    {
      "id": "usb:vendor-product-serial",
      "displayName": "Thermal Printer A",
      "vendorId": "0x1234",
      "productId": "0x5678",
      "connectionStatus": "connected",
      "isSelected": false,
      "lastSeenAt": "2026-02-25T10:15:00Z"
    }
  ]
}
```

### Errors

- `USB_ACCESS_DENIED`: Operating system permission denied.
- `ENUMERATION_FAILED`: Device scan could not be completed.

## Command: `select_printer`

### Request

```json
{
  "printerId": "usb:vendor-product-serial"
}
```

### Response

```json
{
  "selectedPrinterId": "usb:vendor-product-serial"
}
```

### Errors

- `PRINTER_NOT_FOUND`: Requested printer is not in current discovered list.
- `PRINTER_DISCONNECTED`: Printer became unavailable during selection.

## Command: `print_text`

### Request

```json
{
  "printerId": "usb:vendor-product-serial",
  "content": "Order #1024\n2x Coffee\nTotal: $7.00"
}
```

### Response

```json
{
  "jobId": "job-20260225-0001",
  "status": "succeeded",
  "submittedAt": "2026-02-25T10:18:00Z",
  "completedAt": "2026-02-25T10:18:01Z"
}
```

### Errors

- `INVALID_CONTENT`: Empty or unsupported print content.
- `PRINTER_NOT_SELECTED`: No printer selected for print.
- `PRINTER_DISCONNECTED`: Printer unavailable during print.
- `PRINT_EXECUTION_FAILED`: Backend print operation failed unexpectedly.

## Contract Rules

- All payloads MUST be represented by explicit Rust structs/enums and mirrored
  TypeScript types.
- Error responses MUST include stable machine-readable codes.
- Breaking contract changes MUST be documented in spec/plan updates before merge.
