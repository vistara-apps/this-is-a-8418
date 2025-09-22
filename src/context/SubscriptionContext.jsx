import React, { createContext, useContext, useState } from 'react';

const SubscriptionContext = createContext();

export const useSubscription = () => {
  const context = useContext(SubscriptionContext);
  if (!context) {
    throw new Error('useSubscription must be used within SubscriptionProvider');
  }
  return context;
};

export default function SubscriptionProvider({ children }) {
  const [subscriptionTier, setSubscriptionTier] = useState('freeloader'); // freeloader, groovemaster, maestro
  const [user, setUser] = useState({
    userId: 'user-1',
    email: 'user@example.com',
    subscriptionTier: 'freeloader',
    listeningHistory: [],
    createdAt: new Date().toISOString(),
  });

  const hasFeatureAccess = (feature) => {
    const features = {
      freeloader: ['basic-recommendations'],
      groovemaster: ['basic-recommendations', 'ai-playlists', 'advanced-recommendations'],
      maestro: ['basic-recommendations', 'ai-playlists', 'advanced-recommendations', 'music-creation', 'audio-effects'],
    };
    
    return features[subscriptionTier]?.includes(feature) || false;
  };

  const upgradeSubscription = (tier) => {
    setSubscriptionTier(tier);
    setUser(prev => ({ ...prev, subscriptionTier: tier }));
  };

  return (
    <SubscriptionContext.Provider value={{
      subscriptionTier,
      user,
      hasFeatureAccess,
      upgradeSubscription,
    }}>
      {children}
    </SubscriptionContext.Provider>
  );
}