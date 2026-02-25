import { useState, useCallback, useEffect } from 'react';
import { PrinterDevice } from '../types/printer';
import { printerClient } from '../lib/printerClient';

export const usePrinterDiscovery = () => {
  const [printers, setPrinters] = useState<PrinterDevice[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refreshPrinters = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await printerClient.listPrinters();
      setPrinters(response.printers);
    } catch (err: any) {
      setError(err.message || 'Failed to discover printers');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshPrinters();
  }, [refreshPrinters]);

  return {
    printers,
    isLoading,
    error,
    refreshPrinters
  };
};
