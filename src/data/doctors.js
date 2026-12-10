// Doctor profiles. `photo` is optional: omit it and the profile renders text-only (no empty image column).
// Experience is intentionally omitted: Practo figures conflict with the clinic listing.
// TODO(client): confirm years of experience, then add an `experience` field and render it.
export const doctors = [
  {
    id: 'mamatha',
    name: 'Dr. Mamatha J',
    qualifications: ['BDS', 'MDS – Orthodontics'],
    specialisations: ['Dentist', 'Orthodontist'],
    education: [
      { degree: 'BDS', institution: 'V.S. Dental College, Bangalore', year: '1996' },
      { degree: 'MDS – Orthodontics', institution: 'Krishnadevaraya College of Dental Sciences and Hospital, Bangalore', year: '2011' },
    ],
    awards: [],
    // Source: client-photos/27-dr-mamatha-portrait.png, cropped to 4:5.
    photo: {
      src: '/assets/doctors/dr-mamatha.jpg',
      alt: 'Portrait of Dr. Mamatha J',
      label: 'Portrait',
      ratio: '4 / 5',
      ratioMobile: '4 / 5',
      position: '35% 30%',
      positionMobile: '35% 30%',
    },
  },
  {
    id: 'anitha',
    name: 'Dr. Anitha J',
    qualifications: ['BDS', 'MDS – Oral Medicine and Radiology'],
    specialisations: ['Dentist', 'Oral Medicine and Radiology', 'Cosmetic / Aesthetic Dentist'],
    education: [
      { degree: 'BDS', institution: "KLE Society's Institute of Dental Sciences, Bangalore", year: '2000' },
      { degree: 'MDS – Oral Medicine and Radiology', institution: 'M.R. Ambedkar Dental College and Hospital', year: '2015' },
    ],
    awards: ['Best Paper Presentation, National Conference IAOMR, 2014'],
    // Source file is only 254x308 px, so the frame is capped in CSS (.doc__media--portrait) to avoid over-enlarging.
    photo: {
      src: '/assets/doctors/dr-anitha.jpg',
      alt: 'Portrait of Dr. Anitha J',
      label: 'Portrait',
      ratio: '4 / 5',
      ratioMobile: '4 / 5',
      position: '50% 30%',
      positionMobile: '50% 30%',
    },
  },
];
