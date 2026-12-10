import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Treatments from './components/Treatments.jsx';
import Doctors from './components/Doctors.jsx';
import Gallery from './components/Gallery.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Treatments />
        <Doctors />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
