import React from 'react';
import { RoleProvider, useRole } from './contexts/RoleContext';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { AdminDashboard } from './pages/admin/Dashboard';
import { DoctorDashboard } from './pages/doctor/Dashboard';
import { NurseDashboard } from './pages/nurse/Dashboard';
import { ChemistDashboard } from './pages/chemist/Dashboard';
import { AttendantDashboard } from './pages/attendant/Dashboard';
import { PatientDashboard } from './pages/patient/Dashboard';
import { LabTechnicianDashboard } from './pages/lab-technician/Dashboard';
import { motion, AnimatePresence } from 'framer-motion';

const AppContent: React.FC = () => {
  const { role } = useRole();

  const renderDashboard = () => {
    switch (role) {
      case 'admin':
        return <AdminDashboard />;
      case 'doctor':
        return <DoctorDashboard />;
      case 'nurse':
        return <NurseDashboard />;
      case 'chemist':
        return <ChemistDashboard />;
      case 'attendant':
        return <AttendantDashboard />;
      case 'lab_technician':
        return <LabTechnicianDashboard />;
      case 'patient':
        return <PatientDashboard />;
      default:
        return (
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold text-gray-900">Welcome to Hospital Management System</h2>
            <p className="text-gray-600 mt-2">Select a role from the header to view the dashboard.</p>
          </div>
        );
    }
  };

  return (
    <DashboardLayout>
      <AnimatePresence mode="wait">
        <motion.div
          key={role}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          {renderDashboard()}
        </motion.div>
      </AnimatePresence>
    </DashboardLayout>
  );
};

const App: React.FC = () => {
  return (
    <RoleProvider>
      <AppContent />
    </RoleProvider>
  );
};

export default App;
