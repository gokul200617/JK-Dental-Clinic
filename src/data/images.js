// Centralised image paths and framing. Originals live untouched in /client-photos;
// the files under public/assets are web-ready copies. Framing is done in CSS, not by cropping files:
//   ratio / ratioMobile       aspect ratio of the frame (desktop / <=860px). 'auto' = fill the parent.
//   position / positionMobile object-position focal point (x y). Tune these, not the files.
export const images = {
  hero: {
    src: '/assets/clinic/hero.jpg',
    alt: 'Corner of the clinic building with a signboard above a wood-panelled ground floor and a tooth-shaped sign by the tree',
    label: 'Clinic exterior',
    ratio: '4 / 5',
    ratioMobile: '4 / 3',
    position: '40% 30%', // keep the signboard and the wood-panelled corner in frame
    positionMobile: '40% 38%',
  },
  about: {
    src: '/assets/clinic/about.jpg',
    alt: 'Waiting area with a wooden bench, blue patterned cushions and white chairs beside a large window',
    label: 'Waiting area',
    ratio: '5 / 4',
    ratioMobile: '4 / 3',
    position: '60% 65%',
    positionMobile: '60% 65%',
  },

  // Gallery: reading order is the order of this array. All four use the same upright 3:4 frame so each
  // row lines up; only the focal point differs. Reception's point sits below the wall logo on purpose
  // (the wall logo is not yet confirmed as current).
  gallery: [
    {
      // Source: client-photos/28-entrance-reception.png (landscape). Focal point keeps the open door
      // and the reception desk inside, with part of the window.
      src: '/assets/clinic/entrance.jpg',
      alt: 'Clinic entrance with wood-panelled walls, an open glass door showing the reception desk inside, and flower pots by the window',
      label: 'Reception',
      ratio: '3 / 4',
      ratioMobile: '4 / 5',
      position: '28% 50%',
      positionMobile: '28% 50%',
    },
    {
      src: '/assets/clinic/treatment-room.jpg',
      alt: 'Dental treatment chair with an overhead light and instrument arms in the treatment room',
      label: 'Treatment room',
      ratio: '3 / 4',
      ratioMobile: '4 / 5',
      position: '50% 30%',
      positionMobile: '50% 35%',
    },
    {
      src: '/assets/clinic/sterilisation.jpg',
      alt: 'Sterilisation area with an autoclave, sealing machine and water distiller on a granite worktop',
      label: 'Sterilisation area',
      ratio: '3 / 4',
      ratioMobile: '4 / 3', // landscape source: keep the full worktop on phones
      position: '55% 50%',
      positionMobile: '55% 50%',
    },
    {
      src: '/assets/clinic/storage-sink.jpg',
      alt: 'White storage cabinets with glass doors beside a wash basin',
      label: 'Storage and sink',
      ratio: '3 / 4',
      ratioMobile: '4 / 5',
      position: '30% 25%',
      positionMobile: '35% 25%',
    },
  ],

  // Treatments. Before/after pairs are keyed by the exact item name in data/treatments.js and render
  // directly under that procedure. Sources: client-photos/14-26, each split into separate before and
  // after crops with the collage borders removed. 23-26 are real patient photos; the rest are illustrations.
  treatmentResults: {
    'Preadjusted Edgewise': {
      before: { src: '/assets/treatments/preadjusted-edgewise-before.jpg', alt: 'Smile before treatment, with uneven and crowded upper teeth', label: 'Before', ratio: '895 / 445' },
      after: { src: '/assets/treatments/preadjusted-edgewise-after.jpg', alt: 'The same smile after treatment, with an even row of upper teeth', label: 'After', ratio: '895 / 445' },
    },
    'Self Ligating Brackets': {
      before: { src: '/assets/treatments/self-ligating-before.jpg', alt: 'Smile before treatment, with spacing and uneven upper front teeth', label: 'Before', ratio: '895 / 445' },
      after: { src: '/assets/treatments/self-ligating-after.jpg', alt: 'The same smile after treatment, with the upper front teeth evenly aligned', label: 'After', ratio: '895 / 445' },
    },
    'Laser Dentistry': {
      before: { src: '/assets/treatments/laser-before.jpg', alt: 'Illustration: a dental laser tip treating the gum line', label: 'Before', ratio: '600 / 162' },
      after: { src: '/assets/treatments/laser-after.jpg', alt: 'Illustration: an even gum line after laser treatment', label: 'After', ratio: '600 / 162' },
    },
    'Invisalign Aligners': {
      before: { src: '/assets/treatments/clear-aligners-before.jpg', alt: 'Side view of a smile before Invisalign treatment, with a gap between the upper teeth', label: 'Before', ratio: '895 / 445' },
      after: { src: '/assets/treatments/clear-aligners-after.jpg', alt: 'The same smile after Invisalign treatment, with the gap closed', label: 'After', ratio: '895 / 445' },
    },
    'Cosmetic Dentistry': {
      before: { src: '/assets/treatments/cosmetic-before.jpg', alt: 'Upper front teeth prepared for crowns, with worn and discoloured tooth stumps', label: 'Before', ratio: '895 / 445' },
      after: { src: '/assets/treatments/cosmetic-after.jpg', alt: 'The same upper front teeth restored with even, white crowns', label: 'After', ratio: '895 / 445' },
    },
    'Dental Implants': {
      before: { src: '/assets/treatments/implants-before.jpg', alt: 'Illustration: side view of the teeth with a gap where an upper tooth is missing', label: 'Before', ratio: '895 / 438' },
      after: { src: '/assets/treatments/implants-after.jpg', alt: 'Illustration: the gap filled by an implant-supported crown', label: 'After', ratio: '895 / 438' },
    },
    'Dental Fillings': {
      before: { src: '/assets/treatments/fillings-before.jpg', alt: 'Illustration: a back tooth with dark decay in its grooves', label: 'Before', ratio: '846 / 420' },
      after: { src: '/assets/treatments/fillings-after.jpg', alt: 'Illustration: the same tooth restored with a tooth-coloured filling', label: 'After', ratio: '846 / 420' },
    },
  },

  // Shown beside the General & Diagnostic Dentistry category (keyed by category id).
  treatmentCategoryPhotos: {
    general: {
      src: '/assets/clinic/treatment-in-progress.jpg',
      alt: 'A dentist examining a patient in the treatment chair at the clinic',
      label: 'At the clinic',
      ratio: '4 / 5',
      ratioMobile: '4 / 5',
      position: '50% 40%',
      positionMobile: '50% 40%',
    },
  },

  // Contact photos. Only rendered when clinic.photos flags are true (see data/clinic.js).
  // These files are NOT in public/ until the client approves them (the signage reads "JK Dental").
  exterior: {
    src: '/assets/clinic/exterior.jpg',
    alt: 'Corner of the clinic building with the signboard above the wood-panelled ground floor',
    label: 'Clinic exterior',
    ratio: '4 / 5',
    ratioMobile: '4 / 5',
    position: '60% 40%',
    positionMobile: '60% 40%',
  },
  signboard: {
    src: '/assets/clinic/landmark-sign.jpg',
    alt: 'Tooth-shaped clinic signboard on a pole by the roadside tree',
    label: 'Roadside signboard',
    ratio: '3 / 4',
    ratioMobile: '3 / 4',
    position: '55% 40%',
    positionMobile: '55% 40%',
  },
};
