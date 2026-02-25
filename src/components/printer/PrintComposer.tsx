import React, { useState } from 'react';

interface PrintComposerProps {
  onPrint: (content: string) => Promise<any>;
  isPrinting: boolean;
  disabled: boolean;
}

export const PrintComposer: React.FC<PrintComposerProps> = ({
  onPrint,
  isPrinting,
  disabled
}) => {
  const [content, setContent] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    
    try {
      await onPrint(content);
      setContent('');
    } catch (error) {
      // Error handling is handled by the hook
    }
  };

  return (
    <div className="print-composer">
      <form onSubmit={handleSubmit}>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Enter text to print..."
          disabled={disabled || isPrinting}
          rows={5}
        />
        <button 
          type="submit" 
          disabled={disabled || isPrinting || !content.trim()}
          className="print-button"
        >
          {isPrinting ? "Printing..." : "Print Receipt"}
        </button>
      </form>
    </div>
  );
};
