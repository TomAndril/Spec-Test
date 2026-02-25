import { usePrinterDiscovery } from "./hooks/usePrinterDiscovery";
import { usePrinterState } from "./hooks/usePrinterState";
import { usePrintWorkflow } from "./hooks/usePrintWorkflow";
import { PrinterList } from "./components/printer/PrinterList";
import { PrinterDiscoveryState } from "./components/printer/PrinterDiscoveryState";
import { PrinterSelector } from "./components/printer/PrinterSelector";
import { PrintComposer } from "./components/printer/PrintComposer";
import { PrinterNotification } from "./components/printer/PrinterNotification";
import "./App.css";
import "./styles/printer.css";

function App() {
  const { printers, isLoading, error: discoveryError, refreshPrinters } = usePrinterDiscovery();
  const { selectedPrinterId, selectPrinter } = usePrinterState();
  const { print, isPrinting, lastJobId, error: printError, clearError } = usePrintWorkflow(selectedPrinterId);

  return (
    <main className="container">
      <header>
        <h1>Thermal Printer App</h1>
        <p className="subtitle">Connect and print with elegance</p>
      </header>

      <section className="printer-section">
        <div className="section-header">
          <h2>Available Printers</h2>
          <button 
            className="refresh-button" 
            onClick={refreshPrinters} 
            disabled={isLoading}
          >
            {isLoading ? "Scanning..." : "Refresh"}
          </button>
        </div>

        <PrinterList
          printers={printers}
          selectedPrinterId={selectedPrinterId}
          onSelect={selectPrinter}
          isLoading={isLoading}
        />

        <PrinterDiscoveryState
          onRefresh={refreshPrinters}
          isEmpty={printers.length === 0 && !isLoading}
          error={discoveryError || undefined}
        />
      </section>

      <section className="print-section">
        <h2>Print Control</h2>
        <PrinterSelector
          printers={printers}
          selectedPrinterId={selectedPrinterId}
          onSelect={selectPrinter}
        />
        
        <PrintComposer
          onPrint={print}
          isPrinting={isPrinting}
          disabled={!selectedPrinterId}
        />

        {printError && (
          <PrinterNotification
            message={printError}
            type="error"
            onDismiss={clearError}
          />
        )}

        {lastJobId && !printError && (
          <PrinterNotification
            message={`Print job ${lastJobId} submitted successfully!`}
            type="success"
          />
        )}
      </section>
    </main>
  );
}

export default App;
