import React, { useState } from 'react';
import { Music, Home, List, Plus, Sliders, Menu, X, Crown } from 'lucide-react';
import { useSubscription } from '../context/SubscriptionContext';
import SubscriptionModal from './SubscriptionModal';

export default function AppShell({ children, currentView, onViewChange }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);
  const { subscriptionTier, hasFeatureAccess } = useSubscription();

  const navigation = [
    { id: 'dashboard', label: 'Dashboard', icon: Home, feature: null },
    { id: 'playlists', label: 'AI Playlists', icon: List, feature: 'ai-playlists' },
    { id: 'create', label: 'Music Creator', icon: Plus, feature: 'music-creation' },
    { id: 'effects', label: 'Audio FX', icon: Sliders, feature: 'audio-effects' },
  ];

  const handleNavClick = (navId, feature) => {
    if (feature && !hasFeatureAccess(feature)) {
      setShowSubscriptionModal(true);
      return;
    }
    onViewChange(navId);
    setSidebarOpen(false);
  };

  const getTierColor = () => {
    switch (subscriptionTier) {
      case 'groovemaster': return 'text-accent';
      case 'maestro': return 'text-yellow-400';
      default: return 'text-textSecondary';
    }
  };

  const getTierLabel = () => {
    switch (subscriptionTier) {
      case 'groovemaster': return 'Groove Master';
      case 'maestro': return 'Maestro';
      default: return 'Freeloader';
    }
  };

  return (
    <div className="flex h-screen bg-bg">
      {/* Desktop Sidebar */}
      <div className="hidden md:flex md:w-64 md:flex-col">
        <div className="flex flex-col flex-1 bg-surface">
          <div className="flex items-center px-6 py-4 border-b border-bg">
            <Music className="w-8 h-8 text-primary mr-3" />
            <div>
              <h1 className="text-xl font-bold text-textPrimary">Melody Weaver</h1>
              <div className="flex items-center gap-1">
                <Crown className={`w-3 h-3 ${getTierColor()}`} />
                <span className={`text-xs ${getTierColor()}`}>{getTierLabel()}</span>
              </div>
            </div>
          </div>
          
          <nav className="flex-1 px-4 py-6 space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon;
              const hasAccess = !item.feature || hasFeatureAccess(item.feature);
              
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id, item.feature)}
                  className={`
                    w-full flex items-center px-4 py-3 text-left rounded-md transition-colors
                    ${currentView === item.id 
                      ? 'bg-primary text-white' 
                      : hasAccess 
                        ? 'text-textPrimary hover:bg-bg hover:text-primary' 
                        : 'text-textSecondary opacity-60 hover:bg-bg'
                    }
                  `}
                >
                  <Icon className="w-5 h-5 mr-3" />
                  {item.label}
                  {!hasAccess && <Crown className="w-4 h-4 ml-auto text-yellow-400" />}
                </button>
              );
            })}
          </nav>
          
          <div className="p-4 border-t border-bg">
            <button
              onClick={() => setShowSubscriptionModal(true)}
              className="w-full btn btn-outline"
            >
              <Crown className="w-4 h-4 mr-2" />
              Upgrade Plan
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="fixed inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
          <div className="fixed inset-y-0 left-0 w-64 bg-surface">
            <div className="flex items-center justify-between px-6 py-4 border-b border-bg">
              <div className="flex items-center">
                <Music className="w-6 h-6 text-primary mr-2" />
                <span className="font-bold text-textPrimary">Melody Weaver</span>
              </div>
              <button onClick={() => setSidebarOpen(false)}>
                <X className="w-6 h-6 text-textPrimary" />
              </button>
            </div>
            
            <nav className="px-4 py-6 space-y-2">
              {navigation.map((item) => {
                const Icon = item.icon;
                const hasAccess = !item.feature || hasFeatureAccess(item.feature);
                
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id, item.feature)}
                    className={`
                      w-full flex items-center px-4 py-3 text-left rounded-md transition-colors
                      ${currentView === item.id 
                        ? 'bg-primary text-white' 
                        : hasAccess 
                          ? 'text-textPrimary hover:bg-bg' 
                          : 'text-textSecondary opacity-60'
                      }
                    `}
                  >
                    <Icon className="w-5 h-5 mr-3" />
                    {item.label}
                    {!hasAccess && <Crown className="w-4 h-4 ml-auto text-yellow-400" />}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile Header */}
        <div className="md:hidden flex items-center justify-between px-4 py-3 bg-surface border-b border-bg">
          <button onClick={() => setSidebarOpen(true)}>
            <Menu className="w-6 h-6 text-textPrimary" />
          </button>
          <div className="flex items-center">
            <Music className="w-6 h-6 text-primary mr-2" />
            <span className="font-bold text-textPrimary">Melody Weaver</span>
          </div>
          <div className="w-6" />
        </div>

        {/* Page Content */}
        <main className="flex-1 overflow-auto">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
            {children}
          </div>
        </main>
      </div>

      {/* Subscription Modal */}
      {showSubscriptionModal && (
        <SubscriptionModal onClose={() => setShowSubscriptionModal(false)} />
      )}
    </div>
  );
}