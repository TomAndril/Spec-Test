import { invoke } from '@tauri-apps/api/core';
import { 
  ListPrintersResponse, 
  SelectPrinterRequest, 
  SelectPrinterResponse, 
  PrintTextRequest, 
  PrintTextResponse 
} from '../types/printer';

export const printerClient = {
  listPrinters: async (): Promise<ListPrintersResponse> => {
    return await invoke<ListPrintersResponse>('list_usb_thermal_printers');
  },

  selectPrinter: async (printerId: string): Promise<SelectPrinterResponse> => {
    const payload: SelectPrinterRequest = { printerId };
    return await invoke<SelectPrinterResponse>('select_printer', { payload });
  },

  printText: async (printerId: string, content: string): Promise<PrintTextResponse> => {
    const payload: PrintTextRequest = { printerId, content };
    return await invoke<PrintTextResponse>('print_text', { payload });
  }
};
