'use client';

import AppIcon from '@/components/ui/AppIcon';

interface QuickStatsCardProps {
  title: string;
  value: number | string;
  trend?: number;
  icon?: string;
  color?: 'primary' | 'secondary' | 'accent' | 'success' | 'warning' | 'error';
}

export default function QuickStatsCard({
  title,
  value,
  trend,
  icon = 'DocumentIcon',
  color = 'primary',
}: QuickStatsCardProps) {
  const colorClasses: Record<string, string> = {
    primary: 'bg-primary/10 text-primary',
    secondary: 'bg-secondary/10 text-secondary',
    accent: 'bg-accent/10 text-accent',
    success: 'bg-success/10 text-success',
    warning: 'bg-warning/10 text-warning',
    error: 'bg-error/10 text-error',
  };

  const trendColor = trend && trend < 0 ? 'text-error' : 'text-success';

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-elevation-1 hover:shadow-elevation-2 transition-shadow">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="text-3xl font-bold mt-2">{value}</p>
          {trend !== undefined && (
            <p className={`text-xs font-medium mt-2 ${trendColor}`}>
              {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}
            </p>
          )}
        </div>
        <div className={`p-3 rounded-lg ${colorClasses[color]}`}>
          <AppIcon name={icon} size={20} />
        </div>
      </div>
    </div>
  );
}
