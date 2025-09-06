import React, { useEffect, useState } from 'react';
import { Heart, Shield, Activity, Brain, Zap, Pill, Droplets, Stethoscope, Plus } from 'lucide-react';

interface IntroSceneProps {
  onComplete: () => void;
}

export const IntroScene: React.FC<IntroSceneProps> = ({ onComplete }) => {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    console.log('IntroScene mounted');
    const timeouts = [
      setTimeout(() => setStage(1), 800),   // Background fade in
      setTimeout(() => setStage(2), 1500),  // Logo emergence
      setTimeout(() => setStage(3), 2500),  // App name glow
      setTimeout(() => setStage(4), 3500),  // Feature icons
      setTimeout(() => setStage(5), 4500),  // Description text
      setTimeout(() => setStage(6), 6000),  // Call to action
      setTimeout(() => {
        console.log('IntroScene completing');
        onComplete();
      }, 8000),         // Complete
    ];

    return () => {
      console.log('IntroScene cleanup');
      timeouts.forEach(clearTimeout);
    };
  }, [onComplete]);

  const features = [
    { icon: Heart, label: 'Smart Alerts', delay: '0s' },
    { icon: Activity, label: 'Health Tracking', delay: '0.2s' },
    { icon: Brain, label: 'AI Insights', delay: '0.4s' },
    { icon: Shield, label: 'Emergency Ready', delay: '0.6s' },
    { icon: Zap, label: 'Lifestyle Coach', delay: '0.8s' },
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-gradient-to-br from-slate-900 via-cyan-900/50 to-blue-900/30">
      
      {/* Medical-themed Glassmorphic Background inspired by reference image */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating Medical Elements - Pills, Capsules, Medical Icons */}
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className={`absolute transition-all duration-3000 ${
              stage >= 1 ? 'opacity-70' : 'opacity-0'
            }`}
            style={{
              left: `${5 + (i * 6)}%`,
              top: `${10 + (i * 5)}%`,
              animationDelay: `${i * 0.3}s`,
            }}
          >
            {i % 4 === 0 ? (
              // Medical Cross
              <div 
                className="w-12 h-12 bg-gradient-to-r from-cyan-400/30 via-blue-400/35 to-teal-400/30 backdrop-blur-xl rounded-lg border border-white/20 shadow-2xl animate-float flex items-center justify-center"
                style={{
                  transform: `rotate(${-15 + (i * 6)}deg)`,
                  animationDelay: `${i * 0.5}s`
                }}
              >
                <Plus className="w-6 h-6 text-cyan-300/80" />
              </div>
            ) : i % 4 === 1 ? (
              // Pill shape
              <div 
                className="w-16 h-8 bg-gradient-to-r from-cyan-400/25 via-blue-400/30 to-teal-400/25 backdrop-blur-xl rounded-full border border-white/20 shadow-2xl animate-float"
                style={{
                  transform: `rotate(${-20 + (i * 8)}deg)`,
                  animationDelay: `${i * 0.6}s`
                }}
              >
                <div className="absolute inset-1 bg-gradient-to-r from-white/15 to-transparent rounded-full" />
              </div>
            ) : i % 4 === 2 ? (
              // Capsule shape
              <div 
                className="w-10 h-18 bg-gradient-to-b from-cyan-400/25 via-transparent to-blue-400/25 backdrop-blur-xl rounded-full border border-white/20 shadow-2xl animate-float"
                style={{
                  transform: `rotate(${-15 + (i * 6)}deg)`,
                  animationDelay: `${i * 0.7}s`
                }}
              >
                <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-cyan-300/30 to-transparent rounded-t-full" />
                <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-blue-300/30 to-transparent rounded-b-full" />
              </div>
            ) : (
              // Stethoscope/Medical icon
              <div 
                className="w-14 h-14 bg-gradient-to-br from-cyan-400/25 via-blue-400/30 to-teal-400/25 backdrop-blur-xl rounded-xl border border-white/20 shadow-2xl animate-float flex items-center justify-center"
                style={{
                  transform: `rotate(${-25 + (i * 10)}deg)`,
                  animationDelay: `${i * 0.5}s`
                }}
              >
                <Stethoscope className="w-7 h-7 text-cyan-300/70" />
              </div>
            )}
          </div>
        ))}

        {/* Large Medical Icons Floating */}
        <div className={`absolute top-20 left-20 transition-all duration-2000 ${stage >= 1 ? 'opacity-40' : 'opacity-0'}`}>
          <div className="w-20 h-20 bg-cyan-400/20 backdrop-blur-xl rounded-2xl flex items-center justify-center border border-cyan-300/30 animate-float">
            <Pill className="w-10 h-10 text-cyan-300/80" />
          </div>
        </div>

        <div className={`absolute top-40 right-32 transition-all duration-2000 ${stage >= 1 ? 'opacity-40' : 'opacity-0'}`} style={{ animationDelay: '1s' }}>
          <div className="w-24 h-24 bg-blue-400/20 backdrop-blur-xl rounded-2xl flex items-center justify-center border border-blue-300/30 animate-float">
            <Droplets className="w-12 h-12 text-blue-300/80" />
          </div>
        </div>

        <div className={`absolute bottom-32 left-32 transition-all duration-2000 ${stage >= 1 ? 'opacity-40' : 'opacity-0'}`} style={{ animationDelay: '2s' }}>
          <div className="w-22 h-22 bg-teal-400/20 backdrop-blur-xl rounded-2xl flex items-center justify-center border border-teal-300/30 animate-float">
            <Heart className="w-10 h-10 text-teal-300/80" />
          </div>
        </div>

        {/* Flowing Medical Particles */}
        <div className="absolute inset-0">
          {[...Array(25)].map((_, i) => (
            <div
              key={i}
              className={`absolute w-2 h-2 bg-gradient-to-r from-cyan-400/60 to-blue-400/60 rounded-full animate-float transition-opacity duration-2000 ${
                stage >= 1 ? 'opacity-60' : 'opacity-0'
              }`}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${i * 0.2}s`,
                animationDuration: `${4 + Math.random() * 2}s`
              }}
            />
          ))}
        </div>

        {/* Medical-themed gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/20 via-blue-900/10 to-teal-900/20" />
      </div>

      {/* Main Content Container */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-8">
        
        {/* Logo Section */}
        <div 
          className={`relative mb-8 transition-all duration-2000 ease-out ${
            stage >= 2 ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-12 scale-75'
          }`}
        >
          <div className="relative">
            <div className="w-28 h-28 bg-gradient-to-br from-cyan-500/90 via-blue-600/90 to-teal-600/90 rounded-3xl flex items-center justify-center shadow-2xl backdrop-blur-lg border border-cyan-300/40 animate-float">
              <Heart className="w-14 h-14 text-white animate-pulse-slow" />
            </div>
            
            {/* Logo Glow Effects - Medical themed */}
            <div className="absolute inset-0 w-28 h-28 bg-gradient-to-br from-cyan-500/60 via-blue-600/60 to-teal-600/60 rounded-3xl blur-xl animate-pulse-slow" />
            <div className="absolute inset-0 w-28 h-28 bg-gradient-to-br from-cyan-400/40 via-blue-500/40 to-teal-500/40 rounded-3xl blur-2xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
          </div>
        </div>

        {/* App Name with Medical Glowing Text */}
        <div 
          className={`mb-6 transition-all duration-2000 ease-out ${
            stage >= 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h1 className="text-6xl font-bold mb-2 relative">
            <span 
              className="bg-gradient-to-r from-cyan-200 via-blue-200 to-teal-200 bg-clip-text text-transparent animate-pulse-slow"
              style={{
                textShadow: `
                  0 0 20px rgba(34, 211, 238, 0.5),
                  0 0 40px rgba(59, 130, 246, 0.3),
                  0 0 60px rgba(20, 184, 166, 0.2)
                `,
                filter: 'drop-shadow(0 0 10px rgba(255, 255, 255, 0.3))'
              }}
            >
              VitaTrack
            </span>
          </h1>
          <p className="text-xl text-white/80 font-light tracking-wide">
            Your Personal Health Companion
          </p>
        </div>

        {/* Feature Icons */}
        <div 
          className={`flex space-x-6 mb-8 transition-all duration-2000 ease-out ${
            stage >= 4 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.label}
                className="flex flex-col items-center space-y-2 animate-fade-in"
                style={{ animationDelay: feature.delay }}
              >
                <div className="w-12 h-12 bg-cyan-400/20 backdrop-blur-lg rounded-xl flex items-center justify-center border border-cyan-300/30 shadow-lg hover:scale-110 transition-transform duration-300">
                  <Icon className="w-6 h-6 text-cyan-200" />
                </div>
                <span className="text-xs text-white/70 font-medium">{feature.label}</span>
              </div>
            );
          })}
        </div>

        {/* Description Text */}
        <div 
          className={`max-w-2xl mb-8 transition-all duration-2000 ease-out ${
            stage >= 5 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <div className="bg-cyan-400/10 backdrop-blur-xl rounded-2xl p-6 border border-cyan-300/20 shadow-xl">
            <p className="text-white/90 text-lg leading-relaxed font-light">
              A beautifully crafted health assistant built to empower individuals managing chronic conditions—
              <span className="text-cyan-200 font-medium"> diabetes, hypertension, cholesterol</span>—
              with <span className="text-blue-200 font-medium">smart alerts</span>, 
              <span className="text-teal-200 font-medium"> visual tracking</span>, and 
              <span className="text-cyan-200 font-medium"> lifestyle coaching</span>.
            </p>
          </div>
        </div>

        {/* Call to Action */}
        <div 
          className={`transition-all duration-2000 ease-out ${
            stage >= 6 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <div className="flex flex-col items-center space-y-4">
            <p className="text-white/70 text-lg font-light tracking-wide animate-pulse-slow">
              Take control with clarity, calm, and confidence
            </p>
            
            {/* Animated Progress Indicator */}
            <div className="flex space-x-2">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className="w-2 h-2 bg-cyan-400/60 rounded-full animate-pulse-slow"
                  style={{ animationDelay: `${i * 0.3}s` }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Medical Vignette */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black/30" />
    </div>
  );
};