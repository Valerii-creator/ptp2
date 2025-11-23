import React, { useState } from 'react';

// Layout Components
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import CEOQuote from './components/CEOQuote';
import Products from './components/Products';
import Applications from './components/Applications';
import Contact from './components/Contact';
import Footer from './components/Footer';

// Application Components
import Dashboard from './components/Dashboard';

const App: React.FC = () => {
  // State to manage view switching: 'landing' or 'dashboard'
  const [view, setView] = useState<'landing' | 'dashboard'>('landing');

  // If dashboard view is active, render the Dashboard component
  if (view === 'dashboard') {
    return <Dashboard onBack={() => setView('landing')} />;
  }

  // Otherwise, render the Landing Page
  return (
    <div className="min-h-screen bg-slate-900">
      <Header onNavigate={() => setView('dashboard')} />
      <main>
        <Hero />
        <About />
        <CEOQuote />
        <Products />
        <Applications />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;