import { brand } from '../data/brand.js';

// Dedicated logo container. Set `brand.logo.src` in data/brand.js to swap the wordmark for an image.
export default function Logo({ light = false }) {
  return (
    <a href="#home" className={`logo ${light ? 'logo--light' : ''}`} aria-label={`${brand.name} — home`}>
      {brand.logo.src ? (
        <img src={brand.logo.src} alt={brand.logo.alt} style={{ height: brand.logo.height }} />
      ) : (
        <span className="logo__wordmark">{brand.name}</span>
      )}
    </a>
  );
}
