import React, { useState } from 'react';
import { Plus, Clock, Bell, Camera, Pill, Droplets, Tablet, Cable as Capsule, Edit, Trash2, CheckCircle, AlertCircle } from 'lucide-react';
import { Medication } from '../../types';

interface MedicationManagerProps {
  medications: Medication[];
  onAddMedication: (medication: Omit<Medication, 'id'>) => void;
  onEditMedication: (id: string, medication: Partial<Medication>) => void;
  onDeleteMedication: (id: string) => void;
  onMarkTaken: (id: string) => void;
}

export const MedicationManager: React.FC<MedicationManagerProps> = ({
  medications,
  onAddMedication,
  onEditMedication,
  onDeleteMedication,
  onMarkTaken,
}) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newMedication, setNewMedication] = useState({
    name: '',
    type: 'tablet' as 'tablet' | 'capsule' | 'liquid' | 'injection',
    dosage: '',
    frequency: 'once' as 'once' | 'twice' | 'thrice' | 'custom',
    times: ['08:00'],
    instructions: '',
    color: '#22c55e',
    reminderEnabled: true,
    photo: null as string | null,
  });

  const medicationTypes = [
    { value: 'tablet', label: 'Tablet', icon: Tablet },
    { value: 'capsule', label: 'Capsule', icon: Capsule },
    { value: 'liquid', label: 'Liquid', icon: Droplets },
    { value: 'injection', label: 'Injection', icon: Pill },
  ];

  const colors = [
    '#22c55e', '#3b82f6', '#e879f9', '#f59e0b',
    '#ef4444', '#8b5cf6', '#06b6d4', '#f97316'
  ];

  const handleAddMedication = () => {
    if (newMedication.name && newMedication.dosage) {
      onAddMedication({
        ...newMedication,
        startDate: new Date(),
      });
      setNewMedication({
        name: '',
        type: 'tablet',
        dosage: '',
        frequency: 'once',
        times: ['08:00'],
        instructions: '',
        color: '#22c55e',
        reminderEnabled: true,
        photo: null,
      });
      setShowAddForm(false);
    }
  };

  const updateFrequencyTimes = (frequency: string) => {
    const timeMap = {
      once: ['08:00'],
      twice: ['08:00', '20:00'],
      thrice: ['08:00', '14:00', '20:00'],
      custom: ['08:00'],
    };
    setNewMedication(prev => ({
      ...prev,
      frequency: frequency as any,
      times: timeMap[frequency as keyof typeof timeMap],
    }));
  };

  const getDueMedications = () => {
    const now = new Date();
    const currentTime = now.toTimeString().slice(0, 5);
    
    return medications.filter(med => 
      med.times.some(time => {
        const [hour, minute] = time.split(':').map(Number);
        const [currentHour, currentMinute] = currentTime.split(':').map(Number);
        const medicationMinutes = hour * 60 + minute;
        const currentMinutes = currentHour * 60 + currentMinute;
        
        return Math.abs(medicationMinutes - currentMinutes) <= 30; // Within 30 minutes
      })
    );
  };

  const dueMedications = getDueMedications();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Smart Medication Manager</h1>
          <p className="text-white/70">Never miss a dose with intelligent reminders</p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="bg-gradient-to-r from-pink-500 via-purple-600 to-blue-600 hover:from-pink-600 hover:via-purple-700 hover:to-blue-700 text-white font-medium py-3 px-6 rounded-xl transition-all duration-200 hover:scale-105 shadow-lg flex items-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>Add Medication</span>
        </button>
      </div>

      {/* Due Medications Alert */}
      {dueMedications.length > 0 && (
        <div className="bg-gradient-to-r from-orange-500/20 to-red-500/20 backdrop-blur-xl rounded-2xl p-6 border border-orange-400/30">
          <div className="flex items-center space-x-3 mb-4">
            <AlertCircle className="w-6 h-6 text-orange-400 animate-pulse" />
            <h3 className="text-xl font-semibold text-white">Medications Due Now</h3>
          </div>
          <div className="grid gap-3">
            {dueMedications.map(med => (
              <div key={med.id} className="flex items-center justify-between bg-white/10 rounded-xl p-4">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: med.color }} />
                  <div>
                    <h4 className="font-medium text-white">{med.name}</h4>
                    <p className="text-sm text-white/70">{med.dosage}</p>
                  </div>
                </div>
                <button
                  onClick={() => onMarkTaken(med.id)}
                  className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-colors flex items-center space-x-2"
                >
                  <CheckCircle className="w-4 h-4" />
                  <span>Mark Taken</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add Medication Form */}
      {showAddForm && (
        <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
          <h3 className="text-xl font-semibold text-white mb-6">Add New Medication</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">Medication Name</label>
              <input
                type="text"
                value={newMedication.name}
                onChange={(e) => setNewMedication(prev => ({ ...prev, name: e.target.value }))}
                className="w-full bg-white/10 border border-white/20 rounded-xl py-3 px-4 text-white placeholder-white/60 focus:outline-none focus:border-purple-400/50"
                placeholder="e.g., Metformin"
              />
            </div>

            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">Type</label>
              <div className="grid grid-cols-2 gap-2">
                {medicationTypes.map(type => {
                  const Icon = type.icon;
                  return (
                    <button
                      key={type.value}
                      onClick={() => setNewMedication(prev => ({ ...prev, type: type.value as any }))}
                      className={`flex items-center space-x-2 p-3 rounded-xl border transition-all ${
                        newMedication.type === type.value
                          ? 'bg-purple-500/30 border-purple-400/50 text-white'
                          : 'bg-white/10 border-white/20 text-white/70 hover:bg-white/20'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span className="text-sm">{type.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">Dosage</label>
              <input
                type="text"
                value={newMedication.dosage}
                onChange={(e) => setNewMedication(prev => ({ ...prev, dosage: e.target.value }))}
                className="w-full bg-white/10 border border-white/20 rounded-xl py-3 px-4 text-white placeholder-white/60 focus:outline-none focus:border-purple-400/50"
                placeholder="e.g., 500mg"
              />
            </div>

            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">Frequency</label>
              <select
                value={newMedication.frequency}
                onChange={(e) => updateFrequencyTimes(e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-purple-400/50"
              >
                <option value="once">Once daily</option>
                <option value="twice">Twice daily</option>
                <option value="thrice">Three times daily</option>
                <option value="custom">Custom</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-white/80 text-sm font-medium mb-2">Times</label>
              <div className="flex space-x-2">
                {newMedication.times.map((time, index) => (
                  <input
                    key={index}
                    type="time"
                    value={time}
                    onChange={(e) => {
                      const newTimes = [...newMedication.times];
                      newTimes[index] = e.target.value;
                      setNewMedication(prev => ({ ...prev, times: newTimes }));
                    }}
                    className="bg-white/10 border border-white/20 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-purple-400/50"
                  />
                ))}
              </div>
            </div>

            <div className="md:col-span-2">
              <label className="block text-white/80 text-sm font-medium mb-2">Color</label>
              <div className="flex space-x-2">
                {colors.map(color => (
                  <button
                    key={color}
                    onClick={() => setNewMedication(prev => ({ ...prev, color }))}
                    className={`w-8 h-8 rounded-full border-2 transition-all ${
                      newMedication.color === color ? 'border-white scale-110' : 'border-white/30'
                    }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>

            <div className="md:col-span-2">
              <label className="block text-white/80 text-sm font-medium mb-2">Instructions</label>
              <textarea
                value={newMedication.instructions}
                onChange={(e) => setNewMedication(prev => ({ ...prev, instructions: e.target.value }))}
                className="w-full bg-white/10 border border-white/20 rounded-xl py-3 px-4 text-white placeholder-white/60 focus:outline-none focus:border-purple-400/50 h-20 resize-none"
                placeholder="e.g., Take with food"
              />
            </div>
          </div>

          <div className="flex space-x-4 mt-6">
            <button
              onClick={handleAddMedication}
              className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-medium py-3 px-6 rounded-xl transition-all duration-200"
            >
              Add Medication
            </button>
            <button
              onClick={() => setShowAddForm(false)}
              className="bg-white/10 hover:bg-white/20 text-white font-medium py-3 px-6 rounded-xl border border-white/20 transition-all duration-200"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Medications List */}
      <div className="grid gap-4">
        {medications.map(medication => (
          <div key={medication.id} className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-200">
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-4 flex-1">
                <div className="w-4 h-4 rounded-full mt-2" style={{ backgroundColor: medication.color }} />
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-lg font-semibold text-white">{medication.name}</h3>
                    <span className="px-3 py-1 bg-purple-500/30 text-purple-200 text-sm font-medium rounded-full">
                      {medication.dosage}
                    </span>
                    <span className="px-3 py-1 bg-blue-500/30 text-blue-200 text-sm font-medium rounded-full capitalize">
                      {medication.type}
                    </span>
                  </div>
                  
                  <div className="space-y-2 text-sm text-white/70">
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4" />
                      <span>{medication.times.join(', ')}</span>
                    </div>
                    {medication.instructions && (
                      <p className="italic">{medication.instructions}</p>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => onEditMedication(medication.id, { reminderEnabled: !medication.reminderEnabled })}
                  className={`p-2 rounded-lg transition-colors ${
                    medication.reminderEnabled
                      ? 'bg-green-500/30 text-green-400'
                      : 'bg-gray-500/30 text-gray-400'
                  }`}
                >
                  <Bell className="w-4 h-4" />
                </button>
                
                <button className="p-2 rounded-lg bg-blue-500/30 text-blue-400 hover:bg-blue-500/50 transition-colors">
                  <Edit className="w-4 h-4" />
                </button>
                
                <button
                  onClick={() => onDeleteMedication(medication.id)}
                  className="p-2 rounded-lg bg-red-500/30 text-red-400 hover:bg-red-500/50 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};