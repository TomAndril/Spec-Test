import React from 'react';

export const Card: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
  <div className={`card ${className || ''}`}>{children}</div>
);

export const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement>> = ({ children, ...props }) => (
  <button className="btn" {...props}>{children}</button>
);

export const Notice: React.FC<{ children: React.ReactNode; type?: 'info' | 'success' | 'warning' | 'error' }> = ({ children, type = 'info' }) => (
  <div className={`notice notice-${type}`}>{children}</div>
);
