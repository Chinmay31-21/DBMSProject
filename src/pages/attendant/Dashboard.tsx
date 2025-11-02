import React, { useEffect, useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { UserPlus, Users, Bed, DollarSign } from 'lucide-react';
import { mockPatients, mockRooms, mockDoctors } from '../../data/mockData';

export const AttendantDashboard: React.FC = () => {
  const [stats, setStats] = useState({
    totalPatients: 0,
    admittedToday: 0,
    availableRooms: 0,
    occupiedRooms: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAttendantData();
  }, []);

  const fetchAttendantData = () => {
    setTimeout(() => {
      const availableRooms = mockRooms.filter(r => r.status === 'available').length;
      const occupiedRooms = mockRooms.filter(r => r.status === 'occupied').length;
      
      const today = new Date().toISOString().split('T')[0];
      const admittedToday = mockPatients.filter(p => 
        p.admission_date === today
      ).length;

      setStats({
        totalPatients: mockPatients.length,
        admittedToday,
        availableRooms,
        occupiedRooms,
      });
      
      setLoading(false);
    }, 500);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Attendant Dashboard</h1>
        <p className="text-gray-600 mt-2">Patient registration and room management</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card hover className="transform hover:scale-105 transition-transform">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Patients</p>
              <h3 className="text-3xl font-bold text-gray-900 mt-2">{stats.totalPatients}</h3>
            </div>
            <div className="bg-blue-50 p-3 rounded-xl">
              <Users className="text-blue-600" size={28} />
            </div>
          </div>
        </Card>

        <Card hover className="transform hover:scale-105 transition-transform">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Admitted Today</p>
              <h3 className="text-3xl font-bold text-green-600 mt-2">{stats.admittedToday}</h3>
            </div>
            <div className="bg-green-50 p-3 rounded-xl">
              <UserPlus className="text-green-600" size={28} />
            </div>
          </div>
        </Card>

        <Card hover className="transform hover:scale-105 transition-transform">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Available Rooms</p>
              <h3 className="text-3xl font-bold text-gray-900 mt-2">{stats.availableRooms}</h3>
            </div>
            <div className="bg-purple-50 p-3 rounded-xl">
              <Bed className="text-purple-600" size={28} />
            </div>
          </div>
        </Card>

        <Card hover className="transform hover:scale-105 transition-transform">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Occupied Rooms</p>
              <h3 className="text-3xl font-bold text-orange-600 mt-2">{stats.occupiedRooms}</h3>
            </div>
            <div className="bg-orange-50 p-3 rounded-xl">
              <DollarSign className="text-orange-600" size={28} />
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-900">Room Availability</h2>
            <Button variant="primary">Register Patient</Button>
          </div>

          <div className="space-y-3">
            {mockRooms.slice(0, 6).map((room) => (
              <div key={room.room_no} className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <p className="font-bold text-lg text-gray-900">{room.room_no}</p>
                    <p className="text-xs text-gray-500">Floor {room.floor}</p>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 capitalize">{room.room_type}</p>
                    <p className="text-sm text-gray-600">${room.price_per_day}/day</p>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium capitalize ${
                  room.status === 'available' ? 'bg-green-100 text-green-800' :
                  room.status === 'occupied' ? 'bg-red-100 text-red-800' :
                  'bg-yellow-100 text-yellow-800'
                }`}>
                  {room.status}
                </span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-900">Recent Admissions</h2>
            <Button variant="outline" size="sm">View All</Button>
          </div>

          <div className="space-y-3">
            {mockPatients.slice(0, 5).map((patient) => (
              <div key={patient.patient_id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
                <div>
                  <p className="font-medium text-gray-900">{patient.name}</p>
                  <p className="text-sm text-gray-500">Room: {patient.room_no || 'Not Assigned'}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">{new Date(patient.admission_date).toLocaleDateString()}</p>
                  <span className={`inline-block px-2 py-1 rounded text-xs font-medium capitalize ${
                    patient.status === 'critical' ? 'bg-red-100 text-red-800' :
                    patient.status === 'emergency' ? 'bg-orange-100 text-orange-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {patient.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card>
        <h2 className="text-xl font-bold text-gray-900 mb-6">Available Doctors</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {mockDoctors.map((doctor) => (
            <div key={doctor.doctor_id} className="p-4 border rounded-lg hover:shadow-md transition-shadow">
              <h3 className="font-semibold text-gray-900">{doctor.name}</h3>
              <p className="text-sm text-blue-600 mt-1">{doctor.specialization}</p>
              <p className="text-sm text-gray-500 mt-2">{doctor.experience_years} years experience</p>
              <p className="text-xs text-gray-400 mt-1">{doctor.qualification}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
