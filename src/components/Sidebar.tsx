import { useRole } from '@/contexts/RoleContext';
import { Home, Stethoscope, Pill, User, FileText, Settings, LogOut } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const navItems = {
  common: [
    { name: 'Dashboard', icon: Home, path: '/' },
    { name: 'Profile', icon: User, path: '/profile' },
  ],
  admin: [
    { name: 'Users', icon: User, path: '/admin/users' },
    { name: 'Settings', icon: Settings, path: '/admin/settings' },
  ],
  doctor: [
    { name: 'Appointments', icon: Stethoscope, path: '/doctor/appointments' },
    { name: 'Patients', icon: User, path: '/doctor/patients' },
    { name: 'Prescriptions', icon: FileText, path: '/doctor/prescriptions' },
  ],
  nurse: [
    { name: 'Patient Care', icon: Stethoscope, path: '/nurse/patient-care' },
    { name: 'Vital Signs', icon: FileText, path: '/nurse/vitals' },
  ],
  chemist: [
    { name: 'Inventory', icon: Pill, path: '/chemist/inventory' },
    { name: 'Dispense', icon: FileText, path: '/chemist/dispense' },
  ],
  attendant: [
    { name: 'Registration', icon: User, path: '/attendant/register' },
    { name: 'Billing', icon: FileText, path: '/attendant/billing' },
  ],
  lab_technician: [
    { name: 'Lab Tests', icon: FileText, path: '/lab/tests' },
    { name: 'Reports', icon: FileText, path: '/lab/reports' },
  ],
  patient: [
    { name: 'My Appointments', icon: Stethoscope, path: '/patient/appointments' },
    { name: 'My Prescriptions', icon: FileText, path: '/patient/prescriptions' },
  ],
};

export function Sidebar() {
  const { role } = useRole();
  const roleNavItems = [...navItems.common, ...(navItems[role as keyof typeof navItems] || [])];

  return (
    <aside className="hidden w-64 flex-col border-r bg-background md:flex">
      <div className="flex h-16 items-center border-b px-6">
        <h2 className="text-lg font-semibold">HMS</h2>
      </div>
      <nav className="flex-1 overflow-y-auto p-4">
        <ul className="space-y-1">
          {roleNavItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-primary/10 text-primary'
                      : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                  }`
                }
              >
                <item.icon className="h-5 w-5" />
                {item.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <div className="border-t p-4">
        <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground">
          <LogOut className="h-5 w-5" />
          Sign out
        </button>
      </div>
    </aside>
  );
}
