import { cn } from '../../utils/helpers';

interface ProgressBarProps {
  value: number;
  max?: number;
  size?: 'sm' | 'md' | 'lg';
  color?: string;
  showLabel?: boolean;
  className?: string;
}

export function ProgressBar({ value, max = 100, size = 'md', color = 'bg-brand-500', showLabel, className }: ProgressBarProps) {
  const pct = Math.min((value / max) * 100, 100);
  return (
    <div className={cn('w-full', className)}>
      <div className={cn('w-full bg-surface-100 rounded-full overflow-hidden', size === 'sm' ? 'h-1.5' : size === 'md' ? 'h-2.5' : 'h-4')}>
        <div
          className={cn('h-full rounded-full transition-all duration-500 ease-out', color)}
          style={{ width: `${pct}%` }}
        />
      </div>
      {showLabel && (
        <p className="text-xs text-surface-500 mt-1">{Math.round(pct)}%</p>
      )}
    </div>
  );
}
