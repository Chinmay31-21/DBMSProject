import React from 'react';
import { useRole } from '../../contexts/RoleContext';
import {
  LayoutDashboard,
  Users,
  UserCog,
  Stethoscope,
  HeartPulse,
  Pill,
  Activity,
  FileText,
  DollarSign,
  Building2,
  Settings,
  TestTube,
} from 'lucide-react';

interface NavItem {
  name: string;
  icon: React.ReactNode;
  path: string;
  roles: string[];
}

const navItems: NavItem[] = [
  { name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/dashboard', roles: ['admin', 'doctor', 'nurse', 'chemist', 'attendant', 'lab_technician', 'patient'] },
  { name: 'Patients', icon: <Users size={20} />, path: '/patients', roles: ['admin', 'doctor', 'nurse', 'attendant'] },
  { name: 'Doctors', icon: <Stethoscope size={20} />, path: '/doctors', roles: ['admin', 'attendant'] },
  { name: 'Nurses', icon: <HeartPulse size={20} />, path: '/nurses', roles: ['admin'] },
  { name: 'Prescriptions', icon: <Pill size={20} />, path: '/prescriptions', roles: ['doctor', 'chemist', 'nurse'] },
  { name: 'Lab Tests', icon: <TestTube size={20} />, path: '/lab-tests', roles: ['doctor', 'nurse', 'lab_technician'] },
  { name: 'Lab Reports', icon: <Activity size={20} />, path: '/lab-reports', roles: ['doctor', 'nurse', 'lab_technician'] },
  { name: 'Bills', icon: <DollarSign size={20} />, path: '/bills', roles: ['admin', 'attendant'] },
  { name: 'Rooms', icon: <Building2 size={20} />, path: '/rooms', roles: ['admin', 'attendant', 'nurse'] },
  { name: 'User Management', icon: <UserCog size={20} />, path: '/users', roles: ['admin'] },
  { name: 'Reports', icon: <FileText size={20} />, path: '/reports', roles: ['admin'] },
];

const roleLabels: Record<string, string> = {
  admin: 'Administrator',
  doctor: 'Doctor',
  nurse: 'Nurse',
  chemist: 'Chemist',
  attendant: 'Attendant',
  lab_technician: 'Lab Technician',
  patient: 'Patient',
};

interface SidebarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentPath, onNavigate }) => {
  const { role } = useRole();

  const filteredNavItems = navItems.filter(item =>
    item.roles.includes(role)
  );

  return (
    <div className="w-64 bg-gradient-to-b from-slate-900 to-slate-800 min-h-screen text-white flex flex-col">
      <div className="p-6 border-b border-slate-700">
        <div className="flex items-center gap-3">
          <div className="bg-blue-500 p-2 rounded-lg">
            <HeartPulse size={28} />
          </div>
          <div>
            <h1 className="text-xl font-bold">MediCare</h1>
            <p className="text-xs text-slate-400">Hospital Management</p>
          </div>
        </div>
      </div>

      <div className="flex-1 py-6">
        <nav className="space-y-1 px-3">
          {filteredNavItems.map((item) => (
            <button
              key={item.path}
              data-path={item.path}
              onClick={() => onNavigate(item.path)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                currentPath === item.path
                  ? 'bg-blue-600 shadow-lg shadow-blue-500/50'
                  : 'hover:bg-slate-700'
              }`}
            >
              {item.icon}
              <span className="font-medium">{item.name}</span>
            </button>
          ))}
        </nav>
      </div>

      <div className="p-4 border-t border-slate-700">
        <div className="mb-3 px-4 py-3 bg-slate-700 rounded-lg">
          <p className="text-sm font-medium">Current Role</p>
          <p className="text-xs text-slate-400 capitalize">{roleLabels[role]}</p>
        </div>
        <button
          onClick={() => onNavigate('/settings')}
          className="w-full flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-slate-700 transition-all"
        >
          <Settings size={18} />
          <span>Settings</span>
        </button>
      </div>
    </div>
  );
};
