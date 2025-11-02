import React, { useEffect, useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Users, FileText, Pill, Activity, Clock, AlertCircle } from 'lucide-react';
import { mockPatients, mockLabTests, mockPrescriptions, type Patient } from '../../data/mockData';

export const DoctorDashboard: React.FC = () => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [stats, setStats] = useState({
    totalPatients: 0,
    criticalPatients: 0,
    pendingReports: 0,
    prescriptionsToday: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDoctorData();
  }, []);

  const fetchDoctorData = () => {
    // Simulate API delay
    setTimeout(() => {
      // Filter patients assigned to current doctor (using D001 as example)
      const doctorPatients = mockPatients.filter(p => 
        ['admitted', 'emergency', 'critical', 'stable'].includes(p.status)
      );

      setPatients(doctorPatients);

      const criticalCount = doctorPatients.filter(p =>
        ['critical', 'emergency'].includes(p.status)
      ).length;

      const pendingReports = mockLabTests.filter(t => t.status === 'pending').length;

      const today = new Date().toISOString().split('T')[0];
      const prescriptionsToday = mockPrescriptions.filter(p => 
        p.prescribed_date === today
      ).length;

      setStats({
        totalPatients: doctorPatients.length,
        criticalPatients: criticalCount,
        pendingReports,
        prescriptionsToday,
      });
      
      setLoading(false);
    }, 500);
  };

  const getStatusColor = (status: string) => {
    const colors = {
      admitted: 'bg-blue-100 text-blue-800',
      stable: 'bg-green-100 text-green-800',
      critical: 'bg-red-100 text-red-800',
      emergency: 'bg-orange-100 text-orange-800',
      discharged: 'bg-gray-100 text-gray-800',
    };
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800';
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
        <h1 className="text-3xl font-bold text-gray-900">Doctor Dashboard</h1>
        <p className="text-gray-600 mt-2">Welcome back, Dr. James Anderson</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card hover className="transform hover:scale-105 transition-transform">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">My Patients</p>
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
              <p className="text-sm font-medium text-gray-600">Critical Cases</p>
              <h3 className="text-3xl font-bold text-red-600 mt-2">{stats.criticalPatients}</h3>
            </div>
            <div className="bg-red-50 p-3 rounded-xl">
              <AlertCircle className="text-red-600" size={28} />
            </div>
          </div>
        </Card>

        <Card hover className="transform hover:scale-105 transition-transform">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Pending Reports</p>
              <h3 className="text-3xl font-bold text-gray-900 mt-2">{stats.pendingReports}</h3>
            </div>
            <div className="bg-orange-50 p-3 rounded-xl">
              <FileText className="text-orange-600" size={28} />
            </div>
          </div>
        </Card>

        <Card hover className="transform hover:scale-105 transition-transform">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Prescriptions Today</p>
              <h3 className="text-3xl font-bold text-gray-900 mt-2">{stats.prescriptionsToday}</h3>
            </div>
            <div className="bg-green-50 p-3 rounded-xl">
              <Pill className="text-green-600" size={28} />
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-900">Current Patients</h2>
          <Button variant="primary" size="sm">View All</Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Patient Name</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Room</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Admission Date</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {patients.slice(0, 10).map((patient) => (
                <tr key={patient.patient_id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <div>
                      <p className="font-medium text-gray-900">{patient.name}</p>
                      <p className="text-sm text-gray-500">{patient.phone}</p>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className="font-medium text-gray-700">
                      {patient.room_no || 'N/A'}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium capitalize ${getStatusColor(patient.status)}`}>
                      {patient.status}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Clock size={16} />
                      <span className="text-sm">
                        {new Date(patient.admission_date).toLocaleDateString()}
                      </span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">View</Button>
                      <Button size="sm" variant="primary">Prescribe</Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {patients.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              No patients assigned yet
            </div>
          )}
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Appointments</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between py-3 border-b">
              <div>
                <p className="font-medium text-gray-900">Follow-up Consultation</p>
                <p className="text-sm text-gray-500">10:00 AM - 10:30 AM</p>
              </div>
              <Activity className="text-blue-600" size={20} />
            </div>
            <div className="flex items-center justify-between py-3 border-b">
              <div>
                <p className="font-medium text-gray-900">Surgery Review</p>
                <p className="text-sm text-gray-500">2:00 PM - 2:30 PM</p>
              </div>
              <Activity className="text-blue-600" size={20} />
            </div>
          </div>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" className="justify-start">
              <FileText size={18} className="mr-2" />
              Order Lab Test
            </Button>
            <Button variant="outline" className="justify-start">
              <Pill size={18} className="mr-2" />
              New Prescription
            </Button>
            <Button variant="outline" className="justify-start">
              <Users size={18} className="mr-2" />
              View Patients
            </Button>
            <Button variant="outline" className="justify-start">
              <Activity size={18} className="mr-2" />
              Medical Records
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};
