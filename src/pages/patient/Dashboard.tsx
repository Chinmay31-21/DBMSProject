import React, { useEffect, useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Activity, FileText, Pill, DollarSign, User, Calendar, Heart } from 'lucide-react';
import { mockPatients, mockPrescriptions, mockLabTests, mockBills, mockVitals } from '../../data/mockData';

export const PatientDashboard: React.FC = () => {
  const [patientData, setPatientData] = useState(mockPatients[0]); // Using first patient as example
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPatientData();
  }, []);

  const fetchPatientData = () => {
    setTimeout(() => {
      setPatientData(mockPatients[0]);
      setLoading(false);
    }, 500);
  };

  const myPrescriptions = mockPrescriptions.filter(p => p.patient_id === patientData.patient_id);
  const myLabTests = mockLabTests.filter(t => t.patient_id === patientData.patient_id);
  const myBills = mockBills.filter(b => b.patient_id === patientData.patient_id);
  const myVitals = mockVitals.filter(v => v.patient_id === patientData.patient_id);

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
        <h1 className="text-3xl font-bold text-gray-900">Patient Dashboard</h1>
        <p className="text-gray-600 mt-2">Welcome back, {patientData.name}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1">
          <div className="flex items-center gap-4 mb-4">
            <div className="bg-blue-100 p-3 rounded-full">
              <User className="text-blue-600" size={32} />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Personal Info</h3>
              <p className="text-sm text-gray-500">Patient ID: {patientData.patient_id}</p>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Age:</span>
              <span className="font-medium">{patientData.age} years</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Gender:</span>
              <span className="font-medium">{patientData.gender}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Blood Group:</span>
              <span className="font-medium">{patientData.blood_group}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Room:</span>
              <span className="font-medium">{patientData.room_no || 'N/A'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Status:</span>
              <span className={`px-2 py-1 rounded text-sm font-medium capitalize ${
                patientData.status === 'critical' ? 'bg-red-100 text-red-800' :
                patientData.status === 'emergency' ? 'bg-orange-100 text-orange-800' :
                'bg-green-100 text-green-800'
              }`}>
                {patientData.status}
              </span>
            </div>
          </div>
        </Card>

        <Card className="lg:col-span-2">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Latest Vitals</h3>
          {myVitals.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-3 bg-blue-50 rounded-lg">
                <Heart className="text-blue-600 mx-auto mb-2" size={24} />
                <p className="text-sm text-gray-600">Temperature</p>
                <p className="text-xl font-bold text-gray-900">{myVitals[0].temperature}°F</p>
              </div>
              <div className="text-center p-3 bg-red-50 rounded-lg">
                <Activity className="text-red-600 mx-auto mb-2" size={24} />
                <p className="text-sm text-gray-600">Blood Pressure</p>
                <p className="text-xl font-bold text-gray-900">{myVitals[0].blood_pressure}</p>
              </div>
              <div className="text-center p-3 bg-green-50 rounded-lg">
                <Heart className="text-green-600 mx-auto mb-2" size={24} />
                <p className="text-sm text-gray-600">Pulse Rate</p>
                <p className="text-xl font-bold text-gray-900">{myVitals[0].pulse_rate} bpm</p>
              </div>
              <div className="text-center p-3 bg-purple-50 rounded-lg">
                <Activity className="text-purple-600 mx-auto mb-2" size={24} />
                <p className="text-sm text-gray-600">Oxygen</p>
                <p className="text-xl font-bold text-gray-900">{myVitals[0].oxygen_saturation}%</p>
              </div>
            </div>
          ) : (
            <p className="text-gray-500 text-center py-8">No vitals recorded yet</p>
          )}
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <div className="flex items-center gap-3 mb-4">
            <Pill className="text-blue-600" size={24} />
            <h3 className="text-lg font-semibold text-gray-900">My Prescriptions</h3>
          </div>
          <div className="space-y-3">
            {myPrescriptions.length > 0 ? (
              myPrescriptions.map((prescription) => (
                <div key={prescription.prescription_id} className="p-3 border rounded-lg hover:bg-gray-50">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium text-gray-900">{prescription.medicine_name}</p>
                      <p className="text-sm text-gray-600">{prescription.dosage} - {prescription.frequency}</p>
                      <p className="text-xs text-gray-500 mt-1">Duration: {prescription.duration}</p>
                    </div>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      prescription.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      prescription.status === 'dispensed' ? 'bg-green-100 text-green-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {prescription.status}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 mt-2">Prescribed by: {prescription.doctor_name}</p>
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-center py-4">No prescriptions</p>
            )}
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-3 mb-4">
            <FileText className="text-green-600" size={24} />
            <h3 className="text-lg font-semibold text-gray-900">Lab Reports</h3>
          </div>
          <div className="space-y-3">
            {myLabTests.length > 0 ? (
              myLabTests.map((test) => (
                <div key={test.test_id} className="p-3 border rounded-lg hover:bg-gray-50">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium text-gray-900">{test.test_name}</p>
                      <p className="text-sm text-gray-600">{test.test_category}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        {new Date(test.requested_date).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        test.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        test.status === 'in_progress' ? 'bg-blue-100 text-blue-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {test.status}
                      </span>
                      {test.report_url && (
                        <p className="text-xs text-blue-600 mt-1 cursor-pointer hover:underline">
                          Download
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-center py-4">No lab reports</p>
            )}
          </div>
        </Card>
      </div>

      <Card>
        <div className="flex items-center gap-3 mb-4">
          <DollarSign className="text-orange-600" size={24} />
          <h3 className="text-lg font-semibold text-gray-900">Billing Information</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Bill ID</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Date</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Total Amount</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Discount</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Net Amount</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
              </tr>
            </thead>
            <tbody>
              {myBills.map((bill) => (
                <tr key={bill.bill_id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium">{bill.bill_id}</td>
                  <td className="py-3 px-4">{new Date(bill.bill_date).toLocaleDateString()}</td>
                  <td className="py-3 px-4">${bill.total_amount.toFixed(2)}</td>
                  <td className="py-3 px-4 text-green-600">${bill.discount.toFixed(2)}</td>
                  <td className="py-3 px-4 font-semibold">${bill.net_amount.toFixed(2)}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      bill.payment_status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      bill.payment_status === 'partial' ? 'bg-blue-100 text-blue-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {bill.payment_status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {myBills.length === 0 && (
            <p className="text-gray-500 text-center py-8">No bills generated</p>
          )}
        </div>
      </Card>
    </div>
  );
};
