import React from 'react';

const doctors = [
  {
    name: 'Dr. Rakesh Singh',
    specialty: 'Cardiology',
    study: 'MD Cardiology, AIIMS Delhi',
  },
  {
    name: 'Dr. Rohit Gupta',
    specialty: 'Neurology',
    study: 'DM Neurology, CMC Vellore',
  },
  {
    name: 'Dr. Priyanshu Singh',
    specialty: 'Pediatrics',
    study: 'MD Pediatrics, KEM Mumbai',
  },
  {
    name: 'Dr. Meer Iyer',
    specialty: 'Orthopedics',
    study: 'MS Orthopedics, JIPMER',
  },
  {
    name: 'Dr. Elu Ibrahim',
    specialty: 'Gynecology',
    study: 'MS Obstetrics & Gynecology, AIIMS Delhi',
  },
  {
    name: 'Dr. Richard Johnson',
    specialty: 'General Surgery',
    study: 'MS Surgery, PGIMER Chandigarh',
  },
  {
    name: 'Dr. Amit Joshi',
    specialty: 'Dermatology',
    study: 'MD Dermatology, Apollo Chennai',
  },
  
  {
    name: 'Dr. Shalini Verma',
    specialty: 'Endocrinology',
    study: 'DM Endocrinology, AIIMS Bhubaneswar',
  },
  {
    name: 'Dr. Karan Mehta',
    specialty: 'Nephrology',
    study: 'DM Nephrology, PGIMER Chandigarh',
  },
  {
    name: 'Dr. Anjali Rao',
    specialty: 'Ophthalmology',
    study: 'MS Ophthalmology, LV Prasad Eye Institute',
  },
  
];

const DoctorsGrid = ({ onNavigate = () => {} }) => {
  return (
    <section className="bg-slate-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-sm uppercase tracking-[0.3em] text-blue-500">Our Expert Team</p>
          <h2 className="text-4xl font-bold mt-3 text-slate-900">Meet Our Doctors</h2>
          <p className="mt-4 text-slate-600 text-base sm:text-lg max-w-2xl mx-auto">
            Experienced specialists ready to provide compassionate care across every department.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {doctors.map((doctor) => (
            <div key={doctor.name} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-slate-900">{doctor.name}</h3>
                  <p className="mt-1 text-sm font-medium text-blue-600">{doctor.specialty}</p>
                </div>
                <div className="h-12 w-12 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-lg font-bold">
                  {doctor.name.split(' ')[1]?.[0] || 'D'}
                </div>
              </div>

              <p className="text-slate-600 mb-6">{doctor.study}</p>

              <button onClick={() => onNavigate('appointment')} className="w-full rounded-full bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition duration-300 hover:bg-blue-700">
                Book Appointment
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DoctorsGrid;
