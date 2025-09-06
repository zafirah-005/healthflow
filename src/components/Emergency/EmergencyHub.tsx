import React, { useState } from 'react';
import { Phone, MapPin, AlertTriangle, Heart, User, Droplets, Pill, Shield, Navigation, Plus, Edit, Trash2, Save, X } from 'lucide-react';

interface EmergencyContact {
  id: string;
  name: string;
  relationship: string;
  phone: string;
  isPrimary: boolean;
}

interface MedicalInfo {
  conditions: string[];
  medications: string[];
  allergies: string[];
  bloodType: string;
  emergencyNotes: string;
}

interface EmergencyHubProps {
  contacts: EmergencyContact[];
  medicalInfo: MedicalInfo;
  onUpdateContacts: (contacts: EmergencyContact[]) => void;
  onUpdateMedicalInfo: (info: MedicalInfo) => void;
}

export const EmergencyHub: React.FC<EmergencyHubProps> = ({
  contacts,
  medicalInfo,
  onUpdateContacts,
  onUpdateMedicalInfo,
}) => {
  const [activeTab, setActiveTab] = useState<'sos' | 'card' | 'contacts'>('sos');
  const [emergencyActive, setEmergencyActive] = useState(false);
  const [editingContact, setEditingContact] = useState<string | null>(null);
  const [editingMedicalCard, setEditingMedicalCard] = useState(false);
  const [showAddContact, setShowAddContact] = useState(false);
  
  const [newContact, setNewContact] = useState({
    name: '',
    relationship: '',
    phone: '',
    isPrimary: false
  });

  const [editedMedicalInfo, setEditedMedicalInfo] = useState(medicalInfo);

  const handleEmergencyCall = (type: 'hospital' | 'police' | 'fire') => {
    setEmergencyActive(true);
    
    // Simulate emergency actions
    setTimeout(() => {
      // Open Google Maps with nearest location
      const queries = {
        hospital: 'nearest hospital',
        police: 'nearest police station',
        fire: 'nearest fire station'
      };
      
      const query = encodeURIComponent(queries[type]);
      window.open(`https://www.google.com/maps/search/${query}`, '_blank');
      
      // Send emergency message to primary contact
      const primaryContact = contacts.find(c => c.isPrimary);
      if (primaryContact) {
        const message = `🚨 EMERGENCY ALERT 🚨\n\nPatient: ${localStorage.getItem('vitatrack_user') ? JSON.parse(localStorage.getItem('vitatrack_user')!).name : 'Unknown'}\n\nMedical Conditions: ${medicalInfo.conditions.join(', ')}\nBlood Type: ${medicalInfo.bloodType}\nMedications: ${medicalInfo.medications.join(', ')}\nAllergies: ${medicalInfo.allergies.join(', ')}\n\nEmergency Notes: ${medicalInfo.emergencyNotes}\n\nLocation: [GPS coordinates would be shared here]\n\nPlease respond immediately or contact emergency services.`;
        
        // Simulate sending SMS
        const smsUrl = `sms:${primaryContact.phone}?body=${encodeURIComponent(message)}`;
        window.open(smsUrl, '_self');
        
        console.log(`Emergency message sent to ${primaryContact.name}: ${message}`);
      }
      
      setEmergencyActive(false);
    }, 2000);
  };

  const handleAddContact = () => {
    if (newContact.name && newContact.phone) {
      const contact: EmergencyContact = {
        id: Date.now().toString(),
        ...newContact
      };
      
      onUpdateContacts([...contacts, contact]);
      setNewContact({ name: '', relationship: '', phone: '', isPrimary: false });
      setShowAddContact(false);
    }
  };

  const handleEditContact = (id: string, updates: Partial<EmergencyContact>) => {
    const updatedContacts = contacts.map(contact =>
      contact.id === id ? { ...contact, ...updates } : contact
    );
    onUpdateContacts(updatedContacts);
    setEditingContact(null);
  };

  const handleDeleteContact = (id: string) => {
    const updatedContacts = contacts.filter(contact => contact.id !== id);
    onUpdateContacts(updatedContacts);
  };

  const handleSaveMedicalInfo = () => {
    onUpdateMedicalInfo(editedMedicalInfo);
    setEditingMedicalCard(false);
  };

  const renderSOSScreen = () => (
    <div className="space-y-6">
      <div className="text-center">
        <div className="w-24 h-24 bg-gradient-to-r from-red-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-2xl animate-pulse">
          <AlertTriangle className="w-12 h-12 text-white" />
        </div>
        <h2 className="text-3xl font-bold text-white mb-2">Emergency Response</h2>
        <p className="text-white/70">Quick access to emergency services and contacts</p>
      </div>

      {emergencyActive && (
        <div className="bg-red-500/20 backdrop-blur-xl rounded-2xl p-6 border border-red-400/30 text-center">
          <div className="animate-spin w-8 h-8 border-4 border-red-400 border-t-transparent rounded-full mx-auto mb-4" />
          <p className="text-red-400 font-medium">Activating emergency response...</p>
          <p className="text-white/70 text-sm mt-2">Finding nearest services and notifying contacts</p>
        </div>
      )}

      {/* Emergency Services */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button
          onClick={() => handleEmergencyCall('hospital')}
          disabled={emergencyActive}
          className="bg-red-500/20 hover:bg-red-500/30 backdrop-blur-xl rounded-2xl p-6 border border-red-400/30 transition-all duration-200 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <div className="text-center">
            <div className="w-16 h-16 bg-red-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <Heart className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Hospital</h3>
            <p className="text-white/70 text-sm">Find nearest hospital and call emergency services</p>
          </div>
        </button>

        <button
          onClick={() => handleEmergencyCall('police')}
          disabled={emergencyActive}
          className="bg-blue-500/20 hover:bg-blue-500/30 backdrop-blur-xl rounded-2xl p-6 border border-blue-400/30 transition-all duration-200 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Police</h3>
            <p className="text-white/70 text-sm">Contact police and share location</p>
          </div>
        </button>

        <button
          onClick={() => handleEmergencyCall('fire')}
          disabled={emergencyActive}
          className="bg-orange-500/20 hover:bg-orange-500/30 backdrop-blur-xl rounded-2xl p-6 border border-orange-400/30 transition-all duration-200 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <div className="text-center">
            <div className="w-16 h-16 bg-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <AlertTriangle className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Fire Dept</h3>
            <p className="text-white/70 text-sm">Contact fire department for emergencies</p>
          </div>
        </button>
      </div>

      {/* Quick Contact */}
      <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
        <h3 className="text-xl font-semibold text-white mb-4">Emergency Contacts</h3>
        <div className="space-y-3">
          {contacts.filter(c => c.isPrimary).map(contact => (
            <div key={contact.id} className="flex items-center justify-between p-4 bg-white/10 rounded-xl">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="font-medium text-white">{contact.name}</h4>
                  <p className="text-sm text-white/70">{contact.relationship}</p>
                </div>
              </div>
              <button
                onClick={() => window.open(`tel:${contact.phone}`, '_self')}
                className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-colors flex items-center space-x-2"
              >
                <Phone className="w-4 h-4" />
                <span>Call</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderMedicalCard = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Medical Emergency Card</h2>
          <p className="text-white/70">Critical medical information for first responders</p>
        </div>
        <button
          onClick={() => setEditingMedicalCard(!editingMedicalCard)}
          className="bg-blue-500/30 hover:bg-blue-500/50 text-blue-400 px-4 py-2 rounded-lg transition-colors flex items-center space-x-2"
        >
          <Edit className="w-4 h-4" />
          <span>{editingMedicalCard ? 'Cancel' : 'Edit'}</span>
        </button>
      </div>

      <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
        {editingMedicalCard ? (
          <div className="space-y-6">
            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">Blood Type</label>
              <input
                type="text"
                value={editedMedicalInfo.bloodType}
                onChange={(e) => setEditedMedicalInfo(prev => ({ ...prev, bloodType: e.target.value }))}
                className="w-full bg-white/10 border border-white/20 rounded-xl py-3 px-4 text-white placeholder-white/60 focus:outline-none focus:border-cyan-400/50"
              />
            </div>

            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">Medical Conditions (comma separated)</label>
              <input
                type="text"
                value={editedMedicalInfo.conditions.join(', ')}
                onChange={(e) => setEditedMedicalInfo(prev => ({ ...prev, conditions: e.target.value.split(', ').filter(c => c.trim()) }))}
                className="w-full bg-white/10 border border-white/20 rounded-xl py-3 px-4 text-white placeholder-white/60 focus:outline-none focus:border-cyan-400/50"
              />
            </div>

            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">Current Medications (comma separated)</label>
              <input
                type="text"
                value={editedMedicalInfo.medications.join(', ')}
                onChange={(e) => setEditedMedicalInfo(prev => ({ ...prev, medications: e.target.value.split(', ').filter(m => m.trim()) }))}
                className="w-full bg-white/10 border border-white/20 rounded-xl py-3 px-4 text-white placeholder-white/60 focus:outline-none focus:border-cyan-400/50"
              />
            </div>

            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">Allergies (comma separated)</label>
              <input
                type="text"
                value={editedMedicalInfo.allergies.join(', ')}
                onChange={(e) => setEditedMedicalInfo(prev => ({ ...prev, allergies: e.target.value.split(', ').filter(a => a.trim()) }))}
                className="w-full bg-white/10 border border-white/20 rounded-xl py-3 px-4 text-white placeholder-white/60 focus:outline-none focus:border-cyan-400/50"
              />
            </div>

            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">Emergency Notes</label>
              <textarea
                value={editedMedicalInfo.emergencyNotes}
                onChange={(e) => setEditedMedicalInfo(prev => ({ ...prev, emergencyNotes: e.target.value }))}
                className="w-full bg-white/10 border border-white/20 rounded-xl py-3 px-4 text-white placeholder-white/60 focus:outline-none focus:border-cyan-400/50 h-20 resize-none"
              />
            </div>

            <div className="flex space-x-4">
              <button
                onClick={handleSaveMedicalInfo}
                className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg transition-colors flex items-center space-x-2"
              >
                <Save className="w-4 h-4" />
                <span>Save Changes</span>
              </button>
              <button
                onClick={() => {
                  setEditedMedicalInfo(medicalInfo);
                  setEditingMedicalCard(false);
                }}
                className="bg-gray-500/30 hover:bg-gray-500/50 text-white px-6 py-2 rounded-lg transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Blood Type */}
            <div className="bg-red-500/20 rounded-xl p-4 border border-red-400/30">
              <div className="flex items-center space-x-3 mb-2">
                <Droplets className="w-6 h-6 text-red-400" />
                <h3 className="text-lg font-semibold text-white">Blood Type</h3>
              </div>
              <p className="text-2xl font-bold text-red-400">{medicalInfo.bloodType || 'Not specified'}</p>
            </div>

            {/* Emergency Contact */}
            <div className="bg-green-500/20 rounded-xl p-4 border border-green-400/30">
              <div className="flex items-center space-x-3 mb-2">
                <Phone className="w-6 h-6 text-green-400" />
                <h3 className="text-lg font-semibold text-white">Emergency Contact</h3>
              </div>
              {contacts.find(c => c.isPrimary) ? (
                <div>
                  <p className="text-lg font-bold text-green-400">{contacts.find(c => c.isPrimary)?.name}</p>
                  <p className="text-white/70">{contacts.find(c => c.isPrimary)?.phone}</p>
                </div>
              ) : (
                <p className="text-white/60">No primary contact set</p>
              )}
            </div>

            {/* Medical Conditions */}
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <Heart className="w-6 h-6 text-purple-400" />
                <h3 className="text-lg font-semibold text-white">Medical Conditions</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {medicalInfo.conditions.map((condition, index) => (
                  <span key={index} className="px-3 py-1 bg-purple-500/30 text-purple-200 rounded-full text-sm">
                    {condition}
                  </span>
                ))}
              </div>
            </div>

            {/* Current Medications */}
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <Pill className="w-6 h-6 text-blue-400" />
                <h3 className="text-lg font-semibold text-white">Current Medications</h3>
              </div>
              <div className="space-y-2">
                {medicalInfo.medications.map((medication, index) => (
                  <div key={index} className="flex items-center space-x-2 p-2 bg-white/5 rounded-lg">
                    <div className="w-2 h-2 bg-blue-400 rounded-full" />
                    <span className="text-white/80">{medication}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Allergies */}
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <AlertTriangle className="w-6 h-6 text-orange-400" />
                <h3 className="text-lg font-semibold text-white">Allergies</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {medicalInfo.allergies.map((allergy, index) => (
                  <span key={index} className="px-3 py-1 bg-orange-500/30 text-orange-200 rounded-full text-sm">
                    ⚠️ {allergy}
                  </span>
                ))}
              </div>
            </div>

            {/* Emergency Notes */}
            {medicalInfo.emergencyNotes && (
              <div className="md:col-span-2">
                <h3 className="text-lg font-semibold text-white mb-2">Emergency Notes</h3>
                <div className="p-4 bg-white/5 rounded-xl">
                  <p className="text-white/80">{medicalInfo.emergencyNotes}</p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );

  const renderContacts = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Emergency Contacts</h2>
          <p className="text-white/70">Manage your emergency contact list</p>
        </div>
        <button
          onClick={() => setShowAddContact(true)}
          className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-medium py-3 px-6 rounded-xl transition-all duration-200 hover:scale-105 shadow-lg flex items-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>Add Contact</span>
        </button>
      </div>

      {/* Add Contact Form */}
      {showAddContact && (
        <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
          <h3 className="text-xl font-semibold text-white mb-4">Add Emergency Contact</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Full Name"
              value={newContact.name}
              onChange={(e) => setNewContact(prev => ({ ...prev, name: e.target.value }))}
              className="w-full bg-white/10 border border-white/20 rounded-xl py-3 px-4 text-white placeholder-white/60 focus:outline-none focus:border-cyan-400/50"
            />
            <input
              type="text"
              placeholder="Relationship"
              value={newContact.relationship}
              onChange={(e) => setNewContact(prev => ({ ...prev, relationship: e.target.value }))}
              className="w-full bg-white/10 border border-white/20 rounded-xl py-3 px-4 text-white placeholder-white/60 focus:outline-none focus:border-cyan-400/50"
            />
            <input
              type="tel"
              placeholder="Phone Number"
              value={newContact.phone}
              onChange={(e) => setNewContact(prev => ({ ...prev, phone: e.target.value }))}
              className="w-full bg-white/10 border border-white/20 rounded-xl py-3 px-4 text-white placeholder-white/60 focus:outline-none focus:border-cyan-400/50"
            />
            <label className="flex items-center space-x-2 text-white">
              <input
                type="checkbox"
                checked={newContact.isPrimary}
                onChange={(e) => setNewContact(prev => ({ ...prev, isPrimary: e.target.checked }))}
                className="w-4 h-4 text-green-600 bg-white/10 border-white/20 rounded focus:ring-green-500"
              />
              <span>Primary Contact</span>
            </label>
          </div>
          <div className="flex space-x-4 mt-4">
            <button
              onClick={handleAddContact}
              className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg transition-colors"
            >
              Add Contact
            </button>
            <button
              onClick={() => setShowAddContact(false)}
              className="bg-gray-500/30 hover:bg-gray-500/50 text-white px-6 py-2 rounded-lg transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Contacts List */}
      <div className="space-y-4">
        {contacts.map(contact => (
          <div key={contact.id} className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
            {editingContact === contact.id ? (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    value={contact.name}
                    onChange={(e) => handleEditContact(contact.id, { name: e.target.value })}
                    className="w-full bg-white/10 border border-white/20 rounded-xl py-3 px-4 text-white placeholder-white/60 focus:outline-none focus:border-cyan-400/50"
                  />
                  <input
                    type="text"
                    value={contact.relationship}
                    onChange={(e) => handleEditContact(contact.id, { relationship: e.target.value })}
                    className="w-full bg-white/10 border border-white/20 rounded-xl py-3 px-4 text-white placeholder-white/60 focus:outline-none focus:border-cyan-400/50"
                  />
                  <input
                    type="tel"
                    value={contact.phone}
                    onChange={(e) => handleEditContact(contact.id, { phone: e.target.value })}
                    className="w-full bg-white/10 border border-white/20 rounded-xl py-3 px-4 text-white placeholder-white/60 focus:outline-none focus:border-cyan-400/50"
                  />
                  <label className="flex items-center space-x-2 text-white">
                    <input
                      type="checkbox"
                      checked={contact.isPrimary}
                      onChange={(e) => handleEditContact(contact.id, { isPrimary: e.target.checked })}
                      className="w-4 h-4 text-green-600 bg-white/10 border-white/20 rounded focus:ring-green-500"
                    />
                    <span>Primary Contact</span>
                  </label>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => setEditingContact(null)}
                    className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-colors flex items-center space-x-2"
                  >
                    <Save className="w-4 h-4" />
                    <span>Save</span>
                  </button>
                  <button
                    onClick={() => setEditingContact(null)}
                    className="bg-gray-500/30 hover:bg-gray-500/50 text-white px-4 py-2 rounded-lg transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    contact.isPrimary ? 'bg-green-500' : 'bg-white/20'
                  }`}>
                    <User className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="text-lg font-semibold text-white">{contact.name}</h3>
                      {contact.isPrimary && (
                        <span className="px-2 py-1 bg-green-500/30 text-green-200 text-xs rounded-full">
                          Primary
                        </span>
                      )}
                    </div>
                    <p className="text-white/70">{contact.relationship}</p>
                    <p className="text-white/60 text-sm">{contact.phone}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => window.open(`tel:${contact.phone}`, '_self')}
                    className="bg-green-500/30 hover:bg-green-500/50 text-green-400 p-2 rounded-lg transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setEditingContact(contact.id)}
                    className="bg-blue-500/30 hover:bg-blue-500/50 text-blue-400 p-2 rounded-lg transition-colors"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDeleteContact(contact.id)}
                    className="bg-red-500/30 hover:bg-red-500/50 text-red-400 p-2 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-white mb-2">Emergency Response Center</h1>
        <p className="text-white/70">Quick access to emergency services and medical information</p>
      </div>

      {/* Tabs */}
      <div className="flex justify-center space-x-2">
        {[
          { id: 'sos', label: 'Emergency SOS', icon: AlertTriangle },
          { id: 'card', label: 'Medical Card', icon: Heart },
          { id: 'contacts', label: 'Contacts', icon: Phone },
        ].map(tab => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-red-500 to-pink-500 text-white shadow-lg'
                  : 'bg-white/10 text-white/70 hover:bg-white/20'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Content */}
      {activeTab === 'sos' && renderSOSScreen()}
      {activeTab === 'card' && renderMedicalCard()}
      {activeTab === 'contacts' && renderContacts()}
    </div>
  );
};