import { useState, useCallback } from 'react';
import { printerClient } from '../lib/printerClient';

export const usePrinterState = () => {
  const [selectedPrinterId, setSelectedPrinterId] = useState<string | null>(() => {
    return sessionStorage.getItem('selectedPrinterId');
  });

  const selectPrinter = useCallback(async (printerId: string) => {
    try {
      const response = await printerClient.selectPrinter(printerId);
      setSelectedPrinterId(response.selectedPrinterId);
      sessionStorage.setItem('selectedPrinterId', response.selectedPrinterId);
    } catch (error) {
      console.error('Failed to select printer:', error);
      throw error;
    }
  }, []);

  return {
    selectedPrinterId,
    selectPrinter
  };
};
