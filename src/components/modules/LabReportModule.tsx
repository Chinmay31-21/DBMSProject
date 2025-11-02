import React, { useState } from 'react';
import { supabase } from '../../lib/supabase';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Card } from '../ui/Card';
import { X, FileText, Upload } from 'lucide-react';

interface LabReportModuleProps {
  patientId: string;
  doctorId: string;
  onClose: () => void;
  onSuccess: () => void;
}

export const LabReportModule: React.FC<LabReportModuleProps> = ({
  patientId,
  doctorId,
  onClose,
  onSuccess,
}) => {
  const [formData, setFormData] = useState({
    test_category: '',
    test_name: '',
    amount: '',
    result: '',
    file_url: '',
  });
  const [loading, setLoading] = useState(false);

  const testCategories = [
    { value: 'Blood Test', label: 'Blood Test' },
    { value: 'Urine Test', label: 'Urine Test' },
    { value: 'X-Ray', label: 'X-Ray' },
    { value: 'CT Scan', label: 'CT Scan' },
    { value: 'MRI', label: 'MRI' },
    { value: 'Ultrasound', label: 'Ultrasound' },
    { value: 'ECG', label: 'ECG' },
    { value: 'Biopsy', label: 'Biopsy' },
    { value: 'Culture', label: 'Culture' },
    { value: 'Other', label: 'Other' },
  ];

  const bloodTestOptions = [
    'Complete Blood Count (CBC)',
    'Blood Sugar (Fasting)',
    'Blood Sugar (Random)',
    'HbA1c',
    'Lipid Profile',
    'Liver Function Test (LFT)',
    'Kidney Function Test (KFT)',
    'Thyroid Profile',
    'Vitamin D',
    'Vitamin B12',
  ];

  const urineTestOptions = [
    'Routine Urine Examination',
    'Urine Culture',
    'Urine Pregnancy Test',
    '24-Hour Urine Protein',
  ];

  const getTestNameOptions = () => {
    if (formData.test_category === 'Blood Test') {
      return bloodTestOptions.map(test => ({ value: test, label: test }));
    } else if (formData.test_category === 'Urine Test') {
      return urineTestOptions.map(test => ({ value: test, label: test }));
    }
    return [];
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { error } = await supabase.from('lab_reports').insert({
        patient_id: patientId,
        doctor_id: doctorId,
        test_category: formData.test_category,
        test_name: formData.test_name,
        amount: parseFloat(formData.amount),
        result: formData.result || null,
        file_url: formData.file_url || null,
        status: formData.result ? 'completed' : 'pending',
      });

      if (error) throw error;

      onSuccess();
      onClose();
    } catch (error: any) {
      console.error('Error creating lab report:', error);
      alert(error.message || 'Failed to order lab test');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto p-4">
      <Card className="max-w-2xl w-full">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <div className="bg-green-100 p-2 rounded-lg">
              <FileText className="text-green-600" size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Order Lab Test</h2>
              <p className="text-sm text-gray-600">Request laboratory investigation</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Select
            label="Test Category"
            options={testCategories}
            value={formData.test_category}
            onChange={(e) => setFormData({ ...formData, test_category: e.target.value, test_name: '' })}
            required
          />

          {(formData.test_category === 'Blood Test' || formData.test_category === 'Urine Test') ? (
            <Select
              label="Test Name"
              options={getTestNameOptions()}
              value={formData.test_name}
              onChange={(e) => setFormData({ ...formData, test_name: e.target.value })}
              required
            />
          ) : (
            <Input
              label="Test Name"
              placeholder="Enter test name"
              value={formData.test_name}
              onChange={(e) => setFormData({ ...formData, test_name: e.target.value })}
              required
            />
          )}

          <Input
            label="Test Cost ($)"
            type="number"
            step="0.01"
            placeholder="0.00"
            value={formData.amount}
            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
            required
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Result (Optional)
            </label>
            <textarea
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              rows={4}
              placeholder="Enter test results if available..."
              value={formData.result}
              onChange={(e) => setFormData({ ...formData, result: e.target.value })}
            />
            <p className="text-xs text-gray-500 mt-1">
              Leave empty if test is not yet completed
            </p>
          </div>

          <Input
            label="Report File URL (Optional)"
            placeholder="https://example.com/report.pdf"
            value={formData.file_url}
            onChange={(e) => setFormData({ ...formData, file_url: e.target.value })}
          />

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <Upload className="text-blue-600 mt-0.5" size={20} />
              <div className="text-sm text-blue-900">
                <p className="font-medium mb-1">File Upload Coming Soon</p>
                <p className="text-blue-700">
                  For now, upload files to cloud storage and paste the URL above.
                  Future versions will support direct file uploads.
                </p>
              </div>
            </div>
          </div>

          <div className="flex gap-3 pt-4 border-t">
            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="flex-1"
              isLoading={loading}
            >
              Order Test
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
