pub mod commands;
pub mod state;

use tauri::Manager;
use crate::state::printer_state::PrinterState;
use crate::commands::list_printers::list_usb_thermal_printers;
use crate::commands::select_printer::select_printer;
use crate::commands::print_text::print_text;

#[tauri::command]
fn greet(name: &str) -> String {
    format!("Hello, {}! You've been greeted from Rust!", name)
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .manage(PrinterState::default())
        .invoke_handler(tauri::generate_handler![
            greet,
            list_usb_thermal_printers,
            select_printer,
            print_text
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
