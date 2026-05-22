import React, { useCallback, useEffect, useState } from 'react';
import { getData } from '../api/client';
import { doctors as staticDoctors } from '../data/doctors';

const DoctorCard = React.memo(({ doctor, onNavigate }) => {
  const defaultImage = 'https://images.unsplash.com/photo-1612349317150-e0df4b58b504?w=500&h=400&fit=crop';
  const imageUrl = (doctor.image && doctor.image.trim()) ? doctor.image : defaultImage;
  const fallbackImage = doctor.staticImage || defaultImage;

  return (
    <div className="group rounded-[28px] border border-slate-200 bg-white shadow-lg overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-2xl">
      <div className="h-60 sm:h-56 relative overflow-hidden">
        <img
          src={imageUrl}
          alt={doctor.name}
          className="w-full h-full object-cover object-top"
          onError={(e) => {
            if (!e.currentTarget.dataset.usedStaticFallback) {
              e.currentTarget.dataset.usedStaticFallback = 'true';
              e.currentTarget.src = fallbackImage;
              return;
            }

            e.currentTarget.src = defaultImage;
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent flex items-end p-4">
          <span className="rounded-full bg-blue-600/90 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-white">
            {doctor.specialty}
          </span>
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-semibold text-slate-900 mb-2">{doctor.name}</h3>
        <p className="text-slate-500 mb-4">{doctor.study}</p>
        <button
          type="button"
          onClick={() => onNavigate('appointment', { doctor: doctor.name, department: doctor.specialty })}
          className="inline-flex w-full items-center justify-center rounded-full bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition duration-300 hover:bg-blue-700"
        >
          Book Appointment
        </button>
      </div>
    </div>
  );
});

DoctorCard.displayName = 'DoctorCard';

const DoctorCards = ({ onNavigate = () => {} }) => {
  const [doctors, setDoctors] = useState([]);

  const handleNavigate = useCallback((target, payload = {}) => onNavigate(target, payload), [onNavigate]);
  const findStaticDoctor = useCallback((doctor, index) => {
    const normalizedName = doctor.name?.trim().toLowerCase();
    return (
      staticDoctors.find((staticDoctor) => staticDoctor.name.trim().toLowerCase() === normalizedName) ||
      staticDoctors[index % staticDoctors.length]
    );
  }, []);

  useEffect(() => {
    const loadDoctors = async () => {
      try {
        const data = await getData('/api/doctors');
        if (data.doctors && data.doctors.length > 0) {
          // Merge backend doctors with static doctor images
          const mergedDoctors = data.doctors.map((backendDoctor, index) => {
            const staticDoctor = findStaticDoctor(backendDoctor, index);
            return {
              ...backendDoctor,
              image: backendDoctor.image?.trim() || staticDoctor.image,
              staticImage: staticDoctor.image,
            };
          });
          setDoctors(mergedDoctors);
        } else {
          setDoctors(staticDoctors);
        }
      } catch (err) {
        console.error('Doctor fetch error:', err);
        setDoctors(staticDoctors);
      }
    };

    loadDoctors();
  }, [findStaticDoctor]);

  const displayDoctors = doctors.length > 0 ? doctors.slice(0, 9) : staticDoctors.slice(0, 9);

  return (
    <section id="doctors" className="bg-slate-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-sm uppercase tracking-[0.3em] text-blue-500">Our medical experts</p>
          <h2 className="text-4xl font-bold mt-3 text-slate-900">Trusted Doctors</h2>
          <p className="mt-4 text-slate-600 text-base sm:text-lg max-w-2xl mx-auto">
            Meet our experienced specialists providing compassionate care and expert treatment across hospital departments.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {displayDoctors.map((doctor) => (
            <DoctorCard key={doctor.id || doctor._id} doctor={doctor} onNavigate={handleNavigate} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default React.memo(DoctorCards);
