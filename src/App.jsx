import React, { useState } from 'react';
import AppShell from './components/AppShell';
import Dashboard from './components/Dashboard';
import PlaylistGenerator from './components/PlaylistGenerator';
import MusicCreator from './components/MusicCreator';
import AudioEffects from './components/AudioEffects';
import SubscriptionProvider from './context/SubscriptionContext';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');

  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'playlists':
        return <PlaylistGenerator />;
      case 'create':
        return <MusicCreator />;
      case 'effects':
        return <AudioEffects />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <SubscriptionProvider>
      <div className="min-h-screen bg-bg">
        <AppShell currentView={currentView} onViewChange={setCurrentView}>
          {renderCurrentView()}
        </AppShell>
      </div>
    </SubscriptionProvider>
  );
}

export default App;