// Mock data for Hospital Management System

export interface Patient {
  patient_id: string;
  name: string;
  age: number;
  gender: string;
  phone: string;
  email: string;
  address: string;
  blood_group: string;
  status: 'admitted' | 'stable' | 'critical' | 'emergency' | 'discharged';
  admission_date: string;
  discharge_date?: string;
  assigned_doctor_id: string;
  room_no?: string;
  disease?: string;
}

export interface Doctor {
  doctor_id: string;
  name: string;
  specialization: string;
  phone: string;
  email: string;
  experience_years: number;
  qualification: string;
}

export interface Nurse {
  nurse_id: string;
  name: string;
  phone: string;
  email: string;
  shift: 'morning' | 'evening' | 'night';
  department: string;
}

export interface Medicine {
  medicine_id: string;
  name: string;
  category: string;
  stock: number;
  price: number;
  expiry_date: string;
  manufacturer: string;
}

export interface Prescription {
  prescription_id: string;
  patient_id: string;
  patient_name: string;
  doctor_id: string;
  doctor_name: string;
  medicine_name: string;
  dosage: string;
  frequency: string;
  duration: string;
  prescribed_date: string;
  status: 'pending' | 'dispensed' | 'completed';
}

export interface LabTest {
  test_id: string;
  patient_id: string;
  patient_name: string;
  test_name: string;
  test_category: string;
  requested_by: string;
  requested_date: string;
  status: 'pending' | 'in_progress' | 'completed';
  amount: number;
  report_url?: string;
}

export interface Room {
  room_no: string;
  room_type: 'general' | 'private' | 'icu' | 'emergency';
  status: 'available' | 'occupied' | 'maintenance';
  floor: number;
  price_per_day: number;
  patient_id?: string;
}

export interface Bill {
  bill_id: string;
  patient_id: string;
  patient_name: string;
  room_charges: number;
  medicine_charges: number;
  lab_charges: number;
  doctor_charges: number;
  other_charges: number;
  total_amount: number;
  discount: number;
  net_amount: number;
  payment_status: 'pending' | 'partial' | 'paid';
  bill_date: string;
}

export interface VitalRecord {
  vital_id: string;
  patient_id: string;
  patient_name: string;
  temperature: number;
  blood_pressure: string;
  pulse_rate: number;
  oxygen_saturation: number;
  recorded_at: string;
  recorded_by: string;
}

// Mock Patients
export const mockPatients: Patient[] = [
  {
    patient_id: 'P001',
    name: 'John Smith',
    age: 45,
    gender: 'Male',
    phone: '+1-555-0101',
    email: 'john.smith@email.com',
    address: '123 Main St, New York, NY',
    blood_group: 'O+',
    status: 'admitted',
    admission_date: '2024-10-28',
    assigned_doctor_id: 'D001',
    room_no: '101',
    disease: 'Pneumonia',
  },
  {
    patient_id: 'P002',
    name: 'Sarah Johnson',
    age: 32,
    gender: 'Female',
    phone: '+1-555-0102',
    email: 'sarah.j@email.com',
    address: '456 Oak Ave, Boston, MA',
    blood_group: 'A+',
    status: 'critical',
    admission_date: '2024-10-30',
    assigned_doctor_id: 'D001',
    room_no: '205',
    disease: 'Cardiac Arrest',
  },
  {
    patient_id: 'P003',
    name: 'Michael Brown',
    age: 58,
    gender: 'Male',
    phone: '+1-555-0103',
    email: 'mbrown@email.com',
    address: '789 Pine Rd, Chicago, IL',
    blood_group: 'B+',
    status: 'stable',
    admission_date: '2024-10-25',
    assigned_doctor_id: 'D002',
    room_no: '102',
    disease: 'Diabetes Management',
  },
  {
    patient_id: 'P004',
    name: 'Emily Davis',
    age: 28,
    gender: 'Female',
    phone: '+1-555-0104',
    email: 'emily.d@email.com',
    address: '321 Elm St, Seattle, WA',
    blood_group: 'AB+',
    status: 'emergency',
    admission_date: '2024-11-02',
    assigned_doctor_id: 'D003',
    room_no: '301',
    disease: 'Appendicitis',
  },
  {
    patient_id: 'P005',
    name: 'Robert Wilson',
    age: 65,
    gender: 'Male',
    phone: '+1-555-0105',
    email: 'rwilson@email.com',
    address: '654 Maple Dr, Miami, FL',
    blood_group: 'O-',
    status: 'admitted',
    admission_date: '2024-10-29',
    assigned_doctor_id: 'D002',
    room_no: '103',
    disease: 'Hypertension',
  },
];

