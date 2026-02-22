import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedSection from './components/FeaturedSection';
import TechnicalSpecs from './components/TechnicalSpecs';
import Footer from './components/Footer';
import { ReactLenis } from 'lenis/react';

export default function App() {
  return (
    <ReactLenis root>
      <div className="bg-[#0a0a0a] min-h-screen font-sans selection:bg-red-500 selection:text-white">
        <Navbar />
        <main>
          <Hero />
          <FeaturedSection />
          <TechnicalSpecs />
        </main>
        <Footer />
      </div>
    </ReactLenis>
  );
}
