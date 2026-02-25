use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(tag = "code", rename_all = "SCREAMING_SNAKE_CASE")]
pub enum PrinterError {
    UsbAccessDenied { message: String },
    EnumerationFailed { message: String },
    PrinterNotFound { message: String },
    PrinterDisconnected { message: String },
    InvalidContent { message: String },
    PrinterNotSelected { message: String },
    PrintExecutionFailed { message: String },
}

impl std::fmt::Display for PrinterError {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        match self {
            Self::UsbAccessDenied { message } => write!(f, "USB_ACCESS_DENIED: {}", message),
            Self::EnumerationFailed { message } => write!(f, "ENUMERATION_FAILED: {}", message),
            Self::PrinterNotFound { message } => write!(f, "PRINTER_NOT_FOUND: {}", message),
            Self::PrinterDisconnected { message } => write!(f, "PRINTER_DISCONNECTED: {}", message),
            Self::InvalidContent { message } => write!(f, "INVALID_CONTENT: {}", message),
            Self::PrinterNotSelected { message } => write!(f, "PRINTER_NOT_SELECTED: {}", message),
            Self::PrintExecutionFailed { message } => write!(f, "PRINT_EXECUTION_FAILED: {}", message),
        }
    }
}

impl std::error::Error for PrinterError {}
