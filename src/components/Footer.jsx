import Logo from './Logo.jsx';
import { navLinks } from '../data/navigation.js';
import { treatmentCategories } from '../data/treatments.js';
import { clinic } from '../data/clinic.js';
import { brand } from '../data/brand.js';
import ContactAction from './ContactAction.jsx';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo light />
          <p>Thoughtful dental care and personalised attention in Hebbal Kempapura, Bengaluru.</p>
        </div>

        <nav aria-label="Footer">
          <h4>Explore</h4>
          <ul>
            {navLinks.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h4>Treatments</h4>
          <ul>
            {treatmentCategories.map((c) => (
              <li key={c.id}>
                <a href="#treatments">{c.title}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Visit</h4>
          <address>
            {clinic.address.lines.map((l) => (
              <span key={l}>{l}</span>
            ))}
            <span className="footer__landmark">{clinic.address.landmark}</span>
          </address>
          <div className="footer__actions">
            <ContactAction kind="phone" className="btn btn--ghost" />
          </div>
        </div>
      </div>

      <div className="container footer__bar">
        <span>© {new Date().getFullYear()} {brand.name}. All rights reserved.</span>
        <span>{clinic.area}</span>
      </div>
    </footer>
  );
}
