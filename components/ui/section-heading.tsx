import { forwardRef } from 'react';
import { cn } from '@/lib/utils';

export interface SectionHeadingProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  subtitle?: string;
  badge?: string;
  align?: 'left' | 'center' | 'right';
}

const SectionHeading = forwardRef<HTMLDivElement, SectionHeadingProps>(
  ({ className, title, subtitle, badge, align = 'center', ...props }, ref) => {
    const alignments = {
      left: 'text-left items-start',
      center: 'text-center items-center',
      right: 'text-right items-end',
    };
    
    return (
      <div
        ref={ref}
        className={cn('flex flex-col gap-3', alignments[align], className)}
        {...props}
      >
        {badge && (
          <span className="inline-flex items-center rounded-full bg-[var(--primary)]/10 px-3 py-1 text-xs font-semibold text-[var(--primary)]">
            {badge}
          </span>
        )}
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
          {title}
        </h2>
        {subtitle && (
          <p className="text-lg text-[var(--muted-foreground)] max-w-2xl">
            {subtitle}
          </p>
        )}
      </div>
    );
  }
);

SectionHeading.displayName = 'SectionHeading';

export { SectionHeading };
