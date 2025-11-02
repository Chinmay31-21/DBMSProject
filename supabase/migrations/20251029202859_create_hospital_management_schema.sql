/*
  # Hospital Management System - Complete Database Schema
  
  ## Overview
  Enterprise-grade hospital management database implementing all entities and relationships
  from the ER diagram with proper normalization and referential integrity.
  
  ## Tables Created
  
  ### Core Entity Tables
  1. **users** - Unified authentication table for all system users
     - id (uuid, primary key)
     - email (text, unique)
     - password_hash (text)
     - role (enum: admin, doctor, nurse, chemist, attendant, patient)
     - full_name (text)
     - is_active (boolean)
     - created_at (timestamptz)
     - updated_at (timestamptz)
  
  2. **doctors**
     - doctor_id (uuid, primary key)
     - user_id (uuid, foreign key → users)
     - degree (text)
     - specialty (text)
     - contact_no (text)
     - date_of_joining (date)
     - work_experience (integer, years)
     - license_number (text, unique)
  
  3. **nurses**
     - nurse_id (uuid, primary key)
     - user_id (uuid, foreign key → users)
     - specialty (text)
     - work_experience (integer)
     - gender (text)
     - age (integer)
     - dob (date)
     - contact_no (text)
     - license_number (text, unique)
  
  4. **chemists**
     - shop_id (uuid, primary key)
     - user_id (uuid, foreign key → users)
     - shop_name (text)
     - phone_no (text)
     - license_number (text, unique)
  
  5. **attendants**
     - attendant_id (uuid, primary key)
     - user_id (uuid, foreign key → users)
     - contact_no (text)
     - shift (text)
     - department (text)
  
  6. **patients**
     - patient_id (uuid, primary key)
     - user_id (uuid, foreign key → users, nullable for non-registered patients)
     - name (text)
     - dob (date)
     - gender (text)
     - address (text)
     - bmi (decimal)
     - blood_group (text)
     - email (text)
     - phone (text)
     - weight (decimal, kg)
     - height (decimal, cm)
     - emergency_contact (text)
     - patient_type (enum: inpatient, outpatient)
     - status (enum: admitted, discharged, emergency, critical)
     - assigned_doctor_id (uuid, foreign key → doctors)
     - registered_by (uuid, foreign key → attendants)
     - admission_date (timestamptz)
     - discharge_date (timestamptz)
  
  7. **rooms**
     - room_no (text, primary key)
     - room_type (enum: normal, emergency, critical, icu, general)
     - status (enum: available, occupied, maintenance, reserved)
     - floor (integer)
     - capacity (integer)
     - daily_charge (decimal)
  
  8. **diseases**
     - disease_id (uuid, primary key)
     - name (text)
     - category (text)
     - description (text)
  
  9. **medicines**
     - medicine_id (uuid, primary key)
     - name (text)
     - manufacturer (text)
     - category (text)
     - unit_price (decimal)
     - stock_quantity (integer)
     - expiry_date (date)
     - description (text)
     - shop_id (uuid, foreign key → chemists)
  
  ### Relationship/Associative Tables
  
  10. **accommodation**
      - accommodation_id (uuid, primary key)
      - patient_id (uuid, foreign key → patients)
      - room_no (text, foreign key → rooms)
      - check_in (timestamptz)
      - check_out (timestamptz)
      - total_days (integer)
      - total_charges (decimal)
  
  11. **treatment**
      - treatment_id (uuid, primary key)
      - patient_id (uuid, foreign key → patients)
      - disease_id (uuid, foreign key → diseases)
      - doctor_id (uuid, foreign key → doctors)
      - start_date (timestamptz)
      - end_date (timestamptz)
      - notes (text)
      - status (enum: ongoing, completed, discontinued)
  
  12. **healthcare** (Doctor-Patient many-to-many)
      - healthcare_id (uuid, primary key)
      - doctor_id (uuid, foreign key → doctors)
      - patient_id (uuid, foreign key → patients)
      - assigned_date (timestamptz)
      - is_primary (boolean)
  
  13. **examine** (Nurse-Patient many-to-many)
      - examine_id (uuid, primary key)
      - nurse_id (uuid, foreign key → nurses)
      - patient_id (uuid, foreign key → patients)
      - examination_date (timestamptz)
      - notes (text)
  
  14. **vitals**
      - vital_id (uuid, primary key)
      - patient_id (uuid, foreign key → patients)
      - nurse_id (uuid, foreign key → nurses)
      - temperature (decimal)
      - blood_pressure_systolic (integer)
      - blood_pressure_diastolic (integer)
      - pulse_rate (integer)
      - oxygen_saturation (integer)
      - recorded_at (timestamptz)
      - notes (text)
  
  15. **prescriptions**
      - prescription_id (uuid, primary key)
      - patient_id (uuid, foreign key → patients)
      - doctor_id (uuid, foreign key → doctors)
      - medicine_id (uuid, foreign key → medicines)
      - dosage (text)
      - frequency (text)
      - duration_days (integer)
      - instructions (text)
      - prescribed_date (timestamptz)
      - status (enum: pending, dispensed, completed)
  
  16. **lab_reports**
      - lab_no (uuid, primary key)
      - patient_id (uuid, foreign key → patients)
      - doctor_id (uuid, foreign key → doctors)
      - test_category (text)
      - test_name (text)
      - result (text)
      - file_url (text)
      - requested_date (timestamptz)
      - completed_date (timestamptz)
      - amount (decimal)
      - status (enum: pending, completed, reviewed)
  
  17. **bills**
      - bill_id (uuid, primary key)
      - patient_id (uuid, foreign key → patients)
      - patient_type (enum: inpatient, outpatient)
      - health_card (text)
      - room_charges (decimal)
      - treatment_charges (decimal)
      - medicine_charges (decimal)
      - lab_charges (decimal)
      - other_charges (decimal)
      - total_amount (decimal)
      - discount (decimal)
      - net_amount (decimal)
      - payment_status (enum: pending, partial, paid)
      - payment_method (text)
      - issued_date (timestamptz)
      - paid_date (timestamptz)
  
  18. **medication_schedule**
      - schedule_id (uuid, primary key)
      - prescription_id (uuid, foreign key → prescriptions)
      - patient_id (uuid, foreign key → patients)
      - scheduled_time (timestamptz)
      - administered_by (uuid, foreign key → nurses)
      - administered_at (timestamptz)
      - status (enum: scheduled, administered, missed, skipped)
      - notes (text)
  
  ## Security
  - Row Level Security enabled on all tables
  - Policies created for role-based access control
  - Admin has full access
  - Each role has specific read/write permissions based on their responsibilities
  
  ## Indexes
  - Primary keys automatically indexed
  - Foreign keys indexed for join performance
  - Common query patterns indexed (patient lookup, date ranges, status filters)
*/

