const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Doctor = require('../models/Doctor');

const sampleUsers = [
  { fullName: 'Test User', email: 'testuser@example.com', phone: '1234567890', password: 'Test1234!' },
  { fullName: 'John Doe', email: 'john.doe@example.com', phone: '2345678901', password: 'Password123!' },
  { fullName: 'Jane Smith', email: 'jane.smith@example.com', phone: '3456789012', password: 'SecurePass456!' },
  { fullName: 'Alice Johnson', email: 'alice.johnson@example.com', phone: '4567890123', password: 'MyPass789!' },
  { fullName: 'Bob Wilson', email: 'bob.wilson@example.com', phone: '5678901234', password: 'BobSecure101!' },
];

const sampleDoctors = [
  { name: 'Dr. Rakesh Singh', email: 'rakesh.singh@hospital.com', password: 'Doctor123!', specialty: 'Cardiology', study: 'MD Cardiology, AIIMS Delhi', image: 'https://images.unsplash.com/photo-1612349317150-e0df4b58b504?w=500&h=400&fit=crop' },
  { name: 'Dr. Rohit Gupta', email: 'rohit.gupta@hospital.com', password: 'Doctor123!', specialty: 'Neurology', study: 'DM Neurology, CMC Vellore', image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=500&h=400&fit=crop' },
  { name: 'Dr. Priyanshu Singh', email: 'priyanshu.singh@hospital.com', password: 'Doctor123!', specialty: 'Pediatrics', study: 'MD Pediatrics, KEM Mumbai', image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=500&h=400&fit=crop' },
  { name: 'Dr. Sanjana Patel', email: 'sanjana.patel@hospital.com', password: 'Doctor123!', specialty: 'Orthopedics', study: 'MS Orthopedics, JIPMER', image: 'https://images.unsplash.com/photo-1591019570359-8ad937fa7e20?w=500&h=400&fit=crop' },
  { name: 'Dr. Meer Iyer', email: 'meer.iyer@hospital.com', password: 'Doctor123!', specialty: 'Gynecology', study: 'MS Obstetrics & Gynecology, AIIMS Delhi', image: 'https://images.unsplash.com/photo-1576091160550-112173f31446?w=500&h=400&fit=crop' },
  { name: 'Dr. Elu Ibrahim', email: 'elu.ibrahim@hospital.com', password: 'Doctor123!', specialty: 'General Surgery', study: 'MS Surgery, PGIMER Chandigarh', image: 'https://images.unsplash.com/photo-1559839734033-6461accc113d?w=500&h=400&fit=crop' },
  { name: 'Dr. Richard Johnson', email: 'richard.johnson@hospital.com', password: 'Doctor123!', specialty: 'Dermatology', study: 'MD Dermatology, Apollo Chennai', image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=500&h=400&fit=crop' },
  { name: 'Dr. Amit Joshi', email: 'amit.joshi@hospital.com', password: 'Doctor123!', specialty: 'Pulmonology', study: 'DM Pulmonology, NIMHANS', image: 'https://images.unsplash.com/photo-1612619808989-e1a88a9dd234?w=500&h=400&fit=crop' },
  { name: 'Dr. Shalini Verma', email: 'shalini.verma@hospital.com', password: 'Doctor123!', specialty: 'Endocrinology', study: 'DM Endocrinology, AIIMS Bhubaneswar', image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500&h=400&fit=crop' },
  { name: 'Dr. Karan Mehta', email: 'karan.mehta@hospital.com', password: 'Doctor123!', specialty: 'Nephrology', study: 'DM Nephrology, PGIMER Chandigarh', image: 'https://images.unsplash.com/photo-1637121343222-65cd45b220cc?w=500&h=400&fit=crop' },
  { name: 'Dr. Akash Rao', email: 'akash.rao@hospital.com', password: 'Doctor123!', specialty: 'Ophthalmology', study: 'MS Ophthalmology, LV Prasad Eye Institute', image: 'https://images.unsplash.com/photo-1606187482396-e215261b4caf?w=500&h=400&fit=crop' },
  { name: 'Dr. Vikram Singh', email: 'vikram.singh@hospital.com', password: 'Doctor123!', specialty: 'Emergency Medicine', study: 'MD Emergency Medicine, AIIMS Delhi', image: 'https://images.unsplash.com/photo-1637121343633-c7da8351b784?w=500&h=400&fit=crop' },
];

const createSampleUsers = async () => {
  for (const userData of sampleUsers) {
    try {
      const existing = await User.findOne({ email: userData.email });
      if (existing) {
        console.log(`Sample user already exists: ${userData.email}`);
        continue;
      }

      const hashedPassword = await bcrypt.hash(userData.password, 10);
      const user = await User.create({
        fullName: userData.fullName,
        email: userData.email,
        phone: userData.phone,
        password: hashedPassword,
      });

      console.log(`Created sample user: ${user.email}`);
    } catch (error) {
      console.error(`Could not create sample user ${userData.email}:`, error.message);
    }
  }

  for (const doctorData of sampleDoctors) {
    try {
      const existing = await Doctor.findOne({ email: doctorData.email });
      if (existing) {
        console.log(`Sample doctor already exists: ${doctorData.email}`);
        continue;
      }

      const hashedPassword = await bcrypt.hash(doctorData.password, 10);
      const doctor = await Doctor.create({
        name: doctorData.name,
        email: doctorData.email,
        password: hashedPassword,
        specialty: doctorData.specialty,
        study: doctorData.study,
      });

      console.log(`Created sample doctor: ${doctor.email}`);
    } catch (error) {
      console.error(`Could not create sample doctor ${doctorData.email}:`, error.message);
    }
  }
};

module.exports = createSampleUsers;
