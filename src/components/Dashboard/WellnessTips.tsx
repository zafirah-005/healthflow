import React from 'react';
import { ChevronRight } from 'lucide-react';
import { WellnessTip } from '../../types';
import * as LucideIcons from 'lucide-react';

interface WellnessTipsProps {
  tips: WellnessTip[];
  onViewAll: () => void;
}

export const WellnessTips: React.FC<WellnessTipsProps> = ({ tips, onViewAll }) => {
  const displayTips = tips.slice(0, 3);

  const getCategoryGradient = (category: string) => {
    switch (category) {
      case 'nutrition':
        return 'bg-success-500';
      case 'exercise':
        return 'bg-primary-500';
      case 'mental_health':
        return 'bg-secondary-500';
      case 'sleep':
        return 'bg-accent-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl p-6 border border-gray-200/20 dark:border-gray-700/20 shadow-lg">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          Today's Wellness Tips
        </h2>
        <button
          onClick={onViewAll}
          className="flex items-center space-x-1 text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors duration-200"
        >
          <span className="text-sm font-medium">View All</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <div className="space-y-4">
        {displayTips.map((tip) => {
          const IconComponent = LucideIcons[tip.icon as keyof typeof LucideIcons] as React.ComponentType<{ className?: string }>;
          
          return (
            <div
              key={tip.id}
              className="flex items-start space-x-4 p-4 rounded-xl bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200 cursor-pointer group"
            >
              <div
                className={`w-10 h-10 ${getCategoryGradient(
                  tip.category
                )} rounded-lg flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-200`}
              >
                {IconComponent && (
                  <IconComponent className="w-5 h-5 text-white" />
                )}
              </div>
              <div className="flex-1">
                <h3 className="font-medium text-gray-900 dark:text-white mb-1">
                  {tip.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                  {tip.content}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};