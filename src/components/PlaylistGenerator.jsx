import React, { useState } from 'react';
import { Shuffle, Play, Heart, Download, Sparkles } from 'lucide-react';
import { useSubscription } from '../context/SubscriptionContext';

export default function PlaylistGenerator() {
  const { hasFeatureAccess } = useSubscription();
  const [selectedMood, setSelectedMood] = useState('');
  const [selectedActivity, setSelectedActivity] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('');
  const [generatedPlaylist, setGeneratedPlaylist] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const moods = [
    { id: 'happy', label: 'Happy', color: 'bg-yellow-500' },
    { id: 'chill', label: 'Chill', color: 'bg-blue-500' },
    { id: 'energetic', label: 'Energetic', color: 'bg-orange-500' },
    { id: 'melancholic', label: 'Melancholic', color: 'bg-purple-500' },
    { id: 'romantic', label: 'Romantic', color: 'bg-pink-500' },
    { id: 'focus', label: 'Focus', color: 'bg-green-500' },
  ];

  const activities = [
    { id: 'workout', label: 'Workout' },
    { id: 'study', label: 'Study' },
    { id: 'party', label: 'Party' },
    { id: 'driving', label: 'Driving' },
    { id: 'cooking', label: 'Cooking' },
    { id: 'relaxing', label: 'Relaxing' },
  ];

  const genres = [
    { id: 'pop', label: 'Pop' },
    { id: 'rock', label: 'Rock' },
    { id: 'jazz', label: 'Jazz' },
    { id: 'electronic', label: 'Electronic' },
    { id: 'hip-hop', label: 'Hip Hop' },
    { id: 'classical', label: 'Classical' },
  ];

  const generatePlaylist = async () => {
    if (!hasFeatureAccess('ai-playlists')) {
      return;
    }

    setIsGenerating(true);
    
    // Simulate AI playlist generation
    const mockPlaylist = {
      name: `${selectedMood ? selectedMood.charAt(0).toUpperCase() + selectedMood.slice(1) : 'Custom'} ${selectedActivity ? selectedActivity.charAt(0).toUpperCase() + selectedActivity.slice(1) : 'Mix'}`,
      description: `Perfect ${selectedMood || 'mood'} vibes for ${selectedActivity || 'any activity'}`,
      tracks: [
        {
          id: 1,
          title: 'Sunset Melody',
          artist: 'Ocean Waves',
          album: 'Coastal Dreams',
          duration: '3:45',
        },
        {
          id: 2,
          title: 'Electric Nights',
          artist: 'Neon City',
          album: 'Digital Pulse',
          duration: '4:20',
        },
        {
          id: 3,
          title: 'Coffee Shop Jazz',
          artist: 'Smooth Collective',
          album: 'Urban Rhythms',
          duration: '3:12',
        },
        {
          id: 4,
          title: 'Mountain High',
          artist: 'Adventure Sounds',
          album: 'Nature\'s Call',
          duration: '4:55',
        },
        {
          id: 5,
          title: 'Midnight Drive',
          artist: 'Highway Dreams',
          album: 'Late Night Sessions',
          duration: '3:33',
        },
      ],
      totalDuration: '19:45',
      createdAt: new Date().toLocaleString(),
    };

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setGeneratedPlaylist(mockPlaylist);
    setIsGenerating(false);
  };

  const canGenerate = selectedMood || selectedActivity || selectedGenre;

  if (!hasFeatureAccess('ai-playlists')) {
    return (
      <div className="animate-fade-in">
        <div className="text-center py-12">
          <Sparkles className="w-16 h-16 text-primary mx-auto mb-6" />
          <h2 className="text-2xl font-bold text-textPrimary mb-4">Unlock AI Playlist Generation</h2>
          <p className="text-textSecondary mb-6 max-w-md mx-auto">
            Upgrade to Groove Master or Maestro to access our powerful AI playlist generator.
          </p>
          <button className="btn btn-primary">
            Upgrade Now
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-textPrimary mb-2">AI Playlist Generator</h1>
        <p className="text-textSecondary">Create the perfect playlist for any moment</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Generator Controls */}
        <div className="space-y-6">
          {/* Mood Selection */}
          <div className="card">
            <h3 className="text-xl font-semibold text-textPrimary mb-4">Choose Your Mood</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {moods.map((mood) => (
                <button
                  key={mood.id}
                  onClick={() => setSelectedMood(mood.id)}
                  className={`
                    p-3 rounded-lg border-2 transition-all text-center
                    ${selectedMood === mood.id 
                      ? 'border-primary bg-primary/20 text-primary' 
                      : 'border-surface hover:border-textSecondary text-textSecondary'
                    }
                  `}
                >
                  <div className={`w-4 h-4 ${mood.color} rounded-full mx-auto mb-2`} />
                  <span className="text-sm font-medium">{mood.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Activity Selection */}
          <div className="card">
            <h3 className="text-xl font-semibold text-textPrimary mb-4">What's the Activity?</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {activities.map((activity) => (
                <button
                  key={activity.id}
                  onClick={() => setSelectedActivity(activity.id)}
                  className={`
                    p-3 rounded-lg border-2 transition-all text-center
                    ${selectedActivity === activity.id 
                      ? 'border-accent bg-accent/20 text-accent' 
                      : 'border-surface hover:border-textSecondary text-textSecondary'
                    }
                  `}
                >
                  <span className="text-sm font-medium">{activity.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Genre Selection */}
          <div className="card">
            <h3 className="text-xl font-semibold text-textPrimary mb-4">Preferred Genre</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {genres.map((genre) => (
                <button
                  key={genre.id}
                  onClick={() => setSelectedGenre(genre.id)}
                  className={`
                    p-3 rounded-lg border-2 transition-all text-center
                    ${selectedGenre === genre.id 
                      ? 'border-yellow-500 bg-yellow-500/20 text-yellow-500' 
                      : 'border-surface hover:border-textSecondary text-textSecondary'
                    }
                  `}
                >
                  <span className="text-sm font-medium">{genre.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Generate Button */}
          <button
            onClick={generatePlaylist}
            disabled={!canGenerate || isGenerating}
            className={`
              w-full btn btn-primary py-4 text-lg
              ${!canGenerate || isGenerating ? 'opacity-50 cursor-not-allowed' : ''}
            `}
          >
            {isGenerating ? (
              <div className="flex items-center justify-center">
                <Sparkles className="w-5 h-5 mr-2 animate-spin" />
                Generating Your Playlist...
              </div>
            ) : (
              <div className="flex items-center justify-center">
                <Shuffle className="w-5 h-5 mr-2" />
                Generate Playlist
              </div>
            )}
          </button>
        </div>

        {/* Generated Playlist */}
        <div className="card">
          {generatedPlaylist ? (
            <div className="animate-slide-up">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-textPrimary">{generatedPlaylist.name}</h3>
                  <p className="text-textSecondary">{generatedPlaylist.description}</p>
                  <p className="text-textSecondary text-sm mt-1">
                    {generatedPlaylist.tracks.length} songs • {generatedPlaylist.totalDuration}
                  </p>
                </div>
                <div className="flex space-x-2">
                  <button className="btn btn-primary">
                    <Play className="w-4 h-4 mr-2" />
                    Play
                  </button>
                  <button className="btn btn-outline">
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                {generatedPlaylist.tracks.map((track, index) => (
                  <div key={track.id} className="flex items-center p-3 rounded-lg hover:bg-bg/50 transition-colors group">
                    <span className="text-textSecondary text-sm w-8">{index + 1}</span>
                    <div className="flex-1 ml-3">
                      <h4 className="font-medium text-textPrimary">{track.title}</h4>
                      <p className="text-textSecondary text-sm">{track.artist} • {track.album}</p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className="text-textSecondary text-sm">{track.duration}</span>
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity flex space-x-1">
                        <button className="text-textSecondary hover:text-accent">
                          <Heart className="w-4 h-4" />
                        </button>
                        <button className="text-textSecondary hover:text-primary">
                          <Play className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <Shuffle className="w-16 h-16 text-textSecondary mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-textPrimary mb-2">No Playlist Yet</h3>
              <p className="text-textSecondary">
                Select your preferences and click generate to create your perfect playlist.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}