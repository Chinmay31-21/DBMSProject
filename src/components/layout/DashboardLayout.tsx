import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from '../Header';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  const [currentPath, setCurrentPath] = useState('/dashboard');

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar currentPath={currentPath} onNavigate={setCurrentPath} />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 overflow-y-auto">
          <div className="p-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};
