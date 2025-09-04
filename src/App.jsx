import Nav from './components/Nav';
import Hero from './components/Hero';
import Work from './components/Work';
import Features from './components/Features';
import { Proportions } from 'lucide-react';
import Testimonial from './components/Testimonial';
import CTA from './components/CTA';
import Partnership from './components/Partnership';
import Footer from './components/Footer';

const App = () => {
  return (
    <div className="min-h-screen bg-white">
      <Nav />
      <Hero />
      <Work />
      <Features />
      <Proportions />
      <Testimonial />
      <CTA />
      <Partnership />
      <Footer />
    </div>
  );
};

export default App;