import { Cpu, Zap, Users, Database, ArrowUpRight } from 'lucide-react';

const projects = [
  {
    id: '01',
    title: 'Hackscore Evaluation Framework',
    category: 'Infrastructure',
    description: 'An automated, AI-driven scoring system for technical hackathons. Standardizing the assessment of code quality, innovation, and execution at scale.',
    icon: Zap,
    status: 'In Progress'
  },
  {
    id: '02',
    title: 'Compute Infrastructure Optimization',
    category: 'Energy & Hardware',
    description: 'Designing specialized transformer solutions for high-density compute clusters. Optimizing energy efficiency for the next generation of AI data centers.',
    icon: Cpu,
    status: 'In Progress'
  },
  {
    id: '03',
    title: 'Autonomous Multi-Role Agents',
    category: 'AI Agency',
    description: 'Exploring the boundaries of LLM agency. A framework for autonomous agents capable of dynamic personality switching and complex multi-role collaboration.',
    icon: Users,
    status: 'In Progress'
  },
  {
    id: '04',
    title: 'Robotic Data Acquisition (BAIR)',
    category: 'Robotics',
    description: 'Partnering with the Berkeley Artificial Intelligence Research (BAIR) Lab to streamline high-fidelity data collection for general-purpose robotic learning.',
    icon: Database,
    status: 'In Progress'
  }
];

export default function BetaStudio() {
  return (
    <section className="py-20 md:py-32 bg-[#020617] text-white overflow-hidden relative">
      {/* AI & Robotics Style Background Elements */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute inset-0" style={{ 
          backgroundImage: `linear-gradient(to right, #1e293b 1px, transparent 1px), linear-gradient(to bottom, #1e293b 1px, transparent 1px)`,
          backgroundSize: '40px 40px' 
        }} />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#020617]/80 to-[#020617]" />
      </div>

      {/* Glowing Accents */}
      <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-600 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--color-primary)_0%,_transparent_70%)] opacity-20" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="mb-16 md:mb-24">
          <div className="flex items-center gap-4 mb-6">
            <span className="h-[1px] w-12 bg-blue-400" />
            <span className="font-mono text-xs md:text-sm tracking-[0.2em] text-blue-400 uppercase">
              Active Incubation
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl font-headline font-extrabold tracking-tighter mb-6">
            BETA Studio: <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">The Incubation Lab</span>
          </h2>
          <p className="max-w-2xl text-slate-400 text-sm md:text-base leading-relaxed">
            Where Berkeley's brightest technical minds turn research into ventures. 
            We provide the infrastructure, capital, and network to build the next generation of AI and hardware.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {projects.map((project) => (
            <div 
              key={project.id}
              className="group bg-slate-900/40 backdrop-blur-md border border-slate-800/50 p-6 hover:border-blue-500/50 transition-all duration-300 relative flex flex-col rounded-xl overflow-hidden"
            >
              {/* Card Hover Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="flex justify-between items-start mb-6 relative z-10">
                <div className="flex flex-col">
                  <span className="font-mono text-blue-400 text-xs mb-1">{project.id}</span>
                  <span className="text-[9px] font-bold uppercase tracking-widest text-slate-500">{project.category}</span>
                </div>
                <div className="p-2 rounded-lg bg-slate-800/80 group-hover:bg-blue-500 group-hover:text-white transition-all duration-300">
                  <project.icon className="w-4 h-4" />
                </div>
              </div>

              <h3 className="text-lg font-headline font-bold mb-3 group-hover:text-blue-400 transition-colors relative z-10 leading-tight">
                {project.title}
              </h3>
              
              <p className="text-slate-400 text-xs leading-relaxed mb-6 flex-grow relative z-10 font-light">
                {project.description}
              </p>

              <div className="flex items-center justify-between mt-auto relative z-10 pt-4 border-t border-slate-800/50">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.8)] animate-pulse" />
                  <span className="text-[9px] font-mono uppercase tracking-widest text-slate-500">{project.status}</span>
                </div>
                <button className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-tighter text-blue-400 group-hover:gap-2 transition-all">
                  Details <ArrowUpRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA - Merged from CTA component */}
        <div className="mt-24 md:mt-32 text-center max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-headline font-extrabold text-white mb-8 tracking-tighter">
            Ready to Build the Future?
          </h2>
          <p className="text-slate-400 text-base md:text-lg mb-12 max-w-2xl mx-auto font-light leading-relaxed">
            Whether you're a CS prodigy, a robotics enthusiast, or a future tech founder, BETA is your home at Berkeley. Applications for our Fall cohort are now open.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6">
            <button className="bg-blue-600 text-white px-10 py-4 rounded-full font-bold uppercase tracking-tighter hover:bg-blue-500 hover:shadow-[0_0_30px_rgba(37,99,235,0.4)] transition-all w-full sm:w-auto">
              Apply for Incubation
            </button>
            <button className="bg-white text-primary px-10 py-4 rounded-full font-bold uppercase tracking-tighter hover:bg-secondary hover:text-primary transition-all w-full sm:w-auto">
              Join the Community
            </button>
          </div>
          
          <p className="mt-12 font-mono text-[10px] text-slate-500 uppercase tracking-widest">
            Or find us on <a href="#" className="text-blue-400 hover:underline">Discord</a>
          </p>
        </div>
      </div>
    </section>
  );
}
