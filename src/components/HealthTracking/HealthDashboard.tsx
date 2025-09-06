import React, { useState } from 'react';
import { Activity, Heart, Droplets, Gauge, Weight, TrendingUp, TrendingDown, Plus } from 'lucide-react';
import { HealthMetric } from '../../types';

interface HealthDashboardProps {
  metrics: HealthMetric[];
  onAddMetric: (metric: Omit<HealthMetric, 'id' | 'timestamp'>) => void;
}

export const HealthDashboard: React.FC<HealthDashboardProps> = ({ metrics, onAddMetric }) => {
  const [activeCondition, setActiveCondition] = useState<'diabetes' | 'hypertension' | 'cholesterol' | 'general'>('diabetes');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newMetric, setNewMetric] = useState({
    type: 'blood_sugar' as HealthMetric['type'],
    value: '',
    unit: 'mg/dL',
    notes: '',
  });

  const conditions = [
    { id: 'diabetes', label: 'Diabetes', icon: Droplets, color: 'from-blue-500 to-cyan-500' },
    { id: 'hypertension', label: 'Hypertension', icon: Heart, color: 'from-red-500 to-pink-500' },
    { id: 'cholesterol', label: 'Cholesterol', icon: Activity, color: 'from-purple-500 to-indigo-500' },
    { id: 'general', label: 'General', icon: Gauge, color: 'from-green-500 to-emerald-500' },
  ];

  const getMetricsByCondition = (condition: string) => {
    const typeMap = {
      diabetes: ['blood_sugar'],
      hypertension: ['blood_pressure', 'heart_rate'],
      cholesterol: ['cholesterol'],
      general: ['weight'],
    };
    return metrics.filter(m => typeMap[condition as keyof typeof typeMap]?.includes(m.type));
  };

  const getLatestMetric = (type: HealthMetric['type']) => {
    return metrics.filter(m => m.type === type).sort((a, b) => 
      new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    )[0];
  };

  const getTrend = (type: HealthMetric['type']) => {
    const typeMetrics = metrics.filter(m => m.type === type).slice(0, 2);
    if (typeMetrics.length < 2) return null;
    
    const latest = typeof typeMetrics[0].value === 'number' ? typeMetrics[0].value : 0;
    const previous = typeof typeMetrics[1].value === 'number' ? typeMetrics[1].value : 0;
    
    return latest > previous ? 'up' : latest < previous ? 'down' : 'stable';
  };

  const handleAddMetric = () => {
    if (newMetric.value) {
      let processedValue: number | { systolic: number; diastolic: number };
      
      if (newMetric.type === 'blood_pressure') {
        const [systolic, diastolic] = newMetric.value.split('/').map(Number);
        processedValue = { systolic, diastolic };
      } else {
        processedValue = parseFloat(newMetric.value);
      }

      onAddMetric({
        ...newMetric,
        value: processedValue,
      });

      setNewMetric({
        type: 'blood_sugar',
        value: '',
        unit: 'mg/dL',
        notes: '',
      });
      setShowAddForm(false);
    }
  };

  const renderDiabetesMetrics = () => {
    const bloodSugar = getLatestMetric('blood_sugar');
    const trend = getTrend('blood_sugar');

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Blood Glucose</h3>
              <Droplets className="w-6 h-6 text-blue-400" />
            </div>
            {bloodSugar ? (
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <span className="text-3xl font-bold text-white">{bloodSugar.value}</span>
                  <span className="text-white/60">{bloodSugar.unit}</span>
                  {trend && (
                    <div className={`flex items-center ${trend === 'up' ? 'text-red-400' : trend === 'down' ? 'text-green-400' : 'text-gray-400'}`}>
                      {trend === 'up' ? <TrendingUp className="w-4 h-4" /> : trend === 'down' ? <TrendingDown className="w-4 h-4" /> : null}
                    </div>
                  )}
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2 mb-2">
                  <div 
                    className={`h-2 rounded-full ${
                      (bloodSugar.value as number) >= 80 && (bloodSugar.value as number) <= 130 
                        ? 'bg-green-500' 
                        : 'bg-orange-500'
                    }`}
                    style={{ width: `${Math.min(100, ((bloodSugar.value as number) / 200) * 100)}%` }}
                  />
                </div>
                <p className="text-xs text-white/60">Target: 80-130 mg/dL</p>
              </div>
            ) : (
              <p className="text-white/60">No data recorded</p>
            )}
          </div>

          <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
            <h3 className="text-lg font-semibold text-white mb-4">Insulin Tracking</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-white/70">Morning</span>
                <span className="text-white font-medium">10 units</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-white/70">Afternoon</span>
                <span className="text-white font-medium">8 units</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-white/70">Evening</span>
                <span className="text-white font-medium">12 units</span>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
            <h3 className="text-lg font-semibold text-white mb-4">Meal Impact</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-white/70">Breakfast</span>
                <span className="text-green-400">+15 mg/dL</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-white/70">Lunch</span>
                <span className="text-orange-400">+45 mg/dL</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-white/70">Dinner</span>
                <span className="text-red-400">+65 mg/dL</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderHypertensionMetrics = () => {
    const bloodPressure = getLatestMetric('blood_pressure');
    const heartRate = getLatestMetric('heart_rate');

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Blood Pressure</h3>
              <Heart className="w-6 h-6 text-red-400" />
            </div>
            {bloodPressure ? (
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <span className="text-3xl font-bold text-white">
                    {typeof bloodPressure.value === 'object' 
                      ? `${bloodPressure.value.systolic}/${bloodPressure.value.diastolic}`
                      : bloodPressure.value
                    }
                  </span>
                  <span className="text-white/60">{bloodPressure.unit}</span>
                </div>
                <p className="text-xs text-white/60">Target: &lt;120/80 mmHg</p>
              </div>
            ) : (
              <p className="text-white/60">No data recorded</p>
            )}
          </div>

          <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Heart Rate</h3>
              <Activity className="w-6 h-6 text-pink-400" />
            </div>
            {heartRate ? (
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <span className="text-3xl font-bold text-white">{heartRate.value}</span>
                  <span className="text-white/60">bpm</span>
                </div>
                <p className="text-xs text-white/60">Resting: 60-100 bpm</p>
              </div>
            ) : (
              <p className="text-white/60">No data recorded</p>
            )}
          </div>

          <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
            <h3 className="text-lg font-semibold text-white mb-4">Salt Intake</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-white/70">Today</span>
                <span className="text-orange-400">2.1g</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div className="h-2 bg-orange-500 rounded-full" style={{ width: '84%' }} />
              </div>
              <p className="text-xs text-white/60">Limit: 2.3g daily</p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderCholesterolMetrics = () => {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Total Cholesterol</h3>
              <Activity className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <span className="text-3xl font-bold text-white">185</span>
                <span className="text-white/60">mg/dL</span>
              </div>
              <p className="text-xs text-white/60">Target: &lt;200 mg/dL</p>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
            <h3 className="text-lg font-semibold text-white mb-4">HDL/LDL</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-white/70">HDL (Good)</span>
                <span className="text-green-400">55 mg/dL</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-white/70">LDL (Bad)</span>
                <span className="text-orange-400">110 mg/dL</span>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
            <h3 className="text-lg font-semibold text-white mb-4">Triglycerides</h3>
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <span className="text-3xl font-bold text-white">120</span>
                <span className="text-white/60">mg/dL</span>
              </div>
              <p className="text-xs text-white/60">Target: &lt;150 mg/dL</p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderGeneralMetrics = () => {
    const weight = getLatestMetric('weight');

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Weight</h3>
              <Weight className="w-6 h-6 text-green-400" />
            </div>
            {weight ? (
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <span className="text-3xl font-bold text-white">{weight.value}</span>
                  <span className="text-white/60">{weight.unit}</span>
                </div>
              </div>
            ) : (
              <p className="text-white/60">No data recorded</p>
            )}
          </div>

          <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
            <h3 className="text-lg font-semibold text-white mb-4">Sleep</h3>
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <span className="text-3xl font-bold text-white">7.5</span>
                <span className="text-white/60">hours</span>
              </div>
              <p className="text-xs text-white/60">Target: 7-9 hours</p>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
            <h3 className="text-lg font-semibold text-white mb-4">Mood</h3>
            <div className="flex items-center space-x-2">
              <span className="text-2xl">😊</span>
              <span className="text-white font-medium">Good</span>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
            <h3 className="text-lg font-semibold text-white mb-4">Activity</h3>
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <span className="text-3xl font-bold text-white">8,542</span>
                <span className="text-white/60">steps</span>
              </div>
              <p className="text-xs text-white/60">Goal: 10,000 steps</p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Health Tracking Dashboard</h1>
          <p className="text-white/70">Monitor your vital health metrics</p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="bg-gradient-to-r from-pink-500 via-purple-600 to-blue-600 hover:from-pink-600 hover:via-purple-700 hover:to-blue-700 text-white font-medium py-3 px-6 rounded-xl transition-all duration-200 hover:scale-105 shadow-lg flex items-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>Log Metric</span>
        </button>
      </div>

      {/* Condition Tabs */}
      <div className="flex space-x-2 overflow-x-auto pb-2">
        {conditions.map(condition => {
          const Icon = condition.icon;
          return (
            <button
              key={condition.id}
              onClick={() => setActiveCondition(condition.id as any)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all whitespace-nowrap ${
                activeCondition === condition.id
                  ? `bg-gradient-to-r ${condition.color} text-white shadow-lg`
                  : 'bg-white/10 text-white/70 hover:bg-white/20'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{condition.label}</span>
            </button>
          );
        })}
      </div>

      {/* Add Metric Form */}
      {showAddForm && (
        <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
          <h3 className="text-xl font-semibold text-white mb-6">Log New Metric</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">Metric Type</label>
              <select
                value={newMetric.type}
                onChange={(e) => setNewMetric(prev => ({ ...prev, type: e.target.value as any }))}
                className="w-full bg-white/10 border border-white/20 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-purple-400/50"
              >
                <option value="blood_sugar">Blood Sugar</option>
                <option value="blood_pressure">Blood Pressure</option>
                <option value="heart_rate">Heart Rate</option>
                <option value="weight">Weight</option>
                <option value="cholesterol">Cholesterol</option>
              </select>
            </div>

            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">Value</label>
              <input
                type="text"
                value={newMetric.value}
                onChange={(e) => setNewMetric(prev => ({ ...prev, value: e.target.value }))}
                className="w-full bg-white/10 border border-white/20 rounded-xl py-3 px-4 text-white placeholder-white/60 focus:outline-none focus:border-purple-400/50"
                placeholder={newMetric.type === 'blood_pressure' ? 'e.g., 120/80' : 'e.g., 125'}
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-white/80 text-sm font-medium mb-2">Notes (Optional)</label>
              <textarea
                value={newMetric.notes}
                onChange={(e) => setNewMetric(prev => ({ ...prev, notes: e.target.value }))}
                className="w-full bg-white/10 border border-white/20 rounded-xl py-3 px-4 text-white placeholder-white/60 focus:outline-none focus:border-purple-400/50 h-20 resize-none"
                placeholder="Any additional notes..."
              />
            </div>
          </div>

          <div className="flex space-x-4 mt-6">
            <button
              onClick={handleAddMetric}
              className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-medium py-3 px-6 rounded-xl transition-all duration-200"
            >
              Log Metric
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

      {/* Metrics Display */}
      {activeCondition === 'diabetes' && renderDiabetesMetrics()}
      {activeCondition === 'hypertension' && renderHypertensionMetrics()}
      {activeCondition === 'cholesterol' && renderCholesterolMetrics()}
      {activeCondition === 'general' && renderGeneralMetrics()}
    </div>
  );
};