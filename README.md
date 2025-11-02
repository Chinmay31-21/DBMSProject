# MediCare Hospital Management System

A comprehensive, enterprise-grade Hospital Management System built with modern web technologies. This full-stack application provides complete hospital operations management across multiple user roles with a focus on security, scalability, and user experience.

![MediCare HMS](https://img.shields.io/badge/Version-1.0.0-blue) ![React](https://img.shields.io/badge/React-18.3-61DAFB) ![TypeScript](https://img.shields.io/badge/TypeScript-5.5-3178C6) ![Supabase](https://img.shields.io/badge/Supabase-2.0-3ECF8E)

## Features

### Multi-Role Dashboard System

#### 1. Admin Dashboard
- Hospital-wide analytics and statistics
- User management (create, edit, disable accounts)
- Real-time occupancy and revenue metrics
- System-wide reporting

#### 2. Doctor Dashboard
- Patient management with full medical history
- Prescription creation and management
- Lab test ordering
- Critical patient alerts
- Treatment tracking

#### 3. Nurse Dashboard
- Patient vitals recording (Temperature, BP, Pulse, O2)
- Medication schedule management
- Patient examination tracking
- Real-time patient status updates

#### 4. Chemist/Pharmacist Dashboard
- Prescription fulfillment queue
- Medicine inventory management
- Stock level monitoring
- Expiry date tracking
- Automated low-stock alerts

#### 5. Attendant Dashboard
- Patient registration (In-patient/Out-patient)
- Room assignment and management
- Accommodation tracking
- Bill generation

#### 6. Patient Dashboard
- Personal medical records
- Prescription history
- Lab report access
- Billing information
- Vital signs tracking

## Technology Stack

### Frontend
- **React 18.3** - Modern UI library
- **TypeScript 5.5** - Type safety
- **Vite 5.4** - Fast build tool
- **Tailwind CSS 3.4** - Utility-first styling
- **Lucide React** - Beautiful icons

### Backend & Database
- **Supabase** - PostgreSQL database with real-time capabilities
- **Row-Level Security (RLS)** - Enterprise-grade security
- **Supabase Auth** - Email/password authentication

### Architecture
- Role-Based Access Control (RBAC)
- Microservice-ready modular design
- RESTful data access patterns
- Real-time data synchronization

## Database Schema

The system includes 18+ interconnected tables:

### Core Tables
- `users` - Unified authentication
- `doctors`, `nurses`, `chemists`, `attendants` - Staff management
- `patients` - Patient demographics and status
- `rooms` - Room inventory and occupancy
- `diseases` - Disease catalog
- `medicines` - Pharmacy inventory

### Relationship Tables
- `accommodation` - Patient room assignments
- `treatment` - Treatment records
- `healthcare` - Doctor-patient relationships (M:N)
- `examine` - Nurse-patient interactions (M:N)
- `prescriptions` - Medication orders
- `lab_reports` - Laboratory tests and results
- `bills` - Billing and invoicing
- `vitals` - Patient vital signs
- `medication_schedule` - Medication timing

All tables have comprehensive RLS policies ensuring data security.

## Installation

### Prerequisites
- Node.js 18+ and npm
- Supabase account (free tier available)

### Setup Steps

1. **Clone the repository**
```bash
git clone <repository-url>
cd hospital-management-system
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**

Create a `.env` file in the root directory:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. **Database setup**

The database schema has been automatically created via migration. The migration file includes:
- All table definitions
- Foreign key relationships
- Indexes for performance
- Row-Level Security policies

5. **Seed sample data (optional)**

Run the seed utility to populate rooms and diseases:

```typescript
import { seedSampleData } from './src/utils/seedData';
await seedSampleData();
```

6. **Create your first admin user**

Use Supabase Auth Dashboard to create a user, then run:

```sql
INSERT INTO users (id, email, full_name, role, password_hash, is_active)
VALUES (
  'your-auth-user-id',
  'admin@hospital.com',
  'System Administrator',
  'admin',
  'handled_by_auth',
  true
);
```

7. **Start development server**
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Development

```bash
# Development server with hot reload
npm run dev

# Type checking
npm run typecheck

# Linting
npm run lint

# Production build
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── layout/          # Layout components (Sidebar, DashboardLayout)
│   ├── modules/         # Feature modules (Prescription, LabReport, Billing, etc.)
│   └── ui/              # Reusable UI components (Button, Input, Card, Select)
├── contexts/
│   └── AuthContext.tsx  # Authentication context
├── lib/
│   └── supabase.ts      # Supabase client configuration
├── pages/
│   ├── admin/           # Admin dashboard pages
│   ├── doctor/          # Doctor dashboard pages
│   ├── nurse/           # Nurse dashboard pages
│   ├── chemist/         # Chemist dashboard pages
│   ├── attendant/       # Attendant dashboard pages
│   ├── patient/         # Patient dashboard pages
│   └── Login.tsx        # Login page
├── utils/
│   └── seedData.ts      # Database seeding utilities
├── App.tsx              # Main application component
└── main.tsx            # Application entry point
```

## Key Features Detail

### 1. Prescription Management
- Multi-medicine prescription creation
- Dosage and frequency specification
- Duration tracking
- Special instructions
- Automatic medicine stock integration
- Status tracking (pending → dispensed → completed)

### 2. Lab Report System
- Test ordering by doctors
- Multiple test categories (Blood, Urine, X-Ray, CT, MRI, etc.)
- Result recording
- File URL support for report attachments
- Cost tracking

### 3. Billing System
- Automatic charge calculation:
  - Room charges (daily rate × days)
  - Treatment charges
  - Medicine charges (from prescriptions)
  - Lab test charges
- Discount support
- Health insurance card tracking
- Payment status management

### 4. Vitals Tracking
- Comprehensive vital signs:
  - Temperature
  - Blood Pressure (Systolic/Diastolic)
  - Pulse Rate
  - Oxygen Saturation
- Timestamp tracking
- Nurse attribution
- Notes support

### 5. Room Management
- Multiple room types (General, Normal, ICU, Critical, Emergency)
- Real-time occupancy tracking
- Daily rate management
- Floor organization
- Capacity tracking

## Security

### Authentication
- Supabase Auth with email/password
- Secure session management
- Automatic token refresh

### Authorization
- Row-Level Security on all tables
- Role-based policies
- Fine-grained access control
- Data isolation per role

### Data Protection
- HTTPS encryption
- No hardcoded credentials
- Environment variable configuration
- Secure API endpoints

## API Usage Examples

### Fetch Patients (Doctor)
```typescript
const { data: patients } = await supabase
  .from('patients')
  .select('*')
  .eq('assigned_doctor_id', doctorId)
  .in('status', ['admitted', 'critical']);
```

### Create Prescription
```typescript
const { error } = await supabase
  .from('prescriptions')
  .insert({
    patient_id,
    doctor_id,
    medicine_id,
    dosage: '500mg',
    frequency: 'Twice daily',
    duration_days: 7,
  });
```

### Record Vitals
```typescript
const { error } = await supabase
  .from('vitals')
  .insert({
    patient_id,
    nurse_id,
    temperature: 98.6,
    blood_pressure_systolic: 120,
    blood_pressure_diastolic: 80,
    pulse_rate: 72,
    oxygen_saturation: 98,
  });
```

## Deployment

### Frontend Deployment (Vercel/Netlify)
```bash
npm run build
# Upload dist/ folder or connect via Git
```

### Environment Variables
Set the following in your hosting platform:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

### Database
Already hosted on Supabase cloud - no additional setup needed.

## Future Enhancements

Potential production features:
- [ ] Advanced analytics with charts (Chart.js/Recharts)
- [ ] Real-time notifications (Supabase Realtime)
- [ ] Document upload (Supabase Storage)
- [ ] SMS/Email notifications (Twilio/SendGrid)
- [ ] Payment gateway integration (Stripe/Razorpay)
- [ ] Appointment scheduling
- [ ] Telemedicine integration
- [ ] Mobile app (React Native)
- [ ] PDF report generation
- [ ] IoT device integration
- [ ] Insurance claim management
- [ ] Multi-language support

## Performance Optimizations

- Database indexes on frequently queried columns
- Optimized SQL queries with proper joins
- Lazy loading for large datasets
- React component memoization
- Code splitting and tree shaking
- Compressed production builds

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Contributing

This is a demonstration project. For production use:
1. Add comprehensive error handling
2. Implement proper logging
3. Add automated testing (Jest, React Testing Library)
4. Set up CI/CD pipelines
5. Add monitoring and analytics
6. Implement backup strategies

## License

This project is for educational and demonstration purposes.

## Support

For setup assistance, refer to:
- `SETUP_GUIDE.md` - Detailed setup instructions
- Supabase Documentation: https://supabase.com/docs
- React Documentation: https://react.dev

## Screenshots

### Login Screen
Secure authentication with role-based redirection

### Admin Dashboard
Comprehensive hospital analytics and user management

### Doctor Dashboard
Patient management with prescription and lab order capabilities

### Nurse Dashboard
Vitals tracking and medication schedule management

### Chemist Dashboard
Prescription fulfillment and inventory management

### Attendant Dashboard
Patient registration and room assignment

### Patient Dashboard
Personal health records and medical history

---

**Built with ❤️ for modern healthcare management**
