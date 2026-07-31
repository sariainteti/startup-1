import type { HTMLAttributes, ReactNode } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  glass?: boolean;
}

export default function Card({ glass = false, className = '', children, ...rest }: CardProps) {
  return (
    <div className={`${glass ? 'glass' : 'card'} ${className}`} {...rest}>
      {children}
    </div>
  );
}