-- Create custom types/enums
DO $$ BEGIN
  CREATE TYPE user_role AS ENUM ('admin', 'doctor', 'nurse', 'chemist', 'attendant', 'patient');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE patient_type AS ENUM ('inpatient', 'outpatient');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE patient_status AS ENUM ('admitted', 'discharged', 'emergency', 'critical', 'stable');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE room_type AS ENUM ('normal', 'emergency', 'critical', 'icu', 'general');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE room_status AS ENUM ('available', 'occupied', 'maintenance', 'reserved');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE treatment_status AS ENUM ('ongoing', 'completed', 'discontinued');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE prescription_status AS ENUM ('pending', 'dispensed', 'completed');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE lab_status AS ENUM ('pending', 'completed', 'reviewed');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE payment_status AS ENUM ('pending', 'partial', 'paid');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE med_schedule_status AS ENUM ('scheduled', 'administered', 'missed', 'skipped');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

-- Core Tables

-- 1. Users (unified authentication)
CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  password_hash text NOT NULL,
  role user_role NOT NULL,
  full_name text NOT NULL,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- 2. Doctors
CREATE TABLE IF NOT EXISTS doctors (
  doctor_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) ON DELETE CASCADE,
  degree text NOT NULL,
  specialty text NOT NULL,
  contact_no text NOT NULL,
  date_of_joining date NOT NULL,
  work_experience integer NOT NULL DEFAULT 0,
  license_number text UNIQUE NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- 3. Nurses
