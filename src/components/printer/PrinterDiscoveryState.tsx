import React from 'react';

interface PrinterDiscoveryStateProps {
  onRefresh: () => void;
  isEmpty: boolean;
  error?: string;
}

export const PrinterDiscoveryState: React.FC<PrinterDiscoveryStateProps> = ({
  onRefresh,
  isEmpty,
  error
}) => {
  if (error) {
    return (
      <div className="printer-discovery-error">
        <p>{error}</p>
        <button onClick={onRefresh}>Try Again</button>
      </div>
    );
  }

  if (isEmpty) {
    return (
      <div className="printer-discovery-empty">
        <p>No USB thermal printers detected.</p>
        <p className="hint">Make sure your printer is connected and powered on.</p>
        <button onClick={onRefresh}>Refresh List</button>
      </div>
    );
  }

  return null;
};
