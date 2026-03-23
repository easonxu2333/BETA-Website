export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-primary">
      {/* Background Layers */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/berkeley/1920/1080?blur=2" 
          alt="Campus Background" 
          className="absolute inset-0 w-full h-full object-cover opacity-20 image-treatment"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-transparent lg:via-primary/80"></div>
        <div className="absolute inset-0 hero-pattern"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 relative z-10 py-16 md:py-24 w-full">
        <div className="lg:col-span-8">
          <span className="text-secondary font-headline font-extrabold uppercase tracking-[0.2em] text-xs md:text-sm mb-4 md:mb-6 block">
            Emerging Technology Association
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-headline font-extrabold text-white leading-[1.05] tracking-tighter mb-6 md:mb-8">
            Building the Future of <span className="text-blue-300">AI & Robotics</span> <span className="block sm:inline">at Berkeley</span>
          </h1>
          <p className="text-lg md:text-2xl text-blue-100/80 font-light max-w-2xl mb-10 md:mb-12 leading-relaxed">
            Hackathons · Venture · Research · Community. The premier hub for builders and researchers defining the next frontier.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-secondary text-primary px-8 py-4 font-headline font-bold text-lg uppercase tracking-tight rounded hover:scale-105 transition-transform active:scale-95 shadow-xl shadow-secondary/20 w-full sm:w-auto">
              Join BETA
            </button>
            <button className="border border-white/30 text-white px-8 py-4 font-headline font-bold text-lg uppercase tracking-tight rounded hover:bg-white/10 transition-colors active:scale-95 w-full sm:w-auto">
              View Events
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Hero Fade */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-background to-transparent"></div>
    </section>
  );
}
