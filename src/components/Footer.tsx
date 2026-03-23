import { Globe, Share2 } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full border-t border-outline-variant/20 bg-surface-low">
      <div className="max-w-7xl mx-auto px-6 py-12 md:py-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 md:gap-12">
        
        {/* Brand Column */}
        <div className="sm:col-span-2 md:col-span-1">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-white font-headline font-bold text-sm">
              B
            </div>
            <div className="text-lg font-bold text-primary font-headline">BETA at Berkeley</div>
          </div>
          <p className="text-on-surface-variant font-body text-sm leading-relaxed mb-6 max-w-xs">
            Advancing the frontier of emerging technologies through the Berkeley ecosystem.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="text-outline hover:text-primary transition-colors">
              <Globe className="w-5 h-5" />
            </a>
            <a href="#" className="text-outline hover:text-primary transition-colors">
              <Share2 className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Resources */}
        <div>
          <h4 className="font-headline font-bold text-primary mb-4 md:mb-6 text-xs md:text-sm uppercase tracking-widest">Resources</h4>
          <ul className="space-y-3 md:space-y-4">
            <li><a href="#" className="text-on-surface-variant text-sm hover:text-primary hover:underline underline-offset-4 transition-all duration-300">GitHub</a></li>
            <li><a href="#" className="text-on-surface-variant text-sm hover:text-primary hover:underline underline-offset-4 transition-all duration-300">Discord</a></li>
            <li><a href="#" className="text-on-surface-variant text-sm hover:text-primary hover:underline underline-offset-4 transition-all duration-300">Brand Kit</a></li>
          </ul>
        </div>

        {/* About */}
        <div>
          <h4 className="font-headline font-bold text-primary mb-4 md:mb-6 text-xs md:text-sm uppercase tracking-widest">About</h4>
          <ul className="space-y-3 md:space-y-4">
            <li><a href="#" className="text-on-surface-variant text-sm hover:text-primary hover:underline underline-offset-4 transition-all duration-300">Twitter</a></li>
            <li><a href="#" className="text-on-surface-variant text-sm hover:text-primary hover:underline underline-offset-4 transition-all duration-300">LinkedIn</a></li>
            <li><a href="#" className="text-on-surface-variant text-sm hover:text-primary hover:underline underline-offset-4 transition-all duration-300">Contact Us</a></li>
          </ul>
        </div>

        {/* Location */}
        <div>
          <h4 className="font-headline font-bold text-primary mb-4 md:mb-6 text-xs md:text-sm uppercase tracking-widest">Location</h4>
          <p className="text-on-surface-variant text-sm leading-relaxed">
            Sutardja Dai Hall<br/>
            UC Berkeley Campus<br/>
            Berkeley, CA 94720
          </p>
        </div>

      </div>
      
      {/* Copyright */}
      <div className="max-w-7xl mx-auto px-6 py-8 border-t border-outline-variant/20">
        <p className="text-outline text-[10px] md:text-xs font-body">
          © 2024 Berkeley Emerging Technology Association. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
