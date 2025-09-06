import React, { useState, useEffect } from 'react';
import { IntroScene } from './components/Intro/IntroScene';
import { AuthScreen } from './components/Auth/AuthScreen';
import { Header } from './components/Layout/Header';
import { Sidebar } from './components/Layout/Sidebar';
import { MedicationManager } from './components/Medications/MedicationManager';
import { HealthDashboard } from './components/HealthTracking/HealthDashboard';
import { WellnessHub } from './components/Wellness/WellnessHub';
import { EmergencyHub } from './components/Emergency/EmergencyHub';
import { SettingsPanel } from './components/Settings/SettingsPanel';
import { AppointmentsManager } from './components/Appointments/AppointmentsManager';
import { ResourcesHub } from './components/Resources/ResourcesHub';
import { useTheme } from './hooks/useTheme';
import { useLocalStorage } from './hooks/useLocalStorage';
import { mockConditions, mockHealthMetrics } from './data/mockData';
import { Medication, HealthMetric, User, Settings, Appointment } from './types';

function App() {
  const { theme, setTheme } = useTheme();
  
  // Force show intro first - clear localStorage for testing
  const [showIntro, setShowIntro] = useState(() => {
    // Always show intro first unless explicitly completed
    const completed = localStorage.getItem('vitatrack_intro_completed');
    console.log('Intro completed status:', completed);
    return completed !== 'true';
  });
  
  const [showAuth, setShowAuth] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  // User data
  const [user, setUser] = useLocalStorage<User | null>('vitatrack_user', null);

  // Data management
  const [medications, setMedications] = useLocalStorage<Medication[]>('vitatrack_medications', []);
  const [healthMetrics, setHealthMetrics] = useLocalStorage<HealthMetric[]>('vitatrack_health_metrics', []);
  const [appointments, setAppointments] = useLocalStorage<Appointment[]>('vitatrack_appointments', []);
  
  const [habits, setHabits] = useLocalStorage('vitatrack_habits', [
    {
      id: '1',
      title: 'Stretch for 5 minutes',
      description: 'Light stretching to improve flexibility',
      icon: 'Activity',
      completed: false,
      streak: 3,
      category: 'exercise'
    },
    {
      id: '2',
      title: 'Avoid sugar tonight',
      description: 'Skip dessert and sugary drinks',
      icon: 'Target',
      completed: false,
      streak: 0,
      category: 'nutrition'
    },
    {
      id: '3',
      title: 'Take evening walk',
      description: '15-minute walk after dinner',
      icon: 'Activity',
      completed: true,
      streak: 5,
      category: 'exercise'
    }
  ]);

  const [emergencyContacts, setEmergencyContacts] = useLocalStorage('vitatrack_emergency_contacts', [
    {
      id: '1',
      name: 'Sarah Johnson',
      relationship: 'Spouse',
      phone: '+1-555-0123',
      isPrimary: true
    },
    {
      id: '2',
      name: 'Dr. Michael Chen',
      relationship: 'Primary Care Doctor',
      phone: '+1-555-0456',
      isPrimary: false
    }
  ]);

  const [medicalInfo, setMedicalInfo] = useLocalStorage('vitatrack_medical_info', {
    conditions: ['Type 2 Diabetes', 'Hypertension'],
    medications: ['Metformin 500mg', 'Lisinopril 10mg'],
    allergies: ['Penicillin', 'Shellfish'],
    bloodType: 'A+',
    emergencyNotes: 'Patient has diabetes and hypertension. Check blood sugar if unconscious.'
  });

  const [settings, setSettings] = useLocalStorage<Settings>('vitatrack_settings', {
    notifications: {
      medication: true,
      hydration: true,
      wellness: true,
      habits: true,
      doNotDisturb: false,
      sound: true,
      vibration: true
    },
    privacy: {
      biometricLock: false,
      autoLockTimeout: 5,
      stealthMode: false,
      emergencyCardVisible: true
    },
    sync: {
      googleFit: false,
      appleHealth: false,
      fitbit: false,
      cloudBackup: true
    },
    theme: {
      mode: 'dark',
      animatedBackground: true,
      soundEffects: true,
      haptics: true
    },
    accessibility: {
      textSize: 'medium',
      textColor: 'white',
      highContrast: false
    }
  });

  // Check authentication state on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('vitatrack_user');
    const introCompleted = localStorage.getItem('vitatrack_intro_completed');
    
    console.log('App mounted - Auth check:', { 
      storedUser: !!storedUser, 
      introCompleted: !!introCompleted,
      showIntro,
      showAuth,
      isAuthenticated 
    });
    
    // Only check auth if intro is completed
    if (introCompleted === 'true') {
      if (storedUser) {
        setUser(JSON.parse(storedUser));
        setIsAuthenticated(true);
        setShowAuth(false);
        setShowIntro(false);
      } else {
        setShowAuth(true);
        setShowIntro(false);
        setIsAuthenticated(false);
      }
    }
  }, []);

  // Request notification permission on app start
  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);

  const handleIntroComplete = () => {
    console.log('Intro completed - transitioning to auth');
    localStorage.setItem('vitatrack_intro_completed', 'true');
    setShowIntro(false);
    setShowAuth(true);
  };

  const handleAuthComplete = (userData: any) => {
    console.log('Auth completed with data:', userData);
    const newUser: User = {
      id: userData.id || Date.now().toString(),
      name: userData.name || userData.email?.split('@')[0] || 'User',
      email: userData.email || '',
      avatar: userData.avatar || null,
      conditions: [],
      preferences: {
        theme: 'dark',
        notifications: true,
        reminderSound: true,
        language: 'en'
      }
    };
    
    setUser(newUser);
    localStorage.setItem('vitatrack_user', JSON.stringify(newUser));
    setShowAuth(false);
    setIsAuthenticated(true);
    
    // Show success message
    showNotification('Welcome to VitaTrack!', 'Your health journey starts now.');
  };

  const handleLogout = () => {
    // Clear all user data
    localStorage.removeItem('vitatrack_user');
    localStorage.removeItem('vitatrack_auth_token');
    localStorage.removeItem('vitatrack_auth_provider');
    
    // Reset state
    setUser(null);
    setIsAuthenticated(false);
    setShowAuth(true);
    setActiveTab('dashboard');
    
    showNotification('Logged Out', 'You have been successfully logged out.');
  };

  const handleAddMedication = (medication: Omit<Medication, 'id'>) => {
    const newMedication = {
      ...medication,
      id: Date.now().toString(),
    };
    setMedications(prev => [...prev, newMedication]);
    
    // Schedule notifications for this medication
    scheduleNotifications(newMedication);
    showNotification('Medication Added', `${newMedication.name} has been added to your schedule.`);
  };

  const handleEditMedication = (id: string, updates: Partial<Medication>) => {
    setMedications(prev => prev.map(med => 
      med.id === id ? { ...med, ...updates } : med
    ));
    showNotification('Medication Updated', 'Your medication has been updated successfully.');
  };

  const handleDeleteMedication = (id: string) => {
    const medication = medications.find(med => med.id === id);
    setMedications(prev => prev.filter(med => med.id !== id));
    cancelNotifications(id);
    showNotification('Medication Removed', `${medication?.name || 'Medication'} has been removed.`);
  };

  const handleMarkMedicationTaken = (id: string) => {
    const medication = medications.find(med => med.id === id);
    if (medication) {
      // Log medication taken
      const log = {
        id: Date.now().toString(),
        medicationId: id,
        timestamp: new Date(),
        status: 'taken' as const,
        notes: ''
      };
      
      // Store in medication logs
      const logs = JSON.parse(localStorage.getItem('vitatrack_medication_logs') || '[]');
      logs.push(log);
      localStorage.setItem('vitatrack_medication_logs', JSON.stringify(logs));
      
      // Show success animation
      showMedicationTakenAnimation(medication);
      showNotification('Medication Taken', `${medication.name} marked as taken.`);
    }
  };

  const handleAddHealthMetric = (metric: Omit<HealthMetric, 'id' | 'timestamp'>) => {
    const newMetric = {
      ...metric,
      id: Date.now().toString(),
      timestamp: new Date(),
    };
    setHealthMetrics(prev => [newMetric, ...prev]);
    showNotification('Health Data Logged', 'Your health metric has been recorded.');
  };

  const handleToggleHabit = (id: string) => {
    setHabits(prev => prev.map(habit => 
      habit.id === id 
        ? { 
            ...habit, 
            completed: !habit.completed,
            streak: !habit.completed ? habit.streak + 1 : Math.max(0, habit.streak - 1)
          }
        : habit
    ));
    
    const habit = habits.find(h => h.id === id);
    if (habit) {
      showNotification(
        habit.completed ? 'Habit Unchecked' : 'Great Job!', 
        habit.completed ? `${habit.title} unmarked` : `${habit.title} completed!`
      );
    }
  };

  const handleAddHabit = (habit: any) => {
    const newHabit = {
      ...habit,
      id: Date.now().toString(),
      completed: false,
      streak: 0,
    };
    setHabits(prev => [...prev, newHabit]);
    showNotification('Habit Added', `${newHabit.title} added to your routine.`);
  };

  const handleAddAppointment = (appointment: Omit<Appointment, 'id'>) => {
    const newAppointment = {
      ...appointment,
      id: Date.now().toString(),
    };
    setAppointments(prev => [...prev, newAppointment]);
    showNotification('Appointment Scheduled', `Appointment with ${newAppointment.doctorName} has been scheduled.`);
  };

  const handleDeleteAppointment = (id: string) => {
    const appointment = appointments.find(apt => apt.id === id);
    setAppointments(prev => prev.filter(apt => apt.id !== id));
    showNotification('Appointment Cancelled', `Appointment with ${appointment?.doctorName || 'doctor'} has been cancelled.`);
  };

  const scheduleNotifications = (medication: Medication) => {
    if ('Notification' in window && settings.notifications.medication) {
      medication.times.forEach(time => {
        const [hours, minutes] = time.split(':').map(Number);
        const now = new Date();
        const notificationTime = new Date();
        notificationTime.setHours(hours, minutes, 0, 0);
        
        if (notificationTime <= now) {
          notificationTime.setDate(notificationTime.getDate() + 1);
        }
        
        const timeUntilNotification = notificationTime.getTime() - now.getTime();
        
        setTimeout(() => {
          if (Notification.permission === 'granted') {
            new Notification(`Time to take ${medication.name}`, {
              body: `${medication.dosage} - ${medication.instructions || 'Take as prescribed'}`,
              icon: '/pill-icon.png',
              badge: '/badge-icon.png',
              tag: `medication-${medication.id}-${time}`,
              requireInteraction: true
            });
          }
        }, timeUntilNotification);
      });
    }
  };

  const cancelNotifications = (medicationId: string) => {
    console.log(`Cancelled notifications for medication ${medicationId}`);
  };

  const showNotification = (title: string, body: string) => {
    if ('Notification' in window && Notification.permission === 'granted' && settings.notifications.medication) {
      new Notification(title, {
        body,
        icon: '/pill-icon.png',
        badge: '/badge-icon.png'
      });
    }
  };

  const showMedicationTakenAnimation = (medication: Medication) => {
    const animationElement = document.createElement('div');
    animationElement.className = 'fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 pointer-events-none';
    animationElement.innerHTML = `
      <div class="bg-green-500/20 backdrop-blur-xl rounded-2xl p-6 border border-green-400/30 animate-scale-in">
        <div class="text-center">
          <div class="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
            <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
            </svg>
          </div>
          <h3 class="text-lg font-semibold text-white mb-2">${medication.name} Taken!</h3>
          <p class="text-white/70">Great job staying on track</p>
        </div>
      </div>
    `;
    
    document.body.appendChild(animationElement);
    
    setTimeout(() => {
      if (document.body.contains(animationElement)) {
        document.body.removeChild(animationElement);
      }
    }, 3000);
  };

  const updateSettings = (newSettings: Partial<Settings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  const updateEmergencyContacts = (contacts: any[]) => {
    setEmergencyContacts(contacts);
  };

  const updateMedicalInfo = (info: any) => {
    setMedicalInfo(info);
  };

  // Debug logging
  console.log('App render state:', { showIntro, showAuth, isAuthenticated });

  // ALWAYS show intro first if not completed
  if (showIntro) {
    console.log('Rendering IntroScene');
    return <IntroScene onComplete={handleIntroComplete} />;
  }

  // Show auth screen if not authenticated
  if (showAuth || !isAuthenticated) {
    console.log('Rendering AuthScreen');
    return <AuthScreen onComplete={handleAuthComplete} />;
  }

  // Main app content
  console.log('Rendering main app');

  const renderContent = () => {
    switch (activeTab) {
      case 'medications':
        return (
          <MedicationManager
            medications={medications}
            onAddMedication={handleAddMedication}
            onEditMedication={handleEditMedication}
            onDeleteMedication={handleDeleteMedication}
            onMarkTaken={handleMarkMedicationTaken}
          />
        );
      case 'metrics':
        return (
          <HealthDashboard
            metrics={healthMetrics}
            onAddMetric={handleAddHealthMetric}
          />
        );
      case 'wellness':
        return (
          <WellnessHub
            habits={habits}
            onToggleHabit={handleToggleHabit}
            onAddHabit={handleAddHabit}
          />
        );
      case 'emergency':
        return (
          <EmergencyHub
            contacts={emergencyContacts}
            medicalInfo={medicalInfo}
            onUpdateContacts={updateEmergencyContacts}
            onUpdateMedicalInfo={updateMedicalInfo}
          />
        );
      case 'appointments':
        return (
          <AppointmentsManager
            appointments={appointments}
            onAddAppointment={handleAddAppointment}
            onDeleteAppointment={handleDeleteAppointment}
          />
        );
      case 'resources':
        return <ResourcesHub userConditions={user?.conditions || []} />;
      default:
        return (
          <div className="text-center py-16">
            <h1 className="text-3xl font-bold text-white mb-4">
              Welcome back, {user?.name || 'User'}!
            </h1>
            <p className="text-white/70 text-lg mb-8">
              Your comprehensive health management companion
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-200 cursor-pointer"
                   onClick={() => setActiveTab('medications')}>
                <h3 className="text-xl font-semibold text-white mb-2">Smart Medications</h3>
                <p className="text-white/70">Never miss a dose with intelligent reminders</p>
                <div className="mt-4 text-2xl font-bold text-green-400">
                  {medications.length} Active
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-200 cursor-pointer"
                   onClick={() => setActiveTab('metrics')}>
                <h3 className="text-xl font-semibold text-white mb-2">Health Tracking</h3>
                <p className="text-white/70">Monitor vitals and track progress</p>
                <div className="mt-4 text-2xl font-bold text-blue-400">
                  {healthMetrics.length} Entries
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-200 cursor-pointer"
                   onClick={() => setActiveTab('wellness')}>
                <h3 className="text-xl font-semibold text-white mb-2">Wellness Hub</h3>
                <p className="text-white/70">Build healthy habits for better outcomes</p>
                <div className="mt-4 text-2xl font-bold text-purple-400">
                  {habits.filter(h => h.completed).length}/{habits.length} Today
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-200 cursor-pointer"
                   onClick={() => setActiveTab('emergency')}>
                <h3 className="text-xl font-semibold text-white mb-2">Emergency Ready</h3>
                <p className="text-white/70">Quick access to emergency services</p>
                <div className="mt-4 text-2xl font-bold text-red-400">
                  {emergencyContacts.length} Contacts
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  // Apply text size and color settings
  const textSizeClass = {
    small: 'text-sm',
    medium: 'text-base',
    large: 'text-lg',
    'extra-large': 'text-xl'
  }[settings.accessibility?.textSize || 'medium'];

  const textColorClass = {
    white: 'text-white',
    blue: 'text-blue-200',
    green: 'text-green-200',
    yellow: 'text-yellow-200'
  }[settings.accessibility?.textColor || 'white'];

  return (
    <div className={`min-h-screen bg-gradient-to-br from-slate-900 via-cyan-900/50 to-blue-900/30 ${textSizeClass} ${textColorClass}`}>
      {/* Medical-themed background elements */}
      {settings.theme.animatedBackground && (
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute opacity-10"
              style={{
                left: `${15 + (i * 12)}%`,
                top: `${20 + (i * 8)}%`,
                animationDelay: `${i * 0.8}s`,
              }}
            >
              <div 
                className="w-16 h-8 bg-gradient-to-r from-cyan-400/30 to-blue-400/30 backdrop-blur-xl rounded-full animate-float border border-white/10"
                style={{
                  transform: `rotate(${-20 + (i * 8)}deg)`,
                  animationDelay: `${i * 0.6}s`
                }}
              />
            </div>
          ))}
          
          {/* Medical icons floating */}
          <div className="absolute top-20 left-20 opacity-20 animate-float">
            <div className="w-16 h-16 bg-white/10 backdrop-blur-xl rounded-2xl flex items-center justify-center border border-white/20">
              <svg className="w-8 h-8 text-cyan-300/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
            </div>
          </div>
          
          <div className="absolute top-40 right-32 opacity-20 animate-float" style={{ animationDelay: '1s' }}>
            <div className="w-20 h-20 bg-white/10 backdrop-blur-xl rounded-2xl flex items-center justify-center border border-white/20">
              <svg className="w-10 h-10 text-blue-300/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
          </div>
        </div>
      )}

      <Header
        userName={user?.name || 'User'}
        onMenuClick={() => setSidebarOpen(true)}
        onNotificationClick={() => console.log('Notifications')}
        onSettingsClick={() => setShowSettings(true)}
      />

      <div className="flex">
        <Sidebar
          activeTab={activeTab}
          onTabChange={setActiveTab}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        <main className="flex-1 lg:ml-72">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {renderContent()}
          </div>
        </main>
      </div>

      {/* Settings Panel */}
      {showSettings && (
        <SettingsPanel
          settings={settings}
          user={user}
          onUpdateSettings={updateSettings}
          onUpdateUser={setUser}
          onClose={() => setShowSettings(false)}
          onLogout={handleLogout}
        />
      )}
    </div>
  );
}

export default App;