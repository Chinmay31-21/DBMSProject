import React, { useEffect, useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Package, Pill, AlertCircle, TrendingUp, Clock } from 'lucide-react';
import { mockPrescriptions, mockMedicines } from '../../data/mockData';

export const ChemistDashboard: React.FC = () => {
  const [stats, setStats] = useState({
    pendingPrescriptions: 0,
    lowStockItems: 0,
    totalMedicines: 0,
    expiringItems: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchChemistData();
  }, []);

  const fetchChemistData = () => {
    setTimeout(() => {
      const pendingPrescriptions = mockPrescriptions.filter(p => p.status === 'pending').length;
      const lowStock = mockMedicines.filter(m => m.stock < 100).length;
      
      const today = new Date();
      const threeMonthsLater = new Date(today.setMonth(today.getMonth() + 3));
      const expiringItems = mockMedicines.filter(m => 
        new Date(m.expiry_date) <= threeMonthsLater
      ).length;

      setStats({
        pendingPrescriptions,
        lowStockItems: lowStock,
        totalMedicines: mockMedicines.length,
        expiringItems,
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
        <h1 className="text-3xl font-bold text-gray-900">Pharmacy Dashboard</h1>
        <p className="text-gray-600 mt-2">Manage prescriptions and inventory</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card hover className="transform hover:scale-105 transition-transform">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Pending Prescriptions</p>
              <h3 className="text-3xl font-bold text-orange-600 mt-2">{stats.pendingPrescriptions}</h3>
            </div>
            <div className="bg-orange-50 p-3 rounded-xl">
              <Pill className="text-orange-600" size={28} />
            </div>
          </div>
        </Card>

        <Card hover className="transform hover:scale-105 transition-transform">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Medicines</p>
              <h3 className="text-3xl font-bold text-gray-900 mt-2">{stats.totalMedicines}</h3>
            </div>
            <div className="bg-blue-50 p-3 rounded-xl">
              <Package className="text-blue-600" size={28} />
            </div>
          </div>
        </Card>

        <Card hover className="transform hover:scale-105 transition-transform">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Low Stock Items</p>
              <h3 className="text-3xl font-bold text-red-600 mt-2">{stats.lowStockItems}</h3>
            </div>
            <div className="bg-red-50 p-3 rounded-xl">
              <AlertCircle className="text-red-600" size={28} />
            </div>
          </div>
        </Card>

        <Card hover className="transform hover:scale-105 transition-transform">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Expiring Soon</p>
              <h3 className="text-3xl font-bold text-yellow-600 mt-2">{stats.expiringItems}</h3>
            </div>
            <div className="bg-yellow-50 p-3 rounded-xl">
              <TrendingUp className="text-yellow-600" size={28} />
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-900">Pending Prescriptions</h2>
          <Button variant="outline" size="sm">Refresh</Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Patient</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Doctor</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Medicine</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Dosage</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Duration</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Date</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Action</th>
              </tr>
            </thead>
            <tbody>
              {mockPrescriptions.filter(p => p.status === 'pending').map((prescription) => (
                <tr key={prescription.prescription_id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <div>
                      <p className="font-medium">{prescription.patient_name}</p>
                      <p className="text-sm text-gray-500">ID: {prescription.patient_id}</p>
                    </div>
                  </td>
                  <td className="py-3 px-4">{prescription.doctor_name}</td>
                  <td className="py-3 px-4 font-medium">{prescription.medicine_name}</td>
                  <td className="py-3 px-4">{prescription.dosage}</td>
                  <td className="py-3 px-4">{prescription.duration}</td>
                  <td className="py-3 px-4 text-sm text-gray-600">
                    {new Date(prescription.prescribed_date).toLocaleDateString()}
                  </td>
                  <td className="py-3 px-4">
                    <Button size="sm" variant="primary">
                      Dispense
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {mockPrescriptions.filter(p => p.status === 'pending').length === 0 && (
            <div className="text-center py-8 text-gray-500">
              No pending prescriptions
            </div>
          )}
        </div>
      </Card>

      <Card>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-900">Medicine Inventory</h2>
          <Button variant="primary">Add Medicine</Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Name</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Manufacturer</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Category</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Stock</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Price</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Expiry</th>
              </tr>
            </thead>
            <tbody>
              {mockMedicines.map((medicine) => {
                const isLowStock = medicine.stock < 100;
                const isExpiring = new Date(medicine.expiry_date) <= new Date(Date.now() + 90 * 24 * 60 * 60 * 1000);

                return (
                  <tr key={medicine.medicine_id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4 font-medium">{medicine.name}</td>
                    <td className="py-3 px-4">{medicine.manufacturer}</td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {medicine.category}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`font-medium ${isLowStock ? 'text-red-600' : 'text-gray-900'}`}>
                        {medicine.stock}
                      </span>
                    </td>
                    <td className="py-3 px-4">${medicine.price.toFixed(2)}</td>
                    <td className="py-3 px-4">
                      <span className={isExpiring ? 'text-red-600 font-medium' : 'text-gray-600'}>
                        {new Date(medicine.expiry_date).toLocaleDateString()}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
