import { BarChart3, TrendingUp, Clock, Users, MessageSquare, Phone } from 'lucide-react';
import Chart from '../ui/Chart';

export default function Analytics() {
  const kpiMetrics = [
    {
      title: 'Total Interactions',
      value: '2,847',
      change: '+12.5%',
      trend: 'up',
      icon: MessageSquare,
      period: 'vs last month'
    },
    {
      title: 'Avg Response Time',
      value: '2m 34s',
      change: '-18.2%',
      trend: 'down',
      icon: Clock,
      period: 'vs last month'
    },
    {
      title: 'Resolution Rate',
      value: '94.2%',
      change: '+3.1%',
      trend: 'up',
      icon: TrendingUp,
      period: 'vs last month'
    },
    {
      title: 'Customer Satisfaction',
      value: '4.8/5',
      change: '+0.3',
      trend: 'up',
      icon: Users,
      period: 'vs last month'
    }
  ];

  const channelMetrics = [
    { channel: 'Live Chat', volume: 1247, percentage: 43.8, avgTime: '2m 15s', satisfaction: 4.9 },
    { channel: 'Phone Support', volume: 892, percentage: 31.3, avgTime: '4m 32s', satisfaction: 4.7 },
    { channel: 'Email', volume: 534, percentage: 18.7, avgTime: '1h 23m', satisfaction: 4.6 },
    { channel: 'Social Media', volume: 174, percentage: 6.1, avgTime: '12m 45s', satisfaction: 4.8 }
  ];

  const timeRanges = ['24h', '7d', '30d', '90d'];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-text">Analytics Overview</h2>
          <p className="text-textSecondary mt-1">Track performance metrics and customer insights</p>
        </div>
        <div className="flex items-center space-x-2">
          {timeRanges.map((range) => (
            <button
              key={range}
              data-name={`time-range-${range}`}
              data-description={`Filter analytics data for ${range} time period`}
              className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
                range === '30d'
                  ? 'bg-primary text-white'
                  : 'bg-surface text-textSecondary hover:bg-border'
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiMetrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <div key={index} className="bg-secondary rounded-xl p-6 border border-border">
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 bg-accent rounded-lg">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <span className={`text-sm font-medium ${
                  metric.trend === 'up' ? 'text-success' : 'text-error'
                }`}>
                  {metric.change}
                </span>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-text mb-1">{metric.value}</h3>
                <p className="text-sm text-textSecondary">{metric.title}</p>
                <p className="text-xs text-textSecondary mt-1">{metric.period}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Response Time Trends */}
        <div className="bg-secondary rounded-xl p-6 border border-border">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-text">Response Time Trends</h3>
              <p className="text-sm text-textSecondary">Average response time over the last 7 days</p>
            </div>
            <BarChart3 className="w-5 h-5 text-textSecondary" />
          </div>
          <Chart type="line" height={200} />
        </div>

        {/* Ticket Volume */}
        <div className="bg-secondary rounded-xl p-6 border border-border">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-text">Daily Ticket Volume</h3>
              <p className="text-sm text-textSecondary">Ticket volume throughout the day</p>
            </div>
            <TrendingUp className="w-5 h-5 text-textSecondary" />
          </div>
          <Chart type="area" height={200} />
        </div>
      </div>

      {/* Channel Performance */}
      <div className="bg-secondary rounded-xl p-6 border border-border">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-text">Channel Performance</h3>
            <p className="text-sm text-textSecondary">Performance metrics across all support channels</p>
          </div>
          <MessageSquare className="w-5 h-5 text-textSecondary" />
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-sm font-medium text-textSecondary">Channel</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-textSecondary">Volume</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-textSecondary">Share</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-textSecondary">Avg Time</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-textSecondary">Satisfaction</th>
              </tr>
            </thead>
            <tbody>
              {channelMetrics.map((channel, index) => (
                <tr key={index} className="border-b border-border last:border-b-0">
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-3">
                      {channel.channel === 'Live Chat' && <MessageSquare className="w-4 h-4 text-primary" />}
                      {channel.channel === 'Phone Support' && <Phone className="w-4 h-4 text-primary" />}
                      {channel.channel === 'Email' && <MessageSquare className="w-4 h-4 text-primary" />}
                      {channel.channel === 'Social Media' && <MessageSquare className="w-4 h-4 text-primary" />}
                      <span className="text-sm font-medium text-text">{channel.channel}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-sm text-text">{channel.volume.toLocaleString()}</td>
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-2">
                      <div className="w-16 bg-border rounded-full h-2">
                        <div 
                          className="bg-primary h-2 rounded-full" 
                          style={{ width: `${channel.percentage}%` }}
                        />
                      </div>
                      <span className="text-sm text-textSecondary">{channel.percentage}%</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-sm text-text">{channel.avgTime}</td>
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-1">
                      <span className="text-sm font-medium text-text">{channel.satisfaction}</span>
                      <span className="text-xs text-textSecondary">/5</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Ticket Status Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <div className="bg-secondary rounded-xl p-6 border border-border">
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-text">Ticket Status</h3>
              <p className="text-sm text-textSecondary">Current ticket distribution</p>
            </div>
            <Chart type="doughnut" height={200} />
          </div>
        </div>
        
        <div className="lg:col-span-2">
          <div className="bg-secondary rounded-xl p-6 border border-border">
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-text">Agent Workload</h3>
              <p className="text-sm text-textSecondary">Active tickets per agent</p>
            </div>
            <Chart type="bar" height={200} />
          </div>
        </div>
      </div>
    </div>
  );
}
