import { Bell, Search, Settings, User } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-surface border-b border-border px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h1 className="text-2xl font-bold text-text">Customer Service Dashboard</h1>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-[50%] text-textSecondary w-4 h-4" />
            <input
              type="text"
              placeholder="Search tickets, customers..."
              className="pl-10 pr-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary w-80"
              data-name="search-input"
              data-description="Search for tickets, customers, or any dashboard content"
            />
          </div>
          
          <button 
            className="relative p-2 text-textSecondary hover:text-text hover:bg-accent rounded-lg transition-colors"
            data-name="notifications-button"
            data-description="View notifications and alerts"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 bg-error text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">3</span>
          </button>
          
          <button 
            className="p-2 text-textSecondary hover:text-text hover:bg-accent rounded-lg transition-colors"
            data-name="settings-button"
            data-description="Access dashboard settings and configuration"
          >
            <Settings className="w-5 h-5" />
          </button>
          
          <div className="flex items-center space-x-3 pl-4 border-l border-border">
            <div className="text-right">
              <p className="text-sm font-medium text-text">Sarah Johnson</p>
              <p className="text-xs text-textSecondary">Support Manager</p>
            </div>
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
