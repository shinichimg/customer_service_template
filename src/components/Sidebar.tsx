import {
  AlertTriangle,
  BarChart3,
  MessageSquare,
  Phone,
  Star,
  Ticket,
  TrendingUp,
  Users
} from 'lucide-react';

interface SidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

const menuItems = [
  { id: 'overview', label: 'Overview', icon: BarChart3 },
  { id: 'live-chats', label: 'Live Chats', icon: MessageSquare, badge: 5 },
  { id: 'call-logs', label: 'Call Logs', icon: Phone },
  { id: 'tickets', label: 'Support Tickets', icon: Ticket, badge: 12 },
  { id: 'satisfaction', label: 'CSAT Scores', icon: Star },
  { id: 'escalations', label: 'Escalations', icon: AlertTriangle, badge: 3 },
  { id: 'analytics', label: 'Analytics', icon: TrendingUp },
  { id: 'team', label: 'Team Performance', icon: Users },
];

export default function Sidebar({ activeSection, onSectionChange }: SidebarProps) {
  return (
    <aside className="w-64 bg-surface border-r border-border">
      <div className="p-6">
        <div className="flex items-center space-x-3 mb-8">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <MessageSquare className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="font-bold text-text">ServiceHub</h2>
            <p className="text-xs text-textSecondary">Customer Support</p>
          </div>
        </div>

        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;

            return (
              <button
                key={item.id}
                onClick={() => onSectionChange(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-left transition-all duration-200 ${isActive
                  ? 'bg-primary text-black border border-primary/30 shadow-lg shadow-primary/20'
                  : 'text-textSecondary hover:text-text hover:bg-accent border border-transparent'
                  }`}
                data-name={`sidebar-${item.id}-button`}
                data-description={`Navigate to ${item.label} section`}
              >
                <div className="flex items-center space-x-3">
                  <Icon className={`w-5 h-5 ${isActive ? 'text-white' : ''}`} />
                  <span className={`font-medium  ${isActive ? 'text-white' : ''}`}>{item.label}</span>
                </div>
                {item.badge && (
                  <span className={`px-2 py-1 text-xs rounded-full ${isActive
                    ? 'bg-white/20 text-black'
                    : 'bg-error text-white'
                    }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
