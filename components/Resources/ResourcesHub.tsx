import React, { useState } from 'react';
import { BookOpen, Video, FileText, ExternalLink, Search, Filter } from 'lucide-react';

interface Resource {
  id: string;
  title: string;
  description: string;
  type: 'article' | 'video' | 'guide' | 'tool';
  category: 'diabetes' | 'hypertension' | 'cholesterol' | 'general' | 'nutrition' | 'exercise';
  url: string;
  duration?: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

interface ResourcesHubProps {
  userConditions: string[];
}

export const ResourcesHub: React.FC<ResourcesHubProps> = ({ userConditions }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const resources: Resource[] = [
    {
      id: '1',
      title: 'Understanding Blood Sugar Levels',
      description: 'Learn how to monitor and manage your blood glucose effectively',
      type: 'article',
      category: 'diabetes',
      url: 'https://www.diabetes.org/healthy-living/medication-treatments/blood-glucose-testing-and-control',
      difficulty: 'beginner'
    },
    {
      id: '2',
      title: 'Heart-Healthy Diet Guide',
      description: 'Complete guide to eating for better cardiovascular health',
      type: 'guide',
      category: 'hypertension',
      url: 'https://www.heart.org/en/healthy-living/healthy-eating',
      difficulty: 'beginner'
    },
    {
      id: '3',
      title: 'Cholesterol Management Strategies',
      description: 'Evidence-based approaches to lowering cholesterol naturally',
      type: 'article',
      category: 'cholesterol',
      url: 'https://www.mayoclinic.org/diseases-conditions/high-blood-cholesterol/in-depth/cholesterol/art-20045192',
      difficulty: 'intermediate'
    },
    {
      id: '4',
      title: 'Medication Adherence Tips',
      description: 'Practical strategies to never miss your medications',
      type: 'video',
      category: 'general',
      url: 'https://www.youtube.com/watch?v=medication-adherence',
      duration: '8 min',
      difficulty: 'beginner'
    },
    {
      id: '5',
      title: 'Low-Impact Exercise Routines',
      description: 'Safe exercises for people with chronic conditions',
      type: 'video',
      category: 'exercise',
      url: 'https://www.youtube.com/watch?v=low-impact-exercise',
      duration: '15 min',
      difficulty: 'beginner'
    },
    {
      id: '6',
      title: 'Meal Planning for Diabetes',
      description: 'Weekly meal plans and recipes for diabetic patients',
      type: 'guide',
      category: 'nutrition',
      url: 'https://www.diabetesfoodhub.org/articles/diabetes-meal-planning.html',
      difficulty: 'intermediate'
    },
    {
      id: '7',
      title: 'Blood Pressure Monitoring at Home',
      description: 'How to accurately measure blood pressure at home',
      type: 'article',
      category: 'hypertension',
      url: 'https://www.mayoclinic.org/diseases-conditions/high-blood-pressure/in-depth/blood-pressure/art-20050982',
      difficulty: 'beginner'
    },
    {
      id: '8',
      title: 'Stress Management Techniques',
      description: 'Proven methods to reduce stress and improve health',
      type: 'video',
      category: 'general',
      url: 'https://www.youtube.com/watch?v=stress-management',
      duration: '12 min',
      difficulty: 'beginner'
    }
  ];

  const categories = [
    { id: 'all', label: 'All Resources', count: resources.length },
    { id: 'diabetes', label: 'Diabetes', count: resources.filter(r => r.category === 'diabetes').length },
    { id: 'hypertension', label: 'Hypertension', count: resources.filter(r => r.category === 'hypertension').length },
    { id: 'cholesterol', label: 'Cholesterol', count: resources.filter(r => r.category === 'cholesterol').length },
    { id: 'nutrition', label: 'Nutrition', count: resources.filter(r => r.category === 'nutrition').length },
    { id: 'exercise', label: 'Exercise', count: resources.filter(r => r.category === 'exercise').length },
    { id: 'general', label: 'General Health', count: resources.filter(r => r.category === 'general').length }
  ];

  const filteredResources = resources.filter(resource => {
    const matchesCategory = activeCategory === 'all' || resource.category === activeCategory;
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'article': return FileText;
      case 'video': return Video;
      case 'guide': return BookOpen;
      case 'tool': return Filter;
      default: return FileText;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'article': return 'text-blue-400 bg-blue-500/20';
      case 'video': return 'text-red-400 bg-red-500/20';
      case 'guide': return 'text-green-400 bg-green-500/20';
      case 'tool': return 'text-purple-400 bg-purple-500/20';
      default: return 'text-gray-400 bg-gray-500/20';
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'text-green-400 bg-green-500/20';
      case 'intermediate': return 'text-yellow-400 bg-yellow-500/20';
      case 'advanced': return 'text-red-400 bg-red-500/20';
      default: return 'text-gray-400 bg-gray-500/20';
    }
  };

  const openResource = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-white mb-2">Health Resources</h1>
        <p className="text-white/70">Educational content and tools for better health management</p>
      </div>

      {/* Search and Filter */}
      <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/60" />
            <input
              type="text"
              placeholder="Search resources..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white/10 border border-white/20 rounded-xl py-3 pl-12 pr-4 text-white placeholder-white/60 focus:outline-none focus:border-purple-400/50"
            />
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="flex flex-wrap gap-2">
        {categories.map(category => (
          <button
            key={category.id}
            onClick={() => setActiveCategory(category.id)}
            className={`px-4 py-2 rounded-xl font-medium transition-all ${
              activeCategory === category.id
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                : 'bg-white/10 text-white/70 hover:bg-white/20'
            }`}
          >
            {category.label} ({category.count})
          </button>
        ))}
      </div>

      {/* Resources Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredResources.map(resource => {
          const TypeIcon = getTypeIcon(resource.type);
          
          return (
            <div
              key={resource.id}
              className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-200 cursor-pointer group"
              onClick={() => openResource(resource.url)}
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${getTypeColor(resource.type)}`}>
                  <TypeIcon className="w-6 h-6" />
                </div>
                <ExternalLink className="w-5 h-5 text-white/40 group-hover:text-white/70 transition-colors" />
              </div>

              <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-purple-300 transition-colors">
                {resource.title}
              </h3>
              
              <p className="text-white/70 text-sm mb-4 line-clamp-3">
                {resource.description}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(resource.difficulty)}`}>
                    {resource.difficulty}
                  </span>
                  <span className="px-2 py-1 rounded-full text-xs font-medium bg-white/20 text-white/80 capitalize">
                    {resource.type}
                  </span>
                </div>
                
                {resource.duration && (
                  <span className="text-xs text-white/60">{resource.duration}</span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty State */}
      {filteredResources.length === 0 && (
        <div className="text-center py-16">
          <div className="w-16 h-16 bg-gray-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <BookOpen className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-white mb-2">No resources found</h3>
          <p className="text-white/60">Try adjusting your search or category filter</p>
        </div>
      )}

      {/* Featured Section */}
      <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-xl rounded-2xl p-6 border border-purple-400/30">
        <h3 className="text-xl font-semibold text-white mb-4">Featured Resources</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white/10 rounded-xl p-4">
            <h4 className="font-medium text-white mb-2">Emergency Preparedness Guide</h4>
            <p className="text-white/70 text-sm mb-3">Essential steps for medical emergencies</p>
            <button
              onClick={() => openResource('https://www.ready.gov/health-emergency')}
              className="text-purple-400 hover:text-purple-300 text-sm font-medium flex items-center space-x-1"
            >
              <span>Read Guide</span>
              <ExternalLink className="w-3 h-3" />
            </button>
          </div>
          
          <div className="bg-white/10 rounded-xl p-4">
            <h4 className="font-medium text-white mb-2">Medication Safety Checklist</h4>
            <p className="text-white/70 text-sm mb-3">Ensure safe medication management</p>
            <button
              onClick={() => openResource('https://www.fda.gov/drugs/special-features/use-medicines-safely')}
              className="text-purple-400 hover:text-purple-300 text-sm font-medium flex items-center space-x-1"
            >
              <span>View Checklist</span>
              <ExternalLink className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};