// Mock Doctors
export const mockDoctors: Doctor[] = [
  {
    doctor_id: 'D001',
    name: 'Dr. James Anderson',
    specialization: 'Cardiology',
    phone: '+1-555-1001',
    email: 'j.anderson@hospital.com',
    experience_years: 15,
    qualification: 'MD, FACC',
  },
  {
    doctor_id: 'D002',
    name: 'Dr. Maria Garcia',
    specialization: 'Internal Medicine',
    phone: '+1-555-1002',
    email: 'm.garcia@hospital.com',
    experience_years: 12,
    qualification: 'MD, FACP',
  },
  {
    doctor_id: 'D003',
    name: 'Dr. David Lee',
    specialization: 'Surgery',
    phone: '+1-555-1003',
    email: 'd.lee@hospital.com',
    experience_years: 18,
    qualification: 'MD, FACS',
  },
];

// Mock Nurses
export const mockNurses: Nurse[] = [
  {
    nurse_id: 'N001',
    name: 'Jennifer White',
    phone: '+1-555-2001',
    email: 'j.white@hospital.com',
    shift: 'morning',
    department: 'General Ward',
  },
  {
    nurse_id: 'N002',
    name: 'Lisa Martinez',
    phone: '+1-555-2002',
    email: 'l.martinez@hospital.com',
    shift: 'evening',
    department: 'ICU',
  },
  {
    nurse_id: 'N003',
    name: 'Amanda Taylor',
    phone: '+1-555-2003',
    email: 'a.taylor@hospital.com',
    shift: 'night',
    department: 'Emergency',
  },
];

// Mock Medicines
export const mockMedicines: Medicine[] = [
  {
    medicine_id: 'M001',
    name: 'Amoxicillin',
    category: 'Antibiotic',
    stock: 500,
    price: 12.50,
    expiry_date: '2025-12-31',
    manufacturer: 'PharmaCorp',
  },
  {
    medicine_id: 'M002',
    name: 'Paracetamol',
    category: 'Analgesic',
    stock: 1000,
    price: 5.00,
    expiry_date: '2025-08-15',
    manufacturer: 'MediLife',
  },
  {
    medicine_id: 'M003',
    name: 'Lisinopril',
    category: 'Antihypertensive',
    stock: 300,
    price: 18.75,
    expiry_date: '2025-10-20',
    manufacturer: 'CardioMed',
  },
  {
    medicine_id: 'M004',
    name: 'Metformin',
    category: 'Antidiabetic',
    stock: 450,
    price: 15.00,
    expiry_date: '2025-11-30',
    manufacturer: 'DiabetCare',
  },
  {
    medicine_id: 'M005',
    name: 'Aspirin',
    category: 'Antiplatelet',
    stock: 800,
    price: 8.50,
    expiry_date: '2026-01-15',
    manufacturer: 'PharmaCorp',
  },
];

// Mock Prescriptions
export const mockPrescriptions: Prescription[] = [
  {
    prescription_id: 'RX001',
    patient_id: 'P001',
    patient_name: 'John Smith',
    doctor_id: 'D001',
    doctor_name: 'Dr. James Anderson',
    medicine_name: 'Amoxicillin',
    dosage: '500mg',
    frequency: '3 times daily',
    duration: '7 days',
    prescribed_date: '2024-10-28',
    status: 'pending',
  },
  {
    prescription_id: 'RX002',
    patient_id: 'P002',
    patient_name: 'Sarah Johnson',
    doctor_id: 'D001',
    doctor_name: 'Dr. James Anderson',
    medicine_name: 'Aspirin',
    dosage: '75mg',
    frequency: 'Once daily',
    duration: '30 days',
    prescribed_date: '2024-10-30',
    status: 'dispensed',
  },
  {
    prescription_id: 'RX003',
    patient_id: 'P003',
    patient_name: 'Michael Brown',
    doctor_id: 'D002',
    doctor_name: 'Dr. Maria Garcia',
    medicine_name: 'Metformin',
    dosage: '1000mg',
    frequency: 'Twice daily',
    duration: '90 days',
    prescribed_date: '2024-10-25',
    status: 'dispensed',
  },
];

