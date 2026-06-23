import { cn } from '@/lib/utils/cn';

interface StatCardProps {
  label: string;
  value: string;
  sub?: string;
  icon?: React.ReactNode;
  trend?: { value: number; label: string };
  className?: string;
  accent?: 'cyan' | 'violet' | 'emerald' | 'amber';
}

const accents = {
  cyan:    'from-cyan-500/10 to-transparent border-cyan-500/20',
  violet:  'from-violet-500/10 to-transparent border-violet-500/20',
  emerald: 'from-emerald-500/10 to-transparent border-emerald-500/20',
  amber:   'from-amber-500/10 to-transparent border-amber-500/20',
};

const iconAccents = {
  cyan:    'bg-cyan-500/15 text-cyan-400',
  violet:  'bg-violet-500/15 text-violet-400',
  emerald: 'bg-emerald-500/15 text-emerald-400',
  amber:   'bg-amber-500/15 text-amber-400',
};

export function StatCard({ label, value, sub, icon, trend, className, accent = 'cyan' }: StatCardProps) {
  return (
    <div className={cn(
      'rounded-2xl border bg-gradient-to-br p-5 backdrop-blur-sm',
      accents[accent],
      'bg-navy-800/60',
      className
    )}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-xs font-medium text-white/50 uppercase tracking-wider">{label}</p>
          <p className="mt-2 text-2xl font-bold text-white tracking-tight">{value}</p>
          {sub && <p className="mt-0.5 text-xs text-white/40">{sub}</p>}
          {trend && (
            <p className={cn('mt-2 text-xs font-medium', trend.value >= 0 ? 'text-emerald-400' : 'text-red-400')}>
              {trend.value >= 0 ? '+' : ''}{trend.value}% {trend.label}
            </p>
          )}
        </div>
        {icon && (
          <div className={cn('p-2.5 rounded-xl', iconAccents[accent])}>
            {icon}
          </div>
        )}
      </div>
    </div>
  );
}
