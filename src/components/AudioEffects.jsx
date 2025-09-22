import React, { useState, useRef, useCallback } from 'react';
import { Upload, Play, Pause, Download, Sliders, RotateCcw } from 'lucide-react';
import { useSubscription } from '../context/SubscriptionContext';

export default function AudioEffects() {
  const { hasFeatureAccess } = useSubscription();
  const [audioFile, setAudioFile] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [effects, setEffects] = useState({
    reverb: 0,
    delay: 0,
    distortion: 0,
    filter: 50,
    volume: 100,
  });
  
  const audioRef = useRef(null);
  const audioContextRef = useRef(null);
  const sourceRef = useRef(null);
  const gainNodeRef = useRef(null);
  const filterNodeRef = useRef(null);

  const initAudioContext = useCallback(() => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }
    return audioContextRef.current;
  }, []);

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file && file.type.startsWith('audio/')) {
      setAudioFile(file);
      const url = URL.createObjectURL(file);
      if (audioRef.current) {
        audioRef.current.src = url;
      }
    }
  };

  const handlePlay = async () => {
    if (!audioFile || !audioRef.current) return;

    const ctx = initAudioContext();
    
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      // Create audio graph
      if (!sourceRef.current) {
        sourceRef.current = ctx.createMediaElementSource(audioRef.current);
        gainNodeRef.current = ctx.createGain();
        filterNodeRef.current = ctx.createBiquadFilter();
        
        // Connect nodes
        sourceRef.current.connect(filterNodeRef.current);
        filterNodeRef.current.connect(gainNodeRef.current);
        gainNodeRef.current.connect(ctx.destination);
      }

      // Apply current effects
      applyEffects();
      
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const applyEffects = useCallback(() => {
    if (!gainNodeRef.current || !filterNodeRef.current) return;

    // Volume
    gainNodeRef.current.gain.value = effects.volume / 100;

    // Filter (simple low-pass)
    filterNodeRef.current.type = 'lowpass';
    filterNodeRef.current.frequency.value = 20 + (effects.filter / 100) * 20000;

    // Note: For demonstration purposes, we're showing basic effects
    // In a real app, you'd implement more sophisticated effects like reverb and delay
  }, [effects]);

  const handleEffectChange = (effectName, value) => {
    setEffects(prev => ({
      ...prev,
      [effectName]: value
    }));

    // Apply effects in real-time if playing
    if (isPlaying) {
      applyEffects();
    }
  };

  const resetEffects = () => {
    setEffects({
      reverb: 0,
      delay: 0,
      distortion: 0,
      filter: 50,
      volume: 100,
    });
  };

  const exportAudio = () => {
    // In a real app, this would export the processed audio
    alert('Export functionality would be implemented here');
  };

  if (!hasFeatureAccess('audio-effects')) {
    return (
      <div className="animate-fade-in">
        <div className="text-center py-12">
          <Sliders className="w-16 h-16 text-primary mx-auto mb-6" />
          <h2 className="text-2xl font-bold text-textPrimary mb-4">Unlock Audio Effects</h2>
          <p className="text-textSecondary mb-6 max-w-md mx-auto">
            Upgrade to Maestro to access our powerful audio effects and processing tools.
          </p>
          <button className="btn btn-primary">
            Upgrade to Maestro
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-textPrimary mb-2">Audio Effects</h1>
        <p className="text-textSecondary">Transform your audio with professional effects</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* File Upload & Controls */}
        <div className="space-y-6">
          {/* Upload Section */}
          <div className="card">
            <h3 className="text-xl font-semibold text-textPrimary mb-4">Upload Audio</h3>
            
            {!audioFile ? (
              <div className="border-2 border-dashed border-surface rounded-lg p-8 text-center">
                <Upload className="w-12 h-12 text-textSecondary mx-auto mb-4" />
                <p className="text-textSecondary mb-4">Drag & drop an audio file or click to browse</p>
                <input
                  type="file"
                  accept="audio/*"
                  onChange={handleFileUpload}
                  className="hidden"
                  id="audio-upload"
                />
                <label htmlFor="audio-upload" className="btn btn-primary cursor-pointer">
                  Choose File
                </label>
              </div>
            ) : (
              <div className="bg-bg rounded-lg p-4">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="font-medium text-textPrimary">{audioFile.name}</h4>
                    <p className="text-textSecondary text-sm">
                      {(audioFile.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setAudioFile(null);
                      setIsPlaying(false);
                      if (audioRef.current) {
                        audioRef.current.src = '';
                      }
                    }}
                    className="text-textSecondary hover:text-red-400"
                  >
                    Remove
                  </button>
                </div>
                
                <div className="flex items-center space-x-4">
                  <button onClick={handlePlay} className="btn btn-primary">
                    {isPlaying ? (
                      <>
                        <Pause className="w-4 h-4 mr-2" />
                        Pause
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 mr-2" />
                        Play
                      </>
                    )}
                  </button>
                  
                  <button onClick={exportAudio} className="btn btn-outline">
                    <Download className="w-4 h-4 mr-2" />
                    Export
                  </button>
                  
                  <button onClick={resetEffects} className="btn btn-outline">
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Reset
                  </button>
                </div>
              </div>
            )}
            
            <audio ref={audioRef} onEnded={() => setIsPlaying(false)} />
          </div>

          {/* Presets */}
          <div className="card">
            <h3 className="text-xl font-semibold text-textPrimary mb-4">Effect Presets</h3>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setEffects({
                  reverb: 30,
                  delay: 20,
                  distortion: 0,
                  filter: 70,
                  volume: 100,
                })}
                className="btn btn-outline"
              >
                Spacious
              </button>
              <button
                onClick={() => setEffects({
                  reverb: 10,
                  delay: 40,
                  distortion: 0,
                  filter: 60,
                  volume: 100,
                })}
                className="btn btn-outline"
              >
                Echo
              </button>
              <button
                onClick={() => setEffects({
                  reverb: 0,
                  delay: 0,
                  distortion: 40,
                  filter: 30,
                  volume: 100,
                })}
                className="btn btn-outline"
              >
                Gritty
              </button>
              <button
                onClick={() => setEffects({
                  reverb: 50,
                  delay: 30,
                  distortion: 10,
                  filter: 80,
                  volume: 100,
                })}
                className="btn btn-outline"
              >
                Dreamy
              </button>
            </div>
          </div>
        </div>

        {/* Effects Controls */}
        <div className="card">
          <h3 className="text-xl font-semibold text-textPrimary mb-6">Effects Controls</h3>
          
          <div className="space-y-6">
            {/* Reverb */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-textPrimary font-medium">Reverb</label>
                <span className="text-textSecondary text-sm">{effects.reverb}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={effects.reverb}
                onChange={(e) => handleEffectChange('reverb', parseInt(e.target.value))}
                className="w-full h-2 bg-surface rounded-lg appearance-none cursor-pointer"
              />
            </div>

            {/* Delay */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-textPrimary font-medium">Delay</label>
                <span className="text-textSecondary text-sm">{effects.delay}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={effects.delay}
                onChange={(e) => handleEffectChange('delay', parseInt(e.target.value))}
                className="w-full h-2 bg-surface rounded-lg appearance-none cursor-pointer"
              />
            </div>

            {/* Distortion */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-textPrimary font-medium">Distortion</label>
                <span className="text-textSecondary text-sm">{effects.distortion}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={effects.distortion}
                onChange={(e) => handleEffectChange('distortion', parseInt(e.target.value))}
                className="w-full h-2 bg-surface rounded-lg appearance-none cursor-pointer"
              />
            </div>

            {/* Filter */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-textPrimary font-medium">Low-Pass Filter</label>
                <span className="text-textSecondary text-sm">{effects.filter}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={effects.filter}
                onChange={(e) => handleEffectChange('filter', parseInt(e.target.value))}
                className="w-full h-2 bg-surface rounded-lg appearance-none cursor-pointer"
              />
            </div>

            {/* Volume */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-textPrimary font-medium">Volume</label>
                <span className="text-textSecondary text-sm">{effects.volume}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="150"
                value={effects.volume}
                onChange={(e) => handleEffectChange('volume', parseInt(e.target.value))}
                className="w-full h-2 bg-surface rounded-lg appearance-none cursor-pointer"
              />
            </div>
          </div>

          {/* Visualizer Placeholder */}
          <div className="mt-8 bg-bg rounded-lg p-6">
            <h4 className="text-textPrimary font-medium mb-4">Audio Visualizer</h4>
            <div className="h-32 bg-surface rounded flex items-center justify-center">
              <div className="flex space-x-1">
                {[...Array(20)].map((_, i) => (
                  <div
                    key={i}
                    className="w-2 bg-primary rounded-full transition-all duration-200"
                    style={{
                      height: `${Math.random() * 80 + 20}%`,
                      opacity: isPlaying ? 1 : 0.3,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}