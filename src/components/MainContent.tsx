import Overview from './sections/Overview';
import LiveChats from './sections/LiveChats';
import CallLogs from './sections/CallLogs';
import SupportTickets from './sections/SupportTickets';
import SatisfactionScores from './sections/SatisfactionScores';
import Escalations from './sections/Escalations';
import Analytics from './sections/Analytics';
import TeamPerformance from './sections/TeamPerformance';

interface MainContentProps {
  activeSection: string;
}

export default function MainContent({ activeSection }: MainContentProps) {
  const renderSection = () => {
    switch (activeSection) {
      case 'overview':
        return <Overview />;
      case 'live-chats':
        return <LiveChats />;
      case 'call-logs':
        return <CallLogs />;
      case 'tickets':
        return <SupportTickets />;
      case 'satisfaction':
        return <SatisfactionScores />;
      case 'escalations':
        return <Escalations />;
      case 'analytics':
        return <Analytics />;
      case 'team':
        return <TeamPerformance />;
      default:
        return <Overview />;
    }
  };

  return (
    <main className="flex-1 overflow-auto bg-background p-6">
      {renderSection()}
    </main>
  );
}