CREATE TABLE IF NOT EXISTS nurses (
  nurse_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) ON DELETE CASCADE,
  specialty text NOT NULL,
  work_experience integer NOT NULL DEFAULT 0,
  gender text NOT NULL,
  age integer NOT NULL,
  dob date NOT NULL,
  contact_no text NOT NULL,
  license_number text UNIQUE NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- 4. Chemists
CREATE TABLE IF NOT EXISTS chemists (
  shop_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) ON DELETE CASCADE,
  shop_name text NOT NULL,
  phone_no text NOT NULL,
  license_number text UNIQUE NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- 5. Attendants
CREATE TABLE IF NOT EXISTS attendants (
  attendant_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) ON DELETE CASCADE,
  contact_no text NOT NULL,
  shift text NOT NULL,
  department text NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- 6. Rooms
CREATE TABLE IF NOT EXISTS rooms (
  room_no text PRIMARY KEY,
  room_type room_type NOT NULL,
  status room_status DEFAULT 'available',
  floor integer NOT NULL,
  capacity integer NOT NULL DEFAULT 1,
  daily_charge decimal(10,2) NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- 7. Diseases
CREATE TABLE IF NOT EXISTS diseases (
  disease_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  category text NOT NULL,
  description text,
  created_at timestamptz DEFAULT now()
);

-- 8. Patients
CREATE TABLE IF NOT EXISTS patients (
  patient_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) ON DELETE SET NULL,
  name text NOT NULL,
  dob date NOT NULL,
  gender text NOT NULL,
  address text NOT NULL,
  bmi decimal(5,2),
  blood_group text,
  email text,
  phone text NOT NULL,
  weight decimal(5,2),
  height decimal(5,2),
  emergency_contact text NOT NULL,
  patient_type patient_type NOT NULL,
  status patient_status DEFAULT 'admitted',
  assigned_doctor_id uuid REFERENCES doctors(doctor_id) ON DELETE SET NULL,
  registered_by uuid REFERENCES attendants(attendant_id) ON DELETE SET NULL,
  admission_date timestamptz DEFAULT now(),
  discharge_date timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- 9. Medicines
CREATE TABLE IF NOT EXISTS medicines (
  medicine_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  manufacturer text NOT NULL,
  category text NOT NULL,
  unit_price decimal(10,2) NOT NULL,
  stock_quantity integer NOT NULL DEFAULT 0,
  expiry_date date NOT NULL,
  description text,
  shop_id uuid REFERENCES chemists(shop_id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Relationship Tables

-- 10. Accommodation
CREATE TABLE IF NOT EXISTS accommodation (
  accommodation_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_id uuid REFERENCES patients(patient_id) ON DELETE CASCADE,
  room_no text REFERENCES rooms(room_no) ON DELETE RESTRICT,
  check_in timestamptz DEFAULT now(),
  check_out timestamptz,
  total_days integer,
  total_charges decimal(10,2),
  created_at timestamptz DEFAULT now()
);

-- 11. Treatment
CREATE TABLE IF NOT EXISTS treatment (
  treatment_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_id uuid REFERENCES patients(patient_id) ON DELETE CASCADE,
  disease_id uuid REFERENCES diseases(disease_id) ON DELETE RESTRICT,
  doctor_id uuid REFERENCES doctors(doctor_id) ON DELETE SET NULL,
  start_date timestamptz DEFAULT now(),
  end_date timestamptz,
  notes text,
  status treatment_status DEFAULT 'ongoing',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- 12. Healthcare (Doctor-Patient M:N)
CREATE TABLE IF NOT EXISTS healthcare (
  healthcare_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  doctor_id uuid REFERENCES doctors(doctor_id) ON DELETE CASCADE,
  patient_id uuid REFERENCES patients(patient_id) ON DELETE CASCADE,
  assigned_date timestamptz DEFAULT now(),
  is_primary boolean DEFAULT false,
  UNIQUE(doctor_id, patient_id)
);

-- 13. Examine (Nurse-Patient M:N)
CREATE TABLE IF NOT EXISTS examine (
  examine_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nurse_id uuid REFERENCES nurses(nurse_id) ON DELETE CASCADE,
  patient_id uuid REFERENCES patients(patient_id) ON DELETE CASCADE,
  examination_date timestamptz DEFAULT now(),
  notes text,
  created_at timestamptz DEFAULT now()
);

-- 14. Vitals
CREATE TABLE IF NOT EXISTS vitals (
  vital_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_id uuid REFERENCES patients(patient_id) ON DELETE CASCADE,
  nurse_id uuid REFERENCES nurses(nurse_id) ON DELETE SET NULL,
  temperature decimal(4,2),
  blood_pressure_systolic integer,
  blood_pressure_diastolic integer,
  pulse_rate integer,
  oxygen_saturation integer,
  recorded_at timestamptz DEFAULT now(),
  notes text
);

-- 15. Prescriptions
CREATE TABLE IF NOT EXISTS prescriptions (
  prescription_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_id uuid REFERENCES patients(patient_id) ON DELETE CASCADE,
  doctor_id uuid REFERENCES doctors(doctor_id) ON DELETE SET NULL,
  medicine_id uuid REFERENCES medicines(medicine_id) ON DELETE RESTRICT,
  dosage text NOT NULL,
  frequency text NOT NULL,
  duration_days integer NOT NULL,
  instructions text,
  prescribed_date timestamptz DEFAULT now(),
  status prescription_status DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

-- 16. Lab Reports
CREATE TABLE IF NOT EXISTS lab_reports (
  lab_no uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_id uuid REFERENCES patients(patient_id) ON DELETE CASCADE,
  doctor_id uuid REFERENCES doctors(doctor_id) ON DELETE SET NULL,
  test_category text NOT NULL,
  test_name text NOT NULL,
  result text,
  file_url text,
  requested_date timestamptz DEFAULT now(),
  completed_date timestamptz,
  amount decimal(10,2) NOT NULL,
  status lab_status DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

-- 17. Bills
CREATE TABLE IF NOT EXISTS bills (
  bill_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_id uuid REFERENCES patients(patient_id) ON DELETE CASCADE,
  patient_type patient_type NOT NULL,
  health_card text,
  room_charges decimal(10,2) DEFAULT 0,
  treatment_charges decimal(10,2) DEFAULT 0,
  medicine_charges decimal(10,2) DEFAULT 0,
  lab_charges decimal(10,2) DEFAULT 0,
  other_charges decimal(10,2) DEFAULT 0,
  total_amount decimal(10,2) NOT NULL,
  discount decimal(10,2) DEFAULT 0,
  net_amount decimal(10,2) NOT NULL,
  payment_status payment_status DEFAULT 'pending',
  payment_method text,
  issued_date timestamptz DEFAULT now(),
  paid_date timestamptz,
  created_at timestamptz DEFAULT now()
);

-- 18. Medication Schedule
CREATE TABLE IF NOT EXISTS medication_schedule (
  schedule_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  prescription_id uuid REFERENCES prescriptions(prescription_id) ON DELETE CASCADE,
  patient_id uuid REFERENCES patients(patient_id) ON DELETE CASCADE,
  scheduled_time timestamptz NOT NULL,
  administered_by uuid REFERENCES nurses(nurse_id) ON DELETE SET NULL,
  administered_at timestamptz,
  status med_schedule_status DEFAULT 'scheduled',
  notes text,
  created_at timestamptz DEFAULT now()
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_patients_assigned_doctor ON patients(assigned_doctor_id);
CREATE INDEX IF NOT EXISTS idx_patients_status ON patients(status);
CREATE INDEX IF NOT EXISTS idx_patients_type ON patients(patient_type);
CREATE INDEX IF NOT EXISTS idx_accommodation_patient ON accommodation(patient_id);
CREATE INDEX IF NOT EXISTS idx_accommodation_room ON accommodation(room_no);
CREATE INDEX IF NOT EXISTS idx_treatment_patient ON treatment(patient_id);
CREATE INDEX IF NOT EXISTS idx_treatment_doctor ON treatment(doctor_id);
CREATE INDEX IF NOT EXISTS idx_prescriptions_patient ON prescriptions(patient_id);
CREATE INDEX IF NOT EXISTS idx_prescriptions_doctor ON prescriptions(doctor_id);
CREATE INDEX IF NOT EXISTS idx_prescriptions_status ON prescriptions(status);
CREATE INDEX IF NOT EXISTS idx_lab_reports_patient ON lab_reports(patient_id);
CREATE INDEX IF NOT EXISTS idx_lab_reports_status ON lab_reports(status);
CREATE INDEX IF NOT EXISTS idx_bills_patient ON bills(patient_id);
CREATE INDEX IF NOT EXISTS idx_bills_status ON bills(payment_status);
CREATE INDEX IF NOT EXISTS idx_vitals_patient ON vitals(patient_id);
CREATE INDEX IF NOT EXISTS idx_med_schedule_patient ON medication_schedule(patient_id);
CREATE INDEX IF NOT EXISTS idx_healthcare_doctor ON healthcare(doctor_id);
CREATE INDEX IF NOT EXISTS idx_healthcare_patient ON healthcare(patient_id);

-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE doctors ENABLE ROW LEVEL SECURITY;
ALTER TABLE nurses ENABLE ROW LEVEL SECURITY;
ALTER TABLE chemists ENABLE ROW LEVEL SECURITY;
ALTER TABLE attendants ENABLE ROW LEVEL SECURITY;
ALTER TABLE patients ENABLE ROW LEVEL SECURITY;
ALTER TABLE rooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE diseases ENABLE ROW LEVEL SECURITY;
ALTER TABLE medicines ENABLE ROW LEVEL SECURITY;
ALTER TABLE accommodation ENABLE ROW LEVEL SECURITY;
ALTER TABLE treatment ENABLE ROW LEVEL SECURITY;
ALTER TABLE healthcare ENABLE ROW LEVEL SECURITY;
ALTER TABLE examine ENABLE ROW LEVEL SECURITY;
ALTER TABLE vitals ENABLE ROW LEVEL SECURITY;
ALTER TABLE prescriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE lab_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE bills ENABLE ROW LEVEL SECURITY;
ALTER TABLE medication_schedule ENABLE ROW LEVEL SECURITY;

-- RLS Policies for Users table
CREATE POLICY "Admin can view all users"
  ON users FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users u
      WHERE u.id = auth.uid() AND u.role = 'admin'
    )
  );

CREATE POLICY "Users can view own profile"
  ON users FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Admin can insert users"
  ON users FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM users u
      WHERE u.id = auth.uid() AND u.role = 'admin'
    )
  );

CREATE POLICY "Admin can update users"
  ON users FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users u
      WHERE u.id = auth.uid() AND u.role = 'admin'
    )
  );

CREATE POLICY "Users can update own profile"
  ON users FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- RLS Policies for Doctors
CREATE POLICY "Authenticated users can view doctors"
  ON doctors FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Admin can manage doctors"
  ON doctors FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users u
      WHERE u.id = auth.uid() AND u.role = 'admin'
    )
  );

