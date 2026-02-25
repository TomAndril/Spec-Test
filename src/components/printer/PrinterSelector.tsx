import React from 'react';
import { PrinterDevice } from '../../types/printer';

interface PrinterSelectorProps {
  printers: PrinterDevice[];
  selectedPrinterId: string | null;
  onSelect: (id: string) => void;
}

export const PrinterSelector: React.FC<PrinterSelectorProps> = ({
  printers,
  selectedPrinterId,
  onSelect
}) => {
  const selectedPrinter = printers.find(p => p.id === selectedPrinterId);

  return (
    <div className="printer-selector">
      <label htmlFor="printer-select">Active Printer:</label>
      <select
        id="printer-select"
        value={selectedPrinterId || ''}
        onChange={(e) => onSelect(e.target.value)}
      >
        <option value="" disabled>Select a printer...</option>
        {printers.map(printer => (
          <option key={printer.id} value={printer.id}>
            {printer.displayName} ({printer.connectionStatus})
          </option>
        ))}
      </select>
      {selectedPrinter && (
        <div className="selection-details">
          <p>Ready to print on <strong>{selectedPrinter.displayName}</strong></p>
        </div>
      )}
    </div>
  );
};
