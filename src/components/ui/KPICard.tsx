import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react';

interface KPICardProps {
  title: string;
  value: string;
  change: string;
  trend: 'up' | 'down';
  icon: LucideIcon;
  color: string;
}

export default function KPICard({ title, value, change, trend, icon: Icon, color }: KPICardProps) {
  const isPositive = trend === 'up';
  const TrendIcon = isPositive ? TrendingUp : TrendingDown;
  const trendColor = isPositive ? 'text-green-600' : 'text-red-600';
  const trendBg = isPositive ? 'bg-green-50' : 'bg-red-50';

  return (
    <div className="bg-surface rounded-xl border border-border p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-lg bg-accent/20`}>
          <Icon className={`w-6 h-6 ${color}`} />
        </div>
        <div className={`flex items-center space-x-1 px-2 py-1 rounded-full ${trendBg}`}>
          <TrendIcon className={`w-3 h-3 ${trendColor}`} />
          <span className={`text-xs font-medium ${trendColor}`}>
            {change}
          </span>
        </div>
      </div>
      
      <div className="space-y-1">
        <h3 className="text-sm font-medium text-textSecondary">{title}</h3>
        <p className="text-2xl font-bold text-text">{value}</p>
      </div>
    </div>
  );
}
