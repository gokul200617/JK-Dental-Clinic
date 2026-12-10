import ImageFrame from './ImageFrame.jsx';
import { images } from '../data/images.js';
import { clinic } from '../data/clinic.js';

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="eyebrow reveal-load" style={{ '--delay': '0ms' }}>
            <span className="eyebrow__rule" /> {clinic.area}
          </p>
          <h1 id="hero-title" className="hero__title reveal-load" style={{ '--delay': '100ms' }}>
            Care that brings out your <em>natural</em> smile.
          </h1>
          <p className="hero__lead reveal-load" style={{ '--delay': '220ms' }}>
            Thoughtful dental care, personalised attention and a comfortable experience for every smile.
          </p>
          <div className="hero__actions reveal-load" style={{ '--delay': '340ms' }}>
            <a href="#treatments" className="btn btn--solid">Explore Treatments</a>
            <a href="#contact" className="btn btn--outline">Contact the Clinic</a>
          </div>
        </div>

        <div className="hero__visual reveal-load" style={{ '--delay': '200ms' }}>
          <ImageFrame image={images.hero} className="hero__frame" priority />
          <div className="hero__badge" aria-hidden="true">
            <span>Hebbal</span>
            <span>Kempapura</span>
          </div>
          <span className="hero__ring" aria-hidden="true" />
        </div>
      </div>

      <a href="#about" className="hero__scroll" aria-label="Scroll to About">
        <span>Scroll</span>
        <i aria-hidden="true" />
      </a>
    </section>
  );
}
