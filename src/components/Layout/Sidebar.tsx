import React from 'react';
import {
  Home,
  Pill,
  Activity,
  TrendingUp,
  Heart,
  Calendar,
  BookOpen,
  AlertTriangle,
  X,
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

const navigationItems = [
  { id: 'dashboard', label: 'Dashboard', icon: Home, gradient: 'bg-fluid-gradient' },
  { id: 'medications', label: 'Medications', icon: Pill, gradient: 'bg-medication-gradient' },
  { id: 'metrics', label: 'Health Metrics', icon: Activity, gradient: 'bg-health-gradient' },
  { id: 'wellness', label: 'Wellness Hub', icon: Heart, gradient: 'bg-wellness-gradient' },
  { id: 'emergency', label: 'Emergency', icon: AlertTriangle, gradient: 'bg-gradient-to-r from-red-500 to-red-600' },
  { id: 'appointments', label: 'Appointments', icon: Calendar, gradient: 'bg-medication-gradient' },
  { id: 'resources', label: 'Resources', icon: BookOpen, gradient: 'bg-health-gradient' },
  { id: 'progress', label: 'Progress', icon: TrendingUp, gradient: 'bg-fluid-gradient' },
];

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onTabChange,
  isOpen,
  onClose,
}) => {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-full w-72 bg-white/10 dark:bg-gray-900/10 backdrop-blur-xl border-r border-white/20 dark:border-gray-700/20 transform transition-transform duration-300 ease-in-out z-50 lg:translate-x-0 lg:static lg:z-auto ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-white/20 dark:border-gray-700/20 lg:hidden">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-fluid-gradient rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">V</span>
              </div>
              <span className="text-lg font-semibold text-white">
                VitaTrack
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg bg-white/10 text-white/70"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-6 space-y-2">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onTabChange(item.id);
                    onClose();
                  }}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-left transition-all duration-200 group ${
                    isActive
                      ? 'bg-white/20 text-white shadow-lg'
                      : 'text-white/70 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-200 ${
                      isActive
                        ? item.gradient
                        : 'bg-white/10 group-hover:bg-white/20'
                    }`}
                  >
                    <Icon
                      className={`w-5 h-5 ${
                        isActive
                          ? 'text-white'
                          : 'text-white/70 group-hover:text-white'
                      }`}
                    />
                  </div>
                  <span className="font-medium">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Footer */}
          <div className="p-6 border-t border-white/20">
            <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 p-4 rounded-xl border border-purple-400/30">
              <h3 className="font-semibold mb-1 text-white">Stay Healthy!</h3>
              <p className="text-sm text-white/80">
                Keep up with your medication schedule for better health.
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};