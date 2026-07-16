import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import type { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  gradient?: string;
  subtitle?: string;
}

export function StatCard({ title, value, icon: Icon, gradient, subtitle }: StatCardProps) {
  return (
    <Card className="overflow-hidden border-0 shadow-md">
      <div className={cn('flex items-center justify-between p-4', gradient ?? 'bg-gradient-to-br from-blue-500 to-blue-600')}>
        <div className="text-white">
          <p className="text-xs font-medium opacity-90">{title}</p>
          <p className="mt-1 text-2xl font-bold">{value}</p>
          {subtitle && <p className="mt-0.5 text-xs opacity-80">{subtitle}</p>}
        </div>
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
          <Icon className="h-5 w-5 text-white" />
        </div>
      </div>
    </Card>
  );
}