-- RLS Policies for Nurses
CREATE POLICY "Authenticated users can view nurses"
  ON nurses FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Admin can manage nurses"
  ON nurses FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users u
      WHERE u.id = auth.uid() AND u.role = 'admin'
    )
  );

-- RLS Policies for Chemists
CREATE POLICY "Authenticated users can view chemists"
  ON chemists FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Admin can manage chemists"
  ON chemists FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users u
      WHERE u.id = auth.uid() AND u.role = 'admin'
    )
  );

-- RLS Policies for Attendants
CREATE POLICY "Authenticated users can view attendants"
  ON attendants FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Admin can manage attendants"
  ON attendants FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users u
      WHERE u.id = auth.uid() AND u.role = 'admin'
    )
  );

-- RLS Policies for Patients
CREATE POLICY "Healthcare staff can view patients"
  ON patients FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users u
      WHERE u.id = auth.uid() AND u.role IN ('admin', 'doctor', 'nurse', 'attendant')
    )
  );

CREATE POLICY "Patients can view own profile"
  ON patients FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM patients p
      WHERE p.user_id = auth.uid()
    )
  );

CREATE POLICY "Attendants can register patients"
  ON patients FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM users u
      WHERE u.id = auth.uid() AND u.role IN ('admin', 'attendant')
    )
  );

