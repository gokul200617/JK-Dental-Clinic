import Reveal from './Reveal.jsx';
import ImageFrame from './ImageFrame.jsx';
import { images } from '../data/images.js';

const principles = [
  { title: 'Patient-centred', text: 'Your concerns, questions and comfort shape every conversation.' },
  { title: 'Personalised', text: 'Care is planned around you, not around a template.' },
  { title: 'Clearly explained', text: 'Understand your options before any decision is made.' },
];

export default function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container about__grid">
        <div className="about__visual">
          <ImageFrame image={images.about} />
        </div>

        <div className="about__copy">
          <Reveal as="p" className="eyebrow">
            <span className="eyebrow__rule" /> 01 — About the clinic
          </Reveal>
          <Reveal as="h2" id="about-title" className="display" delay={80}>
            A calm, considered approach to <em>dental care.</em>
          </Reveal>
          <Reveal as="p" className="lead" delay={160}>
            JK Dental &amp; Orthodontic Clinic is a dental clinic in Hebbal Kempapura, Bengaluru. We believe good dental care begins
            with listening, and continues with clear explanations and attentive, personalised treatment.
          </Reveal>

          <ul className="principles">
            {principles.map((p, i) => (
              <Reveal as="li" key={p.title} delay={220 + i * 80}>
                <span className="principles__no">0{i + 1}</span>
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
