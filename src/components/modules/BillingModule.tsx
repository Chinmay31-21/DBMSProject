import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { X, DollarSign, FileText, Download } from 'lucide-react';

interface BillingModuleProps {
  patientId: string;
  onClose: () => void;
  onSuccess: () => void;
}

interface BillBreakdown {
  room_charges: number;
  treatment_charges: number;
  medicine_charges: number;
  lab_charges: number;
  other_charges: number;
  days_stayed: number;
  room_rate: number;
}

export const BillingModule: React.FC<BillingModuleProps> = ({
  patientId,
  onClose,
  onSuccess,
}) => {
  const [patient, setPatient] = useState<any>(null);
  const [breakdown, setBreakdown] = useState<BillBreakdown>({
    room_charges: 0,
    treatment_charges: 0,
    medicine_charges: 0,
    lab_charges: 0,
    other_charges: 0,
    days_stayed: 0,
    room_rate: 0,
  });
  const [discount, setDiscount] = useState(0);
  const [healthCard, setHealthCard] = useState('');
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    fetchBillDetails();
  }, [patientId]);

  const fetchBillDetails = async () => {
    try {
      const { data: patientData, error: patientError } = await supabase
        .from('patients')
        .select(`
          *,
          accommodation(
            room_no,
            check_in,
            rooms(daily_charge)
          )
        `)
        .eq('patient_id', patientId)
        .single();

      if (patientError) throw patientError;
      setPatient(patientData);

      let roomCharges = 0;
      let daysStayed = 0;
      let roomRate = 0;

      if (patientData.accommodation && patientData.accommodation.length > 0) {
        const accommodation = patientData.accommodation[0];
        const checkIn = new Date(accommodation.check_in);
        const now = new Date();
        daysStayed = Math.ceil((now.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24));
        roomRate = accommodation.rooms?.daily_charge || 0;
        roomCharges = daysStayed * roomRate;
      }

      const { data: prescriptions } = await supabase
        .from('prescriptions')
        .select(`
          *,
          medicine:medicines(unit_price)
        `)
        .eq('patient_id', patientId)
        .eq('status', 'dispensed');

      const medicineCharges = (prescriptions || []).reduce((sum, p) => {
        const unitPrice = (p.medicine as any)?.unit_price || 0;
        return sum + (unitPrice * p.duration_days);
      }, 0);

      const { data: labReports } = await supabase
        .from('lab_reports')
        .select('amount')
        .eq('patient_id', patientId);

      const labCharges = (labReports || []).reduce((sum, r) => sum + (r.amount || 0), 0);

      const treatmentCharges = 500;

      setBreakdown({
        room_charges: roomCharges,
        treatment_charges: treatmentCharges,
        medicine_charges: medicineCharges,
        lab_charges: labCharges,
        other_charges: 0,
        days_stayed: daysStayed,
        room_rate: roomRate,
      });
    } catch (error) {
      console.error('Error fetching bill details:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateTotal = () => {
    const subtotal = Object.values(breakdown).reduce((sum, val) => {
      if (typeof val === 'number' && val !== breakdown.days_stayed && val !== breakdown.room_rate) {
        return sum + val;
      }
      return sum;
    }, 0);
    return subtotal;
  };

  const calculateNetAmount = () => {
    const total = calculateTotal();
    return total - discount;
  };

  const handleGenerateBill = async () => {
    setGenerating(true);
    try {
      const total = calculateTotal();
      const netAmount = calculateNetAmount();

      const { error } = await supabase.from('bills').insert({
        patient_id: patientId,
        patient_type: patient.patient_type,
        health_card: healthCard || null,
        room_charges: breakdown.room_charges,
        treatment_charges: breakdown.treatment_charges,
        medicine_charges: breakdown.medicine_charges,
        lab_charges: breakdown.lab_charges,
        other_charges: breakdown.other_charges,
        total_amount: total,
        discount: discount,
        net_amount: netAmount,
        payment_status: 'pending',
      });

      if (error) throw error;

      onSuccess();
      onClose();
    } catch (error: any) {
      console.error('Error generating bill:', error);
      alert(error.message || 'Failed to generate bill');
    } finally {
      setGenerating(false);
    }
  };

  if (loading) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-xl p-8">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto p-4">
      <Card className="max-w-3xl w-full">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <div className="bg-green-100 p-2 rounded-lg">
              <DollarSign className="text-green-600" size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Generate Bill</h2>
              <p className="text-sm text-gray-600">Patient Invoice Summary</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="space-y-6">
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-2">Patient Information</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-600">Name</p>
                <p className="font-medium">{patient?.name}</p>
              </div>
              <div>
                <p className="text-gray-600">Patient Type</p>
                <p className="font-medium capitalize">{patient?.patient_type}</p>
              </div>
              <div>
                <p className="text-gray-600">Phone</p>
                <p className="font-medium">{patient?.phone}</p>
              </div>
              <div>
                <p className="text-gray-600">Admission Date</p>
                <p className="font-medium">
                  {patient?.admission_date ? new Date(patient.admission_date).toLocaleDateString() : 'N/A'}
                </p>
              </div>
            </div>
          </div>

          <div className="border rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Description</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-700">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {breakdown.room_charges > 0 && (
                  <tr>
                    <td className="py-3 px-4">
                      <p className="font-medium text-gray-900">Room Charges</p>
                      <p className="text-sm text-gray-600">
                        {breakdown.days_stayed} days × ${breakdown.room_rate}/day
                      </p>
                    </td>
                    <td className="py-3 px-4 text-right font-medium">
                      ${breakdown.room_charges.toFixed(2)}
                    </td>
                  </tr>
                )}
                <tr>
                  <td className="py-3 px-4">
                    <p className="font-medium text-gray-900">Treatment Charges</p>
                    <p className="text-sm text-gray-600">Consultation & procedures</p>
                  </td>
                  <td className="py-3 px-4 text-right font-medium">
                    ${breakdown.treatment_charges.toFixed(2)}
                  </td>
                </tr>
                {breakdown.medicine_charges > 0 && (
                  <tr>
                    <td className="py-3 px-4">
                      <p className="font-medium text-gray-900">Medicine Charges</p>
                      <p className="text-sm text-gray-600">Prescribed medications</p>
                    </td>
                    <td className="py-3 px-4 text-right font-medium">
                      ${breakdown.medicine_charges.toFixed(2)}
                    </td>
                  </tr>
                )}
                {breakdown.lab_charges > 0 && (
                  <tr>
                    <td className="py-3 px-4">
                      <p className="font-medium text-gray-900">Laboratory Tests</p>
                      <p className="text-sm text-gray-600">Diagnostic tests & reports</p>
                    </td>
                    <td className="py-3 px-4 text-right font-medium">
                      ${breakdown.lab_charges.toFixed(2)}
                    </td>
                  </tr>
                )}
                {breakdown.other_charges > 0 && (
                  <tr>
                    <td className="py-3 px-4">
                      <p className="font-medium text-gray-900">Other Charges</p>
                      <p className="text-sm text-gray-600">Miscellaneous</p>
                    </td>
                    <td className="py-3 px-4 text-right font-medium">
                      ${breakdown.other_charges.toFixed(2)}
                    </td>
                  </tr>
                )}
              </tbody>
              <tfoot className="bg-gray-50">
                <tr className="border-t-2">
                  <td className="py-3 px-4 font-semibold text-gray-900">Subtotal</td>
                  <td className="py-3 px-4 text-right font-semibold text-gray-900">
                    ${calculateTotal().toFixed(2)}
                  </td>
                </tr>
                {discount > 0 && (
                  <tr>
                    <td className="py-2 px-4 text-gray-700">Discount</td>
                    <td className="py-2 px-4 text-right text-red-600">
                      -${discount.toFixed(2)}
                    </td>
                  </tr>
                )}
                <tr className="border-t">
                  <td className="py-3 px-4 font-bold text-gray-900 text-lg">Total Amount</td>
                  <td className="py-3 px-4 text-right font-bold text-green-600 text-lg">
                    ${calculateNetAmount().toFixed(2)}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Health Insurance Card
              </label>
              <input
                type="text"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="Card number (optional)"
                value={healthCard}
                onChange={(e) => setHealthCard(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Discount ($)
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="0.00"
                value={discount}
                onChange={(e) => setDiscount(parseFloat(e.target.value) || 0)}
              />
            </div>
          </div>

          <div className="flex gap-3 pt-4 border-t">
            <Button
              variant="primary"
              size="lg"
              className="flex-1"
              onClick={handleGenerateBill}
              isLoading={generating}
            >
              <FileText size={20} className="mr-2" />
              Generate Bill
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="flex-1"
              onClick={onClose}
            >
              Cancel
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};
