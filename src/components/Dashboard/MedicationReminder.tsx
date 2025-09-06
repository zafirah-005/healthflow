import React from 'react';
import { Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { Medication } from '../../types';

interface MedicationReminderProps {
  medications: Medication[];
  onMarkTaken: (medicationId: string) => void;
}

export const MedicationReminder: React.FC<MedicationReminderProps> = ({
  medications,
  onMarkTaken,
}) => {
  const now = new Date();
  const currentTime = now.toTimeString().slice(0, 5);

  const upcomingMedications = medications
    .flatMap((med) =>
      med.times.map((time) => ({
        ...med,
        scheduledTime: time,
        isPending: time >= currentTime,
        isSoon: time <= currentTime && time >= String(now.getHours() - 1).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0'),
      }))
    )
    .filter((med) => med.isPending || med.isSoon)
    .sort((a, b) => a.scheduledTime.localeCompare(b.scheduledTime))
    .slice(0, 3);

  return (
    <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl p-6 border border-gray-200/20 dark:border-gray-700/20 shadow-lg">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          Medication Reminders
        </h2>
        <div className="w-10 h-10 bg-medication-gradient rounded-xl flex items-center justify-center shadow-lg">
          <Clock className="w-5 h-5 text-white" />
        </div>
      </div>

      <div className="space-y-3">
        {upcomingMedications.length === 0 ? (
          <div className="text-center py-8">
            <CheckCircle className="w-12 h-12 text-success-500 mx-auto mb-3" />
            <p className="text-gray-500 dark:text-gray-400">
              All medications taken for today!
            </p>
          </div>
        ) : (
          upcomingMedications.map((med, index) => (
            <div
              key={`${med.id}-${med.scheduledTime}`}
              className={`flex items-center justify-between p-4 rounded-xl border transition-all duration-200 ${
                med.isSoon
                  ? 'bg-warning-50 dark:bg-warning-900/20 border-warning-200 dark:border-warning-800'
                  : 'bg-gray-50 dark:bg-gray-700/50 border-gray-200 dark:border-gray-600'
              }`}
            >
              <div className="flex items-center space-x-4">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: med.color }}
                />
                <div>
                  <h3 className="font-medium text-gray-900 dark:text-white">
                    {med.name}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {med.dosage} at {med.scheduledTime}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                {med.isSoon && (
                  <AlertCircle className="w-5 h-5 text-warning-500 animate-pulse" />
                )}
                <button
                  onClick={() => onMarkTaken(med.id)}
                  className="px-4 py-2 bg-success-500 hover:bg-success-600 text-white text-sm font-medium rounded-lg transition-colors duration-200"
                >
                  Mark Taken
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};