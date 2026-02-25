use tauri::{command, State};
use crate::commands::contracts::ListPrintersResponse;
use crate::commands::errors::PrinterError;
use crate::state::printer_state::PrinterState;
use crate::state::printer_models::{PrinterDevice, ConnectionStatus};
use chrono::Utc;

#[command]
pub async fn list_usb_thermal_printers(
    state: State<'_, PrinterState>,
) -> Result<ListPrintersResponse, PrinterError> {
    let mut printers = state.printers.lock().map_err(|_| PrinterError::EnumerationFailed {
        message: "Failed to lock printer state".to_string(),
    })?;

    // In a real implementation, we would use a crate like `rusb` or `hidapi` 
    // to enumerate USB devices and filter for thermal printers.
    // For this demonstration, we'll simulate finding a printer if the list is empty.
    
    if printers.is_empty() {
        printers.push(PrinterDevice {
            id: "usb:simulated-thermal-001".to_string(),
            display_name: "Simulated USB Thermal Printer".to_string(),
            vendor_id: Some("0x0416".to_string()),
            product_id: Some("0x5011".to_string()),
            connection_status: ConnectionStatus::Connected,
            is_selected: false,
            last_seen_at: Utc::now().to_rfc3339(),
        });
    }

    let selected_id = state.selected_printer_id.lock().map_err(|_| PrinterError::EnumerationFailed {
        message: "Failed to lock selected printer state".to_string(),
    })?;

    let response_printers = printers.iter().map(|p| {
        let mut p_clone = p.clone();
        if let Some(ref sid) = *selected_id {
            p_clone.is_selected = p_clone.id == *sid;
        }
        p_clone
    }).collect();

    Ok(ListPrintersResponse { printers: response_printers })
}
