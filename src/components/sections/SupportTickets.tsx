import { Ticket, Clock, User, AlertTriangle, CheckCircle, Filter, Plus, Search } from 'lucide-react';

export default function SupportTickets() {
  const tickets = [
    {
      id: 'TK-001',
      title: 'Payment processing issue',
      customer: 'John Smith',
      priority: 'high',
      status: 'open',
      assignee: 'Sarah Johnson',
      created: '2024-01-15 09:30 AM',
      updated: '2024-01-15 10:15 AM',
      category: 'Billing',
      description: 'Customer unable to process payment for subscription renewal'
    },
    {
      id: 'TK-002',
      title: 'Account login problems',
      customer: 'Emma Wilson',
      priority: 'medium',
      status: 'in-progress',
      assignee: 'Mike Chen',
      created: '2024-01-15 08:45 AM',
      updated: '2024-01-15 09:30 AM',
      category: 'Technical',
      description: 'User cannot access account after password reset'
    },
    {
      id: 'TK-003',
      title: 'Feature request - Dark mode',
      customer: 'Michael Brown',
      priority: 'low',
      status: 'pending',
      assignee: 'Alex Rodriguez',
      created: '2024-01-14 04:20 PM',
      updated: '2024-01-15 08:00 AM',
      category: 'Feature Request',
      description: 'Customer requesting dark mode option for the application'
    },
    {
      id: 'TK-004',
      title: 'Data export not working',
      customer: 'Sarah Davis',
      priority: 'high',
      status: 'escalated',
      assignee: 'Lisa Wang',
      created: '2024-01-14 02:15 PM',
      updated: '2024-01-15 07:45 AM',
      category: 'Technical',
      description: 'Export functionality failing for large datasets'
    },
    {
      id: 'TK-005',
      title: 'Billing inquiry',
      customer: 'David Johnson',
      priority: 'medium',
      status: 'resolved',
      assignee: 'Tom Wilson',
      created: '2024-01-13 11:30 AM',
      updated: '2024-01-14 03:20 PM',
      category: 'Billing',
      description: 'Question about recent charges on account'
    }
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'text-red-600 bg-red-100';
      case 'medium':
        return 'text-yellow-600 bg-yellow-100';
      case 'low':
        return 'text-green-600 bg-green-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'text-blue-600 bg-blue-100';
      case 'in-progress':
        return 'text-orange-600 bg-orange-100';
      case 'pending':
        return 'text-yellow-600 bg-yellow-100';
      case 'escalated':
        return 'text-red-600 bg-red-100';
      case 'resolved':
        return 'text-green-600 bg-green-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'escalated':
        return <AlertTriangle className="w-4 h-4" />;
      case 'resolved':
        return <CheckCircle className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-text">Support Tickets</h2>
        <div className="flex items-center space-x-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-[50%] text-textSecondary w-4 h-4" />
            <input
              type="text"
              placeholder="Search tickets..."
              className="pl-10 pr-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary w-64"
              data-name="search-tickets-input"
              data-description="Search for specific support tickets"
            />
          </div>
          <button 
            className="flex items-center space-x-2 px-4 py-2 border border-border rounded-lg hover:bg-accent transition-colors"
            data-name="filter-tickets-button"
            data-description="Filter tickets by status, priority, or assignee"
          >
            <Filter className="w-4 h-4" />
            <span>Filter</span>
          </button>
          <button 
            className="flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
            data-name="create-ticket-button"
            data-description="Create a new support ticket"
          >
            <Plus className="w-4 h-4" />
            <span>New Ticket</span>
          </button>
        </div>
      </div>

      {/* Ticket Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        <div className="bg-surface rounded-xl border border-border p-6">
          <div className="flex items-center space-x-3 mb-2">
            <Ticket className="w-8 h-8 text-blue-600" />
            <div>
              <p className="text-2xl font-bold text-text">127</p>
              <p className="text-sm text-textSecondary">Total Open</p>
            </div>
          </div>
        </div>
        
        <div className="bg-surface rounded-xl border border-border p-6">
          <div className="flex items-center space-x-3 mb-2">
            <Clock className="w-8 h-8 text-orange-600" />
            <div>
              <p className="text-2xl font-bold text-text">45</p>
              <p className="text-sm text-textSecondary">In Progress</p>
            </div>
          </div>
        </div>
        
        <div className="bg-surface rounded-xl border border-border p-6">
          <div className="flex items-center space-x-3 mb-2">
            <AlertTriangle className="w-8 h-8 text-red-600" />
            <div>
              <p className="text-2xl font-bold text-text">8</p>
              <p className="text-sm text-textSecondary">Escalated</p>
            </div>
          </div>
        </div>
        
        <div className="bg-surface rounded-xl border border-border p-6">
          <div className="flex items-center space-x-3 mb-2">
            <CheckCircle className="w-8 h-8 text-green-600" />
            <div>
              <p className="text-2xl font-bold text-text">342</p>
              <p className="text-sm text-textSecondary">Resolved Today</p>
            </div>
          </div>
        </div>
        
        <div className="bg-surface rounded-xl border border-border p-6">
          <div className="flex items-center space-x-3 mb-2">
            <Clock className="w-8 h-8 text-primary" />
            <div>
              <p className="text-2xl font-bold text-text">4.2h</p>
              <p className="text-sm text-textSecondary">Avg Resolution</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tickets Table */}
      <div className="bg-surface rounded-xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-accent">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-textSecondary uppercase tracking-wider">
                  Ticket
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-textSecondary uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-textSecondary uppercase tracking-wider">
                  Priority
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-textSecondary uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-textSecondary uppercase tracking-wider">
                  Assignee
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-textSecondary uppercase tracking-wider">
                  Created
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-textSecondary uppercase tracking-wider">
                  Category
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {tickets.map((ticket) => (
                <tr key={ticket.id} className="hover:bg-accent transition-colors cursor-pointer">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <p className="text-sm font-medium text-primary">{ticket.id}</p>
                      <p className="text-sm text-text font-medium">{ticket.title}</p>
                      <p className="text-xs text-textSecondary mt-1 max-w-xs truncate">
                        {ticket.description}
                      </p>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                        <User className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-sm text-text">{ticket.customer}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(ticket.priority)}`}>
                      {ticket.priority}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className={`flex items-center space-x-2 px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(ticket.status)}`}>
                      {getStatusIcon(ticket.status)}
                      <span>{ticket.status.replace('-', ' ')}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm text-text">{ticket.assignee}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <p className="text-sm text-text">{ticket.created}</p>
                      <p className="text-xs text-textSecondary">Updated: {ticket.updated}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-800 rounded-full">
                      {ticket.category}
                    </span>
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
