import { useEffect, useState } from 'react';
import { useReveal } from '../hooks/useReveal.js';

// Photographic frame. Framing is driven by CSS variables (aspect ratio + focal point, desktop and mobile)
// set from the image's data entry. The image is preloaded off-DOM and only rendered once it loads, so there
// is never a broken-image icon; until then (or if the file is missing) a designed placeholder shows.
// `priority` is for above-the-fold images: eager load, high fetch priority.
export default function ImageFrame({ image, className = '', ratio, priority = false }) {
  const [loaded, setLoaded] = useState(false);
  const ref = useReveal();

  useEffect(() => {
    setLoaded(false);
    if (!image?.src) return;
    const probe = new Image();
    probe.onload = () => setLoaded(true);
    probe.src = image.src;
    return () => {
      probe.onload = null;
    };
  }, [image?.src]);

  const r = ratio || image.ratio;
  const style = {
    '--ratio': r,
    '--ratio-m': image.ratioMobile || r,
    '--pos': image.position,
    '--pos-m': image.positionMobile || image.position,
  };

  return (
    <div ref={ref} className={`frame reveal-frame ${loaded ? 'is-loaded' : 'is-placeholder'} ${className}`} style={style}>
      {loaded ? (
        <img
          src={image.src}
          alt={image.alt}
          decoding="async"
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
        />
      ) : (
        <div className="frame__placeholder" role="img" aria-label={`${image.label} — photograph coming soon`}>
          <svg className="frame__lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <line x1="0" y1="0" x2="100" y2="100" />
            <line x1="100" y1="0" x2="0" y2="100" />
          </svg>
          <div className="frame__caption">
            <span className="frame__label">{image.label}</span>
            <span className="frame__note">Photograph coming soon</span>
          </div>
        </div>
      )}
    </div>
  );
}
