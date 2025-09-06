import React, { useState } from 'react';
import { X, User, Bell, Shield, Cloud, Palette, HelpCircle, Info, ChevronRight, LogOut, Type, Eye } from 'lucide-react';
import { Settings, User as UserType } from '../../types';

interface SettingsPanelProps {
  settings: Settings;
  user: UserType | null;
  onUpdateSettings: (settings: Partial<Settings>) => void;
  onUpdateUser: (user: UserType) => void;
  onClose: () => void;
  onLogout: () => void;
}

export const SettingsPanel: React.FC<SettingsPanelProps> = ({
  settings,
  user,
  onUpdateSettings,
  onUpdateUser,
  onClose,
  onLogout
}) => {
  const [activeSection, setActiveSection] = useState('account');
  const [showTutorial, setShowTutorial] = useState(false);
  const [showFAQ, setShowFAQ] = useState(false);

  const sections = [
    { id: 'account', label: 'Account', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'privacy', label: 'Privacy & Security', icon: Shield },
    { id: 'sync', label: 'Data & Sync', icon: Cloud },
    { id: 'theme', label: 'Theme', icon: Palette },
    { id: 'accessibility', label: 'Accessibility', icon: Eye },
    { id: 'help', label: 'Help & Support', icon: HelpCircle },
    { id: 'about', label: 'About', icon: Info },
  ];

  const updateSetting = (section: keyof Settings, key: string, value: any) => {
    onUpdateSettings({
      [section]: {
        ...settings[section],
        [key]: value
      }
    });
  };

  const faqItems = [
    {
      question: "How do I add a new health condition?",
      answer: "Go to your Account settings and check the conditions that apply to you. The app will automatically customize your experience based on your selected conditions."
    },
    {
      question: "Can I sync my data to the cloud?",
      answer: "Yes! Enable Cloud Backup in Data & Sync settings. Your medication schedules, health metrics, and preferences will be securely backed up and synced across your devices."
    },
    {
      question: "What if I miss a medication reminder?",
      answer: "The app will log missed medications and show them in your medication history. You can mark them as taken late or skipped. The app also provides insights on your adherence patterns."
    },
    {
      question: "How do I set up emergency contacts?",
      answer: "Go to the Emergency section from the main menu. You can add multiple contacts and designate one as primary. This contact will be notified in case of emergency."
    },
    {
      question: "Is my health data secure?",
      answer: "Absolutely. All your health data is encrypted both locally and in transit. You can enable biometric lock for additional security, and we never share your personal health information."
    }
  ];

  const tutorialSteps = [
    {
      title: "Adding Medications",
      description: "Tap the '+' button in Medications to add your prescriptions. Include name, dosage, schedule, and optional photo for easy identification."
    },
    {
      title: "Health Dashboard",
      description: "Log your vital signs like blood pressure, glucose levels, and weight. The app creates beautiful charts to track your progress over time."
    },
    {
      title: "Emergency SOS",
      description: "Set up your emergency card with medical conditions, medications, and emergency contacts. Access it quickly during emergencies."
    },
    {
      title: "Wellness Habits",
      description: "Build healthy habits with daily goals. The app tracks your streaks and provides personalized suggestions based on your conditions."
    },
    {
      title: "Settings & Customization",
      description: "Customize notifications, themes, and privacy settings. Enable biometric lock and sync with health apps for a complete experience."
    }
  ];

  const renderAccountSection = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold text-white mb-4">Account Management</h3>
      
      <div className="space-y-4">
        <div>
          <label className="block text-white/80 text-sm font-medium mb-2">Name</label>
          <input
            type="text"
            value={user?.name || ''}
            onChange={(e) => user && onUpdateUser({ ...user, name: e.target.value })}
            className="w-full bg-white/10 border border-white/20 rounded-xl py-3 px-4 text-white placeholder-white/60 focus:outline-none focus:border-purple-400/50"
          />
        </div>
        
        <div>
          <label className="block text-white/80 text-sm font-medium mb-2">Email</label>
          <input
            type="email"
            value={user?.email || ''}
            onChange={(e) => user && onUpdateUser({ ...user, email: e.target.value })}
            className="w-full bg-white/10 border border-white/20 rounded-xl py-3 px-4 text-white placeholder-white/60 focus:outline-none focus:border-purple-400/50"
          />
        </div>

        <div className="pt-4 border-t border-white/20">
          <h4 className="text-lg font-medium text-white mb-3">Health Conditions</h4>
          <div className="space-y-2">
            {['Type 2 Diabetes', 'Hypertension', 'High Cholesterol', 'Heart Disease'].map(condition => (
              <label key={condition} className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  className="w-4 h-4 text-purple-600 bg-white/10 border-white/20 rounded focus:ring-purple-500"
                  defaultChecked={condition === 'Type 2 Diabetes' || condition === 'Hypertension'}
                />
                <span className="text-white/80">{condition}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-white/20">
          <button
            onClick={onLogout}
            className="w-full bg-red-500/30 hover:bg-red-500/50 text-red-400 font-medium py-3 px-6 rounded-xl transition-colors flex items-center justify-center space-x-2"
          >
            <LogOut className="w-5 h-5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    </div>
  );

  const renderNotificationsSection = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold text-white mb-4">Notification Settings</h3>
      
      <div className="space-y-4">
        {[
          { key: 'medication', label: 'Medication Reminders', description: 'Get notified when it\'s time to take your medication' },
          { key: 'hydration', label: 'Hydration Reminders', description: 'Stay hydrated throughout the day' },
          { key: 'wellness', label: 'Wellness Tips', description: 'Receive daily health and wellness advice' },
          { key: 'habits', label: 'Habit Reminders', description: 'Get reminded about your daily health habits' }
        ].map(item => (
          <div key={item.key} className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
            <div>
              <h4 className="text-white font-medium">{item.label}</h4>
              <p className="text-white/60 text-sm">{item.description}</p>
            </div>
            <button
              onClick={() => updateSetting('notifications', item.key, !settings.notifications[item.key as keyof typeof settings.notifications])}
              className={`w-12 h-6 rounded-full transition-colors ${
                settings.notifications[item.key as keyof typeof settings.notifications] ? 'bg-purple-500' : 'bg-white/20'
              }`}
            >
              <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                settings.notifications[item.key as keyof typeof settings.notifications] ? 'translate-x-6' : 'translate-x-0.5'
              }`} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  const renderPrivacySection = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold text-white mb-4">Privacy & Security</h3>
      
      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
          <div>
            <h4 className="text-white font-medium">Biometric Lock</h4>
            <p className="text-white/60 text-sm">Use Face ID or fingerprint to unlock the app</p>
          </div>
          <button
            onClick={() => updateSetting('privacy', 'biometricLock', !settings.privacy.biometricLock)}
            className={`w-12 h-6 rounded-full transition-colors ${
              settings.privacy.biometricLock ? 'bg-purple-500' : 'bg-white/20'
            }`}
          >
            <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
              settings.privacy.biometricLock ? 'translate-x-6' : 'translate-x-0.5'
            }`} />
          </button>
        </div>

        <div>
          <label className="block text-white/80 text-sm font-medium mb-2">Auto-lock Timeout</label>
          <select
            value={settings.privacy.autoLockTimeout}
            onChange={(e) => updateSetting('privacy', 'autoLockTimeout', parseInt(e.target.value))}
            className="w-full bg-white/10 border border-white/20 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-purple-400/50"
          >
            <option value={1}>1 minute</option>
            <option value={5}>5 minutes</option>
            <option value={15}>15 minutes</option>
            <option value={30}>30 minutes</option>
            <option value={0}>Never</option>
          </select>
        </div>
      </div>
    </div>
  );

  const renderSyncSection = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold text-white mb-4">Data & Sync</h3>
      
      <div className="space-y-4">
        {[
          { key: 'googleFit', label: 'Google Fit', description: 'Sync with Google Fit for activity tracking' },
          { key: 'appleHealth', label: 'Apple Health', description: 'Sync with Apple Health app' },
          { key: 'fitbit', label: 'Fitbit', description: 'Connect your Fitbit device' },
          { key: 'cloudBackup', label: 'Cloud Backup', description: 'Automatically backup your data to the cloud' }
        ].map(item => (
          <div key={item.key} className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
            <div>
              <h4 className="text-white font-medium">{item.label}</h4>
              <p className="text-white/60 text-sm">{item.description}</p>
            </div>
            <button
              onClick={() => updateSetting('sync', item.key, !settings.sync[item.key as keyof typeof settings.sync])}
              className={`w-12 h-6 rounded-full transition-colors ${
                settings.sync[item.key as keyof typeof settings.sync] ? 'bg-purple-500' : 'bg-white/20'
              }`}
            >
              <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                settings.sync[item.key as keyof typeof settings.sync] ? 'translate-x-6' : 'translate-x-0.5'
              }`} />
            </button>
          </div>
        ))}

        <div className="pt-4 border-t border-white/20">
          <button 
            onClick={() => {
              // Generate and download health data as PDF
              const data = {
                user: user,
                medications: JSON.parse(localStorage.getItem('vitatrack_medications') || '[]'),
                healthMetrics: JSON.parse(localStorage.getItem('vitatrack_health_metrics') || '[]'),
                exportDate: new Date().toISOString()
              };
              
              const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = 'vitatrack-health-data.json';
              a.click();
              URL.revokeObjectURL(url);
            }}
            className="w-full bg-blue-500/30 hover:bg-blue-500/50 text-blue-400 font-medium py-3 px-6 rounded-xl transition-colors"
          >
            Export Health Data
          </button>
        </div>
      </div>
    </div>
  );

  const renderThemeSection = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold text-white mb-4">Theme Preferences</h3>
      
      <div className="space-y-4">
        <div>
          <label className="block text-white/80 text-sm font-medium mb-2">Theme Mode</label>
          <div className="grid grid-cols-2 gap-3">
            {[
              { value: 'dark', label: 'Dark Glassmorphic' },
              { value: 'light', label: 'Light Glassmorphic' }
            ].map(theme => (
              <button
                key={theme.value}
                onClick={() => updateSetting('theme', 'mode', theme.value)}
                className={`p-4 rounded-xl border transition-all ${
                  settings.theme.mode === theme.value
                    ? 'bg-purple-500/30 border-purple-400/50 text-white'
                    : 'bg-white/10 border-white/20 text-white/70 hover:bg-white/20'
                }`}
              >
                {theme.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
          <div>
            <h4 className="text-white font-medium">Animated Background</h4>
            <p className="text-white/60 text-sm">Enable floating medicine animations</p>
          </div>
          <button
            onClick={() => updateSetting('theme', 'animatedBackground', !settings.theme.animatedBackground)}
            className={`w-12 h-6 rounded-full transition-colors ${
              settings.theme.animatedBackground ? 'bg-purple-500' : 'bg-white/20'
            }`}
          >
            <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
              settings.theme.animatedBackground ? 'translate-x-6' : 'translate-x-0.5'
            }`} />
          </button>
        </div>

        <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
          <div>
            <h4 className="text-white font-medium">Sound Effects</h4>
            <p className="text-white/60 text-sm">Play sounds for interactions and notifications</p>
          </div>
          <button
            onClick={() => updateSetting('theme', 'soundEffects', !settings.theme.soundEffects)}
            className={`w-12 h-6 rounded-full transition-colors ${
              settings.theme.soundEffects ? 'bg-purple-500' : 'bg-white/20'
            }`}
          >
            <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
              settings.theme.soundEffects ? 'translate-x-6' : 'translate-x-0.5'
            }`} />
          </button>
        </div>
      </div>
    </div>
  );

  const renderAccessibilitySection = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold text-white mb-4">Accessibility Settings</h3>
      
      <div className="space-y-4">
        <div>
          <label className="block text-white/80 text-sm font-medium mb-2">Text Size</label>
          <select
            value={settings.accessibility?.textSize || 'medium'}
            onChange={(e) => updateSetting('accessibility', 'textSize', e.target.value)}
            className="w-full bg-white/10 border border-white/20 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-purple-400/50"
          >
            <option value="small">Small</option>
            <option value="medium">Medium</option>
            <option value="large">Large</option>
            <option value="extra-large">Extra Large</option>
          </select>
        </div>

        <div>
          <label className="block text-white/80 text-sm font-medium mb-2">Text Color</label>
          <div className="grid grid-cols-2 gap-3">
            {[
              { value: 'white', label: 'White', color: 'bg-white' },
              { value: 'blue', label: 'Blue', color: 'bg-blue-400' },
              { value: 'green', label: 'Green', color: 'bg-green-400' },
              { value: 'yellow', label: 'Yellow', color: 'bg-yellow-400' }
            ].map(color => (
              <button
                key={color.value}
                onClick={() => updateSetting('accessibility', 'textColor', color.value)}
                className={`flex items-center space-x-3 p-3 rounded-xl border transition-all ${
                  (settings.accessibility?.textColor || 'white') === color.value
                    ? 'bg-purple-500/30 border-purple-400/50 text-white'
                    : 'bg-white/10 border-white/20 text-white/70 hover:bg-white/20'
                }`}
              >
                <div className={`w-4 h-4 rounded-full ${color.color}`} />
                <span>{color.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
          <div>
            <h4 className="text-white font-medium">High Contrast Mode</h4>
            <p className="text-white/60 text-sm">Increase contrast for better visibility</p>
          </div>
          <button
            onClick={() => updateSetting('accessibility', 'highContrast', !settings.accessibility?.highContrast)}
            className={`w-12 h-6 rounded-full transition-colors ${
              settings.accessibility?.highContrast ? 'bg-purple-500' : 'bg-white/20'
            }`}
          >
            <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
              settings.accessibility?.highContrast ? 'translate-x-6' : 'translate-x-0.5'
            }`} />
          </button>
        </div>
      </div>
    </div>
  );

  const renderHelpSection = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold text-white mb-4">Help & Support</h3>
      
      <div className="space-y-3">
        <button
          onClick={() => setShowTutorial(true)}
          className="w-full text-left p-4 bg-white/5 hover:bg-white/10 rounded-xl transition-colors flex items-center justify-between"
        >
          <div>
            <h4 className="text-white font-medium">App Tutorial</h4>
            <p className="text-white/60 text-sm">Learn how to use VitaTrack effectively</p>
          </div>
          <ChevronRight className="w-5 h-5 text-white/40" />
        </button>

        <button
          onClick={() => setShowFAQ(true)}
          className="w-full text-left p-4 bg-white/5 hover:bg-white/10 rounded-xl transition-colors flex items-center justify-between"
        >
          <div>
            <h4 className="text-white font-medium">FAQ & Tutorials</h4>
            <p className="text-white/60 text-sm">Find answers to common questions</p>
          </div>
          <ChevronRight className="w-5 h-5 text-white/40" />
        </button>
      </div>

      {/* Tutorial Modal */}
      {showTutorial && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white">App Tutorial</h3>
              <button
                onClick={() => setShowTutorial(false)}
                className="p-2 rounded-xl bg-white/10 text-white/70 hover:bg-white/20 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {tutorialSteps.map((step, index) => (
                <div key={index} className="bg-white/5 rounded-xl p-4">
                  <h4 className="text-white font-medium mb-2">{index + 1}. {step.title}</h4>
                  <p className="text-white/70 text-sm">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* FAQ Modal */}
      {showFAQ && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white">Frequently Asked Questions</h3>
              <button
                onClick={() => setShowFAQ(false)}
                className="p-2 rounded-xl bg-white/10 text-white/70 hover:bg-white/20 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {faqItems.map((item, index) => (
                <div key={index} className="bg-white/5 rounded-xl p-4">
                  <h4 className="text-white font-medium mb-2">{item.question}</h4>
                  <p className="text-white/70 text-sm">{item.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const renderAboutSection = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold text-white mb-4">About VitaTrack</h3>
      
      <div className="space-y-4">
        <div className="text-center">
          <div className="w-20 h-20 bg-gradient-to-br from-pink-500 via-purple-600 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
            <span className="text-2xl font-bold text-white">V</span>
          </div>
          <h4 className="text-xl font-bold text-white">VitaTrack</h4>
          <p className="text-white/60">Version 1.0.0</p>
        </div>

        <div className="space-y-3">
          <button 
            onClick={() => window.open('https://example.com/terms', '_blank')}
            className="w-full text-left p-4 bg-white/5 hover:bg-white/10 rounded-xl transition-colors"
          >
            <h4 className="text-white font-medium">Terms of Service</h4>
          </button>
          <button 
            onClick={() => window.open('https://example.com/privacy', '_blank')}
            className="w-full text-left p-4 bg-white/5 hover:bg-white/10 rounded-xl transition-colors"
          >
            <h4 className="text-white font-medium">Privacy Policy</h4>
          </button>
        </div>

        <div className="text-center pt-4 border-t border-white/20">
          <p className="text-white/60 text-sm">
            Made with ❤️ for better health management
          </p>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeSection) {
      case 'account': return renderAccountSection();
      case 'notifications': return renderNotificationsSection();
      case 'privacy': return renderPrivacySection();
      case 'sync': return renderSyncSection();
      case 'theme': return renderThemeSection();
      case 'accessibility': return renderAccessibilitySection();
      case 'help': return renderHelpSection();
      case 'about': return renderAboutSection();
      default: return renderAccountSection();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl h-full max-h-[90vh] bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl flex overflow-hidden">
        
        {/* Sidebar */}
        <div className="w-80 bg-white/5 border-r border-white/20 p-6">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-white">Settings</h2>
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-white/10 text-white/70 hover:bg-white/20 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="space-y-2">
            {sections.map(section => {
              const Icon = section.icon;
              return (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-left transition-all ${
                    activeSection === section.id
                      ? 'bg-purple-500/30 text-white border border-purple-400/50'
                      : 'text-white/70 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{section.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Content */}
        <div className="flex-1 p-8 overflow-y-auto">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};