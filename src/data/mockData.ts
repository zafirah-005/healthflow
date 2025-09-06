import { HealthCondition, Medication, HealthMetric, WellnessTip } from '../types';

export const mockConditions: HealthCondition[] = [
  {
    id: '1',
    name: 'Type 2 Diabetes',
    type: 'diabetes',
    severity: 'moderate',
    diagnosedDate: new Date('2022-03-15'),
    medications: [
      {
        id: '1',
        name: 'Metformin',
        dosage: '500mg',
        frequency: 'twice',
        times: ['08:00', '20:00'],
        instructions: 'Take with meals',
        startDate: new Date('2022-03-15'),
        color: '#22c55e',
        reminderEnabled: true,
      },
      {
        id: '2',
        name: 'Insulin',
        dosage: '10 units',
        frequency: 'thrice',
        times: ['07:30', '12:30', '19:30'],
        instructions: 'Inject before meals',
        startDate: new Date('2022-03-15'),
        color: '#3b82f6',
        reminderEnabled: true,
      },
    ],
  },
  {
    id: '2',
    name: 'Hypertension',
    type: 'hypertension',
    severity: 'mild',
    diagnosedDate: new Date('2021-11-20'),
    medications: [
      {
        id: '3',
        name: 'Lisinopril',
        dosage: '10mg',
        frequency: 'once',
        times: ['08:00'],
        instructions: 'Take in the morning',
        startDate: new Date('2021-11-20'),
        color: '#e879f9',
        reminderEnabled: true,
      },
    ],
  },
];

export const mockHealthMetrics: HealthMetric[] = [
  {
    id: '1',
    type: 'blood_sugar',
    value: 125,
    unit: 'mg/dL',
    timestamp: new Date('2024-01-15T08:00:00'),
    notes: 'Fasting glucose',
  },
  {
    id: '2',
    type: 'blood_pressure',
    value: { systolic: 130, diastolic: 85 },
    unit: 'mmHg',
    timestamp: new Date('2024-01-15T09:00:00'),
  },
  {
    id: '3',
    type: 'weight',
    value: 75.5,
    unit: 'kg',
    timestamp: new Date('2024-01-15T07:00:00'),
  },
];

export const wellnessTips: WellnessTip[] = [
  {
    id: '1',
    category: 'nutrition',
    title: 'Stay Hydrated',
    content: 'Drink at least 8 glasses of water daily to maintain optimal health and support medication effectiveness.',
    icon: 'Droplets',
    priority: 'high',
  },
  {
    id: '2',
    category: 'exercise',
    title: 'Take a Walk',
    content: 'A 30-minute walk after meals can help regulate blood sugar levels and improve cardiovascular health.',
    icon: 'Footprints',
    priority: 'medium',
  },
  {
    id: '3',
    category: 'mental_health',
    title: 'Practice Deep Breathing',
    content: 'Spend 5 minutes on deep breathing exercises to reduce stress and lower blood pressure naturally.',
    icon: 'Wind',
    priority: 'medium',
  },
  {
    id: '4',
    category: 'sleep',
    title: 'Maintain Sleep Schedule',
    content: 'Aim for 7-9 hours of quality sleep to support your immune system and medication absorption.',
    icon: 'Moon',
    priority: 'high',
  },
];