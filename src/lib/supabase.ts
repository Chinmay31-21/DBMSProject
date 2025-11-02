import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type UserRole = 'admin' | 'doctor' | 'nurse' | 'chemist' | 'attendant' | 'patient';

export interface User {
  id: string;
  email: string;
  role: UserRole;
  full_name: string;
  is_active: boolean;
  created_at: string;
}

export interface AuthUser extends User {
  roleDetails?: Doctor | Nurse | Chemist | Attendant | Patient;
}

export interface Doctor {
  doctor_id: string;
  user_id: string;
  degree: string;
  specialty: string;
  contact_no: string;
  date_of_joining: string;
  work_experience: number;
  license_number: string;
}

export interface Nurse {
  nurse_id: string;
  user_id: string;
  specialty: string;
  work_experience: number;
  gender: string;
  age: number;
  dob: string;
  contact_no: string;
  license_number: string;
}

export interface Chemist {
  shop_id: string;
  user_id: string;
  shop_name: string;
  phone_no: string;
  license_number: string;
}

export interface Attendant {
  attendant_id: string;
  user_id: string;
  contact_no: string;
  shift: string;
  department: string;
}

export interface Patient {
  patient_id: string;
  user_id?: string;
  name: string;
  dob: string;
  gender: string;
  address: string;
  bmi?: number;
  blood_group?: string;
  email?: string;
  phone: string;
  weight?: number;
  height?: number;
  emergency_contact: string;
  patient_type: 'inpatient' | 'outpatient';
  status: 'admitted' | 'discharged' | 'emergency' | 'critical' | 'stable';
  assigned_doctor_id?: string;
  registered_by?: string;
  admission_date: string;
  discharge_date?: string;
}

async function signUpUser(email, password, fullName, role) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: fullName, role: role },
    },
  })

  if (error) {
    console.error('Signup error:', error.message)
  } else {
    console.log('Signup success:', data)
  }
}