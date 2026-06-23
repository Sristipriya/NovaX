import { cn } from '@/lib/utils/cn';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: 'cyan' | 'violet' | 'none';
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const paddings = { none: '', sm: 'p-4', md: 'p-6', lg: 'p-8' };

export function Card({ children, className, hover, glow = 'none', padding = 'md' }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-white/8 bg-navy-800/60 backdrop-blur-sm shadow-card',
        hover && 'transition-all duration-300 hover:border-cyan-500/30 hover:shadow-card-hover hover:-translate-y-0.5 cursor-pointer',
        glow === 'cyan' && 'shadow-glow-cyan border-cyan-500/20',
        glow === 'violet' && 'shadow-glow-violet border-violet-500/20',
        paddings[padding],
        className
      )}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn('mb-4', className)}>{children}</div>;
}

export function CardTitle({ children, className }: { children: React.ReactNode; className?: string }) {
  return <h3 className={cn('text-base font-semibold text-white', className)}>{children}</h3>;
}

export function CardDescription({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn('text-sm text-white/50 mt-0.5', className)}>{children}</p>;
}
