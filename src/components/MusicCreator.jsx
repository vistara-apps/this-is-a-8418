import React, { useState, useRef, useCallback } from 'react';
import { Play, Pause, Square, Volume2, Download, Save } from 'lucide-react';
import { useSubscription } from '../context/SubscriptionContext';

export default function MusicCreator() {
  const { hasFeatureAccess } = useSubscription();
  const [isPlaying, setIsPlaying] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [currentPattern, setCurrentPattern] = useState('kick');
  const [tempo, setTempo] = useState(120);
  const [volume, setVolume] = useState(0.7);
  const [patterns, setPatterns] = useState({
    kick: Array(16).fill(false),
    snare: Array(16).fill(false),
    hihat: Array(16).fill(false),
    melody: Array(16).fill(false),
  });
  
  const audioContextRef = useRef(null);
  const intervalRef = useRef(null);
  const [currentStep, setCurrentStep] = useState(0);

  const initAudioContext = useCallback(() => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }
    return audioContextRef.current;
  }, []);

  const playSound = useCallback((type, frequency = 200, duration = 0.1) => {
    const ctx = initAudioContext();
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);
    gainNode.gain.setValueAtTime(volume, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);
    
    switch (type) {
      case 'kick':
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(60, ctx.currentTime);
        break;
      case 'snare':
        oscillator.type = 'square';
        oscillator.frequency.setValueAtTime(200, ctx.currentTime);
        break;
      case 'hihat':
        oscillator.type = 'sawtooth';
        oscillator.frequency.setValueAtTime(8000, ctx.currentTime);
        break;
      case 'melody':
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);
        break;
    }
    
    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + duration);
  }, [volume, initAudioContext]);

  const togglePattern = (instrument, step) => {
    setPatterns(prev => ({
      ...prev,
      [instrument]: prev[instrument].map((active, index) => 
        index === step ? !active : active
      )
    }));
  };

  const playSequence = useCallback(() => {
    const stepDuration = (60 / tempo / 4) * 1000; // Convert BPM to ms per 16th note
    
    intervalRef.current = setInterval(() => {
      setCurrentStep(prev => {
        const nextStep = (prev + 1) % 16;
        
        // Play active patterns for current step
        Object.entries(patterns).forEach(([instrument, pattern]) => {
          if (pattern[prev]) {
            switch (instrument) {
              case 'kick':
                playSound('kick', 60, 0.2);
                break;
              case 'snare':
                playSound('snare', 200, 0.1);
                break;
              case 'hihat':
                playSound('hihat', 8000, 0.05);
                break;
              case 'melody':
                playSound('melody', 440 + (prev * 50), 0.3);
                break;
            }
          }
        });
        
        return nextStep;
      });
    }, stepDuration);
  }, [tempo, patterns, playSound]);

  const handlePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    } else {
      setIsPlaying(true);
      playSequence();
    }
  };

  const handleStop = () => {
    setIsPlaying(false);
    setCurrentStep(0);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
  };

  const clearPattern = () => {
    setPatterns({
      kick: Array(16).fill(false),
      snare: Array(16).fill(false),
      hihat: Array(16).fill(false),
      melody: Array(16).fill(false),
    });
  };

  const getInstrumentColor = (instrument) => {
    switch (instrument) {
      case 'kick': return 'bg-red-500';
      case 'snare': return 'bg-blue-500';
      case 'hihat': return 'bg-yellow-500';
      case 'melody': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  if (!hasFeatureAccess('music-creation')) {
    return (
      <div className="animate-fade-in">
        <div className="text-center py-12">
          <Play className="w-16 h-16 text-primary mx-auto mb-6" />
          <h2 className="text-2xl font-bold text-textPrimary mb-4">Unlock Music Creation</h2>
          <p className="text-textSecondary mb-6 max-w-md mx-auto">
            Upgrade to Maestro to access our powerful music creation tools.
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
        <h1 className="text-4xl font-bold text-textPrimary mb-2">Music Creator</h1>
        <p className="text-textSecondary">Create beats and melodies with our simple sequencer</p>
      </div>

      <div className="space-y-6">
        {/* Transport Controls */}
        <div className="card">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center space-x-4">
              <button
                onClick={handlePlay}
                className={`btn ${isPlaying ? 'btn-secondary' : 'btn-primary'} flex items-center`}
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-5 h-5 mr-2" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="w-5 h-5 mr-2" />
                    Play
                  </>
                )}
              </button>
              
              <button onClick={handleStop} className="btn btn-outline flex items-center">
                <Square className="w-5 h-5 mr-2" />
                Stop
              </button>
              
              <button onClick={clearPattern} className="btn btn-outline">
                Clear
              </button>
            </div>

            <div className="flex items-center space-x-6">
              {/* Tempo Control */}
              <div className="flex items-center space-x-2">
                <label className="text-textSecondary text-sm">BPM:</label>
                <input
                  type="range"
                  min="60"
                  max="180"
                  value={tempo}
                  onChange={(e) => setTempo(parseInt(e.target.value))}
                  className="w-20"
                />
                <span className="text-textPrimary font-medium w-12">{tempo}</span>
              </div>

              {/* Volume Control */}
              <div className="flex items-center space-x-2">
                <Volume2 className="w-4 h-4 text-textSecondary" />
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={volume}
                  onChange={(e) => setVolume(parseFloat(e.target.value))}
                  className="w-20"
                />
              </div>

              {/* Save/Export */}
              <div className="flex space-x-2">
                <button className="btn btn-outline">
                  <Save className="w-4 h-4 mr-2" />
                  Save
                </button>
                <button className="btn btn-outline">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Sequencer */}
        <div className="card">
          <h3 className="text-xl font-semibold text-textPrimary mb-6">Step Sequencer</h3>
          
          {/* Pattern Selection */}
          <div className="flex space-x-2 mb-6">
            {Object.keys(patterns).map((instrument) => (
              <button
                key={instrument}
                onClick={() => setCurrentPattern(instrument)}
                className={`
                  px-4 py-2 rounded-lg font-medium capitalize transition-colors
                  ${currentPattern === instrument 
                    ? 'bg-primary text-white' 
                    : 'bg-surface text-textSecondary hover:text-textPrimary'
                  }
                `}
              >
                {instrument}
              </button>
            ))}
          </div>

          {/* Step Grid */}
          <div className="space-y-4">
            {Object.entries(patterns).map(([instrument, pattern]) => (
              <div key={instrument} className="flex items-center space-x-2">
                <div className="w-16 text-textPrimary font-medium capitalize">
                  {instrument}
                </div>
                <div className="flex space-x-1">
                  {pattern.map((active, index) => (
                    <button
                      key={index}
                      onClick={() => togglePattern(instrument, index)}
                      className={`
                        w-8 h-8 rounded border-2 transition-all
                        ${active 
                          ? `${getInstrumentColor(instrument)} border-white` 
                          : 'bg-bg border-surface hover:border-textSecondary'
                        }
                        ${currentStep === index && isPlaying ? 'ring-2 ring-accent' : ''}
                      `}
                    >
                      {index % 4 === 0 && (
                        <div className="w-1 h-1 bg-textSecondary rounded-full mx-auto" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Presets */}
        <div className="card">
          <h3 className="text-xl font-semibold text-textPrimary mb-4">Presets</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button
              onClick={() => setPatterns({
                kick: [true, false, false, false, true, false, false, false, true, false, false, false, true, false, false, false],
                snare: [false, false, false, false, true, false, false, false, false, false, false, false, true, false, false, false],
                hihat: [true, true, true, true, true, true, true, true, true, true, true, true, true, true, true, true],
                melody: [true, false, false, true, false, false, true, false, false, true, false, false, true, false, false, false],
              })}
              className="btn btn-outline"
            >
              Basic Beat
            </button>
            <button
              onClick={() => setPatterns({
                kick: [true, false, true, false, true, false, true, false, true, false, true, false, true, false, true, false],
                snare: [false, false, true, false, false, false, true, false, false, false, true, false, false, false, true, false],
                hihat: [false, true, false, true, false, true, false, true, false, true, false, true, false, true, false, true],
                melody: [true, false, false, false, true, true, false, false, true, false, false, false, true, true, false, false],
              })}
              className="btn btn-outline"
            >
              Dance
            </button>
            <button
              onClick={() => setPatterns({
                kick: [true, false, false, true, false, false, true, false, false, true, false, false, true, false, false, false],
                snare: [false, false, false, false, true, false, false, true, false, false, false, false, true, false, false, true],
                hihat: [true, false, true, false, true, false, true, false, true, false, true, false, true, false, true, false],
                melody: [true, true, false, true, false, true, false, false, true, true, false, true, false, true, false, false],
              })}
              className="btn btn-outline"
            >
              Funk
            </button>
            <button onClick={clearPattern} className="btn btn-outline">
              Clear All
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}