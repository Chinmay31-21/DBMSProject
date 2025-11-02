import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Card } from '../ui/Card';
import { X, Plus, Pill } from 'lucide-react';

interface PrescriptionModuleProps {
  patientId: string;
  doctorId: string;
  onClose: () => void;
  onSuccess: () => void;
}

interface Medicine {
  medicine_id: string;
  name: string;
  category: string;
  unit_price: number;
}

interface PrescriptionItem {
  medicine_id: string;
  medicine_name: string;
  dosage: string;
  frequency: string;
  duration_days: number;
  instructions: string;
}

export const PrescriptionModule: React.FC<PrescriptionModuleProps> = ({
  patientId,
  doctorId,
  onClose,
  onSuccess,
}) => {
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [prescriptionItems, setPrescriptionItems] = useState<PrescriptionItem[]>([
    {
      medicine_id: '',
      medicine_name: '',
      dosage: '',
      frequency: 'Once daily',
      duration_days: 7,
      instructions: '',
    },
  ]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchMedicines();
  }, []);

  const fetchMedicines = async () => {
    try {
      const { data, error } = await supabase
        .from('medicines')
        .select('medicine_id, name, category, unit_price')
        .gt('stock_quantity', 0)
        .order('name');

      if (error) throw error;
      setMedicines(data || []);
    } catch (error) {
      console.error('Error fetching medicines:', error);
    }
  };

  const addPrescriptionItem = () => {
    setPrescriptionItems([
      ...prescriptionItems,
      {
        medicine_id: '',
        medicine_name: '',
        dosage: '',
        frequency: 'Once daily',
        duration_days: 7,
        instructions: '',
      },
    ]);
  };

  const removePrescriptionItem = (index: number) => {
    if (prescriptionItems.length > 1) {
      setPrescriptionItems(prescriptionItems.filter((_, i) => i !== index));
    }
  };

  const updatePrescriptionItem = (index: number, field: keyof PrescriptionItem, value: any) => {
    const updated = [...prescriptionItems];
    updated[index] = { ...updated[index], [field]: value };

    if (field === 'medicine_id') {
      const medicine = medicines.find(m => m.medicine_id === value);
      if (medicine) {
        updated[index].medicine_name = medicine.name;
      }
    }

    setPrescriptionItems(updated);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const prescriptionsToInsert = prescriptionItems
        .filter(item => item.medicine_id && item.dosage)
        .map(item => ({
          patient_id: patientId,
          doctor_id: doctorId,
          medicine_id: item.medicine_id,
          dosage: item.dosage,
          frequency: item.frequency,
          duration_days: item.duration_days,
          instructions: item.instructions,
          status: 'pending',
        }));

      if (prescriptionsToInsert.length === 0) {
        alert('Please add at least one valid prescription');
        setLoading(false);
        return;
      }

      const { error } = await supabase
        .from('prescriptions')
        .insert(prescriptionsToInsert);

      if (error) throw error;

      onSuccess();
      onClose();
    } catch (error: any) {
      console.error('Error creating prescription:', error);
      alert(error.message || 'Failed to create prescription');
    } finally {
      setLoading(false);
    }
  };

  const frequencyOptions = [
    { value: 'Once daily', label: 'Once daily' },
    { value: 'Twice daily', label: 'Twice daily' },
    { value: 'Three times daily', label: 'Three times daily' },
    { value: 'Four times daily', label: 'Four times daily' },
    { value: 'Every 4 hours', label: 'Every 4 hours' },
    { value: 'Every 6 hours', label: 'Every 6 hours' },
    { value: 'Every 8 hours', label: 'Every 8 hours' },
    { value: 'Before meals', label: 'Before meals' },
    { value: 'After meals', label: 'After meals' },
    { value: 'At bedtime', label: 'At bedtime' },
    { value: 'As needed', label: 'As needed' },
  ];

  const filteredMedicines = medicines.filter(med =>
    med.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    med.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto p-4">
      <Card className="max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <div className="bg-blue-100 p-2 rounded-lg">
              <Pill className="text-blue-600" size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Create Prescription</h2>
              <p className="text-sm text-gray-600">Add medications for the patient</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <Input
              label="Search Medicines"
              placeholder="Search by name or category..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="space-y-4">
            {prescriptionItems.map((item, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4 relative">
                {prescriptionItems.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removePrescriptionItem(index)}
                    className="absolute top-2 right-2 text-red-500 hover:text-red-700"
                  >
                    <X size={20} />
                  </button>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Medicine
                    </label>
                    <select
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      value={item.medicine_id}
                      onChange={(e) => updatePrescriptionItem(index, 'medicine_id', e.target.value)}
                      required
                    >
                      <option value="">Select medicine...</option>
                      {filteredMedicines.map((med) => (
                        <option key={med.medicine_id} value={med.medicine_id}>
                          {med.name} - {med.category} (${med.unit_price})
                        </option>
                      ))}
                    </select>
                  </div>

                  <Input
                    label="Dosage"
                    placeholder="e.g., 500mg, 1 tablet"
                    value={item.dosage}
                    onChange={(e) => updatePrescriptionItem(index, 'dosage', e.target.value)}
                    required
                  />

                  <Select
                    label="Frequency"
                    options={frequencyOptions}
                    value={item.frequency}
                    onChange={(e) => updatePrescriptionItem(index, 'frequency', e.target.value)}
                    required
                  />

                  <Input
                    label="Duration (days)"
                    type="number"
                    min="1"
                    value={item.duration_days.toString()}
                    onChange={(e) => updatePrescriptionItem(index, 'duration_days', parseInt(e.target.value))}
                    required
                  />

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Special Instructions
                    </label>
                    <textarea
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      rows={2}
                      placeholder="Any special instructions..."
                      value={item.instructions}
                      onChange={(e) => updatePrescriptionItem(index, 'instructions', e.target.value)}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <Button
            type="button"
            variant="outline"
            onClick={addPrescriptionItem}
            className="w-full"
          >
            <Plus size={20} className="mr-2" />
            Add Another Medicine
          </Button>

          <div className="flex gap-3 pt-4 border-t">
            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="flex-1"
              isLoading={loading}
            >
              Create Prescription
            </Button>
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={onClose}
              className="flex-1"
            >
              Cancel
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};
