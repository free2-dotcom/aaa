import { forwardRef } from 'react';
import { cn } from '@/lib/utils';

export interface StatProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string | number;
  label: string;
  description?: string;
  trend?: 'up' | 'down' | 'neutral';
}

const Stat = forwardRef<HTMLDivElement, StatProps>(
  ({ className, value, label, description, trend, ...props }, ref) => {
    const trendColors = {
      up: 'text-[var(--success)]',
      down: 'text-[var(--error)]',
      neutral: 'text-[var(--muted-foreground)]',
    };
    
    return (
      <div
        ref={ref}
        className={cn('flex flex-col gap-1', className)}
        {...props}
      >
        <div className={cn('text-4xl font-bold', trend && trendColors[trend])}>
          {value}
        </div>
        <div className="text-sm font-medium text-[var(--foreground)]">{label}</div>
        {description && (
          <div className="text-xs text-[var(--muted-foreground)]">{description}</div>
        )}
      </div>
    );
  }
);

Stat.displayName = 'Stat';

export { Stat };
