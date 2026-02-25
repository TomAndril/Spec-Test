use tauri::{command, State};
use crate::commands::contracts::{SelectPrinterRequest, SelectPrinterResponse};
use crate::commands::errors::PrinterError;
use crate::state::printer_state::PrinterState;

#[command]
pub async fn select_printer(
    payload: SelectPrinterRequest,
    state: State<'_, PrinterState>,
) -> Result<SelectPrinterResponse, PrinterError> {
    let mut selected_id = state.selected_printer_id.lock().map_err(|_| PrinterError::PrinterNotFound {
        message: "Failed to lock selected printer state".to_string(),
    })?;

    let printers = state.printers.lock().map_err(|_| PrinterError::PrinterNotFound {
        message: "Failed to lock printer state".to_string(),
    })?;

    if !printers.iter().any(|p| p.id == payload.printer_id) {
        return Err(PrinterError::PrinterNotFound {
            message: format!("Printer with id {} not found", payload.printer_id),
        });
    }

    *selected_id = Some(payload.printer_id.clone());

    Ok(SelectPrinterResponse {
        selected_printer_id: payload.printer_id,
    })
}
