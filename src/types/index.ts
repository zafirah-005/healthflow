export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string | null;
  conditions: HealthCondition[];
  preferences: UserPreferences;
}

export interface HealthCondition {
  id: string;
  name: string;
  type: 'diabetes' | 'hypertension' | 'cholesterol' | 'heart' | 'other';
  severity: 'mild' | 'moderate' | 'severe';
  diagnosedDate: Date;
  medications: Medication[];
}

export interface Medication {
  id: string;
  name: string;
  type: 'tablet' | 'capsule' | 'liquid' | 'injection';
  dosage: string;
  frequency: 'once' | 'twice' | 'thrice' | 'custom';
  times: string[];
  instructions: string;
  startDate: Date;
  endDate?: Date;
  color: string;
  reminderEnabled: boolean;
  photo?: string | null;
}

export interface HealthMetric {
  id: string;
  type: 'blood_sugar' | 'blood_pressure' | 'cholesterol' | 'weight' | 'heart_rate';
  value: number | { systolic: number; diastolic: number };
  unit: string;
  timestamp: Date;
  notes?: string;
}

export interface UserPreferences {
  theme: 'light' | 'dark' | 'system';
  notifications: boolean;
  reminderSound: boolean;
  language: string;
}

export interface WellnessTip {
  id: string;
  category: 'nutrition' | 'exercise' | 'mental_health' | 'sleep' | 'general';
  title: string;
  content: string;
  icon: string;
  priority: 'low' | 'medium' | 'high';
}

export interface Habit {
  id: string;
  title: string;
  description: string;
  icon: string;
  completed: boolean;
  streak: number;
  category: 'exercise' | 'nutrition' | 'hydration' | 'sleep' | 'mindfulness';
}

export interface EmergencyContact {
  id: string;
  name: string;
  relationship: string;
  phone: string;
  isPrimary: boolean;
}

export interface MedicalInfo {
  conditions: string[];
  medications: string[];
  allergies: string[];
  bloodType: string;
  emergencyNotes: string;
}

export interface MedicationLog {
  id: string;
  medicationId: string;
  timestamp: Date;
  status: 'taken' | 'skipped' | 'missed';
  notes?: string;
}

export interface Settings {
  notifications: {
    medication: boolean;
    hydration: boolean;
    wellness: boolean;
    habits: boolean;
    doNotDisturb: boolean;
    sound: boolean;
    vibration: boolean;
  };
  privacy: {
    biometricLock: boolean;
    autoLockTimeout: number;
    stealthMode: boolean;
    emergencyCardVisible: boolean;
  };
  sync: {
    googleFit: boolean;
    appleHealth: boolean;
    fitbit: boolean;
    cloudBackup: boolean;
  };
  theme: {
    mode: 'dark' | 'light';
    animatedBackground: boolean;
    soundEffects: boolean;
    haptics: boolean;
  };
  accessibility: {
    textSize: 'small' | 'medium' | 'large' | 'extra-large';
    textColor: 'white' | 'blue' | 'green' | 'yellow';
    highContrast: boolean;
  };
}

export interface Appointment {
  id: string;
  doctorName: string;
  specialty: string;
  datetime: Date;
  location: string;
  reason: string;
  phone?: string;
  notes?: string;
}