import { supabase } from '../lib/supabase';

export const seedSampleData = async () => {
  try {
    console.log('Starting data seeding...');

    const { data: existingRooms } = await supabase
      .from('rooms')
      .select('room_no')
      .limit(1);

    if (existingRooms && existingRooms.length > 0) {
      console.log('Sample data already exists. Skipping seed.');
      return { success: true, message: 'Data already seeded' };
    }

    const { error: diseasesError } = await supabase.from('diseases').insert([
      { name: 'Hypertension', category: 'Cardiovascular', description: 'High blood pressure condition' },
      { name: 'Diabetes Type 2', category: 'Endocrine', description: 'Metabolic disorder affecting blood sugar' },
      { name: 'Pneumonia', category: 'Respiratory', description: 'Lung infection causing inflammation' },
      { name: 'Fracture', category: 'Orthopedic', description: 'Broken bone requiring treatment' },
      { name: 'Migraine', category: 'Neurological', description: 'Severe recurring headaches' },
      { name: 'Asthma', category: 'Respiratory', description: 'Chronic lung condition' },
      { name: 'Arthritis', category: 'Rheumatology', description: 'Joint inflammation' },
      { name: 'Gastritis', category: 'Gastroenterology', description: 'Stomach lining inflammation' },
    ]);

    if (diseasesError) {
      console.error('Error seeding diseases:', diseasesError);
    } else {
      console.log('Diseases seeded successfully');
    }

    const { error: roomsError } = await supabase.from('rooms').insert([
      { room_no: '101', room_type: 'general', status: 'available', floor: 1, capacity: 2, daily_charge: 150.00 },
      { room_no: '102', room_type: 'general', status: 'available', floor: 1, capacity: 2, daily_charge: 150.00 },
      { room_no: '103', room_type: 'general', status: 'available', floor: 1, capacity: 2, daily_charge: 150.00 },
      { room_no: '104', room_type: 'general', status: 'available', floor: 1, capacity: 2, daily_charge: 150.00 },
      { room_no: '201', room_type: 'normal', status: 'available', floor: 2, capacity: 1, daily_charge: 200.00 },
      { room_no: '202', room_type: 'normal', status: 'available', floor: 2, capacity: 1, daily_charge: 200.00 },
      { room_no: '203', room_type: 'normal', status: 'available', floor: 2, capacity: 1, daily_charge: 200.00 },
      { room_no: '204', room_type: 'normal', status: 'available', floor: 2, capacity: 1, daily_charge: 200.00 },
      { room_no: '301', room_type: 'icu', status: 'available', floor: 3, capacity: 1, daily_charge: 500.00 },
      { room_no: '302', room_type: 'icu', status: 'available', floor: 3, capacity: 1, daily_charge: 500.00 },
      { room_no: '303', room_type: 'critical', status: 'available', floor: 3, capacity: 1, daily_charge: 450.00 },
      { room_no: '304', room_type: 'critical', status: 'available', floor: 3, capacity: 1, daily_charge: 450.00 },
      { room_no: '401', room_type: 'emergency', status: 'available', floor: 4, capacity: 1, daily_charge: 400.00 },
      { room_no: '402', room_type: 'emergency', status: 'available', floor: 4, capacity: 1, daily_charge: 400.00 },
    ]);

    if (roomsError) {
      console.error('Error seeding rooms:', roomsError);
    } else {
      console.log('Rooms seeded successfully');
    }

    console.log('Data seeding completed successfully!');
    return { success: true, message: 'Sample data seeded successfully' };
  } catch (error) {
    console.error('Error during seeding:', error);
    return { success: false, message: 'Failed to seed data', error };
  }
};

export const createSampleUsers = async () => {
  console.log(
  To create sample users, you need to:

  1. Go to your Supabase Dashboard
  2. Navigate to Authentication > Users
  3. Create users with the following emails:
     - admin@hospital.com (role: admin)
     - doctor1@hospital.com (role: doctor)
     - nurse1@hospital.com (role: nurse)
     - chemist1@hospital.com (role: chemist)
     - attendant1@hospital.com (role: attendant)

  4. After creating auth users, insert into users table with:

  INSERT INTO users (id, email, full_name, role, password_hash, is_active)
  VALUES
    ('auth-user-id-1', 'admin@hospital.com', 'System Administrator', 'admin', 'Admin@123', true),
    ('auth-user-id-2', 'doctor1@hospital.com', 'Dr. John Smith', 'doctor', 'handled_by_auth', true),
    ('auth-user-id-3', 'nurse1@hospital.com', 'Sarah Johnson', 'nurse', 'handled_by_auth', true),
    ('auth-user-id-4', 'chemist1@hospital.com', 'Mike Chen', 'chemist', 'handled_by_auth', true),
    ('auth-user-id-5', 'attendant1@hospital.com', 'Emily Davis', 'attendant', 'handled_by_auth', true);

  5. Then create role-specific records in their respective tables (doctors, nurses, etc.)
  );
};
