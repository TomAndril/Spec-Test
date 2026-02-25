import { useState, useCallback } from 'react';
import { printerClient } from '../lib/printerClient';

export const usePrintWorkflow = (selectedPrinterId: string | null) => {
  const [isPrinting, setIsPrinting] = useState(false);
  const [lastJobId, setLastJobId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const print = useCallback(async (content: string) => {
    if (!selectedPrinterId) {
      setError('Please select a printer first.');
      return;
    }

    setIsPrinting(true);
    setError(null);
    try {
      const response = await printerClient.printText(selectedPrinterId, content);
      setLastJobId(response.jobId);
      return response;
    } catch (err: any) {
      setError(err.message || 'Print failed');
      throw err;
    } finally {
      setIsPrinting(false);
    }
  }, [selectedPrinterId]);

  return {
    print,
    isPrinting,
    lastJobId,
    error,
    clearError: () => setError(null)
  };
};
