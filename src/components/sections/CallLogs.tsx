import { Phone, PhoneCall, PhoneIncoming, PhoneOutgoing, Clock, User, Filter, Download } from 'lucide-react';

export default function CallLogs() {
  const calls = [
    {
      id: 1,
      customer: 'John Smith',
      phone: '+1 (555) 123-4567',
      type: 'incoming',
      duration: '12m 34s',
      status: 'completed',
      agent: 'Sarah Johnson',
      timestamp: '2024-01-15 10:30 AM',
      notes: 'Customer inquiry about billing issue. Resolved successfully.',
      satisfaction: 5
    },
    {
      id: 2,
      customer: 'Emma Wilson',
      phone: '+1 (555) 987-6543',
      type: 'outgoing',
      duration: '8m 15s',
      status: 'completed',
      agent: 'Mike Chen',
      timestamp: '2024-01-15 10:15 AM',
      notes: 'Follow-up call regarding previous support ticket.',
      satisfaction: 4
    },
    {
      id: 3,
      customer: 'Michael Brown',
      phone: '+1 (555) 456-7890',
      type: 'incoming',
      duration: '0m 0s',
      status: 'missed',
      agent: 'N/A',
      timestamp: '2024-01-15 10:00 AM',
      notes: 'Customer hung up before connection.',
      satisfaction: null
    },
    {
      id: 4,
      customer: 'Sarah Davis',
      phone: '+1 (555) 321-0987',
      type: 'incoming',
      duration: '15m 42s',
      status: 'completed',
      agent: 'Alex Rodriguez',
      timestamp: '2024-01-15 09:45 AM',
      notes: 'Technical support for product setup. Issue resolved.',
      satisfaction: 5
    },
    {
      id: 5,
      customer: 'David Johnson',
      phone: '+1 (555) 654-3210',
      type: 'outgoing',
      duration: '6m 28s',
      status: 'completed',
      agent: 'Lisa Wang',
      timestamp: '2024-01-15 09:30 AM',
      notes: 'Callback for escalated issue. Customer satisfied.',
      satisfaction: 4
    }
  ];

  const getCallIcon = (type: string) => {
    switch (type) {
      case 'incoming':
        return <PhoneIncoming className="w-4 h-4" />;
      case 'outgoing':
        return <PhoneOutgoing className="w-4 h-4" />;
      default:
        return <Phone className="w-4 h-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-green-600 bg-green-100';
      case 'missed':
        return 'text-red-600 bg-red-100';
      case 'ongoing':
        return 'text-blue-600 bg-blue-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-text">Call Logs</h2>
        <div className="flex items-center space-x-3">
          <button 
            className="flex items-center space-x-2 px-4 py-2 border border-border rounded-lg hover:bg-accent transition-colors"
            data-name="filter-calls-button"
            data-description="Filter call logs by various criteria"
          >
            <Filter className="w-4 h-4" />
            <span>Filter</span>
          </button>
          <button 
            className="flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
            data-name="export-calls-button"
            data-description="Export call logs to CSV or PDF"
          >
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Call Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-surface rounded-xl border border-border p-6">
          <div className="flex items-center space-x-3 mb-2">
            <PhoneCall className="w-8 h-8 text-blue-600" />
            <div>
              <p className="text-2xl font-bold text-text">156</p>
              <p className="text-sm text-textSecondary">Total Calls Today</p>
            </div>
          </div>
        </div>
        
        <div className="bg-surface rounded-xl border border-border p-6">
          <div className="flex items-center space-x-3 mb-2">
            <PhoneIncoming className="w-8 h-8 text-green-600" />
            <div>
              <p className="text-2xl font-bold text-text">142</p>
              <p className="text-sm text-textSecondary">Answered Calls</p>
            </div>
          </div>
        </div>
        
        <div className="bg-surface rounded-xl border border-border p-6">
          <div className="flex items-center space-x-3 mb-2">
            <Clock className="w-8 h-8 text-orange-600" />
            <div>
              <p className="text-2xl font-bold text-text">9m 32s</p>
              <p className="text-sm text-textSecondary">Avg Call Duration</p>
            </div>
          </div>
        </div>
        
        <div className="bg-surface rounded-xl border border-border p-6">
          <div className="flex items-center space-x-3 mb-2">
            <Phone className="w-8 h-8 text-red-600" />
            <div>
              <p className="text-2xl font-bold text-text">14</p>
              <p className="text-sm text-textSecondary">Missed Calls</p>
            </div>
          </div>
        </div>
      </div>

      {/* Call Logs Table */}
      <div className="bg-surface rounded-xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-accent">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-textSecondary uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-textSecondary uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-textSecondary uppercase tracking-wider">
                  Duration
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-textSecondary uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-textSecondary uppercase tracking-wider">
                  Agent
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-textSecondary uppercase tracking-wider">
                  Time
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-textSecondary uppercase tracking-wider">
                  Rating
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {calls.map((call) => (
                <tr key={call.id} className="hover:bg-accent transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                        <User className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-text">{call.customer}</p>
                        <p className="text-xs text-textSecondary">{call.phone}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className={`flex items-center space-x-2 ${
                      call.type === 'incoming' ? 'text-green-600' : 'text-blue-600'
                    }`}>
                      {getCallIcon(call.type)}
                      <span className="text-sm font-medium capitalize">{call.type}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm text-text">{call.duration}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(call.status)}`}>
                      {call.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm text-text">{call.agent}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm text-textSecondary">{call.timestamp}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {call.satisfaction ? (
                      <div className="flex items-center space-x-1">
                        {[...Array(5)].map((_, i) => (
                          <div
                            key={i}
                            className={`w-3 h-3 rounded-full ${
                              i < call.satisfaction! ? 'bg-yellow-400' : 'bg-gray-200'
                            }`}
                          />
                        ))}
                      </div>
                    ) : (
                      <span className="text-xs text-textSecondary">N/A</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