CREATE POLICY "Healthcare staff can update patients"
  ON patients FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users u
      WHERE u.id = auth.uid() AND u.role IN ('admin', 'doctor', 'nurse', 'attendant')
    )
  );

-- RLS Policies for Rooms
CREATE POLICY "Staff can view rooms"
  ON rooms FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users u
      WHERE u.id = auth.uid() AND u.role IN ('admin', 'doctor', 'nurse', 'attendant')
    )
  );

CREATE POLICY "Admin and attendants can manage rooms"
  ON rooms FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users u
      WHERE u.id = auth.uid() AND u.role IN ('admin', 'attendant')
    )
  );

-- RLS Policies for Diseases
CREATE POLICY "Healthcare staff can view diseases"
  ON diseases FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users u
      WHERE u.id = auth.uid() AND u.role IN ('admin', 'doctor', 'nurse')
    )
  );

CREATE POLICY "Admin can manage diseases"
  ON diseases FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users u
      WHERE u.id = auth.uid() AND u.role = 'admin'
    )
  );

-- RLS Policies for Medicines
CREATE POLICY "Healthcare staff can view medicines"
  ON medicines FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users u
      WHERE u.id = auth.uid() AND u.role IN ('admin', 'doctor', 'chemist', 'nurse')
    )
  );

