import { ReactNode } from 'react';

type ChipVariant = 'on' | 'kicked' | 'coming' | 'default' | 'accent';
type ChipSize = 'sm' | 'md' | 'lg';

interface ChipProps {
  children: ReactNode;
  variant?: ChipVariant;
  size?: ChipSize;
  className?: string;
}

export function Chip({ 
  children, 
  variant = 'default', 
  size = 'md',
  className = '' 
}: ChipProps) {
  const variantClasses = {
    on: 'bg-status-on/10 text-status-on border-status-on/20',
    kicked: 'bg-status-kicked/10 text-status-kicked border-status-kicked/20',
    coming: 'bg-status-coming/10 text-status-coming border-status-coming/20',
    default: 'bg-surface-elevated text-text-secondary border-border',
    accent: 'bg-accent/10 text-accent border-accent/20',
  };

  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-sm',
    lg: 'px-3 py-1.5 text-base',
  };

  return (
    <span 
      className={`
        inline-flex items-center gap-1.5 rounded-full border font-medium
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        ${className}
      `}
    >
      {children}
    </span>
  );
}

interface ChipDotProps {
  variant?: ChipVariant;
}

export function ChipDot({ variant = 'default' }: ChipDotProps) {
  const dotColors = {
    on: 'bg-status-on',
    kicked: 'bg-status-kicked',
    coming: 'bg-status-coming',
    default: 'bg-text-muted',
    accent: 'bg-accent',
  };

  return (
    <span className={`w-1.5 h-1.5 rounded-full ${dotColors[variant]}`} />
  );
}
