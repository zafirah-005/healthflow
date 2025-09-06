import React from 'react';
import { Plus, Activity, Calendar, Pill } from 'lucide-react';

interface QuickActionsProps {
  onAddMedication: () => void;
  onLogMetric: () => void;
  onScheduleAppointment: () => void;
  onViewMedications: () => void;
}

export const QuickActions: React.FC<QuickActionsProps> = ({
  onAddMedication,
  onLogMetric,
  onScheduleAppointment,
  onViewMedications,
}) => {
  const actions = [
    {
      label: 'Add Medication',
      icon: Plus,
      onClick: onAddMedication,
      gradient: 'bg-medication-gradient',
    },
    {
      label: 'Log Metric',
      icon: Activity,
      onClick: onLogMetric,
      gradient: 'bg-health-gradient',
    },
    {
      label: 'Schedule',
      icon: Calendar,
      onClick: onScheduleAppointment,
      gradient: 'bg-wellness-gradient',
    },
    {
      label: 'Medications',
      icon: Pill,
      onClick: onViewMedications,
      gradient: 'bg-fluid-gradient',
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {actions.map((action) => {
        const Icon = action.icon;
        
        return (
          <button
            key={action.label}
            onClick={action.onClick}
            className="group bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl p-6 border border-gray-200/20 dark:border-gray-700/20 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
          >
            <div
              className={`w-12 h-12 ${action.gradient} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-200 mx-auto mb-3`}
            >
              <Icon className="w-6 h-6 text-white" />
            </div>
            <span className="text-sm font-medium text-gray-900 dark:text-white">
              {action.label}
            </span>
          </button>
        );
      })}
    </div>
  );
};