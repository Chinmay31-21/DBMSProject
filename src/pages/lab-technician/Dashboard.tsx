import React, { useEffect, useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { TestTube, FileText, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { mockLabTests } from '../../data/mockData';

export const LabTechnicianDashboard: React.FC = () => {
  const [stats, setStats] = useState({
    pendingTests: 0,
    inProgressTests: 0,
    completedToday: 0,
    totalTests: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLabData();
  }, []);

  const fetchLabData = () => {
    setTimeout(() => {
      const pendingTests = mockLabTests.filter(t => t.status === 'pending').length;
      const inProgressTests = mockLabTests.filter(t => t.status === 'in_progress').length;
      
      const today = new Date().toISOString().split('T')[0];
      const completedToday = mockLabTests.filter(t => 
        t.status === 'completed' && t.requested_date === today
      ).length;

      setStats({
        pendingTests,
        inProgressTests,
        completedToday,
        totalTests: mockLabTests.length,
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
        <h1 className="text-3xl font-bold text-gray-900">Lab Technician Dashboard</h1>
        <p className="text-gray-600 mt-2">Manage lab tests and reports</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card hover className="transform hover:scale-105 transition-transform">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Pending Tests</p>
              <h3 className="text-3xl font-bold text-orange-600 mt-2">{stats.pendingTests}</h3>
            </div>
            <div className="bg-orange-50 p-3 rounded-xl">
              <Clock className="text-orange-600" size={28} />
            </div>
          </div>
        </Card>

        <Card hover className="transform hover:scale-105 transition-transform">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">In Progress</p>
              <h3 className="text-3xl font-bold text-blue-600 mt-2">{stats.inProgressTests}</h3>
            </div>
            <div className="bg-blue-50 p-3 rounded-xl">
              <TestTube className="text-blue-600" size={28} />
            </div>
          </div>
        </Card>

        <Card hover className="transform hover:scale-105 transition-transform">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Completed Today</p>
              <h3 className="text-3xl font-bold text-green-600 mt-2">{stats.completedToday}</h3>
            </div>
            <div className="bg-green-50 p-3 rounded-xl">
              <CheckCircle className="text-green-600" size={28} />
            </div>
          </div>
        </Card>

        <Card hover className="transform hover:scale-105 transition-transform">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Tests</p>
              <h3 className="text-3xl font-bold text-gray-900 mt-2">{stats.totalTests}</h3>
            </div>
            <div className="bg-purple-50 p-3 rounded-xl">
              <FileText className="text-purple-600" size={28} />
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-900">Pending Lab Tests</h2>
          <Button variant="outline" size="sm">Refresh</Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Test ID</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Patient</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Test Name</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Category</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Requested By</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Date</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Action</th>
              </tr>
            </thead>
            <tbody>
              {mockLabTests.filter(t => t.status !== 'completed').map((test) => (
                <tr key={test.test_id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium">{test.test_id}</td>
                  <td className="py-3 px-4">
                    <div>
                      <p className="font-medium">{test.patient_name}</p>
                      <p className="text-sm text-gray-500">ID: {test.patient_id}</p>
                    </div>
                  </td>
                  <td className="py-3 px-4 font-medium">{test.test_name}</td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {test.test_category}
                    </span>
                  </td>
                  <td className="py-3 px-4">{test.requested_by}</td>
                  <td className="py-3 px-4 text-sm text-gray-600">
                    {new Date(test.requested_date).toLocaleDateString()}
                  </td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      test.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      test.status === 'in_progress' ? 'bg-blue-100 text-blue-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {test.status}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    {test.status === 'pending' ? (
                      <Button size="sm" variant="primary">
                        Start Test
                      </Button>
                    ) : (
                      <Button size="sm" variant="primary">
                        Upload Report
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {mockLabTests.filter(t => t.status !== 'completed').length === 0 && (
            <div className="text-center py-8 text-gray-500">
              No pending tests
            </div>
          )}
        </div>
      </Card>

      <Card>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-900">Completed Reports</h2>
          <Button variant="outline" size="sm">View All</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {mockLabTests.filter(t => t.status === 'completed').map((test) => (
            <div key={test.test_id} className="p-4 border rounded-lg hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-semibold text-gray-900">{test.test_name}</h3>
                  <p className="text-sm text-gray-600">{test.patient_name}</p>
                </div>
                <span className="px-2 py-1 rounded text-xs font-medium bg-green-100 text-green-800">
                  Completed
                </span>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Category:</span>
                  <span className="font-medium">{test.test_category}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Amount:</span>
                  <span className="font-medium">${test.amount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Date:</span>
                  <span className="font-medium">{new Date(test.requested_date).toLocaleDateString()}</span>
                </div>
              </div>
              {test.report_url && (
                <Button variant="outline" size="sm" className="w-full mt-3">
                  <FileText size={16} className="mr-2" />
                  View Report
                </Button>
              )}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
