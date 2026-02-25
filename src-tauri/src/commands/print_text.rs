use tauri::{command, State};
use crate::commands::contracts::{PrintTextRequest, PrintTextResponse};
use crate::commands::errors::PrinterError;
use crate::state::printer_state::PrinterState;
use crate::state::printer_models::{PrintJob, PrintJobStatus};
use chrono::Utc;
use uuid::Uuid;

#[command]
pub async fn print_text(
    payload: PrintTextRequest,
    state: State<'_, PrinterState>,
) -> Result<PrintTextResponse, PrinterError> {
    if payload.content.trim().is_empty() {
        return Err(PrinterError::InvalidContent {
            message: "Print content cannot be empty".to_string(),
        });
    }

    let selected_id = state.selected_printer_id.lock().map_err(|_| PrinterError::PrinterNotSelected {
        message: "Failed to lock selected printer state".to_string(),
    })?;

    if let Some(ref sid) = *selected_id {
        if *sid != payload.printer_id {
            return Err(PrinterError::PrinterNotSelected {
                message: "Target printer is not currently selected".to_string(),
            });
        }
    } else {
        return Err(PrinterError::PrinterNotSelected {
            message: "No printer is currently selected".to_string(),
        });
    }

    let mut jobs = state.jobs.lock().map_err(|_| PrinterError::PrintExecutionFailed {
        message: "Failed to lock print jobs state".to_string(),
    })?;

    let job_id = Uuid::new_v4().to_string();
    let submitted_at = Utc::now().to_rfc3339();

    let job = PrintJob {
        job_id: job_id.clone(),
        printer_id: payload.printer_id,
        content: payload.content,
        status: PrintJobStatus::Succeeded, // Simulated success
        submitted_at: submitted_at.clone(),
        completed_at: Some(Utc::now().to_rfc3339()),
        error_code: None,
        error_message: None,
    };

    jobs.push(job);

    Ok(PrintTextResponse {
        job_id,
        status: PrintJobStatus::Succeeded,
        submitted_at,
        completed_at: Some(Utc::now().to_rfc3339()),
    })
}
