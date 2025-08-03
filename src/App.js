import React, { useState } from 'react';
import { 
  Activity, 
  Users, 
  Calendar, 
  FileText,
  User,
  Bell,
  Settings,
  Stethoscope,
  Menu
} from 'lucide-react';

// Import your separated components
import Dashboard from './components/Dashboard';
import Patients from './components/Patients';
import Appointments from './components/Appointments';
import MedicalRecords from './components/MedicalRecords';

// Sidebar Component
const Sidebar = ({ activeTab, setActiveTab, isMobileOpen, setIsMobileOpen }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Activity },
    { id: 'patients', label: 'Patients', icon: Users },
    { id: 'appointments', label: 'Appointments', icon: Calendar },
    { id: 'records', label: 'Medical Records', icon: FileText },
  ];

  return (
    <>
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 lg:hidden z-40"
          onClick={() => setIsMobileOpen(false)}
        />
      )}
      
      <div className={`fixed left-0 top-0 h-full w-64 bg-white shadow-lg transform transition-transform duration-200 ease-in-out z-50 lg:relative lg:translate-x-0 ${
        isMobileOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="p-6 border-b">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
              <Stethoscope className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">HealthCare</h1>
              <p className="text-sm text-gray-600">Management System</p>
            </div>
          </div>
        </div>

        <nav className="p-4">
          <ul className="space-y-2">
            {menuItems.map(item => {
              const Icon = item.icon;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => {
                      setActiveTab(item.id);
                      setIsMobileOpen(false);
                    }}
                    className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                      activeTab === item.id
                        ? 'bg-blue-100 text-blue-700'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </>
  );
};

// Header Component
const Header = ({ user, setIsMobileOpen }) => {
  return (
    <header className="bg-white shadow-sm border-b px-6 py-4">
      <div className="flex items-center justify-between">
        <button
          onClick={() => setIsMobileOpen(true)}
          className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
        >
          <Menu className="w-6 h-6" />
        </button>

        <div className="flex items-center space-x-4 ml-auto">
          <button className="p-2 rounded-lg hover:bg-gray-100 relative">
            <Bell className="w-5 h-5 text-gray-600" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
          </button>
          
          <button className="p-2 rounded-lg hover:bg-gray-100">
            <Settings className="w-5 h-5 text-gray-600" />
          </button>

          <div className="flex items-center space-x-3 border-l pl-4">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
              <User className="w-5 h-5 text-blue-600" />
            </div>
            <div className="hidden md:block">
              <p className="font-medium text-gray-900">{user.name}</p>
              <p className="text-sm text-gray-600">{user.role}</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

// Main App Component
const HealthSystem = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  
  // Sample data
  const [user] = useState({
    name: 'Dr. Sarah Johnson',
    role: 'Primary Care Physician',
    id: 1
  });

  const [patients, setPatients] = useState([
    {
      id: 1,
      name: 'John Smith',
      email: 'john.smith@email.com',
      phone: '+1 (555) 123-4567',
      age: 45,
      gender: 'male',
      registrationDate: '2024-01-15'
    },
    {
      id: 2,
      name: 'Emma Wilson',
      email: 'emma.wilson@email.com',
      phone: '+1 (555) 987-6543',
      age: 32,
      gender: 'female',
      registrationDate: '2024-01-20'
    },
    {
      id: 3,
      name: 'Michael Brown',
      email: 'michael.brown@email.com',
      phone: '+1 (555) 456-7890',
      age: 28,
      gender: 'male',
      registrationDate: '2024-01-25'
    }
  ]);

  const [appointments, setAppointments] = useState([
    {
      id: 1,
      patientId: 1,
      patientName: 'John Smith',
      date: new Date().toISOString().split('T')[0],
      time: '09:00',
      type: 'Consultation',
      status: 'scheduled'
    },
    {
      id: 2,
      patientId: 2,
      patientName: 'Emma Wilson',
      date: new Date().toISOString().split('T')[0],
      time: '10:30',
      type: 'Follow-up',
      status: 'scheduled'
    },
    {
      id: 3,
      patientId: 3,
      patientName: 'Michael Brown',
      date: new Date().toISOString().split('T')[0],
      time: '14:00',
      type: 'Emergency',
      status: 'completed'
    }
  ]);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard user={user} appointments={appointments} patients={patients} />;
      case 'patients':
        return <Patients patients={patients} setPatients={setPatients} />;
      case 'appointments':
        return <Appointments 
          appointments={appointments} 
          setAppointments={setAppointments} 
          patients={patients} 
        />;
      case 'records':
        return <MedicalRecords patients={patients} />;
      default:
        return <Dashboard user={user} appointments={appointments} patients={patients} />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header user={user} setIsMobileOpen={setIsMobileOpen} />
        
        <main className="flex-1 overflow-y-auto">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default HealthSystem;