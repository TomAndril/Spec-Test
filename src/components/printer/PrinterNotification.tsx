import React from 'react';

interface PrinterNotificationProps {
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  onDismiss?: () => void;
}

export const PrinterNotification: React.FC<PrinterNotificationProps> = ({
  message,
  type,
  onDismiss
}) => {
  return (
    <div className={`notification notification-${type}`}>
      <p>{message}</p>
      {onDismiss && (
        <button className="dismiss-btn" onClick={onDismiss}>
          &times;
        </button>
      )}
    </div>
  );
};
