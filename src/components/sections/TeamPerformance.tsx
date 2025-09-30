import { 
  Users, 
  Star, 
  Clock, 
  CheckCircle, 
  TrendingUp, 
  TrendingDown,
  Award,
  Target,
  MessageSquare,
  Phone
} from 'lucide-react';
import KPICard from '../ui/KPICard';
import Chart from '../ui/Chart';

export default function TeamPerformance() {
  const teamKpis = [
    {
      title: 'Active Agents',
      value: '12',
      change: '+2',
      trend: 'up' as const,
      icon: Users,
      color: 'text-blue-600'
    },
    {
      title: 'Avg Response Time',
      value: '1.8m',
      change: '-15%',
      trend: 'down' as const,
      icon: Clock,
      color: 'text-green-600'
    },
    {
      title: 'Team CSAT',
      value: '4.7',
      change: '+0.3',
      trend: 'up' as const,
      icon: Star,
      color: 'text-yellow-600'
    },
    {
      title: 'Resolution Rate',
      value: '96.1%',
      change: '+2.1%',
      trend: 'up' as const,
      icon: CheckCircle,
      color: 'text-primary'
    }
  ];

  const agents = [
    {
      id: 1,
      name: 'Alex Chen',
      avatar: 'AC',
      status: 'online',
      activeChats: 4,
      totalTickets: 23,
      avgResponseTime: '1.2m',
      csat: 4.9,
      resolutionRate: 98
    },
    {
      id: 2,
      name: 'Maria Garcia',
      avatar: 'MG',
      status: 'online',
      activeChats: 3,
      totalTickets: 19,
      avgResponseTime: '1.5m',
      csat: 4.8,
      resolutionRate: 95
    },
    {
      id: 3,
      name: 'James Wilson',
      avatar: 'JW',
      status: 'busy',
      activeChats: 5,
      totalTickets: 17,
      avgResponseTime: '2.1m',
      csat: 4.7,
      resolutionRate: 94
    },
    {
      id: 4,
      name: 'Sarah Kim',
      avatar: 'SK',
      status: 'online',
      activeChats: 2,
      totalTickets: 21,
      avgResponseTime: '1.8m',
      csat: 4.9,
      resolutionRate: 97
    },
    {
      id: 5,
      name: 'David Brown',
      avatar: 'DB',
      status: 'away',
      activeChats: 0,
      totalTickets: 15,
      avgResponseTime: '2.3m',
      csat: 4.6,
      resolutionRate: 92
    },
    {
      id: 6,
      name: 'Lisa Wang',
      avatar: 'LW',
      status: 'online',
      activeChats: 3,
      totalTickets: 20,
      avgResponseTime: '1.6m',
      csat: 4.8,
      resolutionRate: 96
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-green-500';
      case 'busy': return 'bg-yellow-500';
      case 'away': return 'bg-gray-400';
      default: return 'bg-gray-400';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'online': return 'Online';
      case 'busy': return 'Busy';
      case 'away': return 'Away';
      default: return 'Offline';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-text">Team Performance</h2>
        <div className="flex items-center space-x-4">
          <select 
            className="px-3 py-2 bg-surface border border-border rounded-lg text-sm text-text focus:outline-none focus:ring-2 focus:ring-primary"
            data-name="time-period-selector"
            data-description="Select time period for team performance metrics"
          >
            <option>Last 24 hours</option>
            <option>Last 7 days</option>
            <option>Last 30 days</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {teamKpis.map((kpi, index) => (
          <KPICard key={index} {...kpi} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-surface rounded-xl border border-border p-6">
          <h3 className="text-lg font-semibold text-text mb-4">Team Performance Trends</h3>
          <Chart type="line" />
        </div>
        
        <div className="bg-surface rounded-xl border border-border p-6">
          <h3 className="text-lg font-semibold text-text mb-4">Workload Distribution</h3>
          <Chart type="bar" />
        </div>
      </div>

      <div className="bg-surface rounded-xl border border-border p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-text">Agent Performance</h3>
          <div className="flex items-center space-x-2">
            <button 
              className="px-3 py-1 text-xs bg-accent text-text rounded-full hover:bg-primary hover:text-white transition-colors"
              data-name="export-performance-button"
              data-description="Export team performance data to CSV"
            >
              Export
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-sm font-medium text-textSecondary">Agent</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-textSecondary">Status</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-textSecondary">Active Chats</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-textSecondary">Total Tickets</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-textSecondary">Avg Response</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-textSecondary">CSAT</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-textSecondary">Resolution Rate</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-textSecondary">Actions</th>
              </tr>
            </thead>
            <tbody>
              {agents.map((agent) => (
                <tr key={agent.id} className="border-b border-border hover:bg-accent/50 transition-colors">
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-medium">
                        {agent.avatar}
                      </div>
                      <span className="text-sm font-medium text-text">{agent.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-2">
                      <div className={`w-2 h-2 rounded-full ${getStatusColor(agent.status)}`}></div>
                      <span className="text-sm text-text">{getStatusText(agent.status)}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-1">
                      <MessageSquare className="w-4 h-4 text-blue-600" />
                      <span className="text-sm text-text">{agent.activeChats}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-sm text-text">{agent.totalTickets}</span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-sm text-text">{agent.avgResponseTime}</span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      <span className="text-sm text-text">{agent.csat}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-text">{agent.resolutionRate}%</span>
                      <div className="w-12 bg-accent rounded-full h-2">
                        <div 
                          className="bg-primary h-2 rounded-full" 
                          style={{ width: `${agent.resolutionRate}%` }}
                        ></div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-2">
                      <button 
                        className="p-1 text-textSecondary hover:text-primary transition-colors"
                        data-name="view-agent-details-button"
                        data-description="View detailed performance metrics for this agent"
                      >
                        <Target className="w-4 h-4" />
                      </button>
                      <button 
                        className="p-1 text-textSecondary hover:text-primary transition-colors"
                        data-name="message-agent-button"
                        data-description="Send a direct message to this agent"
                      >
                        <MessageSquare className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-surface rounded-xl border border-border p-6">
          <h3 className="text-lg font-semibold text-text mb-4">Top Performers</h3>
          <div className="space-y-4">
            {agents
              .sort((a, b) => b.csat - a.csat)
              .slice(0, 3)
              .map((agent, index) => (
                <div key={agent.id} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center justify-center w-6 h-6 rounded-full bg-primary text-white text-xs font-bold">
                      {index + 1}
                    </div>
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-medium">
                      {agent.avatar}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-text">{agent.name}</p>
                      <p className="text-xs text-textSecondary">{agent.totalTickets} tickets</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Award className="w-4 h-4 text-yellow-500" />
                    <span className="text-sm font-medium text-text">{agent.csat}</span>
                  </div>
                </div>
              ))}
          </div>
        </div>

        <div className="bg-surface rounded-xl border border-border p-6">
          <h3 className="text-lg font-semibold text-text mb-4">Response Time Leaders</h3>
          <div className="space-y-4">
            {agents
              .sort((a, b) => parseFloat(a.avgResponseTime) - parseFloat(b.avgResponseTime))
              .slice(0, 3)
              .map((agent, index) => (
                <div key={agent.id} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center justify-center w-6 h-6 rounded-full bg-green-600 text-white text-xs font-bold">
                      {index + 1}
                    </div>
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-medium">
                      {agent.avatar}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-text">{agent.name}</p>
                      <p className="text-xs text-textSecondary">Fast responder</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4 text-green-600" />
                    <span className="text-sm font-medium text-text">{agent.avgResponseTime}</span>
                  </div>
                </div>
              ))}
          </div>
        </div>

        <div className="bg-surface rounded-xl border border-border p-6">
          <h3 className="text-lg font-semibold text-text mb-4">Team Statistics</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-textSecondary">Online Agents</span>
              <span className="text-sm font-medium text-text">
                {agents.filter(a => a.status === 'online').length}/{agents.length}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-textSecondary">Total Active Chats</span>
              <span className="text-sm font-medium text-text">
                {agents.reduce((sum, agent) => sum + agent.activeChats, 0)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-textSecondary">Avg Team CSAT</span>
              <span className="text-sm font-medium text-text">
                {(agents.reduce((sum, agent) => sum + agent.csat, 0) / agents.length).toFixed(1)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-textSecondary">Team Utilization</span>
              <span className="text-sm font-medium text-text">87%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
