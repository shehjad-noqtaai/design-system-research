'use client';

import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'elevated' | 'outlined';
  interactive?: boolean;
  children: React.ReactNode;
}

export function Card({ 
  variant = 'outlined', 
  interactive = false, 
  className = '', 
  children, 
  ...props 
}: CardProps) {
  const baseStyles = 'rounded-lg transition-colors';
  const variantStyles = {
    elevated: 'bg-white shadow-md border border-gray-200',
    outlined: 'bg-white border border-gray-300'
  };
  const interactiveStyles = interactive ? 'hover:shadow-lg hover:border-gray-400 cursor-pointer' : '';
  
  return (
    <div 
      className={`${baseStyles} ${variantStyles[variant]} ${interactiveStyles} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ className = '', children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`p-6 pb-4 ${className}`} {...props}>
      {children}
    </div>
  );
}

export function CardTitle({ className = '', children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3 className={`text-xl font-semibold mb-2 ${className}`} {...props}>
      {children}
    </h3>
  );
}

export function CardDescription({ className = '', children, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p className={`text-gray-600 text-sm ${className}`} {...props}>
      {children}
    </p>
  );
}

export function CardContent({ className = '', children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`p-6 pt-4 ${className}`} {...props}>
      {children}
    </div>
  );
}

export function CardFooter({ className = '', children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`p-6 pt-4 border-t border-gray-200 ${className}`} {...props}>
      {children}
    </div>
  );
}