CREATE POLICY "Chemists can manage own medicines"
  ON medicines FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM chemists c
      JOIN users u ON u.id = c.user_id
      WHERE u.id = auth.uid() AND medicines.shop_id = c.shop_id
    )
  );

-- RLS Policies for Prescriptions
CREATE POLICY "Healthcare staff can view prescriptions"
  ON prescriptions FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users u
      WHERE u.id = auth.uid() AND u.role IN ('admin', 'doctor', 'nurse', 'chemist')
    ) OR
    EXISTS (
      SELECT 1 FROM patients p
      WHERE p.user_id = auth.uid() AND p.patient_id = prescriptions.patient_id
    )
  );

CREATE POLICY "Doctors can create prescriptions"
  ON prescriptions FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM doctors d
      JOIN users u ON u.id = d.user_id
      WHERE u.id = auth.uid() AND d.doctor_id = prescriptions.doctor_id
    )
  );

CREATE POLICY "Doctors and chemists can update prescriptions"
  ON prescriptions FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users u
      WHERE u.id = auth.uid() AND u.role IN ('doctor', 'chemist')
    )
  );

-- RLS Policies for Lab Reports
CREATE POLICY "Healthcare staff can view lab reports"
  ON lab_reports FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users u
      WHERE u.id = auth.uid() AND u.role IN ('admin', 'doctor', 'nurse')
    ) OR
    EXISTS (
      SELECT 1 FROM patients p
      WHERE p.user_id = auth.uid() AND p.patient_id = lab_reports.patient_id
    )
  );

