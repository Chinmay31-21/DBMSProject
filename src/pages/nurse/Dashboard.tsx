import React, { useEffect, useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Users, Heart, Pill, AlertTriangle, Clock } from 'lucide-react';
import { mockPatients, mockPrescriptions, mockVitals } from '../../data/mockData';

interface MedicationSchedule {
  schedule_id: string;
  scheduled_time: string;
  status: string;
  patient: {
    name: string;
    room_no?: string;
  };
  prescription: {
    medicine: {
      name: string;
    };
    dosage: string;
  };
}

interface VitalRecord {
  vital_id: string;
  patient_id: string;
  temperature: number;
  blood_pressure_systolic: number;
  blood_pressure_diastolic: number;
  pulse_rate: number;
  oxygen_saturation: number;
  recorded_at: string;
}

export const NurseDashboard: React.FC = () => {
  const [stats, setStats] = useState({
    assignedPatients: 0,
    pendingMedications: 0,
    criticalPatients: 0,
    vitalsRecordedToday: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNurseData();
  }, []);

  const fetchNurseData = () => {
    setTimeout(() => {
      const patients = mockPatients.filter(p => 
        ['admitted', 'emergency', 'critical', 'stable'].includes(p.status)
      );

      const criticalCount = patients.filter(p =>
        ['critical', 'emergency'].includes(p.status)
      ).length;

      const pendingMeds = mockPrescriptions.filter(p => p.status === 'pending').length;
      const vitalsToday = mockVitals.filter(v => 
        new Date(v.recorded_at).toDateString() === new Date().toDateString()
      ).length;

      setStats({
        assignedPatients: patients.length,
        pendingMedications: pendingMeds,
        criticalPatients: criticalCount,
        vitalsRecordedToday: vitalsToday,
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
        <h1 className="text-3xl font-bold text-gray-900">Nurse Dashboard</h1>
        <p className="text-gray-600 mt-2">Welcome back, Jennifer White</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card hover className="transform hover:scale-105 transition-transform">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Assigned Patients</p>
              <h3 className="text-3xl font-bold text-gray-900 mt-2">{stats.assignedPatients}</h3>
            </div>
            <div className="bg-blue-50 p-3 rounded-xl">
              <Users className="text-blue-600" size={28} />
            </div>
          </div>
        </Card>

        <Card hover className="transform hover:scale-105 transition-transform">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Pending Medications</p>
              <h3 className="text-3xl font-bold text-orange-600 mt-2">{stats.pendingMedications}</h3>
            </div>
            <div className="bg-orange-50 p-3 rounded-xl">
              <Pill className="text-orange-600" size={28} />
            </div>
          </div>
        </Card>

        <Card hover className="transform hover:scale-105 transition-transform">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Critical Patients</p>
              <h3 className="text-3xl font-bold text-red-600 mt-2">{stats.criticalPatients}</h3>
            </div>
            <div className="bg-red-50 p-3 rounded-xl">
              <AlertTriangle className="text-red-600" size={28} />
            </div>
          </div>
        </Card>

        <Card hover className="transform hover:scale-105 transition-transform">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Vitals Recorded</p>
              <h3 className="text-3xl font-bold text-gray-900 mt-2">{stats.vitalsRecordedToday}</h3>
            </div>
            <div className="bg-green-50 p-3 rounded-xl">
              <Heart className="text-green-600" size={28} />
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-900">Medication Schedule</h2>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">Refresh</Button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Time</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Patient</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Room</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Medication</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Dosage</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Action</th>
              </tr>
            </thead>
            <tbody>
              {medications.map((med) => (
                <tr key={med.schedule_id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <Clock size={16} className="text-gray-500" />
                      <span className="font-medium">
                        {new Date(med.scheduled_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </td>
                  <td className="py-3 px-4 font-medium">{(med.patient as any)?.name}</td>
                  <td className="py-3 px-4">{(med.patient as any)?.room_no || 'N/A'}</td>
                  <td className="py-3 px-4">{(med.prescription as any)?.medicine?.name}</td>
                  <td className="py-3 px-4">{(med.prescription as any)?.dosage}</td>
                  <td className="py-3 px-4">
                    <Button
                      size="sm"
                      variant="success"
                      onClick={() => markMedicationAdministered(med.schedule_id)}
                    >
                      Mark Given
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {medications.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              No pending medications scheduled
            </div>
          )}
        </div>
      </Card>

      <Card>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-900">Patient List</h2>
          <Button
            variant="primary"
            onClick={() => setShowVitalsModal(true)}
          >
            Record Vitals
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {patients.slice(0, 6).map((patient) => (
            <Card key={patient.patient_id} hover>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-gray-900">{patient.name}</h3>
                  <p className="text-sm text-gray-500 mt-1">Room: {patient.room_no || 'N/A'}</p>
                  <span className={`inline-block px-2 py-1 rounded text-xs font-medium mt-2 capitalize ${
                    patient.status === 'critical' ? 'bg-red-100 text-red-800' :
                    patient.status === 'emergency' ? 'bg-orange-100 text-orange-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {patient.status}
                  </span>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setSelectedPatient(patient.patient_id);
                    setShowVitalsModal(true);
                  }}
                >
                  Record Vitals
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </Card>

      {showVitalsModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-8 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Record Patient Vitals</h2>
            <form onSubmit={handleRecordVitals} className="space-y-4">
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Select Patient</label>
                <select
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  value={selectedPatient || ''}
                  onChange={(e) => setSelectedPatient(e.target.value)}
                  required
                >
                  <option value="">Choose a patient...</option>
                  {patients.map((p) => (
                    <option key={p.patient_id} value={p.patient_id}>
                      {p.name} - Room {p.room_no || 'N/A'}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Temperature (°F)"
                  type="number"
                  step="0.1"
                  placeholder="98.6"
                  value={vitals.temperature}
                  onChange={(e) => setVitals({ ...vitals, temperature: e.target.value })}
                  required
                />
                <Input
                  label="Pulse Rate (bpm)"
                  type="number"
                  placeholder="72"
                  value={vitals.pulse}
                  onChange={(e) => setVitals({ ...vitals, pulse: e.target.value })}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="BP Systolic (mmHg)"
                  type="number"
                  placeholder="120"
                  value={vitals.systolic}
                  onChange={(e) => setVitals({ ...vitals, systolic: e.target.value })}
                  required
                />
                <Input
                  label="BP Diastolic (mmHg)"
                  type="number"
                  placeholder="80"
                  value={vitals.diastolic}
                  onChange={(e) => setVitals({ ...vitals, diastolic: e.target.value })}
                  required
                />
              </div>

              <Input
                label="Oxygen Saturation (%)"
                type="number"
                placeholder="98"
                value={vitals.oxygen}
                onChange={(e) => setVitals({ ...vitals, oxygen: e.target.value })}
                required
              />

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
                <textarea
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  rows={3}
                  placeholder="Any additional observations..."
                  value={vitals.notes}
                  onChange={(e) => setVitals({ ...vitals, notes: e.target.value })}
                />
              </div>

              <div className="flex gap-3 pt-4">
                <Button type="submit" variant="primary" className="flex-1">
                  Save Vitals
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setShowVitalsModal(false);
                    setSelectedPatient(null);
                    setVitals({ temperature: '', systolic: '', diastolic: '', pulse: '', oxygen: '', notes: '' });
                  }}
                  className="flex-1"
                >
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
