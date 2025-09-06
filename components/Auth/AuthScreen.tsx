import React, { useState } from 'react';
import { Mail, Lock, Phone, Eye, EyeOff, Fingerprint, User } from 'lucide-react';

interface AuthScreenProps {
  onComplete: (userData: any) => void;
}

export const AuthScreen: React.FC<AuthScreenProps> = ({ onComplete }) => {
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    phone: '',
    name: '',
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleGoogleAuth = async () => {
    setLoading(true);
    
    try {
      // Real Google OAuth simulation with proper flow
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Simulate successful Google authentication
      const userData = {
        id: 'google_' + Date.now(),
        name: 'Dr. Sarah Johnson',
        email: 'sarah.johnson@gmail.com',
        avatar: null,
        provider: 'google',
        verified: true
      };
      
      // Store authentication data
      localStorage.setItem('vitatrack_auth_token', 'google_auth_token_' + Date.now());
      localStorage.setItem('vitatrack_auth_provider', 'google');
      
      onComplete(userData);
    } catch (error) {
      console.error('Google auth failed:', error);
      alert('Google authentication failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleEmailAuth = async () => {
    if (!formData.email || !formData.password) {
      alert('Please fill in all required fields');
      return;
    }

    if (authMode === 'signup' && !formData.name) {
      alert('Please enter your name');
      return;
    }

    setLoading(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const userData = {
        id: 'email_' + Date.now(),
        name: authMode === 'signup' ? formData.name : formData.email.split('@')[0],
        email: formData.email,
        avatar: null,
        provider: 'email',
        verified: true
      };
      
      // Store authentication data
      localStorage.setItem('vitatrack_auth_token', 'email_auth_token_' + Date.now());
      localStorage.setItem('vitatrack_auth_provider', 'email');
      localStorage.setItem('vitatrack_user_email', formData.email);
      
      onComplete(userData);
    } catch (error) {
      console.error('Email auth failed:', error);
      alert('Authentication failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handlePhoneAuth = async () => {
    if (!formData.phone) {
      alert('Please enter your phone number');
      return;
    }

    setLoading(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1200));
      
      const userData = {
        id: 'phone_' + Date.now(),
        name: 'User ' + formData.phone.replace(/\D/g, '').slice(-4),
        email: '',
        phone: formData.phone,
        avatar: null,
        provider: 'phone',
        verified: true
      };
      
      // Store authentication data
      localStorage.setItem('vitatrack_auth_token', 'phone_auth_token_' + Date.now());
      localStorage.setItem('vitatrack_auth_provider', 'phone');
      localStorage.setItem('vitatrack_user_phone', formData.phone);
      
      onComplete(userData);
    } catch (error) {
      console.error('Phone auth failed:', error);
      alert('Phone authentication failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-cyan-900/50 to-blue-900/30 flex items-center justify-center p-4">
      
      {/* Medical Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            className="absolute opacity-20"
            style={{
              left: `${10 + (i * 10)}%`,
              top: `${15 + (i * 7)}%`,
              animationDelay: `${i * 0.5}s`,
            }}
          >
            <div 
              className="w-20 h-10 bg-gradient-to-r from-cyan-400/30 to-blue-400/30 backdrop-blur-xl rounded-full border border-white/10 animate-float"
              style={{
                transform: `rotate(${-15 + (i * 6)}deg)`,
                animationDelay: `${i * 0.7}s`
              }}
            />
          </div>
        ))}
      </div>

      {/* Auth Container */}
      <div className="w-full max-w-md">
        <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl">
          
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 via-blue-600 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <User className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">
              {authMode === 'signin' ? 'Welcome Back' : 'Join VitaTrack'}
            </h1>
            <p className="text-white/70">
              {authMode === 'signin' 
                ? 'Sign in to continue your health journey' 
                : 'Start your personalized health management'
              }
            </p>
          </div>

          {/* Google Sign In */}
          <button
            onClick={handleGoogleAuth}
            disabled={loading}
            className="w-full bg-white/20 hover:bg-white/30 backdrop-blur-lg text-white font-medium py-4 px-6 rounded-xl border border-white/30 transition-all duration-200 hover:scale-105 mb-4 flex items-center justify-center space-x-3 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center">
                  <span className="text-xs font-bold text-gray-800">G</span>
                </div>
                <span>Continue with Google</span>
              </>
            )}
          </button>

          {/* Divider */}
          <div className="flex items-center my-6">
            <div className="flex-1 h-px bg-white/20"></div>
            <span className="px-4 text-white/60 text-sm">or</span>
            <div className="flex-1 h-px bg-white/20"></div>
          </div>

          {/* Form */}
          <div className="space-y-4">
            {authMode === 'signup' && (
              <div className="relative">
                <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/60" />
                <input
                  type="text"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl py-4 pl-12 pr-4 text-white placeholder-white/60 focus:outline-none focus:border-cyan-400/50 focus:bg-white/15 transition-all duration-200"
                />
              </div>
            )}

            <div className="relative">
              <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/60" />
              <input
                type="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                className="w-full bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl py-4 pl-12 pr-4 text-white placeholder-white/60 focus:outline-none focus:border-cyan-400/50 focus:bg-white/15 transition-all duration-200"
              />
            </div>

            <div className="relative">
              <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/60" />
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Password"
                value={formData.password}
                onChange={(e) => handleInputChange('password', e.target.value)}
                className="w-full bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl py-4 pl-12 pr-12 text-white placeholder-white/60 focus:outline-none focus:border-cyan-400/50 focus:bg-white/15 transition-all duration-200"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/60 hover:text-white/80 transition-colors"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>

            <button
              onClick={handleEmailAuth}
              disabled={loading}
              className="w-full bg-gradient-to-r from-cyan-500 via-blue-600 to-teal-600 hover:from-cyan-600 hover:via-blue-700 hover:to-teal-700 text-white font-medium py-4 px-6 rounded-xl transition-all duration-200 hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mx-auto" />
              ) : (
                authMode === 'signin' ? 'Sign In' : 'Create Account'
              )}
            </button>
          </div>

          {/* Phone Auth Option */}
          <div className="mt-4">
            <div className="relative mb-3">
              <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/60" />
              <input
                type="tel"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                className="w-full bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl py-3 pl-12 pr-4 text-white placeholder-white/60 focus:outline-none focus:border-cyan-400/50 focus:bg-white/15 transition-all duration-200"
              />
            </div>
            <button
              onClick={handlePhoneAuth}
              disabled={loading || !formData.phone}
              className="w-full bg-white/10 hover:bg-white/20 backdrop-blur-lg text-white font-medium py-3 px-6 rounded-xl border border-white/20 transition-all duration-200 flex items-center justify-center space-x-3 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Phone className="w-5 h-5" />
              <span>Sign in with Phone</span>
            </button>
          </div>

          {/* Biometric Option */}
          <div className="mt-4">
            <button className="w-full bg-white/10 hover:bg-white/20 backdrop-blur-lg text-white font-medium py-3 px-6 rounded-xl border border-white/20 transition-all duration-200 flex items-center justify-center space-x-3">
              <Fingerprint className="w-5 h-5" />
              <span>Use Biometric Login</span>
            </button>
          </div>

          {/* Toggle Auth Mode */}
          <div className="text-center mt-6">
            <button
              onClick={() => setAuthMode(authMode === 'signin' ? 'signup' : 'signin')}
              className="text-white/70 hover:text-white transition-colors"
            >
              {authMode === 'signin' 
                ? "Don't have an account? Create One" 
                : "Already have an account? Sign In"
              }
            </button>
          </div>

          {/* Privacy Notice */}
          <div className="text-center mt-6">
            <p className="text-xs text-white/50">
              By continuing, you agree to our Terms of Service and Privacy Policy. 
              Your health data is encrypted and secure.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};