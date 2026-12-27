import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Work from './components/Work.jsx';
import Services from './components/Services.jsx';
import Process from './components/Process.jsx';
import Pricing from './components/Pricing.jsx';
import About from './components/About.jsx';
import Faq from './components/Faq.jsx';
import Cta from './components/Cta.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Services />
        <Work />
        <Process />
        <Pricing />
        <About />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
