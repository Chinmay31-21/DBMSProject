import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { X, User, Activity, FileText, Pill, Heart, DollarSign, Calendar } from 'lucide-react';
import { PrescriptionModule } from './PrescriptionModule';
import { LabReportModule } from './LabReportModule';

interface PatientDetailViewProps {
  patientId: string;
  doctorId?: string;
  onClose: () => void;
  canPrescribe?: boolean;
}

export const PatientDetailView: React.FC<PatientDetailViewProps> = ({
  patientId,
  doctorId,
  onClose,
  canPrescribe = false,
}) => {
  const [patient, setPatient] = useState<any>(null);
  const [prescriptions, setPrescriptions] = useState<any[]>([]);
  const [labReports, setLabReports] = useState<any[]>([]);
  const [vitals, setVitals] = useState<any[]>([]);
  const [treatments, setTreatments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'vitals' | 'prescriptions' | 'labs' | 'history'>('overview');
  const [showPrescriptionModal, setShowPrescriptionModal] = useState(false);
  const [showLabModal, setShowLabModal] = useState(false);

  useEffect(() => {
    fetchPatientDetails();
  }, [patientId]);

  const fetchPatientDetails = async () => {
    try {
      const [
        patientResult,
        prescriptionsResult,
        labReportsResult,
        vitalsResult,
        treatmentsResult,
      ] = await Promise.all([
        supabase
          .from('patients')
          .select(`
            *,
            assigned_doctor:doctors(user:users(full_name), specialty),
            accommodation(room_no, check_in, rooms(room_type, daily_charge))
          `)
          .eq('patient_id', patientId)
          .single(),
        supabase
          .from('prescriptions')
          .select(`
            *,
            medicine:medicines(name, category),
            doctor:doctors(user:users(full_name))
          `)
          .eq('patient_id', patientId)
          .order('prescribed_date', { ascending: false }),
        supabase
          .from('lab_reports')
          .select(`
            *,
            doctor:doctors(user:users(full_name))
          `)
          .eq('patient_id', patientId)
          .order('requested_date', { ascending: false }),
        supabase
          .from('vitals')
          .select('*')
          .eq('patient_id', patientId)
          .order('recorded_at', { ascending: false })
          .limit(10),
        supabase
          .from('treatment')
          .select(`
            *,
            disease:diseases(name, category),
            doctor:doctors(user:users(full_name))
          `)
          .eq('patient_id', patientId)
          .order('start_date', { ascending: false }),
      ]);

      if (patientResult.data) {
        const processedPatient = {
          ...patientResult.data,
          assigned_doctor: {
            full_name: (patientResult.data.assigned_doctor as any)?.user?.full_name || 'Not Assigned',
            specialty: (patientResult.data.assigned_doctor as any)?.specialty || ''
          },
          room_info: (patientResult.data.accommodation as any)?.[0]
        };
        setPatient(processedPatient);
      }

      const processedPrescriptions = (prescriptionsResult.data || []).map(p => ({
        ...p,
        medicine_name: (p.medicine as any)?.name || 'Unknown',
        medicine_category: (p.medicine as any)?.category || '',
        doctor_name: (p.doctor as any)?.user?.full_name || 'Unknown'
      }));

      const processedLabReports = (labReportsResult.data || []).map(l => ({
        ...l,
        doctor_name: (l.doctor as any)?.user?.full_name || 'Unknown'
      }));

      const processedTreatments = (treatmentsResult.data || []).map(t => ({
        ...t,
        disease_name: (t.disease as any)?.name || 'Unknown',
        disease_category: (t.disease as any)?.category || '',
        doctor_name: (t.doctor as any)?.user?.full_name || 'Unknown'
      }));

      setPrescriptions(processedPrescriptions);
      setLabReports(processedLabReports);
      setVitals(vitalsResult.data || []);
      setTreatments(processedTreatments);
    } catch (error) {
      console.error('Error fetching patient details:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateAge = (dob: string) => {
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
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

  if (!patient) {
    return null;
  }

  const tabs = [
    { id: 'overview', label: 'Overview', icon: <User size={18} /> },
    { id: 'vitals', label: 'Vitals', icon: <Heart size={18} /> },
    { id: 'prescriptions', label: 'Prescriptions', icon: <Pill size={18} /> },
    { id: 'labs', label: 'Lab Reports', icon: <FileText size={18} /> },
    { id: 'history', label: 'Treatment History', icon: <Activity size={18} /> },
  ];

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto p-4">
        <div className="bg-white rounded-xl max-w-6xl w-full max-h-[90vh] overflow-hidden flex flex-col">
          <div className="flex justify-between items-center p-6 border-b">
            <div className="flex items-center gap-4">
              <div className="bg-blue-100 p-3 rounded-xl">
                <User className="text-blue-600" size={32} />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{patient.name}</h2>
                <p className="text-gray-600">
                  {calculateAge(patient.dob)} years • {patient.gender} • {patient.blood_group || 'Blood group N/A'}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X size={24} />
            </button>
          </div>

          <div className="flex border-b overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-6 py-3 font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card>
                    <h3 className="font-semibold text-gray-900 mb-4">Patient Information</h3>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Date of Birth:</span>
                        <span className="font-medium">{new Date(patient.dob).toLocaleDateString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Phone:</span>
                        <span className="font-medium">{patient.phone}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Email:</span>
                        <span className="font-medium">{patient.email || 'N/A'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Address:</span>
                        <span className="font-medium text-right">{patient.address}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Emergency Contact:</span>
                        <span className="font-medium">{patient.emergency_contact}</span>
                      </div>
                    </div>
                  </Card>

                  <Card>
                    <h3 className="font-semibold text-gray-900 mb-4">Medical Information</h3>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Weight:</span>
                        <span className="font-medium">{patient.weight ? `${patient.weight} kg` : 'N/A'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Height:</span>
                        <span className="font-medium">{patient.height ? `${patient.height} cm` : 'N/A'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">BMI:</span>
                        <span className="font-medium">{patient.bmi ? patient.bmi.toFixed(1) : 'N/A'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Status:</span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${
                          patient.status === 'critical' ? 'bg-red-100 text-red-800' :
                          patient.status === 'emergency' ? 'bg-orange-100 text-orange-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                          {patient.status}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Patient Type:</span>
                        <span className="font-medium capitalize">{patient.patient_type}</span>
                      </div>
                    </div>
                  </Card>

                  <Card>
                    <h3 className="font-semibold text-gray-900 mb-4">Assigned Doctor</h3>
                    <div className="space-y-2">
                      <p className="font-medium text-lg">{patient.assigned_doctor.full_name}</p>
                      <p className="text-gray-600">{patient.assigned_doctor.specialty}</p>
                    </div>
                  </Card>

                  {patient.room_info && (
                    <Card>
                      <h3 className="font-semibold text-gray-900 mb-4">Room Information</h3>
                      <div className="space-y-3 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Room Number:</span>
                          <span className="font-medium">{patient.room_info.room_no}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Room Type:</span>
                          <span className="font-medium capitalize">{patient.room_info.rooms?.room_type}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Daily Rate:</span>
                          <span className="font-medium">${patient.room_info.rooms?.daily_charge}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Check-in:</span>
                          <span className="font-medium">
                            {new Date(patient.room_info.check_in).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </Card>
                  )}
                </div>

                {canPrescribe && doctorId && (
                  <div className="flex gap-3">
                    <Button
                      variant="primary"
                      onClick={() => setShowPrescriptionModal(true)}
                    >
                      <Pill size={18} className="mr-2" />
                      New Prescription
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => setShowLabModal(true)}
                    >
                      <FileText size={18} className="mr-2" />
                      Order Lab Test
                    </Button>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'vitals' && (
              <div className="space-y-4">
                {vitals.map((vital, index) => (
                  <Card key={index}>
                    <div className="flex justify-between items-start mb-3">
                      <p className="font-semibold text-gray-900">
                        {new Date(vital.recorded_at).toLocaleString()}
                      </p>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                      <div>
                        <p className="text-sm text-gray-600">Temperature</p>
                        <p className="text-lg font-semibold">{vital.temperature}°F</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Blood Pressure</p>
                        <p className="text-lg font-semibold">
                          {vital.blood_pressure_systolic}/{vital.blood_pressure_diastolic}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Pulse</p>
                        <p className="text-lg font-semibold">{vital.pulse_rate} bpm</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Oxygen</p>
                        <p className="text-lg font-semibold">{vital.oxygen_saturation}%</p>
                      </div>
                    </div>
                    {vital.notes && (
                      <p className="text-sm text-gray-600 mt-3 pt-3 border-t">
                        Notes: {vital.notes}
                      </p>
                    )}
                  </Card>
                ))}
                {vitals.length === 0 && (
                  <p className="text-center text-gray-500 py-8">No vitals recorded yet</p>
                )}
              </div>
            )}

            {activeTab === 'prescriptions' && (
              <div className="space-y-4">
                {prescriptions.map((prescription) => (
                  <Card key={prescription.prescription_id}>
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900">{prescription.medicine_name}</h4>
                        <p className="text-sm text-gray-600 mt-1">{prescription.medicine_category}</p>
                        <div className="grid grid-cols-2 gap-4 mt-3 text-sm">
                          <div>
                            <span className="text-gray-600">Dosage:</span>
                            <span className="ml-2 font-medium">{prescription.dosage}</span>
                          </div>
                          <div>
                            <span className="text-gray-600">Frequency:</span>
                            <span className="ml-2 font-medium">{prescription.frequency}</span>
                          </div>
                          <div>
                            <span className="text-gray-600">Duration:</span>
                            <span className="ml-2 font-medium">{prescription.duration_days} days</span>
                          </div>
                          <div>
                            <span className="text-gray-600">Prescribed by:</span>
                            <span className="ml-2 font-medium">Dr. {prescription.doctor_name}</span>
                          </div>
                        </div>
                        {prescription.instructions && (
                          <p className="text-sm text-gray-600 mt-2 pt-2 border-t">
                            {prescription.instructions}
                          </p>
                        )}
                        <p className="text-xs text-gray-500 mt-2">
                          {new Date(prescription.prescribed_date).toLocaleDateString()}
                        </p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${
                        prescription.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        prescription.status === 'dispensed' ? 'bg-green-100 text-green-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {prescription.status}
                      </span>
                    </div>
                  </Card>
                ))}
                {prescriptions.length === 0 && (
                  <p className="text-center text-gray-500 py-8">No prescriptions yet</p>
                )}
              </div>
            )}

            {activeTab === 'labs' && (
              <div className="space-y-4">
                {labReports.map((report) => (
                  <Card key={report.lab_no}>
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900">{report.test_name}</h4>
                        <p className="text-sm text-gray-600 mt-1">{report.test_category}</p>
                        <div className="mt-3 text-sm">
                          <p><span className="text-gray-600">Ordered by:</span> Dr. {report.doctor_name}</p>
                          <p><span className="text-gray-600">Amount:</span> ${report.amount}</p>
                          <p><span className="text-gray-600">Requested:</span> {new Date(report.requested_date).toLocaleDateString()}</p>
                          {report.completed_date && (
                            <p><span className="text-gray-600">Completed:</span> {new Date(report.completed_date).toLocaleDateString()}</p>
                          )}
                        </div>
                        {report.result && (
                          <div className="mt-3 pt-3 border-t">
                            <p className="text-sm font-medium text-gray-900 mb-1">Result:</p>
                            <p className="text-sm text-gray-700">{report.result}</p>
                          </div>
                        )}
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${
                        report.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        report.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {report.status}
                      </span>
                    </div>
                  </Card>
                ))}
                {labReports.length === 0 && (
                  <p className="text-center text-gray-500 py-8">No lab reports yet</p>
                )}
              </div>
            )}

            {activeTab === 'history' && (
              <div className="space-y-4">
                {treatments.map((treatment) => (
                  <Card key={treatment.treatment_id}>
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900">{treatment.disease_name}</h4>
                        <p className="text-sm text-gray-600 mt-1">{treatment.disease_category}</p>
                        <div className="mt-3 text-sm">
                          <p><span className="text-gray-600">Doctor:</span> Dr. {treatment.doctor_name}</p>
                          <p><span className="text-gray-600">Started:</span> {new Date(treatment.start_date).toLocaleDateString()}</p>
                          {treatment.end_date && (
                            <p><span className="text-gray-600">Ended:</span> {new Date(treatment.end_date).toLocaleDateString()}</p>
                          )}
                        </div>
                        {treatment.notes && (
                          <p className="text-sm text-gray-600 mt-2 pt-2 border-t">
                            {treatment.notes}
                          </p>
                        )}
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${
                        treatment.status === 'ongoing' ? 'bg-blue-100 text-blue-800' :
                        treatment.status === 'completed' ? 'bg-green-100 text-green-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {treatment.status}
                      </span>
                    </div>
                  </Card>
                ))}
                {treatments.length === 0 && (
                  <p className="text-center text-gray-500 py-8">No treatment history yet</p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {showPrescriptionModal && doctorId && (
        <PrescriptionModule
          patientId={patientId}
          doctorId={doctorId}
          onClose={() => setShowPrescriptionModal(false)}
          onSuccess={fetchPatientDetails}
        />
      )}

      {showLabModal && doctorId && (
        <LabReportModule
          patientId={patientId}
          doctorId={doctorId}
          onClose={() => setShowLabModal(false)}
          onSuccess={fetchPatientDetails}
        />
      )}
    </>
  );
};
