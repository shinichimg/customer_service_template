import { useState } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import MainContent from './MainContent';

export default function Dashboard() {
  const [activeSection, setActiveSection] = useState('overview');

  return (
    <div className="flex h-screen bg-background">
      <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <MainContent activeSection={activeSection} />
      </div>
    </div>
  );
}
