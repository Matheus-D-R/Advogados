import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import PracticeAreas from './components/PracticeAreas';
import Differentiators from './components/Differentiators';
import ContactLocation from './components/ContactLocation';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      <Header />
      <main>
        <Hero />
        <About />
        <PracticeAreas />
        <Differentiators />
        <ContactLocation />
      </main>
      <Footer />
    </div>
  );
}

export default App;