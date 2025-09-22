import React, { useState, useEffect } from 'react';
import { Play, Heart, MoreHorizontal, TrendingUp, Clock, Star } from 'lucide-react';
import { useSubscription } from '../context/SubscriptionContext';

export default function Dashboard() {
  const { hasFeatureAccess, subscriptionTier } = useSubscription();
  const [recommendations, setRecommendations] = useState([]);
  const [recentTracks, setRecentTracks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call for recommendations
    const fetchRecommendations = async () => {
      setLoading(true);
      
      // Mock data - in real app, this would come from AI API
      const mockRecommendations = [
        {
          id: 1,
          title: 'Midnight Jazz',
          artist: 'Luna Collective',
          album: 'After Hours',
          duration: '3:24',
          mood: 'chill',
          image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
        },
        {
          id: 2,
          title: 'Electric Dreams',
          artist: 'Neon Pulse',
          album: 'Synthwave Stories',
          duration: '4:12',
          mood: 'energetic',
          image: 'https://images.unsplash.com/photo-1571974599782-87624638275e?w=300&h=300&fit=crop',
        },
        {
          id: 3,
          title: 'Ocean Waves',
          artist: 'Ambient Collective',
          album: 'Nature Sounds',
          duration: '5:30',
          mood: 'relaxing',
          image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=300&h=300&fit=crop',
        },
        {
          id: 4,
          title: 'Workout Beast',
          artist: 'Pump Squad',
          album: 'Gym Motivation',
          duration: '3:45',
          mood: 'intense',
          image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
        },
      ];

      const mockRecent = [
        {
          id: 5,
          title: 'Study Focus',
          artist: 'Concentration Zone',
          duration: '2:45',
          timestamp: '2 hours ago',
        },
        {
          id: 6,
          title: 'Morning Coffee',
          artist: 'Café Vibes',
          duration: '3:20',
          timestamp: '5 hours ago',
        },
        {
          id: 7,
          title: 'Night Drive',
          artist: 'Urban Sounds',
          duration: '4:10',
          timestamp: '1 day ago',
        },
      ];

      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setRecommendations(mockRecommendations);
      setRecentTracks(mockRecent);
      setLoading(false);
    };

    fetchRecommendations();
  }, []);

  const getMoodColor = (mood) => {
    switch (mood) {
      case 'chill': return 'bg-blue-500';
      case 'energetic': return 'bg-orange-500';
      case 'relaxing': return 'bg-green-500';
      case 'intense': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  if (loading) {
    return (
      <div className="animate-fade-in">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-textPrimary mb-2">Welcome Back</h1>
          <p className="text-textSecondary">Discovering your perfect soundtrack...</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="card animate-pulse">
              <div className="bg-bg rounded-lg h-48 mb-4"></div>
              <div className="bg-bg rounded h-4 mb-2"></div>
              <div className="bg-bg rounded h-3 w-2/3"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-textPrimary mb-2">Welcome Back</h1>
        <p className="text-textSecondary">
          {hasFeatureAccess('advanced-recommendations') 
            ? 'Here are your personalized AI recommendations'
            : 'Upgrade to unlock personalized AI recommendations'
          }
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="card">
          <div className="flex items-center">
            <div className="bg-primary/20 p-3 rounded-lg mr-4">
              <TrendingUp className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-textPrimary">127</h3>
              <p className="text-textSecondary">Songs Discovered</p>
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center">
            <div className="bg-accent/20 p-3 rounded-lg mr-4">
              <Clock className="w-6 h-6 text-accent" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-textPrimary">8.5h</h3>
              <p className="text-textSecondary">Listening Time</p>
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center">
            <div className="bg-yellow-500/20 p-3 rounded-lg mr-4">
              <Star className="w-6 h-6 text-yellow-500" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-textPrimary">{subscriptionTier === 'maestro' ? 'Maestro' : subscriptionTier === 'groovemaster' ? 'Groove Master' : 'Freeloader'}</h3>
              <p className="text-textSecondary">Current Plan</p>
            </div>
          </div>
        </div>
      </div>

      {/* AI Recommendations */}
      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-textPrimary mb-6">AI Recommendations</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {recommendations.map((track) => (
            <div key={track.id} className="card group hover:bg-surface/80 transition-all cursor-pointer">
              <div className="relative mb-4">
                <img
                  src={track.image}
                  alt={track.title}
                  className="w-full h-48 object-cover rounded-lg"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
                  <Play className="w-12 h-12 text-white" />
                </div>
                <div className={`absolute top-2 right-2 px-2 py-1 rounded-full text-xs font-medium text-white ${getMoodColor(track.mood)}`}>
                  {track.mood}
                </div>
              </div>
              
              <h3 className="font-semibold text-textPrimary mb-1 truncate">{track.title}</h3>
              <p className="text-textSecondary text-sm mb-2 truncate">{track.artist}</p>
              <div className="flex items-center justify-between">
                <span className="text-textSecondary text-xs">{track.duration}</span>
                <div className="flex space-x-2">
                  <button className="text-textSecondary hover:text-accent transition-colors">
                    <Heart className="w-4 h-4" />
                  </button>
                  <button className="text-textSecondary hover:text-textPrimary transition-colors">
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card">
        <h2 className="text-xl font-semibold text-textPrimary mb-4">Recent Activity</h2>
        <div className="space-y-3">
          {recentTracks.map((track) => (
            <div key={track.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-bg/50 transition-colors">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center mr-3">
                  <Play className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium text-textPrimary">{track.title}</h4>
                  <p className="text-textSecondary text-sm">{track.artist}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-textSecondary text-sm">{track.duration}</p>
                <p className="text-textSecondary text-xs">{track.timestamp}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}