import { cn } from '../../utils/helpers';
import type { LucideIcon } from 'lucide-react';

interface MetricCardProps {
  label: string;
  value: string | number;
  change?: { value: number; label: string };
  icon: LucideIcon;
  iconColor?: string;
  className?: string;
}

export function MetricCard({ label, value, change, icon: Icon, iconColor = 'text-brand-500', className }: MetricCardProps) {
  return (
    <div className={cn('bg-white rounded-2xl border border-surface-200 p-5 hover:shadow-card transition-all duration-200', className)}>
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-sm font-medium text-surface-500">{label}</p>
          <p className="text-2xl font-bold text-surface-900 tracking-tight">{value}</p>
          {change && (
            <div className="flex items-center gap-1">
              <span className={cn('text-xs font-semibold', change.value >= 0 ? 'text-success-600' : 'text-danger-600')}>
                {change.value >= 0 ? '+' : ''}{change.value}%
              </span>
              <span className="text-xs text-surface-400">{change.label}</span>
            </div>
          )}
        </div>
        <div className={cn('p-2.5 rounded-xl bg-surface-50', iconColor)}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
    </div>
  );
}
