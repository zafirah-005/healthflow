import React from 'react';
import { Clock, Edit, Trash2, Bell, BellOff } from 'lucide-react';
import { Medication } from '../../types';

interface MedicationListProps {
  medications: Medication[];
  onEdit: (medication: Medication) => void;
  onDelete: (medicationId: string) => void;
  onToggleReminder: (medicationId: string) => void;
}

export const MedicationList: React.FC<MedicationListProps> = ({
  medications,
  onEdit,
  onDelete,
  onToggleReminder,
}) => {
  const getFrequencyText = (frequency: string, times: string[]) => {
    switch (frequency) {
      case 'once':
        return `Once daily at ${times[0]}`;
      case 'twice':
        return `Twice daily at ${times.join(' & ')}`;
      case 'thrice':
        return `Three times daily at ${times.join(', ')}`;
      default:
        return `Custom: ${times.join(', ')}`;
    }
  };

  return (
    <div className="space-y-4">
      {medications.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Clock className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            No medications added yet
          </h3>
          <p className="text-gray-500 dark:text-gray-400">
            Add your first medication to start tracking your health routine.
          </p>
        </div>
      ) : (
        medications.map((medication) => (
          <div
            key={medication.id}
            className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl p-6 border border-gray-200/20 dark:border-gray-700/20 shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-4 flex-1">
                <div
                  className="w-4 h-4 rounded-full mt-2 shadow-lg"
                  style={{ backgroundColor: medication.color }}
                />
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {medication.name}
                    </h3>
                    <span className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-medium rounded-full">
                      {medication.dosage}
                    </span>
                  </div>
                  
                  <div className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4" />
                      <span>{getFrequencyText(medication.frequency, medication.times)}</span>
                    </div>
                    {medication.instructions && (
                      <p className="italic">{medication.instructions}</p>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-2 ml-4">
                <button
                  onClick={() => onToggleReminder(medication.id)}
                  className={`p-2 rounded-lg transition-colors duration-200 ${
                    medication.reminderEnabled
                      ? 'bg-success-100 dark:bg-success-900/30 text-success-600 dark:text-success-400'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-400 dark:text-gray-500'
                  }`}
                  title={medication.reminderEnabled ? 'Disable reminders' : 'Enable reminders'}
                >
                  {medication.reminderEnabled ? (
                    <Bell className="w-4 h-4" />
                  ) : (
                    <BellOff className="w-4 h-4" />
                  )}
                </button>
                
                <button
                  onClick={() => onEdit(medication)}
                  className="p-2 rounded-lg bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 hover:bg-primary-200 dark:hover:bg-primary-800/50 transition-colors duration-200"
                >
                  <Edit className="w-4 h-4" />
                </button>
                
                <button
                  onClick={() => onDelete(medication.id)}
                  className="p-2 rounded-lg bg-error-100 dark:bg-error-900/30 text-error-600 dark:text-error-400 hover:bg-error-200 dark:hover:bg-error-800/50 transition-colors duration-200"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
};