import React, { useEffect, useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Users, UserCheck, Bed, DollarSign, Activity, TrendingUp } from 'lucide-react';
import { mockPatients, mockDoctors, mockNurses, mockRooms, mockBills } from '../../data/mockData';

interface DashboardStats {
  totalPatients: number;
  activePatients: number;
  totalDoctors: number;
  totalNurses: number;
  occupiedRooms: number;
  totalRooms: number;
  pendingBills: number;
  totalRevenue: number;
}

export const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats>({
    totalPatients: 0,
    activePatients: 0,
    totalDoctors: 0,
    totalNurses: 0,
    occupiedRooms: 0,
    totalRooms: 0,
    pendingBills: 0,
    totalRevenue: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = () => {
    // Simulate API delay
    setTimeout(() => {
      const activePatients = mockPatients.filter(p => 
        ['admitted', 'emergency', 'critical'].includes(p.status)
      ).length;
      
      const occupiedRooms = mockRooms.filter(r => r.status === 'occupied').length;
      
      const pendingBills = mockBills.filter(b => b.payment_status === 'pending').length;
      
      const totalRevenue = mockBills
        .filter(b => b.payment_status === 'paid')
        .reduce((sum, bill) => sum + bill.net_amount, 0);

      setStats({
        totalPatients: mockPatients.length,
        activePatients,
        totalDoctors: mockDoctors.length,
        totalNurses: mockNurses.length,
        occupiedRooms,
        totalRooms: mockRooms.length,
        pendingBills,
        totalRevenue,
      });
      
      setLoading(false);
    }, 500);
  };

  const statCards = [
    {
      title: 'Total Patients',
      value: stats.totalPatients,
      icon: <Users className="text-blue-600" size={32} />,
      bgColor: 'bg-blue-50',
      change: '+12%',
      changeType: 'increase',
    },
    {
      title: 'Active Patients',
      value: stats.activePatients,
      icon: <UserCheck className="text-green-600" size={32} />,
      bgColor: 'bg-green-50',
      change: '+8%',
      changeType: 'increase',
    },
    {
      title: 'Room Occupancy',
      value: `${stats.occupiedRooms}/${stats.totalRooms}`,
      icon: <Bed className="text-orange-600" size={32} />,
      bgColor: 'bg-orange-50',
      change: `${stats.totalRooms > 0 ? Math.round((stats.occupiedRooms / stats.totalRooms) * 100) : 0}%`,
      changeType: 'neutral',
    },
    {
      title: 'Total Revenue',
      value: `$${stats.totalRevenue.toLocaleString()}`,
      icon: <DollarSign className="text-emerald-600" size={32} />,
      bgColor: 'bg-emerald-50',
      change: '+15%',
      changeType: 'increase',
    },
    {
      title: 'Doctors',
      value: stats.totalDoctors,
      icon: <Activity className="text-purple-600" size={32} />,
      bgColor: 'bg-purple-50',
      change: '+2',
      changeType: 'increase',
    },
    {
      title: 'Pending Bills',
      value: stats.pendingBills,
      icon: <TrendingUp className="text-red-600" size={32} />,
      bgColor: 'bg-red-50',
      change: '-5%',
      changeType: 'decrease',
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-600 mt-2">Hospital overview and key metrics</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {statCards.map((card, index) => (
          <Card key={index} hover className="transform hover:scale-105 transition-transform duration-200">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{card.title}</p>
                <h3 className="text-3xl font-bold text-gray-900 mt-2">{card.value}</h3>
                <div className="flex items-center mt-2">
                  <span
                    className={`text-sm font-medium ${
                      card.changeType === 'increase'
                        ? 'text-green-600'
                        : card.changeType === 'decrease'
                        ? 'text-red-600'
                        : 'text-gray-600'
                    }`}
                  >
                    {card.change}
                  </span>
                  <span className="text-sm text-gray-500 ml-2">vs last month</span>
                </div>
              </div>
              <div className={`${card.bgColor} p-3 rounded-xl`}>
                {card.icon}
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {[
              { action: 'New patient admitted', time: '5 minutes ago', type: 'success' },
              { action: 'Lab report uploaded', time: '15 minutes ago', type: 'info' },
              { action: 'Bill payment received', time: '1 hour ago', type: 'success' },
              { action: 'Prescription issued', time: '2 hours ago', type: 'info' },
            ].map((activity, index) => (
              <div key={index} className="flex items-center justify-between py-2 border-b last:border-0">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-2 h-2 rounded-full ${
                      activity.type === 'success' ? 'bg-green-500' : 'bg-blue-500'
                    }`}
                  ></div>
                  <p className="text-sm text-gray-700">{activity.action}</p>
                </div>
                <span className="text-xs text-gray-500">{activity.time}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Staff Overview</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-700">Doctors</span>
              <span className="font-semibold text-gray-900">{stats.totalDoctors}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-700">Nurses</span>
              <span className="font-semibold text-gray-900">{stats.totalNurses}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-700">On Duty Today</span>
              <span className="font-semibold text-green-600">{stats.totalDoctors + stats.totalNurses}</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
