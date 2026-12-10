import { clinic } from '../data/clinic.js';

// Builds a real action from clinic.contact. If the value isn't configured, renders a clearly
// disabled control instead, so nothing ever looks clickable while doing nothing.
const builders = {
  phone: { label: clinic.contact.phoneDisplay ? `Call ${clinic.contact.phoneDisplay}` : 'Call', href: (v) => `tel:${v}` },
  maps: { label: 'Open in Maps', href: (v) => v },
};

export default function ContactAction({ kind, className = 'btn btn--outline' }) {
  const value = kind === 'maps' ? clinic.contact.mapsUrl : clinic.contact[kind];
  const { label, href } = builders[kind];

  if (!value) {
    return (
      <span className={`${className} is-disabled`} aria-disabled="true" role="link">
        {label}
        <small>Available soon</small>
      </span>
    );
  }
  const external = kind !== 'phone';
  return (
    <a
      className={className}
      href={href(value)}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {label}
    </a>
  );
}
