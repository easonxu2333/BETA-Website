import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhatWeDo from './components/WhatWeDo';
import FeaturedEvents from './components/FeaturedEvents';
import BetaStudio from './components/BetaStudio';
import Partners from './components/Partners';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="bg-background text-on-surface font-body antialiased selection:bg-secondary/30">
      <Navbar />
      <main>
        <Hero />
        <WhatWeDo />
        <FeaturedEvents />
        <Partners />
        <BetaStudio />
      </main>
      <Footer />
    </div>
  );
}
