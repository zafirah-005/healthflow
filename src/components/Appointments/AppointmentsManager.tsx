import React, { useState } from 'react';
import { Calendar, Clock, MapPin, User, Plus, Trash2, Phone } from 'lucide-react';
import { Appointment } from '../../types';

interface AppointmentsManagerProps {
  appointments: Appointment[];
  onAddAppointment: (appointment: Omit<Appointment, 'id'>) => void;
  onDeleteAppointment: (id: string) => void;
}

export const AppointmentsManager: React.FC<AppointmentsManagerProps> = ({
  appointments,
  onAddAppointment,
  onDeleteAppointment
}) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newAppointment, setNewAppointment] = useState({
    doctorName: '',
    specialty: '',
    date: '',
    time: '',
    location: '',
    reason: '',
    phone: '',
    notes: ''
  });

  const handleAddAppointment = () => {
    if (newAppointment.doctorName && newAppointment.date && newAppointment.time) {
      onAddAppointment({
        ...newAppointment,
        datetime: new Date(`${newAppointment.date}T${newAppointment.time}`)
      });
      
      setNewAppointment({
        doctorName: '',
        specialty: '',
        date: '',
        time: '',
        location: '',
        reason: '',
        phone: '',
        notes: ''
      });
      setShowAddForm(false);
    }
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }).format(date);
  };

  const formatTime = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    }).format(date);
  };

  const isUpcoming = (date: Date) => {
    return date > new Date();
  };

  const upcomingAppointments = appointments.filter(apt => isUpcoming(apt.datetime));
  const pastAppointments = appointments.filter(apt => !isUpcoming(apt.datetime));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Appointments</h1>
          <p className="text-white/70">Manage your medical appointments</p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="bg-gradient-to-r from-pink-500 via-purple-600 to-blue-600 hover:from-pink-600 hover:via-purple-700 hover:to-blue-700 text-white font-medium py-3 px-6 rounded-xl transition-all duration-200 hover:scale-105 shadow-lg flex items-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>Schedule Appointment</span>
        </button>
      </div>

      {/* Add Appointment Form */}
      {showAddForm && (
        <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
          <h3 className="text-xl font-semibold text-white mb-6">Schedule New Appointment</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">Doctor Name</label>
              <input
                type="text"
                value={newAppointment.doctorName}
                onChange={(e) => setNewAppointment(prev => ({ ...prev, doctorName: e.target.value }))}
                className="w-full bg-white/10 border border-white/20 rounded-xl py-3 px-4 text-white placeholder-white/60 focus:outline-none focus:border-purple-400/50"
                placeholder="Dr. Smith"
              />
            </div>

            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">Specialty</label>
              <input
                type="text"
                value={newAppointment.specialty}
                onChange={(e) => setNewAppointment(prev => ({ ...prev, specialty: e.target.value }))}
                className="w-full bg-white/10 border border-white/20 rounded-xl py-3 px-4 text-white placeholder-white/60 focus:outline-none focus:border-purple-400/50"
                placeholder="Cardiologist"
              />
            </div>

            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">Date</label>
              <input
                type="date"
                value={newAppointment.date}
                onChange={(e) => setNewAppointment(prev => ({ ...prev, date: e.target.value }))}
                className="w-full bg-white/10 border border-white/20 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-purple-400/50"
              />
            </div>

            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">Time</label>
              <input
                type="time"
                value={newAppointment.time}
                onChange={(e) => setNewAppointment(prev => ({ ...prev, time: e.target.value }))}
                className="w-full bg-white/10 border border-white/20 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-purple-400/50"
              />
            </div>

            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">Location</label>
              <input
                type="text"
                value={newAppointment.location}
                onChange={(e) => setNewAppointment(prev => ({ ...prev, location: e.target.value }))}
                className="w-full bg-white/10 border border-white/20 rounded-xl py-3 px-4 text-white placeholder-white/60 focus:outline-none focus:border-purple-400/50"
                placeholder="Medical Center"
              />
            </div>

            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">Phone</label>
              <input
                type="tel"
                value={newAppointment.phone}
                onChange={(e) => setNewAppointment(prev => ({ ...prev, phone: e.target.value }))}
                className="w-full bg-white/10 border border-white/20 rounded-xl py-3 px-4 text-white placeholder-white/60 focus:outline-none focus:border-purple-400/50"
                placeholder="+1-555-0123"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-white/80 text-sm font-medium mb-2">Reason for Visit</label>
              <input
                type="text"
                value={newAppointment.reason}
                onChange={(e) => setNewAppointment(prev => ({ ...prev, reason: e.target.value }))}
                className="w-full bg-white/10 border border-white/20 rounded-xl py-3 px-4 text-white placeholder-white/60 focus:outline-none focus:border-purple-400/50"
                placeholder="Regular checkup"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-white/80 text-sm font-medium mb-2">Notes</label>
              <textarea
                value={newAppointment.notes}
                onChange={(e) => setNewAppointment(prev => ({ ...prev, notes: e.target.value }))}
                className="w-full bg-white/10 border border-white/20 rounded-xl py-3 px-4 text-white placeholder-white/60 focus:outline-none focus:border-purple-400/50 h-20 resize-none"
                placeholder="Any additional notes..."
              />
            </div>
          </div>

          <div className="flex space-x-4 mt-6">
            <button
              onClick={handleAddAppointment}
              className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-medium py-3 px-6 rounded-xl transition-all duration-200"
            >
              Schedule Appointment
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

      {/* Upcoming Appointments */}
      {upcomingAppointments.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">Upcoming Appointments</h2>
          <div className="space-y-4">
            {upcomingAppointments.map(appointment => (
              <div key={appointment.id} className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-200">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="w-12 h-12 bg-blue-500/30 rounded-xl flex items-center justify-center">
                        <User className="w-6 h-6 text-blue-400" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-white">{appointment.doctorName}</h3>
                        <p className="text-white/70">{appointment.specialty}</p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-white/80">
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4" />
                        <span>{formatDate(appointment.datetime)}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4" />
                        <span>{formatTime(appointment.datetime)}</span>
                      </div>
                      {appointment.location && (
                        <div className="flex items-center space-x-2">
                          <MapPin className="w-4 h-4" />
                          <span>{appointment.location}</span>
                        </div>
                      )}
                    </div>
                    
                    {appointment.reason && (
                      <div className="mt-3">
                        <p className="text-white/70"><strong>Reason:</strong> {appointment.reason}</p>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center space-x-2 ml-4">
                    {appointment.phone && (
                      <button
                        onClick={() => window.open(`tel:${appointment.phone}`, '_self')}
                        className="p-2 rounded-lg bg-green-500/30 text-green-400 hover:bg-green-500/50 transition-colors"
                      >
                        <Phone className="w-4 h-4" />
                      </button>
                    )}
                    <button
                      onClick={() => onDeleteAppointment(appointment.id)}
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
      )}

      {/* Past Appointments */}
      {pastAppointments.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">Past Appointments</h2>
          <div className="space-y-4">
            {pastAppointments.map(appointment => (
              <div key={appointment.id} className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 opacity-75">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="w-12 h-12 bg-gray-500/30 rounded-xl flex items-center justify-center">
                        <User className="w-6 h-6 text-gray-400" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-white/80">{appointment.doctorName}</h3>
                        <p className="text-white/60">{appointment.specialty}</p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-white/60">
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4" />
                        <span>{formatDate(appointment.datetime)}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4" />
                        <span>{formatTime(appointment.datetime)}</span>
                      </div>
                      {appointment.location && (
                        <div className="flex items-center space-x-2">
                          <MapPin className="w-4 h-4" />
                          <span>{appointment.location}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <button
                    onClick={() => onDeleteAppointment(appointment.id)}
                    className="p-2 rounded-lg bg-red-500/20 text-red-400/60 hover:bg-red-500/30 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {appointments.length === 0 && (
        <div className="text-center py-16">
          <div className="w-16 h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Calendar className="w-8 h-8 text-blue-400" />
          </div>
          <h3 className="text-lg font-medium text-white mb-2">No appointments scheduled</h3>
          <p className="text-white/60 mb-6">Schedule your first appointment to get started</p>
          <button
            onClick={() => setShowAddForm(true)}
            className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-medium py-3 px-6 rounded-xl transition-all duration-200"
          >
            Schedule Appointment
          </button>
        </div>
      )}
    </div>
  );
};