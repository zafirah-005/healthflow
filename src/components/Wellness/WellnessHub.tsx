import React, { useState } from 'react';
import { Heart, Droplets, Moon, Activity, Wind, Target, CheckCircle, Clock, Smile, Meh, Frown, Plus } from 'lucide-react';

interface Habit {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  completed: boolean;
  streak: number;
  category: 'exercise' | 'nutrition' | 'hydration' | 'sleep' | 'mindfulness';
}

interface MoodEntry {
  id: string;
  date: string;
  mood: 'happy' | 'neutral' | 'sad';
  energy: number;
  stress: number;
  notes: string;
}

interface WellnessHubProps {
  habits: Habit[];
  onToggleHabit: (id: string) => void;
  onAddHabit: (habit: Omit<Habit, 'id' | 'completed' | 'streak'>) => void;
}

export const WellnessHub: React.FC<WellnessHubProps> = ({ habits, onToggleHabit, onAddHabit }) => {
  const [activeTab, setActiveTab] = useState<'habits' | 'breathing' | 'hydration' | 'mood'>('habits');
  const [breathingActive, setBreathingActive] = useState(false);
  const [breathingPhase, setBreathingPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale');
  const [waterIntake, setWaterIntake] = useState(6);
  
  // Mood tracking state
  const [moodEntries, setMoodEntries] = useState<MoodEntry[]>(() => {
    const stored = localStorage.getItem('vitatrack_mood_entries');
    return stored ? JSON.parse(stored) : [];
  });
  
  const [currentMood, setCurrentMood] = useState<'happy' | 'neutral' | 'sad'>('neutral');
  const [currentEnergy, setCurrentEnergy] = useState(5);
  const [currentStress, setCurrentStress] = useState(5);
  const [moodNotes, setMoodNotes] = useState('');

  const categories = [
    { id: 'exercise', label: 'Exercise', icon: Activity, color: 'from-blue-500 to-cyan-500' },
    { id: 'nutrition', label: 'Nutrition', icon: Target, color: 'from-green-500 to-emerald-500' },
    { id: 'hydration', label: 'Hydration', icon: Droplets, color: 'from-blue-400 to-blue-600' },
    { id: 'sleep', label: 'Sleep', icon: Moon, color: 'from-purple-500 to-indigo-500' },
    { id: 'mindfulness', label: 'Mindfulness', icon: Wind, color: 'from-pink-500 to-rose-500' },
  ];

  const startBreathingExercise = () => {
    setBreathingActive(true);
    let phase: 'inhale' | 'hold' | 'exhale' = 'inhale';
    let count = 0;

    const breathingCycle = () => {
      const phases = ['inhale', 'hold', 'exhale'] as const;
      const durations = [4000, 2000, 4000]; // 4s inhale, 2s hold, 4s exhale
      
      setBreathingPhase(phases[count % 3]);
      
      setTimeout(() => {
        count++;
        if (count < 18) { // 6 full cycles
          breathingCycle();
        } else {
          setBreathingActive(false);
          setBreathingPhase('inhale');
        }
      }, durations[count % 3]);
    };

    breathingCycle();
  };

  const saveMoodEntry = () => {
    const newEntry: MoodEntry = {
      id: Date.now().toString(),
      date: new Date().toISOString().split('T')[0],
      mood: currentMood,
      energy: currentEnergy,
      stress: currentStress,
      notes: moodNotes
    };

    const updatedEntries = [newEntry, ...moodEntries.filter(entry => entry.date !== newEntry.date)];
    setMoodEntries(updatedEntries);
    localStorage.setItem('vitatrack_mood_entries', JSON.stringify(updatedEntries));
    
    // Reset form
    setCurrentMood('neutral');
    setCurrentEnergy(5);
    setCurrentStress(5);
    setMoodNotes('');
    
    // Show success message
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('Mood Logged', {
        body: 'Your mood has been recorded successfully.',
        icon: '/mood-icon.png'
      });
    }
  };

  const getMoodIcon = (mood: string) => {
    switch (mood) {
      case 'happy': return Smile;
      case 'sad': return Frown;
      default: return Meh;
    }
  };

  const getMoodColor = (mood: string) => {
    switch (mood) {
      case 'happy': return 'text-green-400 bg-green-500/20';
      case 'sad': return 'text-red-400 bg-red-500/20';
      default: return 'text-yellow-400 bg-yellow-500/20';
    }
  };

  const renderHabits = () => (
    <div className="space-y-6">
      {/* Daily Goals Progress */}
      <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
        <h3 className="text-xl font-semibold text-white mb-4">Today's Progress</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {categories.map(category => {
            const Icon = category.icon;
            const categoryHabits = habits.filter(h => h.category === category.id);
            const completedCount = categoryHabits.filter(h => h.completed).length;
            const totalCount = categoryHabits.length;
            const progress = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

            return (
              <div key={category.id} className="text-center">
                <div className={`w-16 h-16 bg-gradient-to-r ${category.color} rounded-2xl flex items-center justify-center mx-auto mb-2 shadow-lg`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2 mb-1">
                  <div 
                    className={`h-2 bg-gradient-to-r ${category.color} rounded-full transition-all duration-500`}
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="text-xs text-white/70">{completedCount}/{totalCount}</p>
                <p className="text-sm text-white font-medium">{category.label}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Habits List */}
      <div className="grid gap-4">
        {habits.map(habit => {
          const Icon = habit.icon;
          return (
            <div key={habit.id} className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    habit.completed ? 'bg-green-500/30' : 'bg-white/20'
                  }`}>
                    <Icon className={`w-6 h-6 ${habit.completed ? 'text-green-400' : 'text-white/70'}`} />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-white">{habit.title}</h4>
                    <p className="text-white/70">{habit.description}</p>
                    {habit.streak > 0 && (
                      <div className="flex items-center space-x-1 mt-1">
                        <span className="text-orange-400 text-sm">🔥</span>
                        <span className="text-orange-400 text-sm font-medium">{habit.streak} day streak</span>
                      </div>
                    )}
                  </div>
                </div>
                <button
                  onClick={() => onToggleHabit(habit.id)}
                  className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-200 ${
                    habit.completed
                      ? 'bg-green-500 hover:bg-green-600 text-white'
                      : 'bg-white/20 hover:bg-white/30 text-white/70'
                  }`}
                >
                  <CheckCircle className="w-6 h-6" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Smart Suggestions */}
      <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-xl rounded-2xl p-6 border border-purple-400/30">
        <h3 className="text-xl font-semibold text-white mb-4">Smart Suggestions</h3>
        <div className="space-y-3">
          <div className="flex items-center space-x-3 p-3 bg-white/10 rounded-xl">
            <Target className="w-5 h-5 text-green-400" />
            <div>
              <p className="text-white font-medium">Replace rice with quinoa tomorrow</p>
              <p className="text-white/60 text-sm">You had rice today - try a healthier alternative</p>
            </div>
          </div>
          <div className="flex items-center space-x-3 p-3 bg-white/10 rounded-xl">
            <Activity className="w-5 h-5 text-blue-400" />
            <div>
              <p className="text-white font-medium">Take a 10-minute walk after dinner</p>
              <p className="text-white/60 text-sm">Help regulate blood sugar levels</p>
            </div>
          </div>
          <div className="flex items-center space-x-3 p-3 bg-white/10 rounded-xl">
            <Moon className="w-5 h-5 text-purple-400" />
            <div>
              <p className="text-white font-medium">Wind down 30 minutes earlier tonight</p>
              <p className="text-white/60 text-sm">Your sleep quality affects medication effectiveness</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderBreathing = () => (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-white mb-2">Breathing Exercise</h2>
        <p className="text-white/70">Reduce stress and lower blood pressure naturally</p>
      </div>

      <div className="flex justify-center">
        <div className="relative w-80 h-80">
          {/* Breathing Circle */}
          <div 
            className={`absolute inset-0 rounded-full bg-gradient-to-r from-blue-400/30 via-purple-400/30 to-pink-400/30 backdrop-blur-xl border border-white/20 transition-all duration-1000 ${
              breathingActive 
                ? breathingPhase === 'inhale' 
                  ? 'scale-110' 
                  : breathingPhase === 'hold' 
                    ? 'scale-110' 
                    : 'scale-90'
                : 'scale-100'
            }`}
          >
            <div className="absolute inset-4 rounded-full bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 backdrop-blur-lg" />
            <div className="absolute inset-8 rounded-full bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-pink-600/20 backdrop-blur-lg" />
          </div>

          {/* Center Content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            {breathingActive ? (
              <div>
                <p className="text-3xl font-bold text-white capitalize mb-2">{breathingPhase}</p>
                <p className="text-white/70">
                  {breathingPhase === 'inhale' ? 'Breathe in slowly...' : 
                   breathingPhase === 'hold' ? 'Hold your breath...' : 
                   'Breathe out slowly...'}
                </p>
              </div>
            ) : (
              <div>
                <Wind className="w-16 h-16 text-white/70 mx-auto mb-4" />
                <p className="text-xl font-semibold text-white mb-2">Ready to begin?</p>
                <p className="text-white/70">4-2-4 breathing pattern</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="text-center">
        <button
          onClick={startBreathingExercise}
          disabled={breathingActive}
          className={`px-8 py-4 rounded-xl font-medium transition-all duration-200 ${
            breathingActive
              ? 'bg-white/10 text-white/50 cursor-not-allowed'
              : 'bg-gradient-to-r from-blue-500 via-purple-600 to-pink-600 hover:from-blue-600 hover:via-purple-700 hover:to-pink-700 text-white hover:scale-105 shadow-lg'
          }`}
        >
          {breathingActive ? 'Exercise in Progress...' : 'Start Breathing Exercise'}
        </button>
      </div>
    </div>
  );

  const renderHydration = () => (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-white mb-2">Hydration Tracker</h2>
        <p className="text-white/70">Stay hydrated for optimal health and medication effectiveness</p>
      </div>

      <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-8 border border-white/20 text-center">
        <div className="mb-6">
          <div className="w-32 h-32 mx-auto relative">
            {/* Water Glass Visualization */}
            <div className="absolute inset-0 bg-gradient-to-t from-blue-500/30 to-transparent rounded-b-3xl border-2 border-blue-400/50">
              <div 
                className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-blue-400 to-blue-300 rounded-b-3xl transition-all duration-500"
                style={{ height: `${(waterIntake / 8) * 100}%` }}
              >
                <div className="absolute top-0 left-0 right-0 h-2 bg-blue-200/50 animate-pulse" />
              </div>
            </div>
            <Droplets className="absolute top-2 left-1/2 transform -translate-x-1/2 w-8 h-8 text-blue-300" />
          </div>
        </div>

        <div className="mb-6">
          <p className="text-4xl font-bold text-white mb-2">{waterIntake}/8</p>
          <p className="text-white/70">Glasses of water today</p>
        </div>

        <div className="flex justify-center space-x-4">
          <button
            onClick={() => setWaterIntake(Math.max(0, waterIntake - 1))}
            className="w-12 h-12 bg-red-500/30 hover:bg-red-500/50 text-red-400 rounded-xl flex items-center justify-center transition-colors"
          >
            -
          </button>
          <button
            onClick={() => setWaterIntake(Math.min(12, waterIntake + 1))}
            className="w-12 h-12 bg-blue-500/30 hover:bg-blue-500/50 text-blue-400 rounded-xl flex items-center justify-center transition-colors"
          >
            +
          </button>
        </div>

        {waterIntake >= 8 && (
          <div className="mt-4 p-3 bg-green-500/20 rounded-xl border border-green-400/30">
            <p className="text-green-400 font-medium">🎉 Great job! You've reached your daily goal!</p>
          </div>
        )}
      </div>
    </div>
  );

  const renderMoodTracker = () => (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-white mb-2">Mood Tracker</h2>
        <p className="text-white/70">Track your daily mood and emotional well-being</p>
      </div>

      {/* Today's Mood Entry */}
      <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
        <h3 className="text-xl font-semibold text-white mb-4">How are you feeling today?</h3>
        
        {/* Mood Selection */}
        <div className="mb-6">
          <label className="block text-white/80 text-sm font-medium mb-3">Mood</label>
          <div className="flex justify-center space-x-4">
            {[
              { value: 'happy', icon: Smile, label: 'Happy', color: 'text-green-400' },
              { value: 'neutral', icon: Meh, label: 'Neutral', color: 'text-yellow-400' },
              { value: 'sad', icon: Frown, label: 'Sad', color: 'text-red-400' }
            ].map(mood => {
              const Icon = mood.icon;
              return (
                <button
                  key={mood.value}
                  onClick={() => setCurrentMood(mood.value as any)}
                  className={`flex flex-col items-center space-y-2 p-4 rounded-xl transition-all ${
                    currentMood === mood.value
                      ? 'bg-white/20 border-2 border-white/40'
                      : 'bg-white/10 border-2 border-transparent hover:bg-white/15'
                  }`}
                >
                  <Icon className={`w-8 h-8 ${mood.color}`} />
                  <span className="text-white text-sm">{mood.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Energy Level */}
        <div className="mb-6">
          <label className="block text-white/80 text-sm font-medium mb-3">Energy Level: {currentEnergy}/10</label>
          <input
            type="range"
            min="1"
            max="10"
            value={currentEnergy}
            onChange={(e) => setCurrentEnergy(parseInt(e.target.value))}
            className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer slider"
          />
          <div className="flex justify-between text-xs text-white/60 mt-1">
            <span>Low</span>
            <span>High</span>
          </div>
        </div>

        {/* Stress Level */}
        <div className="mb-6">
          <label className="block text-white/80 text-sm font-medium mb-3">Stress Level: {currentStress}/10</label>
          <input
            type="range"
            min="1"
            max="10"
            value={currentStress}
            onChange={(e) => setCurrentStress(parseInt(e.target.value))}
            className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer slider"
          />
          <div className="flex justify-between text-xs text-white/60 mt-1">
            <span>Low</span>
            <span>High</span>
          </div>
        </div>

        {/* Notes */}
        <div className="mb-6">
          <label className="block text-white/80 text-sm font-medium mb-2">Notes (Optional)</label>
          <textarea
            value={moodNotes}
            onChange={(e) => setMoodNotes(e.target.value)}
            className="w-full bg-white/10 border border-white/20 rounded-xl py-3 px-4 text-white placeholder-white/60 focus:outline-none focus:border-cyan-400/50 h-20 resize-none"
            placeholder="How was your day? Any specific thoughts or feelings?"
          />
        </div>

        <button
          onClick={saveMoodEntry}
          className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-medium py-3 px-6 rounded-xl transition-all duration-200"
        >
          Save Mood Entry
        </button>
      </div>

      {/* Mood History */}
      <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
        <h3 className="text-xl font-semibold text-white mb-4">Recent Mood History</h3>
        
        {moodEntries.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-white/60">No mood entries yet. Start tracking your mood today!</p>
          </div>
        ) : (
          <div className="space-y-3">
            {moodEntries.slice(0, 7).map(entry => {
              const MoodIcon = getMoodIcon(entry.mood);
              return (
                <div key={entry.id} className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${getMoodColor(entry.mood)}`}>
                      <MoodIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-white font-medium">{new Date(entry.date).toLocaleDateString()}</p>
                      <p className="text-white/60 text-sm">Energy: {entry.energy}/10 • Stress: {entry.stress}/10</p>
                      {entry.notes && (
                        <p className="text-white/70 text-sm mt-1 italic">"{entry.notes}"</p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-white mb-2">Wellness Hub</h1>
        <p className="text-white/70">Build healthy habits for better health outcomes</p>
      </div>

      {/* Tabs */}
      <div className="flex justify-center space-x-2 overflow-x-auto">
        {[
          { id: 'habits', label: 'Daily Habits', icon: Target },
          { id: 'breathing', label: 'Breathing', icon: Wind },
          { id: 'hydration', label: 'Hydration', icon: Droplets },
          { id: 'mood', label: 'Mood Tracker', icon: Heart },
        ].map(tab => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                  : 'bg-white/10 text-white/70 hover:bg-white/20'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Content */}
      {activeTab === 'habits' && renderHabits()}
      {activeTab === 'breathing' && renderBreathing()}
      {activeTab === 'hydration' && renderHydration()}
      {activeTab === 'mood' && renderMoodTracker()}
    </div>
  );
};