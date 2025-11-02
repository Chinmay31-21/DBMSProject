# MediCare Hospital Management System - Setup Guide

## Overview

This is a comprehensive, enterprise-grade Hospital Management System built with:
- **Frontend**: React + TypeScript + Vite + Tailwind CSS
- **Backend**: Supabase (PostgreSQL + Auth + Row-Level Security)
- **Architecture**: Role-based access control with 6 user roles

## Database Schema

The system includes 18+ interconnected tables covering:
- User Management (Admin, Doctor, Nurse, Chemist, Attendant, Patient)
- Patient Management & Medical Records
- Doctor-Patient Assignments
- Nurse Care Tracking & Vitals
- Pharmacy & Prescription Management
- Lab Reports
- Room & Accommodation Management
- Billing & Payments
- Treatment History

All tables have Row-Level Security (RLS) enabled with comprehensive policies.

## User Roles

### 1. Admin
- Full system access
- User management
- Hospital analytics
- Reports and insights

### 2. Doctor
- View assigned patients
- Create prescriptions
- Order lab tests
- Review medical records
- Discharge patients

### 3. Nurse
- Record patient vitals
- Manage medication schedules
- Track patient care activities
- Update examination records

### 4. Chemist/Pharmacist
- View prescriptions
- Dispense medications
- Manage medicine inventory
- Track stock levels and expiry

### 5. Attendant
- Register new patients
- Assign rooms
- Manage accommodations
- Generate bills

### 6. Patient
- View own medical records
- Access prescriptions
- View lab reports
- Track bills

## Getting Started

### 1. Database Setup

The database schema has been automatically created with the migration. To add sample data, you can use the Supabase SQL editor or create seed scripts.

### 2. Create Your First Admin User

Since authentication is handled by Supabase Auth, you need to create users through the application. However, for the first admin user, you can use the Supabase SQL editor:

```sql
-- First, sign up through Supabase Auth Dashboard or use the signup API
-- Then insert the user record:

INSERT INTO users (id, email, full_name, role, password_hash, is_active)
VALUES (
  'your-auth-user-id',  -- Get this from Supabase Auth
  'admin@hospital.com',
  'System Administrator',
  'admin',
  'handled_by_auth',
  true
);
```

### 3. Sample Data

Here are some SQL scripts to populate sample data:

#### Sample Doctors
```sql
INSERT INTO diseases (name, category, description)
VALUES
  ('Hypertension', 'Cardiovascular', 'High blood pressure'),
  ('Diabetes Type 2', 'Endocrine', 'Metabolic disorder'),
  ('Pneumonia', 'Respiratory', 'Lung infection'),
  ('Fracture', 'Orthopedic', 'Broken bone');

INSERT INTO rooms (room_no, room_type, status, floor, capacity, daily_charge)
VALUES
  ('101', 'general', 'available', 1, 2, 150.00),
  ('102', 'general', 'available', 1, 2, 150.00),
  ('201', 'normal', 'available', 2, 1, 200.00),
  ('202', 'normal', 'available', 2, 1, 200.00),
  ('301', 'icu', 'available', 3, 1, 500.00),
  ('302', 'critical', 'available', 3, 1, 450.00);
```

### 4. Application Features

#### Admin Dashboard
- Hospital-wide statistics
- User management (create/edit/disable users)
- Revenue and occupancy analytics

#### Doctor Dashboard
- List of assigned patients
- Critical patient alerts
- Quick prescription creation
- Lab test ordering

#### Nurse Dashboard
- Medication schedule management
- Patient vitals recording (Temperature, BP, Pulse, O2)
- Patient examination tracking

#### Chemist Dashboard
- Pending prescription queue
- Medicine inventory management
- Stock alerts for low inventory
- Expiry date tracking

#### Attendant Dashboard
- Patient registration (In-patient/Out-patient)
- Room assignment
- Accommodation management
- Bill generation

## Key Features

### 1. Role-Based Access Control (RBAC)
- Every table has RLS policies
- Users can only access data relevant to their role
- Secure by default

### 2. Real-time Data
- Supabase subscriptions for live updates
- Instant medication schedule updates
- Live patient status changes

### 3. Comprehensive Medical Records
- Patient demographics
- Vital signs tracking
- Treatment history
- Lab reports
- Prescriptions
- Billing records

### 4. Inventory Management
- Medicine stock tracking
- Expiry date alerts
- Low stock notifications
- Automated stock calculations

### 5. Billing System
- Automated charge calculation
  - Room charges (daily rate × days)
  - Treatment charges
  - Medicine charges
  - Lab test charges
- Payment tracking
- Invoice generation

## Security Features

1. **Authentication**: Supabase Auth with email/password
2. **Row-Level Security**: Every table has RLS enabled
3. **Role-Based Policies**: Users can only access permitted data
4. **Data Integrity**: Foreign key constraints and cascading rules
5. **Audit Trail**: Created_at and updated_at timestamps

## Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Run type checking
npm run typecheck
```

## Environment Variables

Create a `.env` file with:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## API Structure

The system uses Supabase client for all database operations:

```typescript
// Example: Fetch patients
const { data, error } = await supabase
  .from('patients')
  .select('*')
  .eq('assigned_doctor_id', doctorId);

// Example: Insert prescription
const { error } = await supabase
  .from('prescriptions')
  .insert({
    patient_id,
    doctor_id,
    medicine_id,
    dosage,
    frequency,
  });
```

## Production Deployment

1. **Frontend**: Deploy to Vercel, Netlify, or similar
2. **Database**: Already on Supabase cloud
3. **Environment**: Set production environment variables
4. **SSL**: Automatically handled by hosting platforms

## Future Enhancements

Potential additions for production use:
- Patient portal with appointment booking
- SMS/Email notifications
- Document upload (X-rays, reports)
- Telemedicine integration
- Insurance claim management
- Advanced analytics with charts
- Mobile app (React Native)
- Payment gateway integration (Stripe/Razorpay)
- Automated report generation (PDF)
- IoT device integration for vitals

## Support

For issues or questions:
1. Check Supabase logs for database errors
2. Check browser console for frontend errors
3. Verify RLS policies are correctly applied
4. Ensure users have proper role assignments

## License

This is a demonstration project for educational purposes.
