import { AlertTriangle, Clock, User, ArrowUp, Filter, Bell } from 'lucide-react';

export default function Escalations() {
  const escalations = [
    {
      id: 'ESC-001',
      ticket: 'TK-045',
      customer: 'John Smith',
      issue: 'Payment processing failure causing service disruption',
      priority: 'critical',
      escalatedBy: 'Sarah Johnson',
      escalatedTo: 'Manager - Mike Wilson',
      escalatedAt: '2024-01-15 10:30 AM',
      status: 'active',
      timeElapsed: '2h 15m',
      reason: 'Customer threatening to cancel subscription',
      category: 'Billing'
    },
    {
      id: 'ESC-002',
      ticket: 'TK-078',
      customer: 'Emma Wilson',
      issue: 'Data loss incident affecting multiple users',
      priority: 'critical',
      escalatedBy: 'Alex Rodriguez',
      escalatedTo: 'Technical Lead - Lisa Wang',
      escalatedAt: '2024-01-15 09:45 AM',
      status: 'in-progress',
      timeElapsed: '3h 0m',
      reason: 'Technical complexity beyond L1 support',
      category: 'Technical'
    },
    {
      id: 'ESC-003',
      ticket: 'TK-092',
      customer: 'Michael Brown',
      issue: 'Unauthorized charges on customer account',
      priority: 'high',
      escalatedBy: 'Tom Chen',
      escalatedTo: 'Security Team - David Kim',
      escalatedAt: '2024-01-15 08:20 AM',
      status: 'resolved',
      timeElapsed: '4h 25m',
      reason: 'Potential security breach',
      category: 'Security'
    },
    {
      id: 'ESC-004',
      ticket: 'TK-156',
      customer: 'Sarah Davis',
      issue: 'API integration failing for enterprise client',
      priority: 'high',
      escalatedBy: 'Maria Garcia',
      escalatedTo: 'Engineering - Robert Taylor',
      escalatedAt: '2024-01-14 04:30 PM',
      status: 'pending',
      timeElapsed: '18h 15m',
      reason: 'Enterprise client impact',
      category: 'Technical'
    },
    {
      id: 'ESC-005',
      ticket: 'TK-203',
      customer: 'David Johnson',
      issue: 'Compliance violation in data handling',
      priority: 'critical',
      escalatedBy: 'Jennifer Lee',
      escalatedTo: 'Legal Team - Amanda Foster',
      escalatedAt: '2024-01-14 02:15 PM',
      status: 'active',
      timeElapsed: '20h 30m',
      reason: 'Legal compliance requirements',
      category: 'Compliance'
    }
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical':
        return 'text-red-600 bg-red-100 border-red-200';
      case 'high':
        return 'text-orange-600 bg-orange-100 border-orange-200';
      case 'medium':
        return 'text-yellow-600 bg-yellow-100 border-yellow-200';
      default:
        return 'text-gray-600 bg-gray-100 border-gray-200';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'text-red-600 bg-red-100';
      case 'in-progress':
        return 'text-blue-600 bg-blue-100';
      case 'pending':
        return 'text-yellow-600 bg-yellow-100';
      case 'resolved':
        return 'text-green-600 bg-green-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Technical':
        return 'bg-blue-100 text-blue-800';
      case 'Billing':
        return 'bg-green-100 text-green-800';
      case 'Security':
        return 'bg-red-100 text-red-800';
      case 'Compliance':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <h2 className="text-3xl font-bold text-text">Escalations</h2>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-red-600 font-medium">
              {escalations.filter(e => e.status === 'active').length} Active
            </span>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <button 
            className="flex items-center space-x-2 px-4 py-2 border border-border rounded-lg hover:bg-accent transition-colors"
            data-name="filter-escalations-button"
            data-description="Filter escalations by priority, status, or category"
          >
            <Filter className="w-4 h-4" />
            <span>Filter</span>
          </button>
          <button 
            className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            data-name="escalation-alerts-button"
            data-description="View escalation alerts and notifications"
          >
            <Bell className="w-4 h-4" />
            <span>Alerts</span>
          </button>
        </div>
      </div>

      {/* Escalation Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-surface rounded-xl border border-border p-6">
          <div className="flex items-center space-x-3 mb-2">
            <AlertTriangle className="w-8 h-8 text-red-600" />
            <div>
              <p className="text-2xl font-bold text-text">8</p>
              <p className="text-sm text-textSecondary">Total Active</p>
            </div>
          </div>
        </div>
        
        <div className="bg-surface rounded-xl border border-border p-6">
          <div className="flex items-center space-x-3 mb-2">
            <Clock className="w-8 h-8 text-orange-600" />
            <div>
              <p className="text-2xl font-bold text-text">6h 45m</p>
              <p className="text-sm text-textSecondary">Avg Resolution</p>
            </div>
          </div>
        </div>
        
        <div className="bg-surface rounded-xl border border-border p-6">
          <div className="flex items-center space-x-3 mb-2">
            <ArrowUp className="w-8 h-8 text-primary" />
            <div>
              <p className="text-2xl font-bold text-text">23</p>
              <p className="text-sm text-textSecondary">This Week</p>
            </div>
          </div>
        </div>
        
        <div className="bg-surface rounded-xl border border-border p-6">
          <div className="flex items-center space-x-3 mb-2">
            <AlertTriangle className="w-8 h-8 text-red-600" />
            <div>
              <p className="text-2xl font-bold text-text">3</p>
              <p className="text-sm text-textSecondary">Critical Priority</p>
            </div>
          </div>
        </div>
      </div>

      {/* Escalations List */}
      <div className="space-y-4">
        {escalations.map((escalation) => (
          <div key={escalation.id} className="bg-surface rounded-xl border border-border p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6 text-red-600" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-lg font-semibold text-text">{escalation.id}</h3>
                    <span className="text-sm text-textSecondary">•</span>
                    <span className="text-sm text-primary font-medium">{escalation.ticket}</span>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getPriorityColor(escalation.priority)}`}>
                      {escalation.priority}
                    </span>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(escalation.status)}`}>
                      {escalation.status.replace('-', ' ')}
                    </span>
                  </div>
                  <p className="text-text font-medium mb-2">{escalation.issue}</p>
                  <div className="flex items-center space-x-4 text-sm text-textSecondary">
                    <div className="flex items-center space-x-2">
                      <User className="w-4 h-4" />
                      <span>Customer: {escalation.customer}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4" />
                      <span>Elapsed: {escalation.timeElapsed}</span>
                    </div>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getCategoryColor(escalation.category)}`}>
                      {escalation.category}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 pt-4 border-t border-border">
              <div>
                <h4 className="text-sm font-medium text-text mb-2">Escalation Details</h4>
                <div className="space-y-1 text-sm text-textSecondary">
                  <p><span className="font-medium">Escalated by:</span> {escalation.escalatedBy}</p>
                  <p><span className="font-medium">Escalated to:</span> {escalation.escalatedTo}</p>
                  <p><span className="font-medium">Time:</span> {escalation.escalatedAt}</p>
                </div>
              </div>
              <div>
                <h4 className="text-sm font-medium text-text mb-2">Escalation Reason</h4>
                <p className="text-sm text-textSecondary">{escalation.reason}</p>
              </div>
            </div>

            <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
              <div className="flex items-center space-x-2">
                <button 
                  className="px-3 py-1 text-sm bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
                  data-name={`view-escalation-${escalation.id}`}
                  data-description={`View detailed information for escalation ${escalation.id}`}
                >
                  View Details
                </button>
                <button 
                  className="px-3 py-1 text-sm border border-border rounded-lg hover:bg-accent transition-colors"
                  data-name={`update-escalation-${escalation.id}`}
                  data-description={`Update status or add notes to escalation ${escalation.id}`}
                >
                  Update
                </button>
              </div>
              <div className="text-xs text-textSecondary">
                Last updated: {escalation.escalatedAt}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
