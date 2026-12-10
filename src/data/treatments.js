// Treatment catalogue. Add a treatment by appending to a category's `items`;
// add a category by appending a new object (and a matching image key in images.js).
// Practo reports 22 services in total; 11 are listed here.
// TODO(client): supply the remaining service names.
export const treatmentCategories = [
  {
    id: 'orthodontics',
    title: 'Orthodontics',
    intro: 'Approaches to aligning teeth and supporting how the jaws and bite work together.',
    items: [
      { name: 'Preadjusted Edgewise', description: 'A fixed-brace system used to guide teeth gradually into better alignment.' },
      { name: 'Self Ligating Brackets', description: 'Braces with built-in clips that hold the wire, without the need for elastic ties.' },
      { name: 'Clear Aligners', description: 'Removable, transparent trays (Invisalign-style aligners) used to move teeth step by step.' },
    ],
  },
  {
    id: 'cosmetic',
    title: 'Cosmetic Dentistry',
    intro: 'Care focused on the appearance of your smile, planned around your own teeth.',
    items: [
      { name: 'Cosmetic Dentistry', description: 'Treatments aimed at refining the look of teeth, such as shape, colour and balance.' },
      { name: 'Laser Dentistry', description: 'The use of dental lasers for selected procedures, as advised by your dentist.' },
    ],
  },
  {
    id: 'implants',
    title: 'Dental Implants',
    intro: 'Options for replacing missing teeth, assessed individually.',
    items: [
      { name: 'Dental Implants', description: 'Artificial tooth roots placed in the jaw to support replacement teeth.' },
    ],
  },
  {
    id: 'general',
    title: 'General & Diagnostic Dentistry',
    intro: 'Everyday care and the checks that help your dentist understand what you need.',
    items: [
      { name: 'Dental Examinations', description: 'A routine check of your teeth, gums and mouth to review your oral health.' },
      { name: 'Dental X-rays', description: 'Images that help your dentist see what cannot be seen in a visual examination.' },
      { name: 'Dental Fillings', description: 'Restoring a tooth affected by decay or minor damage.' },
    ],
  },
  {
    id: 'specialised',
    title: 'Specialised Dental Care',
    intro: 'Care for more specific concerns of the jaw and mouth.',
    items: [
      { name: 'TMJ Pain Management', description: 'Assessment and care for discomfort in the jaw joint and surrounding muscles.' },
      { name: 'Oral Surgery Procedures', description: 'Surgical procedures within the mouth and jaw, discussed after examination.' },
    ],
  },
];
