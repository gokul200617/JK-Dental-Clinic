// Central clinic information. Fields marked TODO need client confirmation.
export const clinic = {
  displayName: 'JK Dental & Orthodontic Clinic',
  area: 'Hebbal Kempapura, Bengaluru',

  // TODO(client): verify address.
  address: {
    lines: ['388.5th Main, Coffee Board Layout', 'Hebbal Kempapura', 'Bengaluru, Karnataka'],
    landmark: "Above Brahmin's Kitchen",
  },

  // Only the confirmed schedule is shown. Sunday is not listed, so it is omitted.
  hours: [{ days: 'Monday – Saturday', slots: ['10:00 AM – 1:00 PM', '1:30 PM – 8:30 PM'] }],

  // Set these to enable the actions. While null, buttons render as disabled "pending" states.
  contact: {
    phone: '+919741123535', // used for the tel: link (international format, no spaces)
    phoneDisplay: '97411 23535', // shown on the page
    mapsUrl: 'https://share.google/m8qPeWYgzwl4FV2Ty', // Google Maps share link supplied by the client
  },

  // Contact-section photos. Keep false until the client confirms the exterior/signage is current:
  // the supplied photos show the "JK Dental & Orthodontic Clinic" signage.
  // To enable: copy the approved files to public/assets/clinic/ (exterior.jpg, landmark-sign.jpg),
  // then set the flag(s) to true.
  photos: {
    showExterior: false,
    showSignboard: false,
  },

  // INTERNAL ONLY, never rendered. Pending owner approval before any public use.
  internal: {
    practoRating: 5.0,
    practoPatientStories: 52,
    practoDoctorsListed: 2,
    practoServicesListed: 22,
    source: 'https://www.practo.com/bangalore/clinic/my-dentist-hebbal-kempapura-1',
  },
};
