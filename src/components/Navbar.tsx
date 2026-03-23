import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl border-b border-outline-variant/20">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-white font-headline font-bold">
            B
          </div>
          <div className="text-xl font-extrabold tracking-tighter text-primary font-headline">
            BETA at Berkeley
          </div>
        </div>
        
        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center space-x-10">
          <a href="#" className="relative text-primary font-headline tracking-tight font-bold text-sm uppercase after:content-[''] after:absolute after:-bottom-2 after:left-1/2 after:-translate-x-1/2 after:w-1 after:h-1 after:bg-secondary after:rounded-full">
            What We Do
          </a>
          <a href="#" className="text-outline font-headline tracking-tight font-bold text-sm uppercase hover:text-primary transition-colors">
            Events
          </a>
          <a href="#" className="text-outline font-headline tracking-tight font-bold text-sm uppercase hover:text-primary transition-colors">
            Partners
          </a>
          <a href="#" className="text-outline font-headline tracking-tight font-bold text-sm uppercase hover:text-primary transition-colors">
            Research
          </a>
          <a href="#" className="text-outline font-headline tracking-tight font-bold text-sm uppercase hover:text-primary transition-colors">
            Community
          </a>
        </div>

        <div className="hidden lg:block">
          <button className="bg-primary text-white px-6 py-2.5 font-headline text-sm font-bold uppercase tracking-wider hover:bg-primary/90 active:scale-95 transition-all rounded">
            Join BETA
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="lg:hidden text-primary p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 top-20 z-40 bg-white py-8 px-6 flex flex-col space-y-6 shadow-xl overflow-y-auto animate-in fade-in slide-in-from-top-4 duration-300">
          <a href="#" className="text-primary font-headline font-bold text-2xl uppercase tracking-tight border-b border-outline-variant/10 pb-4" onClick={() => setIsOpen(false)}>What We Do</a>
          <a href="#" className="text-outline font-headline font-bold text-2xl uppercase tracking-tight border-b border-outline-variant/10 pb-4" onClick={() => setIsOpen(false)}>Events</a>
          <a href="#" className="text-outline font-headline font-bold text-2xl uppercase tracking-tight border-b border-outline-variant/10 pb-4" onClick={() => setIsOpen(false)}>Partners</a>
          <a href="#" className="text-outline font-headline font-bold text-2xl uppercase tracking-tight border-b border-outline-variant/10 pb-4" onClick={() => setIsOpen(false)}>Research</a>
          <a href="#" className="text-outline font-headline font-bold text-2xl uppercase tracking-tight border-b border-outline-variant/10 pb-4" onClick={() => setIsOpen(false)}>Community</a>
          <div className="pt-4">
            <button className="bg-primary text-white w-full py-5 font-headline font-bold uppercase tracking-wider rounded-lg text-lg shadow-lg shadow-primary/20" onClick={() => setIsOpen(false)}>
              Join BETA
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
