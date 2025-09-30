import { 
  MessageSquare, 
  Phone, 
  Ticket, 
  Star, 
  TrendingUp, 
  TrendingDown,
  Clock,
  CheckCircle,
  AlertTriangle,
  Users
} from 'lucide-react';
import KPICard from '../ui/KPICard';
import Chart from '../ui/Chart';

export default function Overview() {
  const kpis = [
    {
      title: 'Active Chats',
      value: '24',
      change: '+12%',
      trend: 'up' as const,
      icon: MessageSquare,
      color: 'text-blue-600'
    },
    {
      title: 'Avg Response Time',
      value: '2.3m',
      change: '-8%',
      trend: 'down' as const,
      icon: Clock,
      color: 'text-green-600'
    },
    {
      title: 'Resolution Rate',
      value: '94.2%',
      change: '+3%',
      trend: 'up' as const,
      icon: CheckCircle,
      color: 'text-primary'
    },
    {
      title: 'CSAT Score',
      value: '4.8',
      change: '+0.2',
      trend: 'up' as const,
      icon: Star,
      color: 'text-yellow-600'
    },
    {
      title: 'Open Tickets',
      value: '127',
      change: '-5%',
      trend: 'down' as const,
      icon: Ticket,
      color: 'text-orange-600'
    },
    {
      title: 'Escalations',
      value: '8',
      change: '+2',
      trend: 'up' as const,
      icon: AlertTriangle,
      color: 'text-error'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-text">Dashboard Overview</h2>
        <div className="flex items-center space-x-2 text-sm text-textSecondary">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span>Live data • Updated 30s ago</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {kpis.map((kpi, index) => (
          <KPICard key={index} {...kpi} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-surface rounded-xl border border-border p-6">
          <h3 className="text-lg font-semibold text-text mb-4">Response Time Trend</h3>
          <Chart type="line" />
        </div>
        
        <div className="bg-surface rounded-xl border border-border p-6">
          <h3 className="text-lg font-semibold text-text mb-4">Ticket Volume</h3>
          <Chart type="bar" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-surface rounded-xl border border-border p-6">
          <h3 className="text-lg font-semibold text-text mb-4">Channel Distribution</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <MessageSquare className="w-4 h-4 text-blue-600" />
                <span className="text-sm text-text">Live Chat</span>
              </div>
              <span className="text-sm font-medium text-text">45%</span>
            </div>
            <div className="w-full bg-accent rounded-full h-2">
              <div className="bg-blue-600 h-2 rounded-full" style={{ width: '45%' }}></div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-green-600" />
                <span className="text-sm text-text">Phone</span>
              </div>
              <span className="text-sm font-medium text-text">35%</span>
            </div>
            <div className="w-full bg-accent rounded-full h-2">
              <div className="bg-green-600 h-2 rounded-full" style={{ width: '35%' }}></div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Ticket className="w-4 h-4 text-orange-600" />
                <span className="text-sm text-text">Email</span>
              </div>
              <span className="text-sm font-medium text-text">20%</span>
            </div>
            <div className="w-full bg-accent rounded-full h-2">
              <div className="bg-orange-600 h-2 rounded-full" style={{ width: '20%' }}></div>
            </div>
          </div>
        </div>

        <div className="bg-surface rounded-xl border border-border p-6">
          <h3 className="text-lg font-semibold text-text mb-4">Top Agents</h3>
          <div className="space-y-4">
            {[
              { name: 'Alex Chen', tickets: 23, rating: 4.9 },
              { name: 'Maria Garcia', tickets: 19, rating: 4.8 },
              { name: 'James Wilson', tickets: 17, rating: 4.7 }
            ].map((agent, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                    <Users className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-text">{agent.name}</p>
                    <p className="text-xs text-textSecondary">{agent.tickets} tickets</p>
                  </div>
                </div>
                <div className="flex items-center space-x-1">
                  <Star className="w-4 h-4 text-yellow-500 fill-current" />
                  <span className="text-sm font-medium text-text">{agent.rating}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-surface rounded-xl border border-border p-6">
          <h3 className="text-lg font-semibold text-text mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {[
              { action: 'New ticket assigned', time: '2 min ago', type: 'ticket' },
              { action: 'Chat escalated to manager', time: '5 min ago', type: 'escalation' },
              { action: 'Customer satisfaction survey completed', time: '8 min ago', type: 'survey' },
              { action: 'Call resolved successfully', time: '12 min ago', type: 'call' }
            ].map((activity, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div className={`w-2 h-2 rounded-full mt-2 ${
                  activity.type === 'ticket' ? 'bg-blue-500' :
                  activity.type === 'escalation' ? 'bg-red-500' :
                  activity.type === 'survey' ? 'bg-green-500' : 'bg-orange-500'
                }`}></div>
                <div className="flex-1">
                  <p className="text-sm text-text">{activity.action}</p>
                  <p className="text-xs text-textSecondary">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
