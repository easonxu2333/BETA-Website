import { Terminal, Bot, Rocket, FlaskConical } from 'lucide-react';

export default function WhatWeDo() {
  return (
    <section className="py-20 md:py-32 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16 items-start">
          
          {/* Sticky Left Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-32">
            <h2 className="text-3xl md:text-4xl font-headline font-extrabold text-primary mb-4 md:mb-6 tracking-tight">What We Do</h2>
            <p className="text-on-surface-variant leading-relaxed text-base md:text-lg mb-6 md:mb-8">
              BETA is more than a club; it is an ecosystem designed to accelerate the development of emerging technologies through radical collaboration.
            </p>
            <div className="h-1 w-20 bg-secondary"></div>
          </div>

          {/* Right Column Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Card 1 */}
            <div className="bg-surface-lowest p-6 md:p-10 rounded group hover:bg-primary transition-colors duration-500 shadow-sm">
              <Terminal className="w-8 h-8 md:w-10 md:h-10 text-primary group-hover:text-secondary mb-4 md:mb-6 transition-colors" />
              <h3 className="text-xl md:text-2xl font-headline font-bold mb-3 md:mb-4 text-on-surface group-hover:text-white transition-colors">AI Hackathons</h3>
              <p className="text-sm md:text-base text-on-surface-variant group-hover:text-white/70 leading-relaxed transition-colors">
                48-hour sprints focused on LLMs, generative agents, and autonomous systems. We provide the GPUs, you provide the vision.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-surface-lowest p-6 md:p-10 rounded group hover:bg-primary transition-colors duration-500 shadow-sm">
              <Bot className="w-8 h-8 md:w-10 md:h-10 text-primary group-hover:text-secondary mb-4 md:mb-6 transition-colors" />
              <h3 className="text-xl md:text-2xl font-headline font-bold mb-3 md:mb-4 text-on-surface group-hover:text-white transition-colors">Robotics Lab</h3>
              <p className="text-sm md:text-base text-on-surface-variant group-hover:text-white/70 leading-relaxed transition-colors">
                Access to SO-ARM kits and collaborative hardware projects. Turning theoretical models into physical reality.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-surface-lowest p-6 md:p-10 rounded group hover:bg-primary transition-colors duration-500 shadow-sm">
              <Rocket className="w-8 h-8 md:w-10 md:h-10 text-primary group-hover:text-secondary mb-4 md:mb-6 transition-colors" />
              <h3 className="text-xl md:text-2xl font-headline font-bold mb-3 md:mb-4 text-on-surface group-hover:text-white transition-colors">Venture Track</h3>
              <p className="text-sm md:text-base text-on-surface-variant group-hover:text-white/70 leading-relaxed transition-colors">
                Connecting student founders with Silicon Valley's top VCs and mentors through our exclusive Demo Day.
              </p>
            </div>

            {/* Card 4 */}
            <div className="bg-surface-lowest p-6 md:p-10 rounded group hover:bg-primary transition-colors duration-500 shadow-sm">
              <FlaskConical className="w-8 h-8 md:w-10 md:h-10 text-primary group-hover:text-secondary mb-4 md:mb-6 transition-colors" />
              <h3 className="text-xl md:text-2xl font-headline font-bold mb-3 md:mb-4 text-on-surface group-hover:text-white transition-colors">Co-Learning</h3>
              <p className="text-sm md:text-base text-on-surface-variant group-hover:text-white/70 leading-relaxed transition-colors">
                Open learning programs sharing knowledge on LLMs and blockchain directly from industry practitioners to the builder community.
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