// Mock Lab Tests
export const mockLabTests: LabTest[] = [
  {
    test_id: 'LT001',
    patient_id: 'P001',
    patient_name: 'John Smith',
    test_name: 'Complete Blood Count',
    test_category: 'Hematology',
    requested_by: 'Dr. James Anderson',
    requested_date: '2024-10-28',
    status: 'pending',
    amount: 45.00,
  },
  {
    test_id: 'LT002',
    patient_id: 'P002',
    patient_name: 'Sarah Johnson',
    test_name: 'ECG',
    test_category: 'Cardiology',
    requested_by: 'Dr. James Anderson',
    requested_date: '2024-10-30',
    status: 'completed',
    amount: 120.00,
    report_url: '/reports/ecg_p002.pdf',
  },
  {
    test_id: 'LT003',
    patient_id: 'P003',
    patient_name: 'Michael Brown',
    test_name: 'HbA1c Test',
    test_category: 'Biochemistry',
    requested_by: 'Dr. Maria Garcia',
    requested_date: '2024-10-25',
    status: 'completed',
    amount: 65.00,
    report_url: '/reports/hba1c_p003.pdf',
  },
  {
    test_id: 'LT004',
    patient_id: 'P004',
    patient_name: 'Emily Davis',
    test_name: 'Ultrasound Abdomen',
    test_category: 'Radiology',
    requested_by: 'Dr. David Lee',
    requested_date: '2024-11-02',
    status: 'in_progress',
    amount: 150.00,
  },
];

// Mock Rooms
export const mockRooms: Room[] = [
  { room_no: '101', room_type: 'general', status: 'occupied', floor: 1, price_per_day: 100, patient_id: 'P001' },
  { room_no: '102', room_type: 'general', status: 'occupied', floor: 1, price_per_day: 100, patient_id: 'P003' },
  { room_no: '103', room_type: 'general', status: 'occupied', floor: 1, price_per_day: 100, patient_id: 'P005' },
  { room_no: '104', room_type: 'general', status: 'available', floor: 1, price_per_day: 100 },
  { room_no: '201', room_type: 'private', status: 'available', floor: 2, price_per_day: 250 },
  { room_no: '202', room_type: 'private', status: 'available', floor: 2, price_per_day: 250 },
  { room_no: '205', room_type: 'icu', status: 'occupied', floor: 2, price_per_day: 500, patient_id: 'P002' },
  { room_no: '301', room_type: 'emergency', status: 'occupied', floor: 3, price_per_day: 350, patient_id: 'P004' },
  { room_no: '302', room_type: 'emergency', status: 'available', floor: 3, price_per_day: 350 },
];

// Mock Bills
export const mockBills: Bill[] = [
  {
    bill_id: 'B001',
    patient_id: 'P001',
    patient_name: 'John Smith',
    room_charges: 500,
    medicine_charges: 125,
    lab_charges: 45,
    doctor_charges: 200,
    other_charges: 50,
    total_amount: 920,
    discount: 20,
    net_amount: 900,
    payment_status: 'pending',
    bill_date: '2024-11-02',
  },
  {
    bill_id: 'B002',
    patient_id: 'P002',
    patient_name: 'Sarah Johnson',
    room_charges: 1500,
    medicine_charges: 350,
    lab_charges: 120,
    doctor_charges: 500,
    other_charges: 100,
    total_amount: 2570,
    discount: 70,
    net_amount: 2500,
    payment_status: 'partial',
    bill_date: '2024-11-02',
  },
  {
    bill_id: 'B003',
    patient_id: 'P003',
    patient_name: 'Michael Brown',
    room_charges: 800,
    medicine_charges: 180,
    lab_charges: 65,
    doctor_charges: 300,
    other_charges: 75,
    total_amount: 1420,
    discount: 20,
    net_amount: 1400,
    payment_status: 'paid',
    bill_date: '2024-11-01',
  },
];

// Mock Vital Records
export const mockVitals: VitalRecord[] = [
  {
    vital_id: 'V001',
    patient_id: 'P001',
    patient_name: 'John Smith',
    temperature: 98.6,
    blood_pressure: '120/80',
    pulse_rate: 72,
    oxygen_saturation: 98,
    recorded_at: '2024-11-02T08:00:00',
    recorded_by: 'Jennifer White',
  },
  {
    vital_id: 'V002',
    patient_id: 'P002',
    patient_name: 'Sarah Johnson',
    temperature: 99.2,
    blood_pressure: '140/90',
    pulse_rate: 88,
    oxygen_saturation: 95,
    recorded_at: '2024-11-02T08:15:00',
    recorded_by: 'Lisa Martinez',
  },
  {
    vital_id: 'V003',
    patient_id: 'P003',
    patient_name: 'Michael Brown',
    temperature: 98.4,
    blood_pressure: '135/85',
    pulse_rate: 75,
    oxygen_saturation: 97,
    recorded_at: '2024-11-02T08:30:00',
    recorded_by: 'Jennifer White',
  },
];
