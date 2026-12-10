import Reveal from './Reveal.jsx';
import ImageFrame from './ImageFrame.jsx';
import { treatmentCategories } from '../data/treatments.js';
import { images } from '../data/images.js';

// Before/after pair shown under a single procedure.
function BeforeAfter({ pair, name }) {
  return (
    <figure className="tx-ba" aria-label={`${name}: illustrative before and after`}>
      <div className="tx-ba__pair">
        {[pair.before, pair.after].map((img) => (
          <div key={img.src} className="tx-ba__side">
            <ImageFrame image={img} />
            <span className="tx-ba__label">{img.label}</span>
          </div>
        ))}
      </div>
      <figcaption className="tx-ba__note">Illustrative example. Results vary from person to person.</figcaption>
    </figure>
  );
}

export default function Treatments() {
  // Continuous numbering across all categories so items read 01, 02, 03…
  let counter = 0;

  return (
    <section id="treatments" className="section section--silver treatments" aria-labelledby="treatments-title">
      <div className="container">
        <header className="section__head">
          <Reveal as="p" className="eyebrow">
            <span className="eyebrow__rule" /> 02 — Treatments
          </Reveal>
          <Reveal as="h2" id="treatments-title" className="display" delay={80}>
            Care for every stage of <em>your smile.</em>
          </Reveal>
          <Reveal as="p" className="lead" delay={160}>
            A selection of the treatments offered at the clinic. Which approach is appropriate depends on your
            individual examination and your dentist's advice.
          </Reveal>
        </header>

        <div className="tx-list">
          {treatmentCategories.map((cat) => {
            const catPhoto = images.treatmentCategoryPhotos[cat.id];
            return (
              <article key={cat.id} className="tx-cat" aria-labelledby={`tx-${cat.id}`}>
                <div className="tx-cat__head">
                  <Reveal as="h3" id={`tx-${cat.id}`} className="tx-cat__title">
                    {cat.title}
                  </Reveal>
                  <Reveal as="p" className="tx-cat__intro" delay={60}>
                    {cat.intro}
                  </Reveal>
                  {catPhoto && (
                    <figure className="tx-cat__photo">
                      <ImageFrame image={catPhoto} />
                      <figcaption>{catPhoto.label}</figcaption>
                    </figure>
                  )}
                </div>

                <ol className="tx-items">
                  {cat.items.map((item, i) => {
                    counter += 1;
                    const no = String(counter).padStart(2, '0');
                    const pair = images.treatmentResults[item.name];
                    return (
                      <Reveal as="li" key={item.name} className="tx-item" delay={80 + i * 60}>
                        <span className="tx-item__no" aria-hidden="true">{no}</span>
                        <div>
                          <h4>{item.name}</h4>
                          <p>{item.description}</p>
                          {pair && <BeforeAfter pair={pair} name={item.name} />}
                        </div>
                      </Reveal>
                    );
                  })}
                </ol>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
