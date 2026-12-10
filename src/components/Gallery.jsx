import Reveal from './Reveal.jsx';
import ImageFrame from './ImageFrame.jsx';
import { images } from '../data/images.js';

// Short walk through the clinic. DOM order = reading order on every screen size.
export default function Gallery() {
  return (
    <section id="gallery" className="section section--dark gallery" aria-labelledby="gallery-title">
      <div className="container">
        <header className="section__head section__head--row">
          <div>
            <Reveal as="p" className="eyebrow eyebrow--light">
              <span className="eyebrow__rule" /> 04 — Gallery
            </Reveal>
            <Reveal as="h2" id="gallery-title" className="display display--light" delay={80}>
              A look inside <em>the clinic.</em>
            </Reveal>
          </div>
          <Reveal as="p" className="lead lead--light" delay={160}>
            A short walk through the clinic, from reception to the treatment room.
          </Reveal>
        </header>

        <div className="gallery__grid">
          {images.gallery.map((img) => (
            <figure key={img.src} className="gallery__item">
              <ImageFrame image={img} className="frame--dark" />
              <figcaption className="gallery__caption">{img.label}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
