use std::sync::Mutex;
use crate::state::printer_models::{PrinterDevice, PrintJob};

pub struct PrinterState {
    pub printers: Mutex<Vec<PrinterDevice>>,
    pub selected_printer_id: Mutex<Option<String>>,
    pub jobs: Mutex<Vec<PrintJob>>,
}

impl Default for PrinterState {
    fn default() -> Self {
        Self {
            printers: Mutex::new(Vec::new()),
            selected_printer_id: Mutex::new(None),
            jobs: Mutex::new(Vec::new()),
        }
    }
}
