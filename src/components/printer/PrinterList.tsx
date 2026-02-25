import React from 'react';
import { PrinterDevice } from '../../types/printer';

interface PrinterListProps {
  printers: PrinterDevice[];
  selectedPrinterId: string | null;
  onSelect: (id: string) => void;
  isLoading: boolean;
}

export const PrinterList: React.FC<PrinterListProps> = ({
  printers,
  selectedPrinterId,
  onSelect,
  isLoading
}) => {
  if (isLoading) {
    return <div className="printer-list-loading">Scanning for printers...</div>;
  }

  return (
    <div className="printer-list">
      {printers.map((printer) => (
        <div
          key={printer.id}
          className={`printer-item ${selectedPrinterId === printer.id ? 'selected' : ''}`}
          onClick={() => onSelect(printer.id)}
        >
          <div className="printer-info">
            <span className="printer-name">{printer.displayName}</span>
            <span className="printer-id">{printer.id}</span>
          </div>
          <div className="printer-status">
            <span className={`status-dot ${printer.connectionStatus}`} />
            {printer.connectionStatus}
          </div>
        </div>
      ))}
    </div>
  );
};
