import { cn } from '@/lib/utils/cn';

type BadgeVariant = 'default' | 'success' | 'warning' | 'danger' | 'info' | 'purple' | 'outline';

const variants: Record<BadgeVariant, string> = {
  default:  'bg-white/10 text-white/70',
  success:  'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30',
  warning:  'bg-amber-500/15 text-amber-400 border border-amber-500/30',
  danger:   'bg-red-500/15 text-red-400 border border-red-500/30',
  info:     'bg-cyan-500/15 text-cyan-400 border border-cyan-500/30',
  purple:   'bg-violet-500/15 text-violet-400 border border-violet-500/30',
  outline:  'bg-transparent border border-white/20 text-white/60',
};

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
  dot?: boolean;
}

export function Badge({ variant = 'default', children, className, dot }: BadgeProps) {
  return (
    <span className={cn('inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium', variants[variant], className)}>
      {dot && <span className={cn('w-1.5 h-1.5 rounded-full', {
        'bg-white/50': variant === 'default',
        'bg-emerald-400': variant === 'success',
        'bg-amber-400': variant === 'warning',
        'bg-red-400': variant === 'danger',
        'bg-cyan-400': variant === 'info',
        'bg-violet-400': variant === 'purple',
      })} />}
      {children}
    </span>
  );
}

export function InvoiceStatusBadge({ status }: { status: string }) {
  const map: Record<string, BadgeVariant> = {
    draft: 'outline', sent: 'info', funded: 'purple',
    partially_paid: 'warning', paid: 'success', disputed: 'danger',
  };
  const labels: Record<string, string> = {
    draft: 'Draft', sent: 'Sent', funded: 'Funded',
    partially_paid: 'Partial', paid: 'Paid', disputed: 'Disputed',
  };
  return <Badge variant={map[status] ?? 'default'} dot>{labels[status] ?? status}</Badge>;
}

export function MilestoneStatusBadge({ status }: { status: string }) {
  const map: Record<string, BadgeVariant> = {
    pending: 'outline', completed: 'info', released: 'success', disputed: 'danger',
  };
  return <Badge variant={map[status] ?? 'default'} dot>{status.charAt(0).toUpperCase() + status.slice(1)}</Badge>;
}
