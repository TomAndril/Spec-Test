use serde::{Deserialize, Serialize};
use crate::state::printer_models::{PrinterDevice, PrintJobStatus};

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct ListPrintersResponse {
    pub printers: Vec<PrinterDevice>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct SelectPrinterRequest {
    pub printer_id: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct SelectPrinterResponse {
    pub selected_printer_id: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct PrintTextRequest {
    pub printer_id: String,
    pub content: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct PrintTextResponse {
    pub job_id: String,
    pub status: PrintJobStatus,
    pub submitted_at: String,
    pub completed_at: Option<String>,
}
