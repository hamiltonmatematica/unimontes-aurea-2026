import React from 'react';
import Hero from './components/Hero';
import About from './components/About';
import StudyModes from './components/StudyModes';
import Benefits from './components/Benefits';
import TechPackage from './components/TechPackage';
import ClassDetails from './components/ClassDetails';
import Pricing from './components/Pricing';
import Reservation from './components/Reservation';
import Team from './components/Team';
import Footer from './components/Footer';
import EnemPopup from './components/EnemPopup';

function App() {
  return (
    <main className="min-h-screen font-sans text-ebony antialiased selection:bg-tangerine selection:text-white">
      {/* Popup ENEM */}
      <EnemPopup />

      {/* Navigation Bar (Simple) */}
      <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 py-4">
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="font-logo text-3xl font-bold text-electric-blue tracking-tighter">áurea</div>
          <a
            href="#precos"
            className="px-5 py-2 rounded-full bg-ebony text-white text-sm font-semibold hover:bg-tangerine transition-colors duration-300"
          >
            Reservar Vaga
          </a>
        </div>
      </nav>

      <div className="pt-20"> {/* Spacer for fixed nav */}
        <Hero />
        <About />
        <StudyModes />
        <Benefits />
        <TechPackage />
        <ClassDetails />
        <Pricing />
        <Reservation />
        <Team />
      </div>
      <Footer />
    </main>
  );
}

export default App;