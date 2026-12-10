import Reveal from './Reveal.jsx';
import ContactAction from './ContactAction.jsx';
import ImageFrame from './ImageFrame.jsx';
import { clinic } from '../data/clinic.js';
import { images } from '../data/images.js';

export default function Contact() {
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container">
        <header className="section__head">
          <Reveal as="p" className="eyebrow">
            <span className="eyebrow__rule" /> 05 — Contact
          </Reveal>
          <Reveal as="h2" id="contact-title" className="display" delay={80}>
            Visit or <em>get in touch.</em>
          </Reveal>
        </header>

        <div className="contact__grid">
          <Reveal className="contact__col">
            <h3>{clinic.displayName}</h3>
            <h4>Address</h4>
            <address>
              {clinic.address.lines.map((l) => (
                <span key={l}>{l}</span>
              ))}
            </address>
            <p className="contact__landmark">Landmark: {clinic.address.landmark}</p>

            {clinic.photos.showExterior && (
              <div className="contact__photos">
                <figure>
                  <ImageFrame image={images.exterior} />
                  <figcaption>Clinic exterior</figcaption>
                </figure>
                {clinic.photos.showSignboard && (
                  <figure>
                    <ImageFrame image={images.signboard} />
                    <figcaption>Look out for the signboard</figcaption>
                  </figure>
                )}
              </div>
            )}
          </Reveal>

          <Reveal className="contact__col" delay={100}>
            <h4>Working hours</h4>
            {clinic.hours.map((h) => (
              <div key={h.days} className="hours">
                <span className="hours__days">{h.days}</span>
                {h.slots.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
            ))}
          </Reveal>

          <Reveal className="contact__col contact__actions" delay={200}>
            <h4>Reach us</h4>
            <ContactAction kind="phone" />
            <ContactAction kind="maps" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
