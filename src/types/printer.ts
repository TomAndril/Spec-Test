export type ConnectionStatus = 'connected' | 'disconnected';

export interface PrinterDevice {
  id: string;
  displayName: string;
  vendorId?: string;
  productId?: string;
  connectionStatus: ConnectionStatus;
  isSelected: boolean;
  lastSeenAt: string;
}

export type PrintJobStatus = 'queued' | 'printing' | 'succeeded' | 'failed';

export interface PrintJob {
  jobId: string;
  printerId: string;
  content: string;
  status: PrintJobStatus;
  submittedAt: string;
  completedAt?: string;
  errorCode?: string;
  errorMessage?: string;
}

export interface ListPrintersResponse {
  printers: PrinterDevice[];
}

export interface SelectPrinterRequest {
  printerId: string;
}

export interface SelectPrinterResponse {
  selectedPrinterId: string;
}

export interface PrintTextRequest {
  printerId: string;
  content: string;
}

export interface PrintTextResponse {
  jobId: string;
  status: PrintJobStatus;
  submittedAt: string;
  completedAt?: string;
}
