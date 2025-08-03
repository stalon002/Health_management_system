import React, { useState } from 'react';
import { FileText, Calendar, User, Stethoscope, Pill, AlertCircle } from 'lucide-react';

const MedicalRecords = ({ patients = [] }) => {
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [records, setRecords] = useState([
    {
      id: 1,
      patientId: 1,
      date: '2024-01-15',
      type: 'Consultation',
      diagnosis: 'Hypertension',
      treatment: 'Prescribed ACE inhibitors',
      doctor: 'Dr. Smith',
      priority: 'normal',
      notes: 'Patient responded well to treatment. Blood pressure improved.'
    },
    {
      id: 2,
      patientId: 1,
      date: '2024-01-10',
      type: 'Lab Results',
      diagnosis: 'Blood work normal',
      treatment: 'Continue current medication',
      doctor: 'Dr. Johnson',
      priority: 'normal',
      notes: 'All lab values within normal range.'
    },
    {
      id: 3,
      patientId: 2,
      date: '2024-01-12',
      type: 'Follow-up',
      diagnosis: 'Diabetes Type 2',
      treatment: 'Adjusted insulin dosage',
      doctor: 'Dr. Smith',
      priority: 'high',
      notes: 'HbA1c levels elevated. Medication adjustment needed.'
    },
    {
      id: 4,
      patientId: 3,
      date: '2024-01-08',
      type: 'Emergency',
      diagnosis: 'Acute bronchitis',
      treatment: 'Prescribed antibiotics and rest',
      doctor: 'Dr. Wilson',
      priority: 'urgent',
      notes: 'Patient presented with severe cough and fever. Chest X-ray clear.'
    },
    {
      id: 5,
      patientId: 2,
      date: '2024-01-05',
      type: 'Consultation',
      diagnosis: 'Routine checkup',
      treatment: 'No treatment required',
      doctor: 'Dr. Brown',
      priority: 'normal',
      notes: 'Annual physical examination completed. Overall health good.'
    }
  ]);

  const patientRecords = selectedPatient ? 
    records.filter(record => record.patientId === selectedPatient.id)
            .sort((a, b) => new Date(b.date) - new Date(a.date)) : [];

  const getTypeIcon = (type) => {
    switch (type.toLowerCase()) {
      case 'consultation':
        return <Stethoscope className="w-5 h-5" />;
      case 'lab results':
        return <FileText className="w-5 h-5" />;
      case 'follow-up':
        return <Calendar className="w-5 h-5" />;
      case 'emergency':
        return <AlertCircle className="w-5 h-5" />;
      default:
        return <FileText className="w-5 h-5" />;
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'urgent':
        return 'text-red-600 bg-red-50 border-red-200';
      case 'high':
        return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'normal':
        return 'text-green-600 bg-green-50 border-green-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Medical Records</h1>
          <p className="text-gray-600">View and manage patient medical records</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Patient Selection Panel */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
              <div className="p-4 bg-blue-50 border-b">
                <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <User className="w-5 h-5" />
                  Select Patient
                </h2>
              </div>
              <div className="p-4">
                {patients.length === 0 ? (
                  <p className="text-gray-500 text-center py-4">No patients available</p>
                ) : (
                  <div className="space-y-2">
                    {patients.map(patient => (
                      <button
                        key={patient.id}
                        onClick={() => setSelectedPatient(patient)}
                        className={`w-full text-left p-3 rounded-lg transition-all duration-200 ${
                          selectedPatient?.id === patient.id
                            ? 'bg-blue-100 text-blue-800 border-2 border-blue-300'
                            : 'hover:bg-gray-100 border-2 border-transparent'
                        }`}
                      >
                        <div className="font-medium">{patient.name}</div>
                        <div className="text-sm text-gray-600">ID: {patient.id}</div>
                        {patient.age && (
                          <div className="text-sm text-gray-500">Age: {patient.age}</div>
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Patient Summary */}
            {selectedPatient && (
              <div className="mt-6 bg-white rounded-xl shadow-sm border p-4">
                <h3 className="font-semibold mb-3">Patient Summary</h3>
                <div className="text-sm space-y-1">
                  <div><strong>Total Records:</strong> {patientRecords.length}</div>
                  <div><strong>Last Visit:</strong> {patientRecords.length > 0 ? formatDate(patientRecords[0].date) : 'N/A'}</div>
                </div>
              </div>
            )}
          </div>

          {/* Medical Records Panel */}
          <div className="lg:col-span-3">
            {selectedPatient ? (
              <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                <div className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50 border-b">
                  <h2 className="text-xl font-semibold text-gray-900">
                    Medical Records - {selectedPatient.name}
                  </h2>
                  <p className="text-gray-600 mt-1">Patient ID: {selectedPatient.id}</p>
                </div>
                
                <div className="p-6">
                  {patientRecords.length === 0 ? (
                    <div className="text-center py-12">
                      <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-500 text-lg">No medical records found</p>
                      <p className="text-gray-400 text-sm">This patient has no recorded medical history</p>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {patientRecords.map(record => (
                        <div key={record.id} className="border rounded-xl p-6 hover:shadow-md transition-shadow">
                          <div className="flex justify-between items-start mb-4">
                            <div className="flex items-center gap-3">
                              <div className={`p-2 rounded-lg ${getPriorityColor(record.priority)}`}>
                                {getTypeIcon(record.type)}
                              </div>
                              <div>
                                <h3 className="font-semibold text-lg">{record.type}</h3>
                                <p className="text-sm text-gray-600 flex items-center gap-1">
                                  <Calendar className="w-4 h-4" />
                                  {formatDate(record.date)}
                                </p>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-sm text-gray-500 flex items-center gap-1">
                                <User className="w-4 h-4" />
                                {record.doctor}
                              </div>
                              <span className={`inline-block px-2 py-1 text-xs rounded-full mt-1 ${getPriorityColor(record.priority)}`}>
                                {record.priority}
                              </span>
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <div className="bg-gray-50 rounded-lg p-4">
                              <div className="flex items-center gap-2 mb-2">
                                <Stethoscope className="w-4 h-4 text-gray-600" />
                                <span className="font-medium text-gray-700">Diagnosis</span>
                              </div>
                              <p className="text-gray-900">{record.diagnosis}</p>
                            </div>
                            <div className="bg-gray-50 rounded-lg p-4">
                              <div className="flex items-center gap-2 mb-2">
                                <Pill className="w-4 h-4 text-gray-600" />
                                <span className="font-medium text-gray-700">Treatment</span>
                              </div>
                              <p className="text-gray-900">{record.treatment}</p>
                            </div>
                          </div>
                          
                          {record.notes && (
                            <div className="bg-blue-50 rounded-lg p-4">
                              <h4 className="font-medium text-gray-700 mb-2">Notes</h4>
                              <p className="text-gray-800">{record.notes}</p>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-sm border p-12 text-center">
                <FileText className="w-20 h-20 text-gray-300 mx-auto mb-6" />
                <h3 className="text-xl font-semibold text-gray-700 mb-2">Select a Patient</h3>
                <p className="text-gray-500">Choose a patient from the list to view their medical records</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MedicalRecords;