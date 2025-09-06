import React from 'react';
import { TrendingUp, TrendingDown, Minus, DivideIcon as LucideIcon } from 'lucide-react';
import { HealthMetric } from '../../types';

interface MetricCardProps {
  title: string;
  metrics: HealthMetric[];
  icon: LucideIcon;
  gradient: string;
  targetRange?: { min: number; max: number };
  unit: string;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  metrics,
  icon: Icon,
  gradient,
  targetRange,
  unit,
}) => {
  const latestMetric = metrics[0];
  const previousMetric = metrics[1];
  
  if (!latestMetric) {
    return (
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl p-6 border border-gray-200/20 dark:border-gray-700/20 shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            {title}
          </h3>
          <div className={`w-12 h-12 ${gradient} rounded-xl flex items-center justify-center shadow-lg`}>
            <Icon className="w-6 h-6 text-white" />
          </div>
        </div>
        <div className="text-center py-8">
          <p className="text-gray-500 dark:text-gray-400">No data recorded yet</p>
        </div>
      </div>
    );
  }

  const getCurrentValue = (metric: HealthMetric) => {
    if (typeof metric.value === 'object' && 'systolic' in metric.value) {
      return `${metric.value.systolic}/${metric.value.diastolic}`;
    }
    return metric.value.toString();
  };

  const getNumericValue = (metric: HealthMetric) => {
    if (typeof metric.value === 'object' && 'systolic' in metric.value) {
      return metric.value.systolic;
    }
    return metric.value as number;
  };

  const currentValue = getCurrentValue(latestMetric);
  const currentNumeric = getNumericValue(latestMetric);
  const previousNumeric = previousMetric ? getNumericValue(previousMetric) : null;

  let trend: 'up' | 'down' | 'stable' = 'stable';
  let trendPercentage = 0;

  if (previousNumeric !== null) {
    const difference = currentNumeric - previousNumeric;
    trendPercentage = Math.abs((difference / previousNumeric) * 100);
    
    if (Math.abs(difference) > 0.1) {
      trend = difference > 0 ? 'up' : 'down';
    }
  }

  const isInRange = targetRange 
    ? currentNumeric >= targetRange.min && currentNumeric <= targetRange.max
    : true;

  const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus;
  const trendColor = trend === 'up' ? 'text-error-500' : trend === 'down' ? 'text-success-500' : 'text-gray-400';

  return (
    <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl p-6 border border-gray-200/20 dark:border-gray-700/20 shadow-lg hover:shadow-xl transition-all duration-300">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          {title}
        </h3>
        <div className={`w-12 h-12 ${gradient} rounded-xl flex items-center justify-center shadow-lg`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-baseline space-x-2">
              <span className="text-3xl font-bold text-gray-900 dark:text-white">
                {currentValue}
              </span>
              <span className="text-sm text-gray-500 dark:text-gray-400">
                {unit}
              </span>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Last updated: {latestMetric.timestamp.toLocaleDateString()}
            </p>
          </div>

          {previousNumeric !== null && (
            <div className={`flex items-center space-x-1 ${trendColor}`}>
              <TrendIcon className="w-4 h-4" />
              <span className="text-sm font-medium">
                {trendPercentage.toFixed(1)}%
              </span>
            </div>
          )}
        </div>

        {targetRange && (
          <div className="space-y-2">
            <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
              <span>Target: {targetRange.min}-{targetRange.max} {unit}</span>
              <span className={isInRange ? 'text-success-500' : 'text-warning-500'}>
                {isInRange ? 'In Range' : 'Out of Range'}
              </span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div 
                className={`h-2 rounded-full transition-all duration-500 ${
                  isInRange ? 'bg-success-500' : 'bg-warning-500'
                }`}
                style={{ 
                  width: `${Math.min(100, Math.max(0, 
                    ((currentNumeric - targetRange.min) / (targetRange.max - targetRange.min)) * 100
                  ))}%` 
                }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};