import Reveal from './Reveal.jsx';
import ImageFrame from './ImageFrame.jsx';
import { doctors } from '../data/doctors.js';

export default function Doctors() {
  return (
    <section id="doctors" className="section doctors" aria-labelledby="doctors-title">
      <div className="container">
        <header className="section__head">
          <Reveal as="p" className="eyebrow">
            <span className="eyebrow__rule" /> 03 — Our doctors
          </Reveal>
          <Reveal as="h2" id="doctors-title" className="display" delay={80}>
            The people behind <em>your care.</em>
          </Reveal>
        </header>

        {doctors.map((d, i) => (
          <article
            key={d.id}
            className={`doc ${d.photo ? (i % 2 ? 'doc--flip' : '') : 'doc--solo'}`}
            aria-labelledby={`doc-${d.id}`}
          >
            {d.photo && (
              <div className="doc__media doc__media--portrait">
                <ImageFrame image={d.photo} />
                <span className="doc__index" aria-hidden="true">0{i + 1}</span>
              </div>
            )}

            <div className="doc__body">
              {!d.photo && <span className="doc__index doc__index--inline" aria-hidden="true">0{i + 1}</span>}
              <Reveal as="p" className="doc__quals">
                {d.qualifications.join('  ·  ')}
              </Reveal>
              <Reveal as="h3" id={`doc-${d.id}`} className="doc__name" delay={60}>
                {d.name}
              </Reveal>

              <Reveal as="ul" className="chips" delay={120} aria-label="Specialisations">
                {d.specialisations.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </Reveal>

              <Reveal as="div" className="doc__block" delay={180}>
                <h4>Education</h4>
                <ul className="timeline">
                  {d.education.map((e) => (
                    <li key={e.degree}>
                      <span className="timeline__year">{e.year}</span>
                      <div>
                        <strong>{e.degree}</strong>
                        <span>{e.institution}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </Reveal>

              {d.awards.length > 0 && (
                <Reveal as="div" className="doc__block" delay={240}>
                  <h4>Recognition</h4>
                  <ul className="awards">
                    {d.awards.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                </Reveal>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