CREATE POLICY "Doctors can create lab reports"
  ON lab_reports FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM users u
      WHERE u.id = auth.uid() AND u.role IN ('admin', 'doctor')
    )
  );

CREATE POLICY "Healthcare staff can update lab reports"
  ON lab_reports FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users u
      WHERE u.id = auth.uid() AND u.role IN ('admin', 'doctor')
    )
  );

-- RLS Policies for Bills
CREATE POLICY "Staff can view bills"
  ON bills FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users u
      WHERE u.id = auth.uid() AND u.role IN ('admin', 'attendant')
    ) OR
    EXISTS (
      SELECT 1 FROM patients p
      WHERE p.user_id = auth.uid() AND p.patient_id = bills.patient_id
    )
  );

CREATE POLICY "Attendants can manage bills"
  ON bills FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users u
      WHERE u.id = auth.uid() AND u.role IN ('admin', 'attendant')
    )
  );

-- RLS Policies for Vitals
CREATE POLICY "Healthcare staff can view vitals"
  ON vitals FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users u
      WHERE u.id = auth.uid() AND u.role IN ('admin', 'doctor', 'nurse')
    ) OR
    EXISTS (
      SELECT 1 FROM patients p
      WHERE p.user_id = auth.uid() AND p.patient_id = vitals.patient_id
    )
  );

CREATE POLICY "Nurses can record vitals"
  ON vitals FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM users u
      WHERE u.id = auth.uid() AND u.role IN ('nurse', 'doctor')
    )
  );

-- RLS Policies for remaining tables
CREATE POLICY "Staff can view accommodation"
  ON accommodation FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users u
      WHERE u.id = auth.uid() AND u.role IN ('admin', 'doctor', 'nurse', 'attendant')
    )
  );

CREATE POLICY "Staff can manage accommodation"
  ON accommodation FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users u
      WHERE u.id = auth.uid() AND u.role IN ('admin', 'attendant')
    )
  );

CREATE POLICY "Healthcare staff can view treatment"
  ON treatment FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users u
      WHERE u.id = auth.uid() AND u.role IN ('admin', 'doctor', 'nurse')
    )
  );

CREATE POLICY "Doctors can manage treatment"
  ON treatment FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users u
      WHERE u.id = auth.uid() AND u.role IN ('admin', 'doctor')
    )
  );

CREATE POLICY "Staff can view healthcare assignments"
  ON healthcare FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users u
      WHERE u.id = auth.uid() AND u.role IN ('admin', 'doctor', 'nurse', 'attendant')
    )
  );

CREATE POLICY "Admin can manage healthcare assignments"
  ON healthcare FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users u
      WHERE u.id = auth.uid() AND u.role = 'admin'
    )
  );

CREATE POLICY "Healthcare staff can view examinations"
  ON examine FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users u
      WHERE u.id = auth.uid() AND u.role IN ('admin', 'doctor', 'nurse')
    )
  );

CREATE POLICY "Nurses can record examinations"
  ON examine FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM users u
      WHERE u.id = auth.uid() AND u.role IN ('nurse', 'doctor')
    )
  );

CREATE POLICY "Staff can view medication schedule"
  ON medication_schedule FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users u
      WHERE u.id = auth.uid() AND u.role IN ('admin', 'doctor', 'nurse')
    )
  );

CREATE POLICY "Nurses can manage medication schedule"
  ON medication_schedule FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users u
      WHERE u.id = auth.uid() AND u.role IN ('nurse', 'doctor')
    )
  );