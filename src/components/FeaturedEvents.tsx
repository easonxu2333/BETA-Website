import { ArrowRight } from 'lucide-react';

export default function FeaturedEvents() {
  return (
    <section className="py-20 md:py-32 bg-surface-low relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-6 md:gap-8">
          <div>
            <span className="text-secondary font-headline font-bold uppercase tracking-widest text-[10px] md:text-xs mb-3 md:mb-4 block">
              Upcoming Alpha
            </span>
            <h2 className="text-3xl md:text-5xl font-headline font-extrabold text-primary tracking-tighter">
              Featured Events
            </h2>
          </div>
          <a href="#" className="text-primary font-bold uppercase tracking-tighter text-xs md:text-sm flex items-center gap-2 hover:gap-4 transition-all self-start md:self-auto">
            Full Calendar <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6 md:gap-10">
          
          {/* Event 1: AI Investment Summit */}
          <div className="bg-surface-lowest rounded overflow-hidden flex flex-col md:flex-row shadow-[0px_24px_48px_rgba(0,29,61,0.06)] hover:-translate-y-1 transition-transform duration-300">
            <div className="h-48 md:h-auto md:w-2/5 overflow-hidden bg-surface-high relative">
              <img 
                src="https://picsum.photos/seed/summit/800/600" 
                alt="AI Investment Summit" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 right-4 bg-primary text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase">Flagship</div>
            </div>
            <div className="p-6 md:p-8 flex flex-col flex-grow">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-[10px] font-bold uppercase bg-blue-100 text-blue-800 px-3 py-1 rounded-full">Summit</span>
                <span className="text-[10px] font-medium text-outline">April 2025</span>
              </div>
              <h4 className="text-lg md:text-xl font-headline font-bold text-primary mb-3">AI Investment Summit 2025</h4>
              <p className="text-on-surface-variant text-xs md:text-sm mb-6 leading-relaxed flex-grow">
                1,500+ attendees and speakers from OpenAI, Anthropic, and NVIDIA. Defining the future of models, infrastructure, and capital.
              </p>
              <button className="text-primary font-bold text-xs md:text-sm uppercase tracking-widest hover:underline self-start">
                View Recap
              </button>
            </div>
          </div>

          {/* Event 2: Global Scoop Hackathon */}
          <div className="bg-surface-lowest rounded overflow-hidden flex flex-col md:flex-row shadow-[0px_24px_48px_rgba(0,29,61,0.06)] hover:-translate-y-1 transition-transform duration-300">
            <div className="h-48 md:h-auto md:w-2/5 overflow-hidden bg-surface-high">
              <img 
                src="https://picsum.photos/seed/hackathon/800/600" 
                alt="AI Hackathon" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="p-6 md:p-8 flex flex-col flex-grow">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-[10px] font-bold uppercase bg-orange-100 text-orange-800 px-3 py-1 rounded-full">Hackathon</span>
                <span className="text-[10px] font-medium text-outline">Late 2025</span>
              </div>
              <h4 className="text-lg md:text-xl font-headline font-bold text-primary mb-3">Global Scoop AI Hackathon</h4>
              <p className="text-on-surface-variant text-xs md:text-sm mb-6 leading-relaxed flex-grow">
                200+ developers built 70+ projects in Silicon Valley. A high-intensity sprint for AI, Web3, and agentic systems.
              </p>
              <button className="text-primary font-bold text-xs md:text-sm uppercase tracking-widest hover:underline self-start">
                Project Gallery
              </button>
            </div>
          </div>

          {/* Event 3: BTT Pitch Competition */}
          <div className="bg-surface-lowest rounded overflow-hidden flex flex-col md:flex-row shadow-[0px_24px_48px_rgba(0,29,61,0.06)] hover:-translate-y-1 transition-transform duration-300">
            <div className="h-48 md:h-auto md:w-2/5 overflow-hidden bg-surface-high">
              <img 
                src="https://picsum.photos/seed/pitch/800/600" 
                alt="Pitch Competition" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="p-6 md:p-8 flex flex-col flex-grow">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-[10px] font-bold uppercase bg-red-100 text-red-800 px-3 py-1 rounded-full">Pitch</span>
                <span className="text-[10px] font-medium text-outline">April 2025</span>
              </div>
              <h4 className="text-lg md:text-xl font-headline font-bold text-primary mb-3">BTT Pitch Competition</h4>
              <p className="text-on-surface-variant text-xs md:text-sm mb-6 leading-relaxed flex-grow">
                Co-hosted with Stanford, USC, and UCLA. Top startup teams from 30 universities competing for $5,000 in prizes.
              </p>
              <button className="text-primary font-bold text-xs md:text-sm uppercase tracking-widest hover:underline self-start">
                Meet the Winners
              </button>
            </div>
          </div>

          {/* Event 4: AI Co-Learning Program */}
          <div className="bg-surface-lowest rounded overflow-hidden flex flex-col md:flex-row shadow-[0px_24px_48px_rgba(0,29,61,0.06)] hover:-translate-y-1 transition-transform duration-300">
            <div className="h-48 md:h-auto md:w-2/5 overflow-hidden bg-surface-high">
              <img 
                src="https://picsum.photos/seed/learning/800/600" 
                alt="Co-Learning" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="p-6 md:p-8 flex flex-col flex-grow">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-[10px] font-bold uppercase bg-green-100 text-green-800 px-3 py-1 rounded-full">Program</span>
                <span className="text-[10px] font-medium text-outline">2024 - 2025</span>
              </div>
              <h4 className="text-lg md:text-xl font-headline font-bold text-primary mb-3">AI Co-Learning Program</h4>
              <p className="text-on-surface-variant text-xs md:text-sm mb-6 leading-relaxed flex-grow">
                Direct knowledge sharing from AI practitioners. Bridging the gap between headlines and real-world deployment for LLMs and Web3.
              </p>
              <button className="text-primary font-bold text-xs md:text-sm uppercase tracking-widest hover:underline self-start">
                Join Program
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
